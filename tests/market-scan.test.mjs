import test from 'node:test';
import assert from 'node:assert/strict';
import { slimItem, matchItems, summarizeNiche, distribution, recentEntrants } from '../ops/market-scan.mjs';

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
