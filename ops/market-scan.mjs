#!/usr/bin/env node
// Apify Store の公開 API から、分野ごとの需要と競合を機械的に取得する(依存なし、Node 22)。
// 使い方: NODE_USE_ENV_PROXY=1 node ops/market-scan.mjs --config company/research/apify-scan.json --out <file.json>
//         同じ引数に --only products を足すと、商品ごとの競合の詳細(公開日・実行回数・料金)だけを取得する。
// 認証は不要。書き込みは --out のファイルだけ。数字の出どころを再現できるようにするための道具。
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const API = 'https://api.apify.com/v2/store';

/** ストア API の1件を、比較に必要な項目だけに縮める。 */
export function slimItem(it) {
  const p = it.currentPricingInfo ?? {};
  const events = p.pricingPerEvent?.actorChargeEvents ?? {};
  const entries = Object.entries(events);
  const [key, ev] = entries.find(([, v]) => v.isPrimaryEvent) ?? entries[0] ?? [];
  const s = it.stats ?? {};
  return {
    slug: `${it.username}/${it.name}`,
    title: it.title ?? '',
    desc: String(it.description ?? '').slice(0, 220),
    u30: s.totalUsers30Days ?? 0,
    u90: s.totalUsers90Days ?? 0,
    users: s.totalUsers ?? 0,
    model: p.pricingModel ?? null,
    event: key ?? null,
    price_usd: ev ? (ev.eventTieredPricingUsd?.FREE?.tieredEventPriceUsd ?? ev.eventPriceUsd ?? null) : null,
    rating: s.actorReviewCount ? Math.round(s.actorReviewRating * 10) / 10 : null,
    reviews: s.actorReviewCount ?? 0,
  };
}

/** 検索語のすべての単語が、題名・識別子・説明のどれかに含まれるものだけを残す(検索の雑音を除く)。 */
export function matchItems(query, items) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = (it) => `${it.title} ${it.slug} ${it.desc}`.toLowerCase().replace(/[-_/]/g, ' ');
  return items.filter((it) => words.every((w) => hay(it).includes(w)));
}

/** 分野の要約。上位が独占しているか、下位にも利用者がいるかを見るための数字。 */
export function summarizeNiche(query, items, topN = 8) {
  const m = matchItems(query, items).sort((a, b) => b.u30 - a.u30);
  const at = (i) => m[i]?.u30 ?? 0;
  return {
    matched: m.length,
    u30_sum: m.reduce((t, x) => t + x.u30, 0),
    top1: at(0), top3: at(2), top5: at(4), top10: at(9),
    ge20: m.filter((x) => x.u30 >= 20).length,
    ge100: m.filter((x) => x.u30 >= 100).length,
    top: m.slice(0, topN).map(({ desc, ...rest }) => rest),
  };
}

/** 利用者数の分布(件数と割合の元になる数)。 */
export function distribution(u30s) {
  const sorted = [...u30s].sort((a, b) => b - a);
  const n = sorted.length;
  return {
    n,
    u30_sum: sorted.reduce((a, b) => a + b, 0),
    top1: sorted[0] ?? 0,
    median: n ? sorted[Math.floor(n / 2)] : 0,
    ge100: sorted.filter((x) => x >= 100).length,
    ge20: sorted.filter((x) => x >= 20).length,
    ge5: sorted.filter((x) => x >= 5).length,
    le1: sorted.filter((x) => x <= 1).length,
  };
}

/** 累計利用者のほぼ全員が直近90日に来た Actor(新規参入の近似。公開日は API にないため)。 */
export function recentEntrants(items, { ratio = 1.1, minUsers = 1 } = {}) {
  return items.filter((x) => x.users >= minUsers && x.users <= x.u90 * ratio);
}

/** 商品ごとの競合の絞り込み。include と also の両方に合い、exclude に合わない題名・識別子だけを残す。 */
export function makeFilter({ include, also, exclude }) {
  const inc = new RegExp(include, 'i');
  const inc2 = also ? new RegExp(also, 'i') : null;
  const exc = exclude ? new RegExp(exclude, 'i') : null;
  return (title, name) => {
    const hay = `${title} ${name}`.replace(/[-_]/g, ' ');
    return inc.test(hay) && (!inc2 || inc2.test(hay)) && !(exc && exc.test(hay));
  };
}

/** 昇順に並べた配列の分位点(下からの割合 p の位置の値)。 */
export function quantile(values, p) {
  if (!values.length) return 0;
  const s = [...values].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(s.length * p))];
}

/** Actor の詳細 API の1件を、予測に必要な項目だけに縮める。 */
export function slimDetail(a) {
  const cur = (a.pricingInfos ?? []).slice(-1)[0] ?? {};
  const entries = Object.entries(cur.pricingPerEvent?.actorChargeEvents ?? {});
  const price = (v) => v.eventTieredPricingUsd?.FREE?.tieredEventPriceUsd ?? v.eventPriceUsd ?? 0;
  const isStart = ([k, v]) => v.isOneTimeEvent === true || /start/i.test(k);
  const main = entries.find(([, v]) => v.isPrimaryEvent && !v.isOneTimeEvent) ?? entries.find((e) => !isStart(e));
  const s = a.stats ?? {};
  return {
    slug: `${a.username}/${a.name}`,
    created: String(a.createdAt ?? '').slice(0, 10),
    u30: s.totalUsers30Days ?? 0,
    runs30: s.publicActorRunStats30Days?.TOTAL ?? 0,
    model: cur.pricingModel ?? null,
    start_usd: Math.round(entries.filter(isStart).reduce((t, [, v]) => t + price(v), 0) * 1e6) / 1e6,
    event: main?.[0] ?? null,
    event_usd: main ? price(main[1]) : null,
  };
}

/** 公開からの日数で分けた利用者数の分布と、利用者1人あたりの月間実行回数。 */
export function nicheStats(rows, now = new Date()) {
  const age = (r) => Math.floor((now - new Date(r.created)) / 86_400_000);
  const cohort = (lo, hi) => {
    const u = rows.filter((r) => age(r) >= lo && age(r) <= hi).map((r) => r.u30);
    return { n: u.length, p50: quantile(u, 0.5), p75: quantile(u, 0.75), p90: quantile(u, 0.9), max: Math.max(0, ...u), ge5: u.filter((x) => x >= 5).length, ge20: u.filter((x) => x >= 20).length };
  };
  const active = rows.filter((r) => r.u30 >= 5);
  const rpu = active.map((r) => r.runs30 / r.u30);
  const round1 = (x) => Math.round(x * 10) / 10;
  return {
    n: rows.length,
    cohorts: { '0-30': cohort(0, 30), '31-90': cohort(31, 90), '91-365': cohort(91, 365), '366+': cohort(366, Infinity) },
    runs_per_user: { n: active.length, p25: round1(quantile(rpu, 0.25)), median: round1(quantile(rpu, 0.5)), p75: round1(quantile(rpu, 0.75)) },
    // 利用者が1人以下の Actor の月間実行回数。毎日1回の自動テストだけが動いている状態の目安になる。
    runs_when_single_user: (() => { const v = rows.filter((r) => r.u30 <= 1).map((r) => r.runs30); return { n: v.length, p25: quantile(v, 0.25), median: quantile(v, 0.5), p75: quantile(v, 0.75) }; })(),
    // 公開からの日数ごとの [月間利用者数, 月間実行回数]。利用者の多い順。
    peers: Object.fromEntries([['31-90', 31, 90], ['91-365', 91, 365]].map(([k, lo, hi]) => [k, rows.filter((r) => age(r) >= lo && age(r) <= hi).map((r) => [r.u30, r.runs30]).sort((a, b) => b[0] - a[0] || b[1] - a[1])])),
    leaders: [...rows].sort((a, b) => b.u30 - a.u30).slice(0, 10).map((r) => ({ ...r, age_days: age(r) })),
  };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()).data;
    } catch (e) {
      if (attempt >= 3) throw new Error(`${url}: ${e.message}`);
      await sleep(3000 * attempt);
    }
  }
}
const getStore = (params) => getJson(`${API}?${new URLSearchParams(params)}`);

/** 商品ごとに、競合 Actor の公開日・月間実行回数・料金を取得して集計する。 */
export async function scanProducts(config, { log = () => {} } = {}) {
  const out = { source: API.replace('/store', '/acts'), fetched_at: new Date().toISOString(), products: {} };
  for (const [key, def] of Object.entries(config.products ?? {})) {
    const keep = makeFilter(def);
    const ids = new Set();
    for (const q of def.queries) {
      const data = await getStore({ limit: 100, search: q });
      for (const it of data.items) if (keep(it.title ?? '', it.name ?? '')) ids.add(it.id);
      await sleep(300);
    }
    const rows = [];
    for (const id of ids) {
      rows.push(slimDetail(await getJson(`${API.replace('/store', '/acts')}/${id}`)));
      await sleep(120);
    }
    out.products[key] = nicheStats(rows, new Date(out.fetched_at));
    log(`product ${key}: ${rows.length}`);
  }
  return out;
}

export async function scan(config, { log = () => {} } = {}) {
  const out = { source: API, fetched_at: new Date().toISOString(), store_total: null, rank_samples: [], publishers: {}, niches: {}, entrants: null };

  for (const offset of config.rank_offsets ?? []) {
    const data = await getStore({ limit: 100, offset, sortBy: 'popularity' });
    out.store_total = data.total;
    const { n, median, ge100, ge20, ge5, le1 } = distribution(data.items.map((i) => i.stats?.totalUsers30Days ?? 0));
    out.rank_samples.push({ offset, n, median, ge100, ge20, ge5, le1 });
    log(`rank ${offset}`);
    await sleep(400);
  }

  for (const name of config.publishers ?? []) {
    const items = [];
    for (let offset = 0; offset < 5000; offset += 500) {
      const data = await getStore({ limit: 500, offset, username: name });
      items.push(...data.items.map(slimItem));
      if (data.items.length < 500) break;
      await sleep(400);
    }
    items.sort((a, b) => b.u30 - a.u30);
    out.publishers[name] = { ...distribution(items.map((x) => x.u30)), top: items.slice(0, 5).map(({ slug, u30 }) => ({ slug, u30 })) };
    log(`publisher ${name}`);
    await sleep(400);
  }

  const seen = new Map();
  for (const [group, queries] of Object.entries(config.groups ?? {})) {
    for (const q of queries) {
      const data = await getStore({ limit: 100, search: q });
      const items = data.items.map(slimItem);
      for (const it of matchItems(q, items)) seen.set(it.slug, it);
      out.niches[q] = { group, ...summarizeNiche(q, items) };
      log(`niche ${q}`);
      await sleep(400);
    }
  }

  const recent = recentEntrants([...seen.values()]);
  out.entrants = {
    definition: '累計利用者数 <= 直近90日の利用者数 x 1.1(公開日は API にないための近似)',
    sample: seen.size,
    ...distribution(recent.map((x) => x.u30)),
    top: recent.sort((a, b) => b.u30 - a.u30).slice(0, 15).map(({ desc, ...rest }) => rest),
  };
  return out;
}

async function main(argv) {
  const arg = (name) => { const i = argv.indexOf(`--${name}`); return i >= 0 ? argv[i + 1] : undefined; };
  const configPath = arg('config');
  const outPath = arg('out');
  if (!configPath || !outPath) { console.error('usage: node ops/market-scan.mjs --config <scan.json> --out <snapshot.json> [--only products]'); return 1; }
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const log = (m) => console.error(m);
  if (arg('only') === 'products') {
    const result = await scanProducts(config, { log });
    fs.writeFileSync(outPath, `${JSON.stringify(result, null, 1)}\n`);
    console.log(JSON.stringify({ ok: true, out: outPath, products: Object.keys(result.products) }));
    return 0;
  }
  const result = await scan(config, { log });
  fs.writeFileSync(outPath, `${JSON.stringify(result, null, 1)}\n`);
  console.log(JSON.stringify({ ok: true, out: outPath, niches: Object.keys(result.niches).length, store_total: result.store_total }));
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main(process.argv.slice(2)).then((code) => process.exit(code), (e) => { console.error(String(e.message ?? e)); process.exit(1); });
}
