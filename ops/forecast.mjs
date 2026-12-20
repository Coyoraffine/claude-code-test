#!/usr/bin/env node
// 競合の実測値(ops/market-scan.mjs --only products の出力)と、明示した仮定から、金額の予測を計算する。
// 使い方: node ops/forecast.mjs --details <niche-details.json> --assumptions <assumptions.json>
// 出力は予測であり実績ではない。実測できない値はすべて assumptions.json に仮定として書く。
//
// 考え方: 「自分のツールが、同じ分野で同じ期間たった競合のどれか1本と同じだけ使われたら、いくら残るか」。
//   月の取り分 = (競合の月間実行回数 − 自動テスト分) × 有料プランの割合 × (1回の課金額 × 0.8 − 実行コスト)
//   1〜3か月目は公開31〜90日の競合、4〜12か月目は公開91〜365日の競合の分布を使う。
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const LEVELS = ['low', 'mid', 'high'];
const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const pick = (sortedAsc, p) => (sortedAsc.length ? sortedAsc[Math.min(sortedAsc.length - 1, Math.floor(sortedAsc.length * p))] : 0);
const asc = (v) => [...v].sort((a, b) => a - b);

/** 有料の利用者の実行1回から残る額(手数料20%と実行コストを引いた後)。 */
export function netPerPaidRun({ start_usd, event_usd, cost_per_run_usd }, eventsPerRun) {
  return (start_usd + eventsPerRun * event_usd) * 0.8 - cost_per_run_usd;
}

/** 実行1回あたりの期待取り分(有料プランの割合を掛けた後)。low / mid / high の仮定ごと。 */
export function netPerRun(a, shared) {
  return Object.fromEntries(LEVELS.map((l) => [l, shared.paid_share[l] * netPerPaidRun(a, a.events_per_run[l])]));
}

/** 月間実行回数から、毎日の自動テストの分を引く。 */
export const realRuns = (runs30, shared) => Math.max(0, runs30 - shared.test_runs_per_month);

/** 分位 p の位置の競合と同じだけ使われたときの、1年目の実行回数(公開後の月ごとの合計)。 */
function yearRuns(early, late, p) {
  return 3 * pick(early, p) + 9 * pick(late, p);
}

function cohortRuns(stats, shared) {
  return {
    early: asc(stats.peers['31-90'].map(([, r]) => realRuns(r, shared))),
    late: asc(stats.peers['91-365'].map(([, r]) => realRuns(r, shared))),
  };
}

export function forecastProduct(stats, a, shared) {
  const { early, late } = cohortRuns(stats, shared);
  const per = netPerRun(a, shared);
  const usd = (runs) => Object.fromEntries(LEVELS.map((l) => [l, round(runs * per[l])]));
  const scenario = (p) => ({
    runs_month_1_3: pick(early, p),
    runs_month_4_12: pick(late, p),
    monthly_usd_month_4_12: usd(pick(late, p)),
    year1_usd: usd(yearRuns(early, late, p)),
  });
  const runsForPayout = Math.ceil(shared.payout_min_usd / (12 * per.mid));
  const leaders = stats.leaders.filter((l) => l.model === 'PAY_PER_EVENT' && l.event_usd != null).slice(0, 3).map((l) => {
    const own = { start_usd: l.start_usd, event_usd: l.event_usd, cost_per_run_usd: a.cost_per_run_usd };
    return {
      slug: l.slug, age_days: l.age_days, users: l.u30, runs30: l.runs30, start_usd: l.start_usd, event_usd: l.event_usd,
      monthly_usd: Object.fromEntries(LEVELS.map((lv) => [lv, round(realRuns(l.runs30, shared) * shared.paid_share[lv] * netPerPaidRun(own, a.events_per_run[lv]))])),
    };
  });
  return {
    inputs: {
      peers_31_90: early.length, peers_91_365: late.length,
      peers_with_no_real_runs_91_365: late.filter((r) => r === 0).length,
      net_per_paid_run_usd: Object.fromEntries(LEVELS.map((l) => [l, round(netPerPaidRun(a, a.events_per_run[l]), 4)])),
      net_per_run_usd: Object.fromEntries(LEVELS.map((l) => [l, round(per[l], 4)])),
    },
    scenarios: { median: scenario(0.5), top25: scenario(0.75), top10: scenario(0.9), top5: scenario(0.95), best: scenario(1) },
    payout: {
      runs_needed_per_month: runsForPayout,
      peers_at_or_above: late.filter((r) => r >= runsForPayout).length,
      peers: late.length,
    },
    leaders,
  };
}

/** 種を固定した乱数(結果を再現できるようにする)。 */
export function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 商品ごとに「競合の中のどの位置になるか」を独立に無作為で決め、1年目の合計額の分布を出す。
 * 1本の商品は、1〜3か月目と4〜12か月目で同じ位置にいるものとする。
 */
export function simulate(details, assumptions, keys, { draws = 200_000, seed = 20261218 } = {}) {
  const shared = assumptions.shared;
  const items = keys.map((k) => ({ ...cohortRuns(details.products[k], shared), per: netPerRun(assumptions.products[k], shared) }));
  const rand = mulberry32(seed);
  const totals = Object.fromEntries(LEVELS.map((l) => [l, new Float64Array(draws)]));
  for (let i = 0; i < draws; i += 1) {
    for (const it of items) {
      const runs = yearRuns(it.early, it.late, rand());
      for (const l of LEVELS) totals[l][i] += runs * it.per[l];
    }
  }
  return Object.fromEntries(LEVELS.map((l) => {
    const t = totals[l].sort();
    const share = (x) => round(t.filter((v) => v >= x).length / draws, 3);
    return [l, {
      year1_usd: { p50: round(pick(t, 0.5)), p75: round(pick(t, 0.75)), p90: round(pick(t, 0.9)), p95: round(pick(t, 0.95)), p99: round(pick(t, 0.99)) },
      chance_year1_at_least: { usd_1: share(1), [`usd_${shared.payout_min_usd}`]: share(shared.payout_min_usd), usd_100: share(100), usd_1000: share(1000) },
    }];
  }));
}

export function forecast(details, assumptions, opts) {
  const out = { basis: details.fetched_at, note: '予測であり実績ではない。仮定は assumptions に記載。', products: {}, portfolio: {} };
  for (const [key, a] of Object.entries(assumptions.products)) {
    if (!details.products[key]) throw new Error(`details に ${key} がありません`);
    out.products[key] = forecastProduct(details.products[key], a, assumptions.shared);
  }
  for (const [name, keys] of Object.entries(assumptions.portfolios ?? {})) {
    out.portfolio[name] = { products: keys, ...simulate(details, assumptions, keys, opts) };
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
  if (!arg('details') || !arg('assumptions')) { console.error('usage: node ops/forecast.mjs --details <niche-details.json> --assumptions <assumptions.json> [--out <file>]'); process.exit(1); }
  const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
  const text = `${JSON.stringify(forecast(read(arg('details')), read(arg('assumptions'))), null, 1)}\n`;
  if (arg('out')) fs.writeFileSync(arg('out'), text); else process.stdout.write(text);
}
