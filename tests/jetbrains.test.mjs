import test from 'node:test';
import assert from 'node:assert/strict';
import { pricesOf, releasesOf } from '../ops/jetbrains-scan.mjs';
import { usage, updatingBase, fileTypeIndex, slimPaid, retention, fileTypeComparison, priceStats, cohortTable, nicheTable, ceilingPerMonth, forecast, firstDownloads, releaseFloor } from '../ops/jetbrains-analyze.mjs';
import { parseLanguages, patternsOf, classify } from '../ops/jetbrains-gaps.mjs';

const now = new Date('2026-12-20T12:00:00Z');
const ms = (d) => String(new Date(`${d}T00:00:00Z`).getTime());

test('pricesOf: 個人・法人 × 月額・年額の初年度価格を数値で取り出す', () => {
  const res = { currency: { iso: 'USD' }, pluginInfo: { personal: { monthly: { firstYear: { price: '4.90' } } }, commercial: { annual: { firstYear: { price: '119.00' } } } } };
  assert.deepEqual(pricesOf(res), { currency: 'USD', personal_monthly: 4.9, personal_annual: null, commercial_monthly: null, commercial_annual: 119 });
  assert.deepEqual(pricesOf(null), { currency: null, personal_monthly: null, personal_annual: null, commercial_monthly: null, commercial_annual: null });
});

test('releasesOf: 安定版だけを公開日ごとに合算し、新しい順に返す(作者の名前は持たない)', () => {
  const ups = [
    { cdate: ms('2026-11-01'), downloads: 100, channel: '', author: { name: 'x' } },
    { cdate: ms('2026-11-01'), downloads: 20, channel: '' }, // 同じ日に出た IDE 別のビルド
    { cdate: ms('2026-12-01'), downloads: 30, channel: '' },
    { cdate: ms('2026-12-05'), downloads: 999, channel: 'eap' }, // 試験版は数えない
    { cdate: ms('2026-12-06'), downloads: 999, channel: '', hidden: true },
  ];
  assert.deepEqual(releasesOf(ups), [{ date: '2026-12-01', downloads: 30 }, { date: '2026-11-01', downloads: 120 }]);
  assert.deepEqual(releasesOf(undefined), []);
});

test('usage: 直近120日の版の最大値を使い、なければいちばん新しい版を使う', () => {
  const fresh = { releases: [{ date: '2026-12-10', downloads: 40 }, { date: '2026-10-01', downloads: 90 }, { date: '2026-01-01', downloads: 500 }] };
  assert.deepEqual(usage(fresh, now), { recent: 90, latest: 40, active: 90 });
  const stale = { releases: [{ date: '2026-03-01', downloads: 70 }, { date: '2026-01-01', downloads: 500 }] };
  assert.deepEqual(usage(stale, now), { recent: null, latest: 70, active: 70 });
  assert.deepEqual(usage({ releases: [] }, now), { recent: null, latest: 0, active: 0 });
});

const raw = [
  { name: 'A', vendor: 1, paid: true, created: '2026-04-01', value: 900, releases: [{ date: '2026-11-20', downloads: 200 }], personal_annual: 20, personal_monthly: 2, commercial_annual: 49, tags: ['Editor'] },
  { name: 'B', vendor: 2, paid: true, created: '2026-05-01', value: 300, releases: [{ date: '2026-06-01', downloads: 60 }], personal_annual: 30, personal_monthly: null, commercial_annual: null, tags: ['Theme'] },
  { name: 'C', vendor: 2, paid: true, created: '2026-11-25', value: 25, releases: [{ date: '2026-11-25', downloads: 25 }], personal_annual: null, personal_monthly: null, commercial_annual: null, tags: [] },
  { name: 'D', vendor: 3, paid: false, created: '2026-04-10', value: 5000, releases: [{ date: '2026-12-01', downloads: 800 }], personal_annual: 10, personal_monthly: 1, commercial_annual: 20, tags: ['Editor'] },
];

test('slimPaid: 名前と売り手を除き、予測に使う数字だけを残す', () => {
  const s = slimPaid(raw, now);
  assert.equal(s.length, 4);
  assert.ok(s.every((r) => !('name' in r) && !('vendor' in r)));
  assert.deepEqual([s[0].age_days, s[0].total, s[0].releases, s[0].active, s[0].personal_annual], [263, 900, 1, 200, 20]);
  assert.deepEqual([s[1].recent, s[1].latest, s[1].active], [null, 60, 60]);
});

test('priceStats / cohortTable: 有料だけを対象に、価格と公開からの日数ごとの分布を出す', () => {
  const s = slimPaid(raw, now);
  const p = priceStats(s);
  assert.deepEqual([p.paid.n, p.paid.personal_annual.n, p.paid.no_public_price, p.freemium.n], [3, 2, 1, 1]);
  const c = cohortTable(s, [50, 100]);
  assert.deepEqual([c['0-30'].n, c['91-365'].n, c['181-365'].n, c['91-365'].updated_in_120_days], [1, 2, 2, 1]);
  assert.deepEqual(c['91-365'].active_at_least, { 50: 2, 100: 1 });
  assert.equal(c['91-365'].active.max, 200);
});

test('ceilingPerMonth: active の全員が年額を払ったとした場合の月あたりの取り分', () => {
  assert.equal(ceilingPerMonth({ active: 120, personal_annual: 20 }, 0.15), 170);
  assert.equal(ceilingPerMonth({ active: 120, personal_annual: null }, 0.15), null);
});

test('nicheTable: 名前に当たる無料の競合と有料の参入を数える', () => {
  const catalog = [
    { name: 'Foo Support', model: 'FREE', downloads: 5000, updated: '2026-10-01', rating: 3.24, vendor: 'JetBrains s.r.o.' },
    { name: 'Old Foo', model: 'FREE', downloads: 900, updated: '2019-01-01', rating: null, vendor: 'someone' },
    { name: 'Foo Pro', model: 'PAID', downloads: 100, updated: '2026-10-01', vendor: 'x' },
  ];
  const paid = [{ name: 'Foo Pro', vendor: 9, paid: true, created: '2026-05-01', value: 100, releases: [{ date: '2026-11-01', downloads: 44 }] }];
  const [n] = nicheTable(catalog, paid, { foo: '\\bfoo\\b' }, now);
  assert.deepEqual([n.free, n.free_by_jetbrains, n.free_updated_in_365_days, n.free_downloads_sum], [2, 1, 1, 5900]);
  assert.deepEqual(n.top_free, { name: 'Foo Support', downloads: 5000, updated: '2026-10-01', rating: 3.2, by_jetbrains: true });
  assert.deepEqual([n.paid, n.freemium, n.new_in_365_days, n.new_sellers, n.best_active, n.median_active_of_new], [1, 0, 1, 1, 44, 44]);
});

test('firstDownloads / releaseFloor: 更新による再ダウンロードを引く', () => {
  assert.equal(firstDownloads(1000, 11, 30), 700); // 30 × (11 − 1) を引く
  assert.equal(firstDownloads(1000, 3, null), 1000); // base が分からなければ引かない
  assert.equal(firstDownloads(100, 11, 30), 0); // 負にはしない
  const rows = [
    { paid: true, releases: [{ date: '2026-12-10', downloads: 999 }, { date: '2026-10-01', downloads: 10 }, { date: '2026-09-01', downloads: 30 }] },
    { paid: false, releases: [{ date: '2026-09-01', downloads: 5 }] }, // 一部有料は数えない
  ];
  const f = releaseFloor(rows, new Date('2026-12-20T00:00:00Z'));
  assert.deepEqual([f.releases, f.p05, f.p50], [2, 10, 30]); // 30日以内の版(999)は数えない
});

test('forecast: 1年目の取り分 = ダウンロード ÷ 有料1人あたりの回数 × 年額 × (1 − 手数料)', () => {
  const slim = [100, 1000, 10000].map((n) => ({ paid: true, age_days: 200, total: n * 2, first_downloads: n, file_type: true, uncontested: n !== 10000 }));
  slim.push({ paid: true, age_days: 200, total: 99999, first_downloads: 99999, file_type: false }); // ファイル形式の申告なし
  slim.push({ paid: true, age_days: 50, total: 99999, first_downloads: 99999, file_type: true }); // 日数が対象外
  slim.push({ paid: false, age_days: 200, total: 99999, first_downloads: 99999, file_type: true }); // 一部有料は対象外
  const a = {
    shared: { commission: 0.15, peer_age_days: [91, 365], peer_group: 'file_type', downloads_per_payer: { low: 300, mid: 100 }, milestones_usd: [20, 200] },
    products: { x: { price_annual_usd: 20 } }, portfolios: { one: ['x'], two: ['x', 'x'] },
  };
  const f = forecast(slim, a, { draws: 30000, seed: 1 });
  assert.equal(f.peers, 3);
  assert.deepEqual(f.peer_first_downloads, { p25: 100, p50: 1000, p75: 10000, p90: 10000, max: 10000 }); // total ではなく first_downloads を使う
  assert.equal(f.products.x.year1_usd.mid.p50, 170); // 1000 ÷ 100 × 20 × 0.85
  assert.equal(f.products.x.year1_usd.low.p25, 5.67); // 100 ÷ 300 × 20 × 0.85
  // low: 100回なら $5.67 で $20 に届かない。届くのは残りの2本 → 約 2/3。$200 に届くのは1万回の1本だけ → 約 1/3
  assert.ok(Math.abs(f.portfolios.one.low.chance_year1_at_least.usd_20 - 2 / 3) < 0.02);
  assert.ok(Math.abs(f.portfolios.one.low.chance_year1_at_least.usd_200 - 1 / 3) < 0.02);
  assert.ok(f.portfolios.two.low.chance_year1_at_least.usd_20 > f.portfolios.one.low.chance_year1_at_least.usd_20);
  assert.deepEqual(forecast(slim, a, { draws: 30000, seed: 1 }), f); // 乱数の種が同じなら同じ結果
  assert.deepEqual([f.other_peer_groups.all.peers, f.other_peer_groups.uncontested.peers], [4, 2]);
  assert.equal(forecast(slim, { ...a, shared: { ...a.shared, peer_group: 'uncontested' } }, { draws: 1000 }).peer_first_downloads.max, 1000);
});

test('updatingBase: 版が最新だった日数とダウンロード数から、更新してくる環境の数と1日の新規を分ける', () => {
  // どの版も「60 + 10 × 最新だった日数」回になるように作る
  const dates = ['2026-12-10', '2026-11-30', '2026-11-10', '2026-11-05', '2026-10-06', '2026-09-26'];
  const end = (i) => (i === 0 ? now : new Date(`${dates[i - 1]}T00:00:00Z`));
  const releases = dates.map((date, i) => ({ date, downloads: Math.round(60 + (10 * (end(i) - new Date(`${date}T00:00:00Z`))) / 86400000) }));
  assert.deepEqual(updatingBase({ releases }, now), { base: 60, per_day: 10, releases_used: 6 });
  assert.equal(updatingBase({ releases: releases.slice(0, 4) }, now), null); // 版が少なすぎる
  assert.equal(updatingBase({ releases: [] }, now), null);
});

test('fileTypeIndex / fileTypeComparison / retention: ファイル形式の申告と、無料の対応の有無で分ける', () => {
  const features = {
    '*.foo': [{ pluginName: 'Paid Foo', bundled: false }],
    '*.bar': [{ pluginName: 'Paid Bar', bundled: false }, { pluginName: 'Free Bar', bundled: false }],
    '*.baz': [{ pluginName: 'Paid Baz', bundled: false }, { pluginName: 'Core', bundled: true }],
  };
  const idx = fileTypeIndex(features, new Map([['Paid Foo', 'PAID'], ['Paid Bar', 'PAID'], ['Paid Baz', 'PAID'], ['Free Bar', 'FREE']]));
  assert.deepEqual(idx.get('Paid Foo'), { file_type: true, uncontested: true });
  assert.deepEqual(idx.get('Paid Bar'), { file_type: true, uncontested: false });
  assert.deepEqual(idx.get('Paid Baz'), { file_type: true, uncontested: false });
  const mk = (total, file_type, uncontested, updating_base = null) => ({ paid: true, age_days: 200, total, active: total / 10, file_type, uncontested, updating_base, new_per_day: 1 });
  const slim = [mk(3000, true, true, 60), mk(2000, true, false, 20), mk(100, false, false, 5), mk(500, false, false)];
  const c = fileTypeComparison(slim, [91, 365]);
  assert.deepEqual([c.file_type.n, c.file_type_uncontested.n, c.file_type_contested.n, c.no_file_type.n], [2, 1, 1, 2]);
  const r = retention(slim, [91, 365]);
  assert.deepEqual([r.fitted, r.with_min_total.n, r.with_min_total.percent_of_total.max], [3, 2, 2]);
});

test('parseLanguages / patternsOf: 言語名・種類・拡張子・ファイル名を読む', () => {
  const yml = ['---', '# comment', 'Foo:', '  type: programming', '  color: "#fff"', '  aliases:', '  - foolang', '  extensions:', '  - ".foo"', '  - ".fo"', '  filenames:', '  - Foofile', '  tm_scope: source.foo', '"Bar Lang":', '  type: data', '  extensions:', "  - '.bar'", ''].join('\n');
  const langs = parseLanguages(yml);
  assert.deepEqual(langs, [
    { name: 'Foo', type: 'programming', extensions: ['.foo', '.fo'], filenames: ['Foofile'] },
    { name: 'Bar Lang', type: 'data', extensions: ['.bar'], filenames: [] },
  ]);
  assert.deepEqual(patternsOf(langs[0]), ['*.foo', '*.fo', 'Foofile']);
});

test('classify: 対応するプラグインの有無と種類で状況を分ける', () => {
  const lang = { extensions: ['.foo'], filenames: [] };
  const known = new Map([
    ['Fresh Free', { model: 'FREE', updated: '2026-10-01', downloads: 10 }],
    ['Old Free', { model: 'FREE', updated: '2020-01-01', downloads: 10 }],
    ['Paid One', { model: 'PAID', updated: '2026-10-01', downloads: 10 }],
  ]);
  const st = (list) => classify(lang, { '*.foo': list }, known, now).status;
  assert.equal(st([]), 'none');
  assert.equal(st([{ pluginName: 'Paid One', bundled: false }]), 'paid_only');
  assert.equal(st([{ pluginName: 'Old Free', bundled: false }, { pluginName: 'Paid One', bundled: false }]), 'free_stale');
  assert.equal(st([{ pluginName: 'Fresh Free', bundled: false }]), 'free_current');
  assert.equal(st([{ pluginName: 'Unknown Small', bundled: false }]), 'free_stale'); // 一覧にない小規模なものは、更新日不明の無料として扱う
  assert.equal(st([{ pluginName: 'Core', bundled: true }]), 'bundled');
});
