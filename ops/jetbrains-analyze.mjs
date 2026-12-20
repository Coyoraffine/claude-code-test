#!/usr/bin/env node
// ops/jetbrains-scan.mjs が保存した行を集計する。D案(JetBrains Marketplace の有料プラグイン)の検討用。
//   --raw <dir>         catalog.json と paid.json のある場所
//   --niches <file>     分野名 → プラグイン名に当てる正規表現
//   --out <file>        集計結果(売り手の名前は含まない)
//   --details <file>    有料・一部有料プラグイン1本ごとの数字(名前と売り手を除いたもの。予測の入力)
//   --assumptions <file> --forecast <file>   予測(仮定からの計算)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { quantile } from './market-scan.mjs';
import { ageDays } from './store-scan.mjs';
import { mulberry32 } from './forecast.mjs';

const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const dist = (v) => ({ n: v.length, p10: quantile(v, 0.1), p25: quantile(v, 0.25), p50: quantile(v, 0.5), p75: quantile(v, 0.75), p90: quantile(v, 0.9), p95: quantile(v, 0.95), max: Math.max(0, ...v) });

/**
 * 「いま新しい版を入れている環境の数」の目安。公開の累計ダウンロード数は更新のたびの再ダウンロードを含むので、
 * 版ごとのダウンロード数を使う。recent は直近 days 日に出た版のうち最大のもの(なければ null)、latest はいちばん新しい版。
 * active は recent、なければ latest。どちらも試用中の環境を含むので、有料の利用者数の上限になる。
 */
export function usage(row, now, days = 120) {
  const rel = row.releases ?? [];
  const within = rel.filter((x) => ageDays(x.date, now) <= days).map((x) => x.downloads);
  const recent = within.length ? Math.max(...within) : null;
  const latest = rel.length ? rel[0].downloads : 0;
  return { recent, latest, active: recent ?? latest };
}

const DAY = 86_400_000;

/**
 * 版ごとのダウンロード数 d と、その版が最新だった日数 L から、d = base + per_day × L を最小二乗で当てはめる。
 * base は版が出るたびに更新してくる環境の数(入れたまま使い続けている環境の目安。試用中や自動取得も含む)、
 * per_day は1日あたりの新しい導入。直近 windowDays 日に5つ以上の版がないと求めない。
 */
export function updatingBase(row, now, windowDays = 240) {
  const rel = row.releases ?? [];
  const pts = [];
  for (let i = 0; i < rel.length; i += 1) {
    const start = new Date(`${rel[i].date}T00:00:00Z`);
    const end = i === 0 ? now : new Date(`${rel[i - 1].date}T00:00:00Z`);
    if ((now - start) / DAY > windowDays) continue;
    pts.push({ L: Math.max(0.5, (end - start) / DAY), d: rel[i].downloads });
  }
  if (pts.length < 5) return null;
  const n = pts.length;
  const sx = pts.reduce((t, p) => t + p.L, 0);
  const sy = pts.reduce((t, p) => t + p.d, 0);
  const sxx = pts.reduce((t, p) => t + p.L * p.L, 0);
  const sxy = pts.reduce((t, p) => t + p.L * p.d, 0);
  const den = n * sxx - sx * sx;
  if (den <= 0) return null;
  let perDay = (n * sxy - sx * sy) / den;
  let base = (sy - perDay * sx) / n;
  if (perDay < 0) { perDay = 0; base = sy / n; }
  if (base < 0) { base = 0; perDay = sxy / sxx; }
  return { base: Math.round(base), per_day: round(perDay, 1), releases_used: n };
}

/**
 * 拡張子の照会結果(ops/jetbrains-gaps.mjs の features)から、プラグイン名 → { file_type, uncontested } を作る。
 * file_type は何かの拡張子に対応すると申告していること、uncontested はそのうち無料(または同梱)の対応が1本もない拡張子があること。
 */
export function fileTypeIndex(features, modelOf) {
  const by = new Map();
  for (const [pattern, list] of Object.entries(features ?? {})) {
    for (const f of list ?? []) {
      const free = (list ?? []).some((o) => o.pluginName !== f.pluginName && (o.bundled || (modelOf.get(o.pluginName) ?? 'FREE') === 'FREE'));
      const cur = by.get(f.pluginName) ?? { file_type: true, uncontested: false };
      if (!free) cur.uncontested = true;
      by.set(f.pluginName, cur);
    }
  }
  return by;
}

/** 予測と集計に使う項目だけを残す(名前と売り手は持たない)。 */
/**
 * 累計ダウンロード数から、更新による再ダウンロードを引いた回数(初回のダウンロードの目安)。
 * 版を出すたびに「更新してくる環境の数(base)」だけ回数が増えるので、base ×(版の数 − 1)を引く。
 * base を求められないもの(版が5つ未満)は引かない。版が少なければ水増しも小さい。
 */
export const firstDownloads = (total, releases, base) => Math.max(0, Math.round(total - (base ?? 0) * Math.max(0, releases - 1)));

/** 版ごとのダウンロード数の分布(公開から minAgeDays 日を過ぎた版だけ)。下の端が「内容に関係なく付く回数」の目安。 */
export function releaseFloor(rows, now, minAgeDays = 30) {
  const v = rows.filter((r) => r.paid).flatMap((r) => (r.releases ?? []).filter((x) => ageDays(x.date, now) > minAgeDays).map((x) => x.downloads));
  return { releases: v.length, p05: quantile(v, 0.05), p10: quantile(v, 0.1), p25: quantile(v, 0.25), p50: quantile(v, 0.5) };
}

export function slimPaid(rows, now, fileTypes = new Map()) {
  return rows.map((r) => {
    const fit = updatingBase(r, now);
    const ft = fileTypes.get(r.name);
    return {
      created: r.created, age_days: ageDays(r.created, now), paid: r.paid === true, total: r.value, releases: (r.releases ?? []).length,
      ...usage(r, now), updating_base: fit?.base ?? null, new_per_day: fit?.per_day ?? null,
      first_downloads: firstDownloads(r.value, (r.releases ?? []).length, fit?.base),
      file_type: ft?.file_type === true, uncontested: ft?.uncontested === true,
      personal_annual: r.personal_annual ?? null, personal_monthly: r.personal_monthly ?? null,
      commercial_annual: r.commercial_annual ?? null, tags: r.tags ?? [],
    };
  });
}

/** 「更新してくる環境の数」が累計ダウンロードの何%か(累計 minTotal 回以上の有料プラグインだけ)。有料の利用者はこの内数とみなせる。 */
export function retention(slim, [lo, hi], minTotal = 1000) {
  const c = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi && r.updating_base != null);
  const big = c.filter((r) => r.total >= minTotal);
  return {
    fitted: c.length, updating_base: dist(c.map((r) => r.updating_base)),
    with_min_total: { min_total: minTotal, n: big.length, updating_base: dist(big.map((r) => r.updating_base)), percent_of_total: dist(big.map((r) => round((100 * r.updating_base) / r.total))), new_per_day: dist(big.map((r) => r.new_per_day)) },
  };
}

/** 公開91〜365日の有料プラグインを、ファイル形式を申告しているかどうかで分けて比べる。 */
export function fileTypeComparison(slim, [lo, hi]) {
  const c = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi);
  const one = (rows) => ({ n: rows.length, total: dist(rows.map((r) => r.total)), active: dist(rows.map((r) => r.active)) });
  return { file_type: one(c.filter((r) => r.file_type)), file_type_uncontested: one(c.filter((r) => r.uncontested)), file_type_contested: one(c.filter((r) => r.file_type && !r.uncontested)), no_file_type: one(c.filter((r) => !r.file_type)) };
}

export function priceStats(slim) {
  const of = (rows, k) => dist(rows.map((r) => r[k]).filter((x) => x != null));
  const one = (rows) => ({
    n: rows.length, personal_annual: of(rows, 'personal_annual'), personal_monthly: of(rows, 'personal_monthly'), commercial_annual: of(rows, 'commercial_annual'),
    no_public_price: rows.filter((r) => r.personal_annual == null && r.personal_monthly == null && r.commercial_annual == null).length,
  });
  return { paid: one(slim.filter((r) => r.paid)), freemium: one(slim.filter((r) => !r.paid)) };
}

export const COHORTS = { '0-30': [0, 30], '31-90': [31, 90], '91-180': [91, 180], '181-365': [181, 365], '91-365': [91, 365], '366-730': [366, 730], '731+': [731, Infinity] };

/** 公開からの日数ごとに、累計と「新しい版を入れている環境の数」の分布を出す(有料のみ)。 */
export function cohortTable(slim, thresholds = [14, 30, 50, 100, 200, 500, 1000]) {
  const paid = slim.filter((r) => r.paid);
  return Object.fromEntries(Object.entries(COHORTS).map(([key, [lo, hi]]) => {
    const c = paid.filter((r) => r.age_days >= lo && r.age_days <= hi);
    const upd = c.filter((r) => r.recent != null);
    return [key, {
      n: c.length, updated_in_120_days: upd.length,
      total: dist(c.map((r) => r.total)), releases: dist(c.map((r) => r.releases)),
      active: dist(c.map((r) => r.active)), recent_or_zero: dist(c.map((r) => r.recent ?? 0)),
      total_per_recent_p50: quantile(upd.filter((r) => r.recent > 0).map((r) => Math.round(r.total / r.recent)), 0.5),
      active_at_least: Object.fromEntries(thresholds.map((t) => [t, c.filter((r) => r.active >= t).length])),
    }];
  }));
}

/** 分野(プラグイン名に当てる正規表現)ごとに、無料の競合と有料の参入の状況を数える。 */
export function nicheTable(catalog, paidRows, niches, now) {
  const byJb = (r) => /^JetBrains/i.test(r.vendor ?? '');
  return Object.entries(niches).map(([key, re]) => {
    const rx = new RegExp(re, 'i');
    const free = catalog.filter((r) => r.model === 'FREE' && rx.test(r.name)).sort((a, b) => b.downloads - a.downloads);
    const p = paidRows.filter((r) => rx.test(r.name));
    const fresh = p.filter((r) => ageDays(r.created, now) <= 365);
    const act = (r) => usage(r, now).active;
    const top = free[0];
    return {
      key, free: free.length, free_by_jetbrains: free.filter(byJb).length, free_updated_in_365_days: free.filter((r) => ageDays(r.updated ?? '2000-01-01', now) <= 365).length,
      free_downloads_sum: free.reduce((a, r) => a + r.downloads, 0),
      top_free: top ? { name: top.name, downloads: top.downloads, updated: top.updated, rating: top.rating == null ? null : round(top.rating, 1), by_jetbrains: byJb(top) } : null,
      paid: p.filter((r) => r.paid).length, freemium: p.filter((r) => !r.paid).length,
      new_in_365_days: fresh.length, new_sellers: new Set(fresh.map((r) => r.vendor)).size,
      best_active: Math.max(0, ...p.map(act)), median_active_of_new: quantile(fresh.map(act), 0.5),
    };
  }).sort((a, b) => b.free_downloads_sum - a.free_downloads_sum);
}

/** 年額の個人向け価格で、active の全員が払っていたとした場合の月あたりの取り分(上限)。 */
export const ceilingPerMonth = (r, commission) => (r.personal_annual == null ? null : round((r.active * r.personal_annual * (1 - commission)) / 12));

/** 比較対象の選び方。all: 有料すべて / file_type: ファイル形式を申告 / uncontested: そのうち無料の対応がないもの。 */
const PEER_GROUPS = { all: () => true, file_type: (r) => r.file_type, uncontested: (r) => r.file_type && r.uncontested };

/**
 * 予測。「自分のプラグインが、比較対象(peer_age_days の有料プラグインのうち peer_group に当たるもの)の
 * どれか1本と同じだけダウンロードされたら」を計算する。ダウンロード数は更新による再ダウンロードを引いた回数(first_downloads)。
 * 1年目の取り分 = ダウンロード ÷ (有料1人あたりのダウンロード数) × 年額 × (1 − 手数料)。年額の購入は1年目に1回だけ支払われる。
 */
export function forecast(slim, a, { draws = 200_000, seed = 20261220 } = {}) {
  const [lo, hi] = a.shared.peer_age_days;
  const inAge = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi);
  const poolOf = (group) => inAge.filter(PEER_GROUPS[group]).map((r) => r.first_downloads ?? r.total).sort((x, y) => x - y);
  const pointsOf = (pool) => {
    const at = (p) => pool[Math.min(pool.length - 1, Math.floor(pool.length * p))] ?? 0;
    return { p25: at(0.25), p50: at(0.5), p75: at(0.75), p90: at(0.9), max: pool.at(-1) ?? 0 };
  };
  const group = a.shared.peer_group ?? 'all';
  const pool = poolOf(group);
  const points = pointsOf(pool);
  const levels = Object.keys(a.shared.downloads_per_payer);
  const keep = 1 - a.shared.commission;
  const products = Object.fromEntries(Object.entries(a.products).map(([key, prod]) => [key, {
    price_annual_usd: prod.price_annual_usd,
    year1_usd: Object.fromEntries(levels.map((l) => [l, Object.fromEntries(Object.entries(points).map(([q, d]) => [q, round((d / a.shared.downloads_per_payer[l]) * prod.price_annual_usd * keep)]))])),
  }]));
  const portfolios = {};
  for (const [name, keys] of Object.entries(a.portfolios)) {
    const rand = mulberry32(seed);
    const base = new Float64Array(draws); // ダウンロード × 年額 × 取り分(有料の割合を掛ける前)
    for (let i = 0; i < draws; i += 1) {
      for (const k of keys) base[i] += (pool[Math.floor(rand() * pool.length)] ?? 0) * a.products[k].price_annual_usd * keep;
    }
    base.sort();
    portfolios[name] = Object.fromEntries(levels.map((l) => {
      const per = a.shared.downloads_per_payer[l];
      const q = (p) => round(base[Math.min(draws - 1, Math.floor(draws * p))] / per);
      const chance = (x) => { let n = 0; for (let i = draws - 1; i >= 0 && base[i] / per >= x; i -= 1) n += 1; return round(n / draws, 3); };
      return [l, {
        year1_usd: { p10: q(0.1), p25: q(0.25), p50: q(0.5), p75: q(0.75), p90: q(0.9), p95: q(0.95), p99: q(0.99) },
        chance_year1_at_least: Object.fromEntries(a.shared.milestones_usd.map((x) => [`usd_${x}`, chance(x)])),
      }];
    }));
  }
  return {
    method: '有料プラグインの実測値(更新による再ダウンロードを引いたダウンロード数)と仮定(有料1人あたりのダウンロード数、価格)からの計算。実績ではない。',
    peer_age_days: a.shared.peer_age_days, peer_group: group, peers: pool.length, peer_first_downloads: points,
    other_peer_groups: Object.fromEntries(Object.keys(PEER_GROUPS).filter((g) => g !== group).map((g) => { const p = poolOf(g); return [g, { peers: p.length, peer_first_downloads: pointsOf(p) }]; })),
    draws, seed, products, portfolios,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
  const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
  const write = (f, d) => fs.writeFileSync(f, `${JSON.stringify(d, null, 1)}\n`);
  const details = arg('raw') ? null : read(arg('details'));
  let slim = details?.plugins;
  if (arg('raw')) {
    const cat = read(path.join(arg('raw'), 'catalog.json'));
    const paid = read(path.join(arg('raw'), 'paid.json'));
    const now = new Date(paid.fetched_at);
    const featFile = path.join(arg('raw'), 'features.json');
    const modelOf = new Map([...cat.rows.map((r) => [r.name, r.model]), ...paid.rows.map((r) => [r.name, r.model])]);
    slim = slimPaid(paid.rows, now, fs.existsSync(featFile) ? fileTypeIndex(read(featFile).features, modelOf) : new Map());
    if (arg('details')) { // 1本を1行に(差分を読みやすく、ファイルを小さく)
      const headLine = JSON.stringify({ source: 'JetBrains Marketplace の公開 API(ops/jetbrains-scan.mjs)。名前と売り手は除いてある。', fetched_at: paid.fetched_at }).slice(0, -1);
      fs.writeFileSync(arg('details'), `${headLine},"plugins":[\n${slim.map((r) => JSON.stringify(r)).join(',\n')}\n]}\n`);
    }
    if (arg('out')) {
      const commission = 0.15;
      const c = slim.filter((r) => r.paid && r.age_days >= 91 && r.age_days <= 365);
      const ceil = c.map((r) => ceilingPerMonth(r, commission)).filter((x) => x != null);
      const free = cat.rows.filter((r) => r.model === 'FREE');
      const bucket = (r) => { const d = ageDays(r.updated ?? '2000-01-01', now); return d <= 183 ? 'within_6_months' : d <= 365 ? '6_to_12_months' : d <= 730 ? '1_to_2_years' : d <= 1460 ? '2_to_4_years' : 'over_4_years'; };
      const count = (rows) => rows.reduce((o, r) => { o[bucket(r)] = (o[bucket(r)] ?? 0) + 1; return o; }, {});
      const named = (r) => { const f = updatingBase(r, now); return { name: r.name, created: r.created, total: r.value, releases: r.releases.length, ...usage(r, now), updating_base: f?.base ?? null, new_per_day: f?.per_day ?? null, personal_annual: r.personal_annual, personal_monthly: r.personal_monthly, tags: r.tags }; };
      const firstMonth = slim.filter((r) => r.paid && r.age_days <= 30).map((r) => r.total);
      write(arg('out'), {
        source: 'JetBrains Marketplace の公開 API(認証なし)', fetched_at: paid.fetched_at,
        catalog: { rows: cat.rows.length, note: '検索 API が返す上限の1万本(ダウンロード数の多い順)', min_downloads: Math.min(...cat.rows.map((r) => r.downloads)), by_model: cat.rows.reduce((o, r) => { o[r.model] = (o[r.model] ?? 0) + 1; return o; }, {}), free_by_jetbrains: free.filter((r) => /^JetBrains/i.test(r.vendor ?? '')).length, free_by_last_update: count(free), free_100k_downloads_by_last_update: count(free.filter((r) => r.downloads >= 100000)) },
        prices_usd: priceStats(slim),
        cohorts_paid: cohortTable(slim),
        floor_first_30_days: { note: '公開30日以内の有料プラグインの累計ダウンロード数。内容に関係なく付く回数の目安。', ...dist(firstMonth) },
        floor_per_release: { note: '有料プラグインの版ごとのダウンロード数(公開から30日を過ぎた版)。下の端は、使われていないプラグインでも版を出すたびに付く回数の目安。', ...releaseFloor(paid.rows, now) },
        retention_91_365: retention(slim, [91, 365]),
        retention_366_730: retention(slim, [366, 730]),
        file_type_91_365: fileTypeComparison(slim, [91, 365]),
        ceiling_per_month_91_365: { note: '公開91〜365日の有料プラグインについて、active の全員が年額の個人向け価格を払っていたとした場合の月あたりの取り分(手数料15%を引いた後)。実際はこれより少ない。', ...dist(ceil), at_least: Object.fromEntries([20, 100, 500, 1000].map((t) => [t, ceil.filter((x) => x >= t).length])) },
        top_paid_91_365_by_active: paid.rows.filter((r) => r.paid && ageDays(r.created, now) >= 91 && ageDays(r.created, now) <= 365).sort((x, y) => usage(y, now).active - usage(x, now).active).slice(0, 25).map(named),
        niches: arg('niches') ? nicheTable(cat.rows, paid.rows, read(arg('niches')), now) : undefined,
      });
    }
  }
  if (arg('assumptions') && arg('forecast')) write(arg('forecast'), forecast(slim, read(arg('assumptions'))));
}
