#!/usr/bin/env node
// 「開いたときに IDE が薦めるプラグインが1本もないファイル形式」を探す。D案(JetBrains Marketplace)の商品選び用。
// IDE は、対応するプラグインのない拡張子のファイルを開くと、その拡張子に対応すると申告したプラグインを薦める
// (公式文書 "Plugin recommendations")。その照会に使われる公開 API を、言語と拡張子の一覧(GitHub Linguist の
// languages.yml。MIT ライセンス)の各拡張子について呼ぶ。
// 使い方:
//   NODE_USE_ENV_PROXY=1 node ops/jetbrains-gaps.mjs --languages <languages.yml> --raw <dir>            拡張子ごとの照会(<dir>/features.json)
//   node ops/jetbrains-gaps.mjs --languages <languages.yml> --raw <dir> --count-repos                    GitHub のリポジトリ数(<dir>/repos.json、gh を使う)
//   node ops/jetbrains-gaps.mjs --languages <languages.yml> --raw <dir> --out <file>                     集計
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { getJson, mapPool, ageDays } from './store-scan.mjs';

const FEATURE = 'https://plugins.jetbrains.com/feature/getImplementations?featureType=com.intellij.fileTypeFactory&implementationName=';

/** languages.yml から、言語名・種類・拡張子・ファイル名だけを読む(この形式専用の最小限の読み取り)。 */
export function parseLanguages(text) {
  const out = [];
  let cur = null;
  let list = null;
  const unq = (s) => s.trim().replace(/^["']|["']$/g, '');
  for (const line of text.split('\n')) {
    if (!line.trim() || line.startsWith('#') || line.startsWith('---')) continue;
    if (!line.startsWith(' ')) { cur = { name: unq(line.replace(/:\s*$/, '')), type: null, extensions: [], filenames: [] }; out.push(cur); list = null; continue; }
    if (!cur) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item) { if (list) cur[list].push(unq(item[1])); continue; }
    const kv = line.match(/^\s+([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    list = kv[1] === 'extensions' || kv[1] === 'filenames' ? kv[1] : null;
    if (kv[1] === 'type') cur.type = unq(kv[2]);
  }
  return out;
}

/** 照会する名前の形にする。拡張子は "*.ext"、ファイル名はそのまま。途中で打ち切ると対応の見落としになるので、すべて照会する。 */
export const patternsOf = (lang) => [...lang.extensions.map((e) => `*${e}`), ...lang.filenames];

/**
 * 言語ごとの状況を判定する。
 *   bundled: IDE に同梱のプラグインが対応 / free_current: 無料の対応があり1年以内に更新 / free_stale: 無料の対応はあるが1年以上更新なし
 *   paid_only: 有料・一部有料だけ / none: 1本もない
 *   no_pattern: 拡張子もファイル名も登録されていない(照会できない) / unknown: 照会に失敗したものがあり、「ない」とは言えない
 * none は「推奨の API に載っているものがない」という意味で、公開されていないという意味ではない(公開から1〜2か月は載らないことが多い)。
 * known は名前 → { model, updated, downloads } の対応(カタログと有料の一覧から作る)。一覧にないプラグインは小規模な無料として扱う。
 */
export function classify(lang, features, known, now) {
  const plugins = new Map();
  let bundled = false;
  const patterns = patternsOf(lang);
  const failed = patterns.some((p) => features[p] == null);
  for (const p of patterns) {
    for (const f of features[p] ?? []) {
      if (f.bundled) bundled = true;
      plugins.set(f.pluginName, known.get(f.pluginName) ?? { model: 'FREE', updated: null, downloads: null });
    }
  }
  const list = [...plugins.entries()].map(([name, k]) => ({ name, ...k }));
  const free = list.filter((p) => p.model === 'FREE');
  const fresh = (p) => p.updated && ageDays(p.updated, now) <= 365;
  const found = bundled ? 'bundled' : !list.length ? 'none' : !free.length ? 'paid_only' : free.some(fresh) ? 'free_current' : 'free_stale';
  // 失敗した照会に、まだ見えていない対応が隠れているかもしれない。答えが変わらない2つ以外は「不明」にする
  const status = !patterns.length ? 'no_pattern' : failed && !['bundled', 'free_current'].includes(found) ? 'unknown' : found;
  return { status, plugins: list };
}

/**
 * 「無料の定番(いちばんダウンロードの多い無料プラグイン)が古いまま残っている形式」を、定番ごとにまとめて返す。
 * paid は同じ形式に載っている有料・一部有料、fresh_free は1年以内に更新された別の無料。IDE に同梱の対応がある形式は除く。
 */
export function staleLeaders(features, known, now, { minDownloads = 50_000, minDays = 730 } = {}) {
  const by = new Map();
  for (const [pattern, list] of Object.entries(features)) {
    if (!list?.length || list.some((f) => f.bundled)) continue;
    const all = list.map((f) => ({ name: f.pluginName, ...known.get(f.pluginName) }));
    const free = all.filter((p) => p.model === 'FREE' && p.downloads != null).sort((a, b) => b.downloads - a.downloads);
    const top = free[0];
    if (!top || top.downloads < minDownloads || !top.updated || ageDays(top.updated, now) <= minDays) continue;
    const e = by.get(top.name) ?? { name: top.name, downloads: top.downloads, updated: top.updated, patterns: [], paid: new Set(), fresh_free: new Set() };
    e.patterns.push(pattern);
    for (const p of all) if (p.model === 'PAID' || p.model === 'FREEMIUM') e.paid.add(p.name);
    for (const p of free) if (p.updated && ageDays(p.updated, now) <= 365) e.fresh_free.add(p.name);
    by.set(top.name, e);
  }
  return [...by.values()].map((e) => ({ ...e, paid: [...e.paid], fresh_free: [...e.fresh_free] })).sort((a, b) => b.downloads - a.downloads);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
  const has = (name) => process.argv.includes(`--${name}`);
  const dir = arg('raw');
  if (!arg('languages') || !dir) { console.error('usage: node ops/jetbrains-gaps.mjs --languages <languages.yml> --raw <dir> [--count-repos] [--out <file>]'); process.exit(1); }
  const langs = parseLanguages(fs.readFileSync(arg('languages'), 'utf8')).filter((l) => ['programming', 'markup', 'data'].includes(l.type));
  const read = (f, d) => (fs.existsSync(path.join(dir, f)) ? JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) : d);
  const featFile = path.join(dir, 'features.json');
  if (!fs.existsSync(featFile)) {
    const pats = [...new Set(langs.flatMap((l) => patternsOf(l)))];
    console.error(`照会 ${pats.length} 件`);
    let done = 0;
    const res = await mapPool(pats, 8, async (p) => {
      const d = await getJson(FEATURE + encodeURIComponent(p)).catch(() => null);
      done += 1;
      if (done % 400 === 0) console.error(`  ${done}`);
      return [p, d === null ? null : d.map((x) => ({ pluginName: x.pluginName, bundled: x.bundled === true }))];
    });
    fs.writeFileSync(featFile, JSON.stringify({ fetched_at: new Date().toISOString(), features: Object.fromEntries(res) }));
  }
  const feat = read('features.json');
  const now = new Date(feat.fetched_at);
  const cat = read('catalog.json', { rows: [] });
  const paid = read('paid.json', { rows: [] });
  const known = new Map();
  // カタログは多い順。同名のプラグインがあるので、先に出た(ダウンロードの多い)ほうを使う
  for (const r of cat.rows) if (!known.has(r.name)) known.set(r.name, { model: r.model, updated: r.updated, downloads: r.downloads });
  for (const r of paid.rows) known.set(r.name, { model: r.model, updated: r.releases?.[0]?.date ?? null, downloads: r.value, created: r.created });
  const rows = langs.map((l) => ({ lang: l.name, type: l.type, patterns: patternsOf(l), ...classify(l, feat.features, known, now) }));
  const repos = read('repos.json', {});
  if (has('count-repos')) {
    const todo = rows.filter((r) => ['none', 'paid_only', 'free_stale'].includes(r.status) && !(r.lang in repos));
    console.error(`リポジトリ数 ${todo.length} 件`);
    for (const [i, r] of todo.entries()) {
      for (let attempt = 0; attempt < 6; attempt += 1) {
        try {
          repos[r.lang] = Number(execFileSync('gh', ['api', '-X', 'GET', 'search/repositories', '-f', `q=language:"${r.lang}"`, '-f', 'per_page=1', '--jq', '.total_count'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim());
          break;
        } catch (e) {
          if (/422|Validation/.test(String(e.stderr))) { repos[r.lang] = null; break; }
          execFileSync('sleep', ['8']); // 検索 API の回数制限に当たったら少し待つ
        }
      }
      if (i % 10 === 0) { fs.writeFileSync(path.join(dir, 'repos.json'), JSON.stringify(repos)); console.error(`  ${i} ${r.lang} ${repos[r.lang]}`); }
    }
    fs.writeFileSync(path.join(dir, 'repos.json'), JSON.stringify(repos));
  }
  if (arg('out')) {
    const count = rows.reduce((o, r) => { o[r.status] = (o[r.status] ?? 0) + 1; return o; }, {});
    const withRepos = (r) => ({ lang: r.lang, type: r.type, patterns: r.patterns.slice(0, 4), github_repos: repos[r.lang] ?? null, plugins: r.plugins.map((p) => ({ name: p.name, model: p.model, updated: p.updated, downloads: p.downloads, created: p.created })) });
    const top = (status, n) => rows.filter((r) => r.status === status).map(withRepos).sort((a, b) => (b.github_repos ?? -1) - (a.github_repos ?? -1)).slice(0, n);
    fs.writeFileSync(arg('out'), `${JSON.stringify({
      source: 'JetBrains Marketplace の公開 API(拡張子に対応するプラグインの照会)、GitHub Linguist の言語一覧、GitHub の検索 API(言語別のリポジトリ数)',
      fetched_at: feat.fetched_at, languages: rows.length, patterns_queried: Object.keys(feat.features).length, failed_queries: Object.values(feat.features).filter((v) => v === null).length,
      by_status: count, repos_counted: Object.keys(repos).length,
      none_top: top('none', 60), paid_only: top('paid_only', 80), free_stale_top: top('free_stale', 40),
      stale_leaders: { note: '無料の定番(累計5万回以上)が2年以上更新されていない形式。定番のプラグインごと。', plugins: staleLeaders(feat.features, known, now) },
    }, null, 1)}\n`);
  }
}
