#!/usr/bin/env node
// Apify 以外の販売先について、「新しく参入したものがどれだけ使われているか」を各ストア公式の公開 API から取得する。
// 対象: WordPress.org プラグイン、Firefox Add-ons、JetBrains Marketplace(有料・一部有料)、Atlassian Marketplace(有料・クラウド)。
// 使い方: NODE_USE_ENV_PROXY=1 node ops/store-scan.mjs --out <file> [--only wp,amo,jb,atl] [--raw <dir>] [--from-raw <dir>]
//   --raw は取得した行を保存する先、--from-raw は保存済みの行から集計だけをやり直すときに使う。
// 認証は不要。売上は公開されていないので、取れるのは導入数・利用者数・ダウンロード数だけ。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { quantile } from './market-scan.mjs';

const DAY = 86_400_000;

/** 公開日(YYYY-MM-DD)からの日数。 */
export const ageDays = (created, now) => Math.floor((now - new Date(`${String(created).slice(0, 10)}T00:00:00Z`)) / DAY);

/** 公開からの日数で分け、値(導入数など)の分布と、しきい値以上の本数を返す。 */
export function cohortStats(rows, now, thresholds) {
  const cohort = (lo, hi) => {
    const v = rows.filter((r) => { const a = ageDays(r.created, now); return a >= lo && a <= hi; }).map((r) => r.value);
    return {
      n: v.length,
      p50: quantile(v, 0.5), p75: quantile(v, 0.75), p90: quantile(v, 0.9), p95: quantile(v, 0.95), p99: quantile(v, 0.99),
      max: Math.max(0, ...v),
      at_least: Object.fromEntries(thresholds.map((t) => [t, v.filter((x) => x >= t).length])),
    };
  };
  return { '0-30': cohort(0, 30), '31-90': cohort(31, 90), '91-365': cohort(91, 365) };
}

/** 公開月(YYYY-MM)ごとの本数。 */
export function monthlyCounts(rows) {
  const out = {};
  for (const r of rows) { const m = String(r.created).slice(0, 7); out[m] = (out[m] ?? 0) + 1; }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

/** 公開91〜365日のうち、値の大きい順に上から数件。 */
export function topOfCohort(rows, now, limit = 5) {
  return rows.filter((r) => { const a = ageDays(r.created, now); return a >= 91 && a <= 365; })
    .sort((a, b) => b.value - a.value).slice(0, limit).map(({ id, created, value }) => ({ id, created: String(created).slice(0, 10), value }));
}

/**
 * 番号(seq)が登録順に振られるストア向けの補正。古い版が一覧から消えていると「最初の版の日付」は実際の公開日より
 * 新しく出るので、自分以降の番号の中でいちばん古い日付を公開日とみなす(番号が小さいものは、それより前に登録されている)。
 */
export function monotoneCreated(rows) {
  let min = null;
  return [...rows].sort((x, y) => y.seq - x.seq).map((r) => {
    if (min === null || r.created < min) min = r.created;
    return { ...r, created: min };
  });
}

/** JetBrains のプラグイン詳細から、売り手についての項目だけを取り出す(名前・住所・連絡先は持たない)。 */
export const sellerOf = (detail) => ({
  vendor: detail?.vendor?.id ?? null,
  vendor_type: detail?.vendor?.type ?? null,
  trader: detail?.vendor?.isTrader === true,
  country: detail?.vendor?.countryCode ?? null,
  tags: (detail?.tags ?? []).map((t) => t.name),
});

/** 売り手(vendor)ごとの本数の偏り。上位の売り手が新規のどれだけを占めるかを見る。 */
export function sellerStats(rows) {
  const by = new Map();
  for (const r of rows) {
    if (r.vendor == null) continue;
    if (!by.has(r.vendor)) by.set(r.vendor, []);
    by.get(r.vendor).push(r);
  }
  const groups = [...by.values()].sort((a, b) => b.length - a.length);
  const counts = groups.map((g) => g.length);
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const countries = {};
  for (const g of groups) { const c = g[0].country ?? '不明'; countries[c] = (countries[c] ?? 0) + 1; }
  return {
    listings: sum(counts),
    sellers: groups.length,
    sellers_with_one_listing: counts.filter((c) => c === 1).length,
    sellers_with_at_least: Object.fromEntries([2, 5, 10].map((t) => [t, counts.filter((c) => c >= t).length])),
    listings_from_sellers_with_at_least: Object.fromEntries([2, 5, 10].map((t) => [t, sum(counts.filter((c) => c >= t))])),
    listings_from_top10_sellers: sum(counts.slice(0, 10)),
    max_listings_by_one_seller: counts[0] ?? 0,
    trader_sellers: groups.filter((g) => g.some((r) => r.trader)).length,
    seller_types: groups.reduce((o, g) => { const t = g[0].vendor_type ?? '不明'; o[t] = (o[t] ?? 0) + 1; return o; }, {}),
    sellers_by_country_top: Object.fromEntries(Object.entries(countries).sort((a, b) => b[1] - a[1]).slice(0, 8)),
  };
}

/** 分類タグごとの本数と値の分布(公開91〜365日、minN 本以上あるタグだけ)。 */
export function tagStats(rows, now, minN = 10) {
  const by = {};
  for (const r of rows) {
    const a = ageDays(r.created, now);
    if (a < 91 || a > 365) continue;
    for (const t of r.tags ?? []) (by[t] ??= []).push(r.value);
  }
  return Object.entries(by).filter(([, v]) => v.length >= minN).sort((a, b) => b[1].length - a[1].length)
    .map(([tag, v]) => ({ tag, n: v.length, p50: quantile(v, 0.5), p90: quantile(v, 0.9) }));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getJson(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(90_000), headers: { accept: 'application/json' } });
      if (res.status === 429) throw new Error('HTTP 429');
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { fatal: res.status >= 400 && res.status < 500 });
      return await res.json();
    } catch (e) {
      if (e.fatal || attempt >= 5) throw new Error(`${url}: ${e.message}`);
      await sleep(4000 * attempt);
    }
  }
}

/**
 * 取得できなければ fallback を返すが、理由を failures に残す(黙って欠けたまま集計しないため)。
 * 404 は「存在しない」という答えなので、失敗には数えない。
 */
export async function getOr(url, fallback, failures, get = getJson) {
  try { return await get(url); } catch (e) {
    if (!/HTTP 404/.test(e.message)) failures.push(e.message);
    return fallback;
  }
}

export async function mapPool(items, size, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) { const i = next; next += 1; out[i] = await fn(items[i], i); }
  }));
  return out;
}

/** 新しい順のページを、公開日が horizon 日より古くなるまで取り続ける。 */
async function pageUntilOld(fetchPage, now, { horizon = 370, batch = 4, maxPages = 2000, log }) {
  const rows = [];
  let total = null;
  for (let page = 1; page <= maxPages; page += batch) {
    const pages = await mapPool(Array.from({ length: batch }, (_, i) => page + i), batch, (p) => fetchPage(p));
    let done = false;
    for (const pg of pages) {
      total ??= pg.total;
      rows.push(...pg.rows);
      if (!pg.rows.length || ageDays(pg.rows.at(-1).created, now) > horizon) done = true;
    }
    log?.(`  ${rows.length} 件`);
    if (done) break;
  }
  return { total, rows: rows.filter((r) => ageDays(r.created, now) <= 365) };
}

async function scanWordpress(now, log) {
  const off = ['description', 'sections', 'short_description', 'icons', 'banners', 'tags', 'ratings', 'requires_plugins', 'donate_link', 'homepage', 'screenshots', 'contributors', 'versions']
    .map((f) => `&request[fields][${f}]=0`).join('');
  const base = `https://api.wordpress.org/plugins/info/1.2/?action=query_plugins&request[browse]=new&request[per_page]=250${off}`;
  return pageUntilOld(async (p) => {
    const d = await getJson(`${base}&request[page]=${p}`);
    return { total: d.info.results, rows: (d.plugins ?? []).map((x) => ({ id: x.slug, created: x.added, value: x.active_installs ?? 0, downloads: x.downloaded ?? 0 })) };
  }, now, { log });
}

async function scanFirefox(now, log) {
  const base = 'https://addons.mozilla.org/api/v5/addons/search/?type=extension&app=firefox&sort=created&page_size=50';
  return pageUntilOld(async (p) => {
    const d = await getJson(`${base}&page=${p}`).catch((e) => { if (/HTTP 4\d\d/.test(e.message)) return { count: null, results: [] }; throw e; });
    return { total: d.count, rows: d.results.map((x) => ({ id: x.slug, created: x.created.slice(0, 10), value: x.average_daily_users ?? 0, paid: x.requires_payment === true })) };
  }, now, { batch: 3, maxPages: 600, log });
}

async function scanJetbrains(now, log, failures) {
  const list = [];
  for (const model of ['PAID', 'FREEMIUM']) {
    for (let offset = 0; ; offset += 20) {
      const d = await getJson(`https://plugins.jetbrains.com/api/searchPlugins?max=20&offset=${offset}&pricingModels=${model}`);
      list.push(...d.plugins.map((x) => ({ id: x.id, name: x.name, value: x.downloads ?? 0, model })));
      if (offset + 20 >= d.total || !d.plugins.length) break;
    }
  }
  log?.(`  一覧 ${list.length} 件`);
  const rows = await mapPool(list, 6, async (x) => {
    const ups = await getOr(`https://plugins.jetbrains.com/api/plugins/${x.id}/updates?size=2000`, [], failures);
    const first = Math.min(...ups.map((u) => Number(u.cdate)).filter(Boolean));
    const detail = await getOr(`https://plugins.jetbrains.com/api/plugins/${x.id}`, null, failures);
    return { ...x, seq: x.id, id: `${x.id}-${x.name}`, created: Number.isFinite(first) ? new Date(first).toISOString().slice(0, 10) : null, paid: x.model === 'PAID', ...sellerOf(detail) };
  });
  return { total: list.length, rows: monotoneCreated(rows.filter((r) => r.created)) };
}

async function scanAtlassian(now, log, failures) {
  const base = 'https://marketplace.atlassian.com/rest/2/addons';
  const first = await getJson(`${base}?cost=paid&hosting=cloud&limit=50&offset=0`);
  const offsets = Array.from({ length: Math.ceil(first.count / 50) }, (_, i) => i * 50);
  const pages = await mapPool(offsets, 5, (o) => (o === 0 ? first : getJson(`${base}?cost=paid&hosting=cloud&limit=50&offset=${o}`)));
  const seen = new Set();
  const all = pages.flatMap((p) => p._embedded.addons).filter((a) => !seen.has(a.key) && seen.add(a.key))
    .map((a) => ({ key: a.key, value: a._embedded?.distribution?.totalInstalls ?? 0 }));
  log?.(`  一覧 ${all.length} 件`);
  // アプリごとに、いちばん古い版の公開日を調べる(版の一覧は新しい順なので、件数を見てから最後の1件を取る)。
  let done = 0;
  const rows = await mapPool(all, 8, async (a) => {
    const head = await getOr(`${base}/${encodeURIComponent(a.key)}/versions?limit=1`, null, failures);
    const last = !head?.count || head.count === 1 ? head : await getOr(`${base}/${encodeURIComponent(a.key)}/versions?limit=1&offset=${head.count - 1}`, null, failures);
    const date = last?._embedded?.versions?.[0]?.release?.date;
    done += 1;
    if (done % 500 === 0) log?.(`  公開日 ${done} 件`);
    return date ? { id: a.key, created: date, value: a.value } : null;
  });
  return { total: all.length, rows: rows.filter(Boolean) };
}

const STORES = {
  wp: { label: 'WordPress.org プラグイン', metric: '有効な導入数(10刻みの下限値)', thresholds: [10, 100, 300, 600, 1200, 10000], scan: scanWordpress },
  amo: { label: 'Firefox Add-ons(拡張機能)', metric: '1日あたりの平均利用者数', thresholds: [10, 100, 300, 1000, 10000], scan: scanFirefox },
  jb: { label: 'JetBrains Marketplace(有料・一部有料のプラグイン)', metric: '累計ダウンロード数(試用を含む)', thresholds: [100, 700, 1400, 3500, 4200, 7000, 21000], scan: scanJetbrains },
  atl: { label: 'Atlassian Marketplace(有料・クラウド向けアプリ)', metric: '導入中の環境の数(試用を含む)', thresholds: [1, 3, 5, 10, 17, 34, 100, 1000], scan: scanAtlassian },
};

export async function scan({ only = Object.keys(STORES), rawDir, fromRaw, log = () => {}, now = new Date() } = {}) {
  const out = { source: '各ストア公式の公開 API(認証なし)', fetched_at: now.toISOString(), stores: {} };
  for (const key of only) {
    const s = STORES[key];
    if (!s) throw new Error(`unknown store: ${key}`);
    log(`${key}: ${s.label}`);
    const failures = [];
    const scanned = fromRaw ? JSON.parse(fs.readFileSync(path.join(fromRaw, `${key}.json`), 'utf8')) : { ...(await s.scan(now, log, failures)), fetched_at: now.toISOString(), failures };
    // 保存済みの行を集計し直すときは、公開からの日数を取得した時刻で数える(集計した時刻で数えると、日数の区分がずれる)
    if (!scanned.fetched_at) throw new Error(`${key}.json に fetched_at(取得した時刻)がありません。取得し直してください`);
    const at = new Date(scanned.fetched_at);
    const total = scanned.total;
    const rows = scanned.rows.filter((r) => ageDays(r.created, at) <= 365);
    if (rawDir) fs.writeFileSync(path.join(rawDir, `${key}.json`), JSON.stringify({ fetched_at: scanned.fetched_at, failures: scanned.failures ?? [], total, rows }));
    const entry = {
      label: s.label, metric: s.metric, fetched_at: scanned.fetched_at, fetch_failures: (scanned.failures ?? []).length, listed_total: total, fetched_within_365_days: rows.length,
      oldest_created: rows.reduce((m, r) => (!m || r.created < m ? String(r.created).slice(0, 10) : m), null),
      new_per_month: monthlyCounts(rows),
      cohorts: cohortStats(rows, at, s.thresholds), top_91_365: topOfCohort(rows, at),
    };
    if (rows.some((r) => r.paid !== undefined)) entry.cohorts_paid_only = cohortStats(rows.filter((r) => r.paid), at, s.thresholds);
    if (rows.some((r) => r.vendor != null)) {
      entry.sellers = sellerStats(rows);
      entry.sellers_paid_only = sellerStats(rows.filter((r) => r.paid));
      entry.tags_91_365 = tagStats(rows, at);
    }
    out.stores[key] = entry;
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
  if (!arg('out')) { console.error('usage: NODE_USE_ENV_PROXY=1 node ops/store-scan.mjs --out <file> [--only wp,amo,jb,atl] [--raw <dir>] [--from-raw <dir>]'); process.exit(1); }
  const result = await scan({ only: arg('only')?.split(','), rawDir: arg('raw'), fromRaw: arg('from-raw'), log: (m) => console.error(m) });
  fs.writeFileSync(arg('out'), `${JSON.stringify(result, null, 1)}\n`);
}
