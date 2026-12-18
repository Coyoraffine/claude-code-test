import test from 'node:test';
import assert from 'node:assert/strict';
import { slimItem, matchItems, summarizeNiche, distribution, recentEntrants, makeFilter, quantile, slimDetail, nicheStats } from '../ops/market-scan.mjs';

const raw = (over = {}) => ({
  username: 'acme', name: 'pdf-tool', title: 'PDF Text Extractor', description: 'Extract text from PDF files',
  stats: { totalUsers: 50, totalUsers30Days: 20, totalUsers90Days: 40, actorReviewRating: 4.66, actorReviewCount: 3 },
  currentPricingInfo: {
    pricingModel: 'PAY_PER_EVENT',
    pricingPerEvent: { actorChargeEvents: {
      'apify-actor-start': { eventTieredPricingUsd: { FREE: { tieredEventPriceUsd: 0.00005 } } },
      'pdf-extracted': { isPrimaryEvent: true, eventTieredPricingUsd: { FREE: { tieredEventPriceUsd: 0.003 } } },
    } },
  },
  ...over,
});

test('slimItem: 主イベントの価格と利用者数を取り出す', () => {
  const s = slimItem(raw());
  assert.equal(s.slug, 'acme/pdf-tool');
  assert.deepEqual([s.u30, s.u90, s.users], [20, 40, 50]);
  assert.equal(s.event, 'pdf-extracted');
  assert.equal(s.price_usd, 0.003);
  assert.equal(s.rating, 4.7);
});

test('slimItem: 無料・統計なしでも落ちない', () => {
  const s = slimItem({ username: 'a', name: 'b', title: 'T', currentPricingInfo: { pricingModel: 'FREE' } });
  assert.deepEqual([s.u30, s.users, s.event, s.price_usd, s.rating], [0, 0, null, null, null]);
});

test('matchItems: 検索語のすべての単語を含むものだけ残す', () => {
  const items = [slimItem(raw()), slimItem(raw({ name: 'insta', title: 'Instagram Scraper', description: 'Profiles' }))];
  assert.deepEqual(matchItems('pdf extract', items).map((x) => x.slug), ['acme/pdf-tool']);
  assert.equal(matchItems('pdf ocr', items).length, 0);
});

test('summarizeNiche: 利用者の多い順に並べ、順位ごとの値を返す', () => {
  const items = [5, 300, 40, 0].map((u, i) => slimItem(raw({ name: `pdf-${i}`, stats: { totalUsers: u, totalUsers30Days: u, totalUsers90Days: u } })));
  const s = summarizeNiche('pdf', items);
  assert.deepEqual([s.matched, s.u30_sum, s.top1, s.top3, s.top10, s.ge20, s.ge100], [4, 345, 300, 5, 0, 2, 1]);
  assert.equal(s.top[0].slug, 'acme/pdf-1');
  assert.equal('desc' in s.top[0], false);
});

test('distribution: 件数のしきい値を数える', () => {
  assert.deepEqual(distribution([0, 1, 1, 5, 20, 100]), { n: 6, u30_sum: 127, top1: 100, median: 1, ge100: 1, ge20: 2, ge5: 3, le1: 3 });
  assert.equal(distribution([]).median, 0);
});

test('recentEntrants: 累計利用者のほぼ全員が直近90日に来たものだけ', () => {
  const mk = (users, u90) => ({ users, u90, u30: 0 });
  const r = recentEntrants([mk(100, 95), mk(100, 50), mk(0, 0), mk(3, 3)]);
  assert.deepEqual(r.map((x) => x.users), [100, 3]);
});

test('makeFilter: 含む語・追加の語・除く語で絞る(ハイフンは空白として扱う)', () => {
  const f = makeFilter({ include: 'domain', also: 'availab|whois', exclude: 'rating' });
  assert.equal(f('Domain Availability Checker', 'x'), true);
  assert.equal(f('Tool', 'whois-domain-lookup'), true);
  assert.equal(f('Domain Rating Checker', 'whois'), false);
  assert.equal(f('Domain Tool', 'x'), false);
  assert.equal(makeFilter({ include: 'seo audit' })('SEO', 'seo-audit'), true);
});

test('quantile: 下からの割合の位置の値を返す', () => {
  assert.equal(quantile([], 0.5), 0);
  assert.equal(quantile([5, 1, 3, 2, 4], 0.5), 3);
  assert.equal(quantile([1, 2, 3, 4], 0.75), 4);
  assert.equal(quantile([1, 2, 3, 4], 1), 4);
});

const detail = (over = {}) => ({
  username: 'acme', name: 'tool', createdAt: '2026-06-01T10:00:00.000Z',
  stats: { totalUsers30Days: 12, publicActorRunStats30Days: { TOTAL: 240 } },
  pricingInfos: [
    { pricingModel: 'FREE' },
    { pricingModel: 'PAY_PER_EVENT', pricingPerEvent: { actorChargeEvents: {
      'apify-actor-start': { isOneTimeEvent: true, eventTieredPricingUsd: { FREE: { tieredEventPriceUsd: 0.005 } } },
      'item-done': { isPrimaryEvent: true, eventPriceUsd: 0.002 },
    } } },
  ],
  ...over,
});

test('slimDetail: 最新の価格から起動料と主イベントを分けて取り出す', () => {
  assert.deepEqual(slimDetail(detail()), { slug: 'acme/tool', created: '2026-06-01', u30: 12, runs30: 240, model: 'PAY_PER_EVENT', start_usd: 0.005, event: 'item-done', event_usd: 0.002 });
  const free = slimDetail(detail({ pricingInfos: [], stats: undefined }));
  assert.deepEqual([free.u30, free.runs30, free.model, free.start_usd, free.event, free.event_usd], [0, 0, null, 0, null, null]);
});

test('nicheStats: 公開からの日数で分け、実行回数の組も返す', () => {
  const now = new Date('2026-12-18T00:00:00Z');
  const row = (created, u30, runs30) => ({ slug: `a/${created}-${u30}`, created, u30, runs30, model: 'PAY_PER_EVENT', start_usd: 0, event: 'e', event_usd: 0.001 });
  const s = nicheStats([
    row('2026-12-01', 1, 10),   // 17日
    row('2026-10-20', 1, 29),   // 59日
    row('2026-10-01', 30, 600), // 78日
    row('2026-06-01', 8, 80),   // 200日
    row('2026-03-01', 1, 29),   // 292日
    row('2025-01-01', 50, 5000), // 716日
  ], now);
  assert.equal(s.n, 6);
  assert.deepEqual([s.cohorts['0-30'].n, s.cohorts['31-90'].n, s.cohorts['91-365'].n, s.cohorts['366+'].n], [1, 2, 2, 1]);
  assert.deepEqual([s.cohorts['31-90'].max, s.cohorts['31-90'].ge5, s.cohorts['31-90'].ge20], [30, 1, 1]);
  assert.deepEqual(s.peers['31-90'], [[30, 600], [1, 29]]);
  assert.deepEqual(s.peers['91-365'], [[8, 80], [1, 29]]);
  assert.deepEqual(s.runs_when_single_user, { n: 3, p25: 10, median: 29, p75: 29 });
  assert.equal(s.runs_per_user.n, 3);
  assert.equal(s.runs_per_user.median, 20);
  assert.equal(s.leaders[0].u30, 50);
  assert.equal(s.leaders[0].age_days, 716);
});
