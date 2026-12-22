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
 * active は recent、なければ latest。試用中の環境と自動の取得を含む一方、更新していない環境は入らない。
 * そのため、有料の利用者数の上限でも下限でもない。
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
 * base は版が出るたびに付く回数。更新してくる環境のほか、試用中の環境と自動の取得を含む。自動更新は利用者が
 * 自分で有効にする設定なので、使い続けていても更新していない環境は入らない(利用者数の上限ではない)。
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
 * 拡張子の照会結果(ops/jetbrains-gaps.mjs の features)から、プラグイン名 → { listed, uncontested } を作る。
 * listed は推奨の API に載っていること。載っていないプラグインにも、ファイル形式に対応するものはある(公開から日が浅い、審査を通っていないなど)。
 * uncontested は、載っている形式の半分以上に、無料(または同梱)の対応が1本もないこと。1つでもあれば数える方式だと、
 * 主な拡張子に無料の対応があるもの(`.ex` に対する `.heex` など)まで「無料の対応がない」に入ってしまう。
 */
export function fileTypeIndex(features, modelOf) {
  const tally = new Map();
  for (const list of Object.values(features ?? {})) {
    for (const f of list ?? []) {
      const free = list.some((o) => o.pluginName !== f.pluginName && (o.bundled || (modelOf.get(o.pluginName) ?? 'FREE') === 'FREE'));
      const t = tally.get(f.pluginName) ?? { formats: 0, open: 0 };
      t.formats += 1;
      if (!free) t.open += 1;
      tally.set(f.pluginName, t);
    }
  }
  return new Map([...tally].map(([name, t]) => [name, { listed: true, uncontested: t.open * 2 >= t.formats }]));
}

/**
 * 累計ダウンロード数から、新しい導入ではない回数を引いた目安。
 *   - 2つ目以降の版: 版を出すたびに付く回数(base)。推定できないとき、または floor より小さいときは floor を使う。
 *   - 最初の版: 中身に関係なく付く回数(floor。releaseFloor の下の端)。
 */
export function netDownloads(total, releases, base, floor = 0) {
  if (!releases) return Math.max(0, total);
  return Math.max(0, Math.round(total - Math.max(base ?? 0, floor) * (releases - 1) - floor));
}

/** 版ごとのダウンロード数の分布(公開から minAgeDays 日を過ぎた版だけ)。下の端が「内容に関係なく付く回数」の目安。 */
export function releaseFloor(rows, now, minAgeDays = 30) {
  const v = rows.filter((r) => r.paid).flatMap((r) => (r.releases ?? []).filter((x) => ageDays(x.date, now) > minAgeDays).map((x) => x.downloads));
  return { releases: v.length, p05: quantile(v, 0.05), p10: quantile(v, 0.1), p25: quantile(v, 0.25), p50: quantile(v, 0.5) };
}

/** 売り手が自分で付けた分類が「プログラミング言語」。推奨に載ったか、売れたかに関係なく決まるので、比較対象を結果で選ばずに済む。 */
const isLanguage = (r) => (r.tags ?? []).includes('Programming Language');

/** 予測と集計に使う項目だけを残す(名前と売り手は持たない)。floor は版を1つ出すと中身に関係なく付く回数。 */
export function slimPaid(rows, now, fileTypes = new Map(), floor = 0) {
  return rows.map((r) => {
    const fit = updatingBase(r, now);
    const ft = fileTypes.get(r.name);
    return {
      created: r.created, age_days: ageDays(r.created, now), paid: r.paid === true, total: r.value, releases: (r.releases ?? []).length,
      ...usage(r, now), updating_base: fit?.base ?? null, new_per_day: fit?.per_day ?? null,
      net_downloads: netDownloads(r.value, (r.releases ?? []).length, fit?.base, floor),
      listed: ft?.listed === true, uncontested: ft?.uncontested === true, language: isLanguage(r),
      personal_annual: r.personal_annual ?? null, personal_monthly: r.personal_monthly ?? null, personal_perpetual: r.personal_perpetual ?? null,
      commercial_annual: r.commercial_annual ?? null, tags: r.tags ?? [],
    };
  });
}

/** 「版を出すたびに付く回数」が累計ダウンロードの何%か(累計 minTotal 回以上の有料プラグインだけ)。有料の割合を示す数字ではない。 */
export function retention(slim, [lo, hi], minTotal = 1000) {
  const c = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi && r.updating_base != null);
  const big = c.filter((r) => r.total >= minTotal);
  return {
    fitted: c.length, updating_base: dist(c.map((r) => r.updating_base)),
    with_min_total: { min_total: minTotal, n: big.length, updating_base: dist(big.map((r) => r.updating_base)), percent_of_total: dist(big.map((r) => round((100 * r.updating_base) / r.total))), new_per_day: dist(big.map((r) => r.new_per_day)) },
  };
}

/** 公開91〜365日の有料プラグインを、推奨の API に載っているか、言語サポートかどうかで分けて比べる。 */
export function listingComparison(slim, [lo, hi]) {
  const c = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi);
  const one = (f) => { const rows = c.filter(f); return { n: rows.length, total: dist(rows.map((r) => r.total)), net_downloads: dist(rows.map((r) => r.net_downloads)), age_days_p50: quantile(rows.map((r) => r.age_days), 0.5) }; };
  return {
    all: one(() => true), listed: one((r) => r.listed), listed_uncontested: one((r) => r.listed && r.uncontested), listed_contested: one((r) => r.listed && !r.uncontested),
    not_listed: one((r) => !r.listed), language: one((r) => r.language), language_listed: one((r) => r.language && r.listed), language_not_listed: one((r) => r.language && !r.listed),
  };
}

/** 公開からの日数ごとに、推奨の API に載っている本数を数える(有料だけ)。載るまでの時間の目安。 */
export function listingByAge(slim, bands = [[0, 30], [31, 60], [61, 90], [91, 120], [121, 365]]) {
  const count = (rows) => ({ n: rows.length, listed: rows.filter((r) => r.listed).length });
  return bands.map(([lo, hi]) => {
    const c = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi);
    return { age_days: [lo, hi], all: count(c), language: count(c.filter((r) => r.language)) };
  });
}

export function priceStats(slim) {
  const of = (rows, k) => dist(rows.map((r) => r[k]).filter((x) => x != null));
  const subscription = (r) => r.personal_annual != null || r.personal_monthly != null || r.commercial_annual != null;
  const one = (rows) => ({
    n: rows.length, personal_annual: of(rows, 'personal_annual'), personal_monthly: of(rows, 'personal_monthly'), commercial_annual: of(rows, 'commercial_annual'), personal_perpetual: of(rows, 'personal_perpetual'),
    subscription: rows.filter(subscription).length, perpetual: rows.filter((r) => r.personal_perpetual != null).length,
    no_public_price: rows.filter((r) => !subscription(r) && r.personal_perpetual == null).length,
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

/** 年額の個人向け価格で、active の全員が払っていたとした場合の月あたりの取り分(規模の目安。active は利用者数の上限ではない)。 */
export const ceilingPerMonth = (r, commission) => (r.personal_annual == null ? null : round((r.active * r.personal_annual * (1 - commission)) / 12));

/**
 * 比較対象の選び方。どれを選ぶかで結果が大きく変わるので、予測はすべての選び方について出す。
 *   all: 有料すべて(A案の予測と同じく、うまくいかなかったものも全部入る)
 *   language: 言語サポートとして出されたもの(推奨に載ったかどうかを問わない)
 *   uncontested: 推奨に載り、無料の対応がない形式を取ったもの(載ったものだけを選んでいるので、上に偏る)
 */
export const PEER_GROUPS = { all: () => true, language: (r) => r.language, uncontested: (r) => r.listed && r.uncontested };

/** 平均 lambda の購入件数(ポアソン分布)。件数は整数で、少ないときほど偶然に左右される。大きい値は正規分布で近似する。 */
export function poisson(lambda, rand) {
  if (!(lambda > 0)) return 0;
  if (lambda > 60) {
    const z = Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
    return Math.max(0, Math.round(lambda + Math.sqrt(lambda) * z));
  }
  const limit = Math.exp(-lambda);
  let k = 0;
  for (let p = rand(); p > limit; p *= rand()) k += 1;
  return k;
}

/**
 * 予測。「自分のプラグインが、比較対象(peer_age_days の有料プラグインのうち PEER_GROUPS に当たるもの)の
 * どれか1本と同じだけダウンロードされ、そのうち一定の割合が買ったら」を計算する。
 * 1年目の取り分 = 購入件数(平均が ダウンロード ÷ 1件あたりのダウンロード数 のポアソン分布) × 年額 × (1 − 手数料)。
 * 年額の購入は1年目に1回だけ支払われる。ダウンロードは net_downloads(新しい導入ではない回数を引いたもの)。
 * 比較対象は公開から1年たっていないので、日数で1年に引き延ばした場合(annualized)の中央値も添える。
 */
export function forecast(slim, a, { draws = 100_000, seed = 20261220 } = {}) {
  const [lo, hi] = a.shared.peer_age_days;
  const inAge = slim.filter((r) => r.paid && r.age_days >= lo && r.age_days <= hi);
  const levels = Object.keys(a.shared.downloads_per_payer);
  const keep = 1 - a.shared.commission;
  const simulate = (pool, keys) => {
    const rand = mulberry32(seed);
    const totals = Object.fromEntries(levels.map((l) => [l, new Float64Array(draws)]));
    for (let i = 0; i < draws; i += 1) {
      for (const k of keys) {
        const d = pool[Math.floor(rand() * pool.length)] ?? 0;
        for (const l of levels) totals[l][i] += poisson(d / a.shared.downloads_per_payer[l], rand) * a.products[k].price_annual_usd * keep;
      }
    }
    return Object.fromEntries(levels.map((l) => [l, totals[l].sort()]));
  };
  const groups = Object.fromEntries(Object.entries(PEER_GROUPS).map(([name, belongs]) => {
    const peers = inAge.filter(belongs).sort((x, y) => x.net_downloads - y.net_downloads);
    const pool = peers.map((r) => r.net_downloads);
    const yearly = peers.map((r) => (r.net_downloads * 365) / r.age_days);
    const at = (p) => pool[Math.min(pool.length - 1, Math.floor(pool.length * p))] ?? 0;
    const portfolios = Object.fromEntries(Object.entries(a.portfolios).map(([key, products]) => {
      const now = simulate(pool, products);
      const full = simulate(yearly, products);
      return [key, Object.fromEntries(levels.map((l) => {
        const t = now[l];
        const q = (v, p) => round(v[Math.min(draws - 1, Math.floor(draws * p))]);
        const share = (n) => round(n / draws, 3);
        return [l, {
          year1_usd: { p10: q(t, 0.1), p25: q(t, 0.25), p50: q(t, 0.5), p75: q(t, 0.75), p90: q(t, 0.9) },
          year1_usd_annualized_p50: q(full[l], 0.5),
          share_no_sales: share(t.findIndex((x) => x > 0) < 0 ? draws : t.findIndex((x) => x > 0)),
          share_year1_at_least: Object.fromEntries(a.shared.milestones_usd.map((x) => { const i = t.findIndex((v) => v >= x); return [`usd_${x}`, share(i < 0 ? 0 : draws - i)]; })),
        }];
      }))];
    }));
    return [name, {
      peers: pool.length, age_days_p50: quantile(peers.map((r) => r.age_days), 0.5),
      net_downloads: { p10: at(0.1), p25: at(0.25), p50: at(0.5), p75: at(0.75), p90: at(0.9), max: pool.at(-1) ?? 0 }, portfolios,
    }];
  }));
  return {
    method: '有料プラグインの実測値(新しい導入ではない回数を引いたダウンロード数)と仮定(購入1件あたりのダウンロード数、価格)からの計算。実績ではない。share_ は計算上の割合で、確率ではない。',
    peer_age_days: a.shared.peer_age_days, draws, seed, peer_groups: groups,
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
    const floor = releaseFloor(paid.rows, now).p05;
    slim = slimPaid(paid.rows, now, fs.existsSync(featFile) ? fileTypeIndex(read(featFile).features, modelOf) : new Map(), floor);
    if (arg('details')) { // 1本を1行に(差分を読みやすく、ファイルを小さく)
      const headLine = JSON.stringify({ source: 'JetBrains Marketplace の公開 API(ops/jetbrains-scan.mjs)。名前と売り手は除いてある。', fetched_at: paid.fetched_at, note: paid.note, floor_per_release: floor }).slice(0, -1);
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
        source: 'JetBrains Marketplace の公開 API(認証なし)', fetched_at: paid.fetched_at, note: paid.note, fetch_failures: { catalog: cat.failures?.length ?? null, paid: paid.failures?.length ?? null },
        catalog: { rows: cat.rows.length, note: '検索 API が返す上限の1万本(ダウンロード数の多い順)', min_downloads: Math.min(...cat.rows.map((r) => r.downloads)), by_model: cat.rows.reduce((o, r) => { o[r.model] = (o[r.model] ?? 0) + 1; return o; }, {}), free_by_jetbrains: free.filter((r) => /^JetBrains/i.test(r.vendor ?? '')).length, free_by_last_update: count(free), free_100k_downloads_by_last_update: count(free.filter((r) => r.downloads >= 100000)) },
        prices_usd: priceStats(slim),
        cohorts_paid: cohortTable(slim),
        floor_first_30_days: { note: '公開30日以内の有料プラグインの累計ダウンロード数。内容に関係なく付く回数の目安。', ...dist(firstMonth) },
        floor_per_release: { note: '有料プラグインの版ごとのダウンロード数(公開から30日を過ぎた版)。下の端は、使われていないプラグインでも版を出すたびに付く回数の目安。', ...releaseFloor(paid.rows, now) },
        retention_91_365: retention(slim, [91, 365]),
        retention_366_730: retention(slim, [366, 730]),
        listing_91_365: { note: '推奨の API に載っているかどうかの比較。載っていないものにも、ファイル形式に対応するものはある。', ...listingComparison(slim, [91, 365]) },
        listing_by_age: { note: '有料プラグインのうち、推奨の API に載っている本数。公開からの日数ごと。', bands: listingByAge(slim) },
        ceiling_per_month_91_365: { note: '公開91〜365日の有料プラグインについて、active の全員が年額の個人向け価格を払っていたとした場合の月あたりの取り分(手数料15%を引いた後)。規模の目安で、active は利用者数の上限ではない。', ...dist(ceil), at_least: Object.fromEntries([20, 100, 500, 1000].map((t) => [t, ceil.filter((x) => x >= t).length])) },
        top_paid_91_365_by_active: paid.rows.filter((r) => r.paid && ageDays(r.created, now) >= 91 && ageDays(r.created, now) <= 365).sort((x, y) => usage(y, now).active - usage(x, now).active).slice(0, 25).map(named),
        niches: arg('niches') ? nicheTable(cat.rows, paid.rows, read(arg('niches')), now) : undefined,
      });
    }
  }
  if (arg('assumptions') && arg('forecast')) write(arg('forecast'), forecast(slim, read(arg('assumptions'))));
}
