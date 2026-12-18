#!/usr/bin/env node
// Apify Store の公開 API から、分野ごとの需要と競合を機械的に取得する(依存なし、Node 22)。
// 使い方: NODE_USE_ENV_PROXY=1 node ops/market-scan.mjs --config company/research/apify-scan.json --out <file.json>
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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getStore(params) {
  const url = `${API}?${new URLSearchParams(params)}`;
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
  if (!configPath || !outPath) { console.error('usage: node ops/market-scan.mjs --config <scan.json> --out <snapshot.json>'); return 1; }
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const result = await scan(config, { log: (m) => console.error(m) });
  fs.writeFileSync(outPath, `${JSON.stringify(result, null, 1)}\n`);
  console.log(JSON.stringify({ ok: true, out: outPath, niches: Object.keys(result.niches).length, store_total: result.store_total }));
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main(process.argv.slice(2)).then((code) => process.exit(code), (e) => { console.error(String(e.message ?? e)); process.exit(1); });
}
