#!/usr/bin/env node
// JetBrains Marketplace の公開 API から、D案(有料プラグイン)の検討に使う数字を取得する。
//   catalog: ダウンロード数の多い順に上位1万本(検索 API が返す上限)。無料の競合を見るために使う。
//   paid:    有料・一部有料の全プラグイン。公開日、版ごとのダウンロード数、売り手の区分、分類、価格(米国向け、初年度)。
// 使い方: NODE_USE_ENV_PROXY=1 node ops/jetbrains-scan.mjs --raw <dir>
//   取得した行は <dir>/catalog.json と <dir>/paid.json に保存する(売り手の名前を含むので、リポジトリには置かない)。
//   集計は ops/jetbrains-analyze.mjs が行う。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getJson, getOr, mapPool, monotoneCreated, sellerOf } from './store-scan.mjs';

const API = 'https://plugins.jetbrains.com/api';

/**
 * 価格の応答から、個人・法人 × 月額・年額(初年度)・買い切りの価格(数値)だけを取り出す。
 * 買い切り(perpetual)は月額・年額と排他で、応答の形も違う(firstYear がなく、price が直接入る)。
 */
export function pricesOf(res) {
  const num = (x) => { const v = Number(x); return x != null && Number.isFinite(v) ? v : null; };
  const pick = (kind, period) => num(res?.pluginInfo?.[kind]?.[period]?.firstYear?.price);
  const once = (kind) => num(res?.pluginInfo?.[kind]?.perpetual?.price);
  return {
    currency: res?.currency?.iso ?? null,
    personal_monthly: pick('personal', 'monthly'), personal_annual: pick('personal', 'annual'), personal_perpetual: once('personal'),
    commercial_monthly: pick('commercial', 'monthly'), commercial_annual: pick('commercial', 'annual'), commercial_perpetual: once('commercial'),
  };
}

export async function scanCatalog(log, failures = []) {
  const offsets = Array.from({ length: 500 }, (_, i) => i * 20);
  let done = 0;
  const pages = await mapPool(offsets, 6, async (offset) => {
    const d = await getOr(`${API}/searchPlugins?max=20&offset=${offset}&orderBy=downloads`, { plugins: [] }, failures);
    done += 1;
    if (done % 100 === 0) log?.(`  catalog ${done * 20} 件`);
    return d.plugins.map((x) => ({
      id: x.id, name: x.name, downloads: x.downloads ?? 0, model: x.pricingModel, rating: x.rating ?? null,
      tags: x.tags ?? [], updated: x.cdate ? new Date(Number(x.cdate)).toISOString().slice(0, 10) : null,
      vendor: x.vendor?.name ?? null, preview: String(x.preview ?? '').slice(0, 160),
    }));
  });
  const seen = new Set();
  return pages.flat().filter((r) => !seen.has(r.id) && seen.add(r.id));
}

/**
 * 版の一覧から、公開日ごとのダウンロード数を取り出す(安定版だけ。同じ日に出た IDE 別のビルドは合算する)。
 * 作者の名前などは持たない。新しい順に返す。
 */
export function releasesOf(updates) {
  const by = new Map();
  for (const u of updates ?? []) {
    if (u.channel || u.hidden || !Number(u.cdate)) continue;
    const d = new Date(Number(u.cdate)).toISOString().slice(0, 10);
    by.set(d, (by.get(d) ?? 0) + (Number(u.downloads) || 0));
  }
  return [...by.entries()].sort(([x], [y]) => y.localeCompare(x)).map(([date, downloads]) => ({ date, downloads }));
}

export async function scanPaid(now, log, failures = []) {
  const list = [];
  for (const model of ['PAID', 'FREEMIUM']) {
    for (let offset = 0; ; offset += 20) {
      const d = await getJson(`${API}/searchPlugins?max=20&offset=${offset}&pricingModels=${model}`);
      list.push(...d.plugins.map((x) => ({ seq: x.id, name: x.name, value: x.downloads ?? 0, model, paid: model === 'PAID', rating: x.rating ?? null })));
      if (offset + 20 >= d.total || !d.plugins.length) break;
    }
  }
  log?.(`  一覧 ${list.length} 件`);
  let done = 0;
  const rows = await mapPool(list, 6, async (x) => {
    const [ups, detail, price] = await Promise.all([
      getOr(`${API}/plugins/${x.seq}/updates?size=2000`, [], failures),
      getOr(`${API}/plugins/${x.seq}`, null, failures),
      getOr(`${API}/marketplace/plugin/${x.seq}/prices?countryCode=US`, null, failures), // 404 は「公開の価格がない」
    ]);
    const first = Math.min(...ups.map((u) => Number(u.cdate)).filter(Boolean));
    done += 1;
    if (done % 300 === 0) log?.(`  詳細 ${done} 件`);
    return {
      ...x, id: `${x.seq}-${x.name}`, created: Number.isFinite(first) ? new Date(first).toISOString().slice(0, 10) : null,
      releases: releasesOf(ups), ...sellerOf(detail), ...pricesOf(price),
    };
  });
  return monotoneCreated(rows.filter((r) => r.created));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const i = process.argv.indexOf('--raw');
  const dir = i >= 0 ? process.argv[i + 1] : null;
  if (!dir) { console.error('usage: NODE_USE_ENV_PROXY=1 node ops/jetbrains-scan.mjs --raw <dir> [--only catalog|paid]'); process.exit(1); }
  const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
  const now = new Date();
  const log = (m) => console.error(m);
  fs.mkdirSync(dir, { recursive: true });
  const save = async (file, scan) => {
    const failures = []; // 取得できなかった項目。0件でなければ、集計は欠けている
    const rows = await scan(failures);
    fs.writeFileSync(path.join(dir, file), JSON.stringify({ fetched_at: now.toISOString(), failures, rows }));
    log(`${file}: ${rows.length} 件、取得の失敗 ${failures.length} 件`);
  };
  if (only !== 'paid') await save('catalog.json', (f) => scanCatalog(log, f));
  if (only !== 'catalog') await save('paid.json', (f) => scanPaid(now, log, f));
}
