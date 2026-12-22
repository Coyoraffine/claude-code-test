import test from 'node:test';
import assert from 'node:assert/strict';
import { pricesOf, releasesOf } from '../ops/jetbrains-scan.mjs';
import { usage, updatingBase, fileTypeIndex, slimPaid, retention, listingComparison, listingByAge, priceStats, cohortTable, nicheTable, ceilingPerMonth, forecast, netDownloads, releaseFloor, poisson } from '../ops/jetbrains-analyze.mjs';
import { parseLanguages, patternsOf, classify, staleLeaders } from '../ops/jetbrains-gaps.mjs';
import { mulberry32 } from '../ops/forecast.mjs';

const now = new Date('2026-12-20T12:00:00Z');
const ms = (d) => String(new Date(`${d}T00:00:00Z`).getTime());

test('pricesOf: 個人・法人 × 月額・年額(初年度)・買い切りの価格を数値で取り出す', () => {
  const res = { currency: { iso: 'USD' }, pluginInfo: { personal: { monthly: { firstYear: { price: '4.90' } } }, commercial: { annual: { firstYear: { price: '119.00' } } } } };
  const none = { currency: null, personal_monthly: null, personal_annual: null, personal_perpetual: null, commercial_monthly: null, commercial_annual: null, commercial_perpetual: null };
  assert.deepEqual(pricesOf(res), { ...none, currency: 'USD', personal_monthly: 4.9, commercial_annual: 119 });
  assert.deepEqual(pricesOf(null), none);
  // 買い切りは応答の形が違う(firstYear がない)。見落とすと「価格の公開なし」と数え間違える
  const once = { currency: { iso: 'USD' }, pluginInfo: { personal: { perpetual: { price: '4.90' } }, commercial: { perpetual: { price: '9.90' } } } };
  assert.deepEqual(pricesOf(once), { ...none, currency: 'USD', personal_perpetual: 4.9, commercial_perpetual: 9.9 });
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
  { name: 'E', vendor: 4, paid: true, created: '2026-12-01', value: 40, releases: [{ date: '2026-12-01', downloads: 40 }], personal_annual: null, personal_monthly: null, commercial_annual: null, personal_perpetual: 9.9, tags: ['Programming Language'] },
  { name: 'D', vendor: 3, paid: false, created: '2026-04-10', value: 5000, releases: [{ date: '2026-12-01', downloads: 800 }], personal_annual: 10, personal_monthly: 1, commercial_annual: 20, tags: ['Editor'] },
];

test('slimPaid: 名前と売り手を除き、予測に使う数字だけを残す', () => {
  const s = slimPaid(raw, now, new Map([['A', { listed: true, uncontested: false }]]), 14);
  assert.equal(s.length, 5);
  assert.ok(s.every((r) => !('name' in r) && !('vendor' in r)));
  assert.deepEqual(s.map((r) => r.net_downloads), [886, 286, 11, 26, 4986]); // 版が1つなら、中身に関係なく付く14回だけを引く
  assert.deepEqual(s.map((r) => [r.listed, r.language]), [[true, false], [false, false], [false, false], [false, true], [false, false]]);
  assert.deepEqual([s[0].age_days, s[0].total, s[0].releases, s[0].active, s[0].personal_annual], [263, 900, 1, 200, 20]);
  assert.deepEqual([s[1].recent, s[1].latest, s[1].active], [null, 60, 60]);
});

test('priceStats / cohortTable: 有料だけを対象に、価格と公開からの日数ごとの分布を出す', () => {
  const s = slimPaid(raw, now);
  const p = priceStats(s);
  assert.deepEqual([p.paid.n, p.paid.personal_annual.n, p.freemium.n], [4, 2, 1]);
  assert.deepEqual([p.paid.subscription, p.paid.perpetual, p.paid.no_public_price], [2, 1, 1]); // 買い切りは「公開の価格なし」に入れない
  const c = cohortTable(s, [50, 100]);
  assert.deepEqual([c['0-30'].n, c['91-365'].n, c['181-365'].n, c['91-365'].updated_in_120_days], [2, 2, 2, 1]);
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

test('netDownloads / releaseFloor: 新しい導入ではない回数を引く', () => {
  assert.equal(netDownloads(1000, 11, 30, 14), 686); // 2つ目以降の版は 30 × 10、最初の版は 14 を引く
  assert.equal(netDownloads(1000, 11, null, 14), 846); // 推定できない版も、中身に関係なく付く回数は引く(版の数が多くても引き忘れない)
  assert.equal(netDownloads(1000, 11, 3, 14), 846); // 推定が下の端より小さいときは、下の端を使う
  assert.equal(netDownloads(100, 11, 30, 14), 0); // 負にはしない
  assert.equal(netDownloads(50, 0, null, 14), 50); // 版の一覧がなければ引かない
  const rows = [
    { paid: true, releases: [{ date: '2026-12-10', downloads: 999 }, { date: '2026-10-01', downloads: 10 }, { date: '2026-09-01', downloads: 30 }] },
    { paid: false, releases: [{ date: '2026-09-01', downloads: 5 }] }, // 一部有料は数えない
  ];
  const f = releaseFloor(rows, new Date('2026-12-20T00:00:00Z'));
  assert.deepEqual([f.releases, f.p05, f.p50], [2, 10, 30]); // 30日以内の版(999)は数えない
});

test('poisson: 平均が合い、少ないときは0件が出る', () => {
  const rand = mulberry32(1);
  const mean = (l, n = 20000) => { let t = 0; let zero = 0; for (let i = 0; i < n; i += 1) { const k = poisson(l, rand); t += k; if (k === 0) zero += 1; assert.ok(Number.isInteger(k) && k >= 0); } return [t / n, zero / n]; };
  const [m2, z2] = mean(2);
  assert.ok(Math.abs(m2 - 2) < 0.05 && Math.abs(z2 - Math.exp(-2)) < 0.01);
  const [m200, z200] = mean(200); // 正規分布で近似する側
  assert.ok(Math.abs(m200 - 200) < 0.5 && z200 === 0);
  assert.equal(poisson(0, rand), 0);
  assert.equal(poisson(NaN, rand), 0);
});

test('forecast: 比べる相手ごとに、購入件数のばらつきを入れた1年目の取り分を出す', () => {
  const row = (n, extra = {}) => ({ paid: true, age_days: 200, total: n * 2, net_downloads: n, listed: true, language: true, uncontested: false, ...extra });
  const slim = [row(100), row(1000), row(10000, { uncontested: true }), row(0, { listed: false, language: false })];
  slim.push(row(99999, { age_days: 50 })); // 日数が対象外
  slim.push(row(99999, { paid: false })); // 一部有料は対象外
  slim.push(row(99999, { listed: false, language: false, uncontested: true, age_days: 400 })); // 日数が対象外
  const a = {
    shared: { commission: 0.15, peer_age_days: [91, 365], downloads_per_payer: { low: 300, mid: 100 }, milestones_usd: [20, 200] },
    products: { x: { price_annual_usd: 20 } }, portfolios: { one: ['x'], two: ['x', 'x'] },
  };
  const f = forecast(slim, a, { draws: 30000, seed: 1 });
  const g = f.peer_groups;
  assert.deepEqual([g.all.peers, g.language.peers, g.uncontested.peers], [4, 3, 1]);
  assert.deepEqual(g.language.net_downloads, { p10: 100, p25: 100, p50: 1000, p75: 10000, p90: 10000, max: 10000 }); // total ではなく net_downloads を使う
  // 1万回 ÷ 100 = 平均100件 × $20 × 0.85 = $1,700。ばらつきがあるので上位・下位は開く
  const u = g.uncontested.portfolios.one.mid;
  assert.ok(Math.abs(u.year1_usd.p50 - 1700) < 35);
  assert.ok(u.year1_usd.p10 < 1550 && u.year1_usd.p90 > 1850);
  assert.ok(Math.abs(u.year1_usd_annualized_p50 - (1700 * 365) / 200) < 60); // 200日ぶんを1年に引き延ばした場合
  // 低い仮定で購入0件になる割合: (e^(-100/300) + e^(-1000/300) + 0) / 3
  const zero = (Math.exp(-1 / 3) + Math.exp(-10 / 3)) / 3;
  assert.ok(Math.abs(g.language.portfolios.one.low.share_no_sales - zero) < 0.015);
  // 0回のものが入る「有料すべて」では、0件の割合がさらに増える
  assert.ok(Math.abs(g.all.portfolios.one.low.share_no_sales - (zero * 3 + 1) / 4) < 0.015);
  assert.ok(g.language.portfolios.two.low.share_no_sales < g.language.portfolios.one.low.share_no_sales);
  const low = g.language.portfolios.one.low.share_year1_at_least;
  assert.ok(low.usd_20 > low.usd_200 && Math.abs(low.usd_200 - 1 / 3) < 0.02); // $200 に届くのは1万回の1本だけ
  assert.deepEqual(forecast(slim, a, { draws: 30000, seed: 1 }), f); // 乱数の種が同じなら同じ結果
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

test('fileTypeIndex: 載っている形式の半分以上に無料の対応がないときだけ uncontested にする', () => {
  const features = {
    '*.foo': [{ pluginName: 'Paid Foo', bundled: false }],
    '*.bar': [{ pluginName: 'Paid Bar', bundled: false }, { pluginName: 'Free Bar', bundled: false }],
    '*.baz': [{ pluginName: 'Paid Baz', bundled: false }, { pluginName: 'Core', bundled: true }],
    // 主な拡張子2つには無料の対応があり、付属の拡張子1つにだけない(Elixir の .ex / .exs と .heex の形)
    '*.ex': [{ pluginName: 'Paid Ex', bundled: false }, { pluginName: 'Free Ex', bundled: false }],
    '*.exs': [{ pluginName: 'Paid Ex', bundled: false }, { pluginName: 'Free Ex', bundled: false }],
    '*.heex': [{ pluginName: 'Paid Ex', bundled: false }],
    '*.failed': null, // 照会に失敗したもの
  };
  const idx = fileTypeIndex(features, new Map([['Paid Foo', 'PAID'], ['Paid Bar', 'PAID'], ['Paid Baz', 'PAID'], ['Paid Ex', 'PAID'], ['Free Bar', 'FREE'], ['Free Ex', 'FREE']]));
  assert.deepEqual(idx.get('Paid Foo'), { listed: true, uncontested: true });
  assert.deepEqual(idx.get('Paid Bar'), { listed: true, uncontested: false });
  assert.deepEqual(idx.get('Paid Baz'), { listed: true, uncontested: false });
  assert.deepEqual(idx.get('Paid Ex'), { listed: true, uncontested: false });
});

test('listingComparison / listingByAge / retention: 推奨に載っているか、言語サポートかで分ける', () => {
  const mk = (total, listed, uncontested, language, updating_base = null, age_days = 200) => ({ paid: true, age_days, total, net_downloads: total - 14, active: total / 10, listed, uncontested, language, updating_base, new_per_day: 1 });
  const slim = [mk(3000, true, true, true, 60), mk(2000, true, false, true, 20), mk(100, false, false, true, 5), mk(500, false, false, false), mk(50, false, false, true, null, 20)];
  const c = listingComparison(slim, [91, 365]);
  assert.deepEqual([c.all.n, c.listed.n, c.listed_uncontested.n, c.listed_contested.n, c.not_listed.n, c.language.n, c.language_listed.n, c.language_not_listed.n], [4, 2, 1, 1, 2, 3, 2, 1]);
  assert.deepEqual([c.listed_contested.net_downloads.p50, c.listed_contested.age_days_p50], [1986, 200]);
  assert.deepEqual(listingByAge(slim, [[0, 30], [121, 365]]), [
    { age_days: [0, 30], all: { n: 1, listed: 0 }, language: { n: 1, listed: 0 } },
    { age_days: [121, 365], all: { n: 4, listed: 2 }, language: { n: 3, listed: 2 } },
  ]);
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
  const many = { extensions: Array.from({ length: 9 }, (_, i) => `.e${i}`), filenames: ['A', 'B', 'C'] };
  assert.equal(patternsOf(many).length, 12); // 途中で打ち切らない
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
  // 照会に失敗したものを「対応なし」と数えない
  assert.equal(st(null), 'unknown');
  const two = { extensions: ['.foo', '.fo'], filenames: [] };
  assert.equal(classify(two, { '*.foo': [{ pluginName: 'Paid One', bundled: false }], '*.fo': null }, known, now).status, 'unknown');
  assert.equal(classify(two, { '*.foo': [{ pluginName: 'Fresh Free', bundled: false }], '*.fo': null }, known, now).status, 'free_current');
  assert.equal(classify({ extensions: [], filenames: [] }, {}, known, now).status, 'no_pattern');
});

test('staleLeaders: 無料の定番が古いまま残っている形式を、定番ごとにまとめる', () => {
  const known = new Map([
    ['Old Big', { model: 'FREE', updated: '2015-03-05', downloads: 2_000_000 }],
    ['New Small', { model: 'FREE', updated: '2026-11-01', downloads: 900 }],
    ['Fresh Big', { model: 'FREE', updated: '2026-11-01', downloads: 3_000_000 }],
    ['Paid One', { model: 'PAID', updated: '2026-11-01', downloads: 19_000 }],
    ['Old Little', { model: 'FREE', updated: '2015-03-05', downloads: 400 }],
  ]);
  const f = (...names) => names.map((pluginName) => ({ pluginName, bundled: false }));
  const out = staleLeaders({
    '*.bat': f('Paid One', 'Old Big'), '*.cmd': f('Old Big', 'New Small'),
    '*.a': f('Old Big', 'Fresh Big'), // 定番が更新中
    '*.b': f('Old Little'), // 小さすぎる
    '*.c': [...f('Old Big'), { pluginName: 'Core', bundled: true }], // 同梱の対応がある
    '*.d': null, '*.e': [], '*.g': f('Unknown'), // 失敗、対応なし、一覧にないもの
  }, known, now);
  assert.deepEqual(out, [{ name: 'Old Big', downloads: 2_000_000, updated: '2015-03-05', patterns: ['*.bat', '*.cmd'], paid: ['Paid One'], fresh_free: ['New Small'] }]);
});
