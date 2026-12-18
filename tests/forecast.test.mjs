import test from 'node:test';
import assert from 'node:assert/strict';
import { netPerPaidRun, netPerRun, realRuns, forecastProduct, simulate, forecast } from '../ops/forecast.mjs';

const shared = { paid_share: { low: 0.1, mid: 0.5, high: 1 }, test_runs_per_month: 30, payout_min_usd: 20 };
const price = { start_usd: 0.005, event_usd: 0.001, events_per_run: { low: 5, mid: 20, high: 100 }, cost_per_run_usd: 0.001 };
const stats = (early, late) => ({
  peers: { '31-90': early.map((r) => [1, r]), '91-365': late.map((r) => [1, r]) },
  leaders: [
    { slug: 'a/free', model: 'FREE', u30: 99, runs30: 999, start_usd: 0, event: null, event_usd: null, age_days: 100 },
    { slug: 'a/top', model: 'PAY_PER_EVENT', u30: 50, runs30: 1030, start_usd: 0.01, event: 'x', event_usd: 0.002, age_days: 200 },
  ],
});
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('netPerPaidRun: 課金額の8割から実行コストを引く', () => {
  close(netPerPaidRun(price, 20), (0.005 + 20 * 0.001) * 0.8 - 0.001);
  close(netPerRun(price, shared).mid, 0.5 * 0.019);
  close(netPerRun(price, shared).low, 0.1 * ((0.005 + 5 * 0.001) * 0.8 - 0.001));
});

test('realRuns: 自動テストの分を引き、負にはしない', () => {
  assert.equal(realRuns(29, shared), 0);
  assert.equal(realRuns(130, shared), 100);
});

test('forecastProduct: 競合の分位ごとに1年目の額を出す', () => {
  // 自動テスト分を引いた後: 早期 [0,0,0,70], 後期 [0,0,170,970]
  const f = forecastProduct(stats([29, 10, 30, 100], [29, 5, 200, 1000]), price, shared);
  assert.equal(f.inputs.peers_with_no_real_runs_91_365, 2);
  assert.deepEqual([f.scenarios.median.runs_month_1_3, f.scenarios.median.runs_month_4_12], [0, 170]);
  assert.equal(f.scenarios.median.year1_usd.mid, Math.round(9 * 170 * 0.5 * 0.019 * 100) / 100);
  assert.deepEqual([f.scenarios.best.runs_month_1_3, f.scenarios.best.runs_month_4_12], [70, 970]);
  assert.ok(f.scenarios.best.year1_usd.low < f.scenarios.best.year1_usd.mid && f.scenarios.best.year1_usd.mid < f.scenarios.best.year1_usd.high);
  // $20 ÷ (12か月 × 0.0095) = 175.4 → 月176回
  assert.deepEqual(f.payout, { runs_needed_per_month: 176, peers_at_or_above: 1, peers: 4 });
  assert.deepEqual(f.leaders.map((l) => l.slug), ['a/top']);
  assert.equal(f.leaders[0].monthly_usd.mid, Math.round(1000 * 0.5 * ((0.01 + 20 * 0.002) * 0.8 - 0.001) * 100) / 100);
});

test('simulate: 種が同じなら同じ結果で、確率は0〜1に収まる', () => {
  const details = { products: { a: stats([29, 10, 30, 100], [29, 5, 200, 1000]), b: stats([0], [0]) } };
  const assumptions = { shared, products: { a: price, b: price } };
  const one = simulate(details, assumptions, ['a', 'b'], { draws: 4000, seed: 7 });
  assert.deepEqual(one, simulate(details, assumptions, ['a', 'b'], { draws: 4000, seed: 7 }));
  const c = one.mid.chance_year1_at_least.usd_20;
  // 4本のうち最上位(年 $87)だけが $20 を超える → およそ 25%
  assert.ok(c > 0.2 && c < 0.3, String(c));
  assert.ok(one.low.year1_usd.p99 <= one.mid.year1_usd.p99 && one.mid.year1_usd.p99 <= one.high.year1_usd.p99);
  assert.equal(simulate(details, assumptions, ['b'], { draws: 100, seed: 1 }).high.chance_year1_at_least.usd_20, 0);
});

test('forecast: 仮定にある商品が実測値にないときは止まる', () => {
  assert.throws(() => forecast({ products: {} }, { shared, products: { a: price } }), /details に a がありません/);
});
