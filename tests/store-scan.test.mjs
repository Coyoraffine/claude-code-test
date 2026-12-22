import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ageDays, cohortStats, topOfCohort, monotoneCreated, monthlyCounts, sellerOf, sellerStats, tagStats, getOr, scan } from '../ops/store-scan.mjs';

const now = new Date('2026-12-20T12:00:00Z');
const row = (created, value, id = `x-${created}-${value}`) => ({ id, created, value });

test('ageDays: 公開日からの日数を数える', () => {
  assert.equal(ageDays('2026-12-20', now), 0);
  assert.equal(ageDays('2026-11-20', now), 30);
  assert.equal(ageDays('2025-12-20T09:00:00Z', now), 365);
});

test('cohortStats: 公開からの日数で分け、しきい値以上の本数を数える', () => {
  const rows = [
    row('2026-12-10', 5),                                   // 10日
    row('2026-11-01', 0), row('2026-10-15', 40),            // 49日、66日
    row('2026-08-01', 0), row('2026-06-01', 0), row('2026-04-01', 10), row('2026-02-01', 1200), // 91〜365日
    row('2025-01-01', 99999),                               // 対象外
  ];
  const c = cohortStats(rows, now, [10, 1000]);
  assert.deepEqual([c['0-30'].n, c['31-90'].n, c['91-365'].n], [1, 2, 4]);
  assert.deepEqual(c['31-90'].at_least, { 10: 1, 1000: 0 });
  assert.deepEqual(c['91-365'].at_least, { 10: 2, 1000: 1 });
  assert.deepEqual([c['91-365'].p50, c['91-365'].max], [10, 1200]);
  assert.equal(cohortStats([], now, [10])['91-365'].max, 0);
});

test('topOfCohort: 公開91〜365日の中で値の大きい順', () => {
  const rows = [row('2026-12-10', 9000, 'new'), row('2026-06-01', 3, 'a'), row('2026-04-01', 50, 'b'), row('2025-01-01', 99999, 'old')];
  assert.deepEqual(topOfCohort(rows, now, 5), [{ id: 'b', created: '2026-04-01', value: 50 }, { id: 'a', created: '2026-06-01', value: 3 }]);
});

test('monotoneCreated: 番号が後のものより新しい日付は、後のものの日付まで引き下げる', () => {
  const rows = [
    { seq: 10, created: '2026-07-01' }, // 古い版が消えていて日付が新しく出ている
    { seq: 20, created: '2024-03-01' },
    { seq: 30, created: '2026-05-01' }, // 同上
    { seq: 40, created: '2026-02-01' },
    { seq: 50, created: '2026-06-01' },
  ];
  assert.deepEqual(monotoneCreated(rows).map((r) => [r.seq, r.created]), [
    [50, '2026-06-01'], [40, '2026-02-01'], [30, '2026-02-01'], [20, '2024-03-01'], [10, '2024-03-01'],
  ]);
  assert.deepEqual(monotoneCreated([]), []);
});

test('monthlyCounts: 公開月ごとの本数を月の順に返す', () => {
  assert.deepEqual(monthlyCounts([row('2026-11-03', 1), row('2026-02-01', 1), row('2026-11-30', 1)]), { '2026-02': 1, '2026-11': 2 });
});

test('sellerOf: 売り手の番号・区分・国・分類だけを取り出し、名前や連絡先は持たない', () => {
  const detail = { vendor: { id: 7, type: 'Organization', isTrader: true, countryCode: 'JP', name: 'n', email: 'e', details: { address: 'a', phone: 'p' } }, tags: [{ id: 1, name: 'Theme' }] };
  assert.deepEqual(sellerOf(detail), { vendor: 7, vendor_type: 'Organization', trader: true, country: 'JP', tags: ['Theme'] });
  assert.deepEqual(sellerOf(null), { vendor: null, vendor_type: null, trader: false, country: null, tags: [] });
});

test('sellerStats: 売り手ごとの本数の偏りを数える', () => {
  const mk = (vendor, country, trader = true) => ({ vendor, country, trader, vendor_type: 'Organization' });
  const rows = [...Array.from({ length: 5 }, () => mk(1, 'CN')), mk(2, 'JP'), mk(2, 'JP'), mk(3, 'JP', false), { vendor: null }];
  const s = sellerStats(rows);
  assert.deepEqual([s.listings, s.sellers, s.sellers_with_one_listing, s.max_listings_by_one_seller], [8, 3, 1, 5]);
  assert.deepEqual(s.sellers_with_at_least, { 2: 2, 5: 1, 10: 0 });
  assert.deepEqual(s.listings_from_sellers_with_at_least, { 2: 7, 5: 5, 10: 0 });
  assert.deepEqual([s.listings_from_top10_sellers, s.trader_sellers], [8, 2]);
  assert.deepEqual(s.sellers_by_country_top, { JP: 2, CN: 1 });
});

test('tagStats: 公開91〜365日だけを、本数の多い分類から返す', () => {
  const rows = [
    { created: '2026-06-01', value: 100, tags: ['A', 'B'] },
    { created: '2026-05-01', value: 300, tags: ['A'] },
    { created: '2026-04-01', value: 200, tags: ['A'] },
    { created: '2026-12-10', value: 9999, tags: ['A', 'B'] }, // 新しすぎるので数えない
  ];
  assert.deepEqual(tagStats(rows, now, 2), [{ tag: 'A', n: 3, p50: 200, p90: 300 }]);
  assert.deepEqual(tagStats(rows, now, 1).map((t) => t.tag), ['A', 'B']);
});

test('getOr: 取得の失敗を黙って捨てず、理由を残す(404 は「ない」という答えなので数えない)', async () => {
  const failures = [];
  const failing = (msg) => async (url) => { throw new Error(`${url}: ${msg}`); };
  assert.deepEqual(await getOr('u1', [], failures, async () => [1]), [1]);
  assert.deepEqual(await getOr('u2', [], failures, failing('HTTP 404')), []);
  assert.deepEqual(failures, []);
  assert.equal(await getOr('u3', null, failures, failing('HTTP 503')), null);
  assert.deepEqual(failures, ['u3: HTTP 503']);
});

test('scan --from-raw: 公開からの日数を、集計した時刻ではなく取得した時刻で数える', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'raw-'));
  try {
    const rows = [{ id: 'a', created: '2026-05-15', value: 10 }, { id: 'b', created: '2026-01-10', value: 200 }];
    fs.writeFileSync(path.join(dir, 'wp.json'), JSON.stringify({ fetched_at: '2026-06-01T00:00:00.000Z', failures: ['x: HTTP 503'], total: 2, rows }));
    const out = await scan({ only: ['wp'], fromRaw: dir, now });
    const { cohorts, fetched_at, fetch_failures } = out.stores.wp;
    assert.deepEqual([cohorts['0-30'].n, cohorts['31-90'].n, cohorts['91-365'].n], [1, 0, 1]); // 12月に数えると 0 / 0 / 2 になる
    assert.deepEqual([fetched_at, fetch_failures], ['2026-06-01T00:00:00.000Z', 1]);
    fs.writeFileSync(path.join(dir, 'wp.json'), JSON.stringify({ total: 2, rows }));
    await assert.rejects(scan({ only: ['wp'], fromRaw: dir, now }), /fetched_at/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
