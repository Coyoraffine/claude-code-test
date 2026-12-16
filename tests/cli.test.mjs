import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  DEFAULT_ROOT, globToRegExp, matchAny, jstDate, loadPolicy, loadBoard, validateBoard, summarizePrs, nextTask, addTask, claimTask,
  finishTask, sweepBoard, classify, guard, validateRelease, validateState, validateMetrics, preflight, snapshotMetrics, renderDashboard,
} from '../ops/cli.mjs';

const policy = loadPolicy(DEFAULT_ROOT);
const NOW = new Date('2026-12-16T03:00:00Z'); // 12:00 JST

const task = (over = {}) => ({
  id: 'T-0001', title: '課題', role: 'builder', status: 'todo', priority: 3, attempts: 0,
  acceptance: ['完了条件'], depends_on: [], created: '2026-12-16', updated: '2026-12-16', ...over,
});

/** 検証に通る最小の会社ディレクトリを一時領域に作る。 */
function makeRoot(tasks = [task()], extra = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'company-'));
  const write = (rel, content) => {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), typeof content === 'string' ? content : JSON.stringify(content, null, 2));
  };
  write('company/policy.json', policy);
  for (const t of tasks) write(`company/board/${t.id}.json`, t);
  write('company/STATE.md', '# STATE\n');
  write('company/CHARTER.md', '# CHARTER\n');
  for (const [rel, content] of Object.entries(extra)) write(rel, content);
  return { root, write };
}

const pr = (over = {}) => ({
  number: 1, title: '[T-0001] 作業', state: 'open', merged_at: null, created_at: '2026-12-16T01:00:00Z',
  head: { ref: 'claude/hb-1' }, labels: [], ...over,
});

test('glob: ** はディレクトリをまたぎ、* はまたがない', () => {
  assert.ok(globToRegExp('company/board/**').test('company/board/tasks.json'));
  assert.ok(globToRegExp('products/**').test('products/a/b/c.md'));
  assert.ok(globToRegExp('company/inbox/*').test('company/inbox/note.md'));
  assert.ok(!globToRegExp('company/inbox/*').test('company/inbox/processed/note.md'));
  assert.ok(!globToRegExp('ops/**').test('opsx/a'));
  assert.ok(matchAny('.github/workflows/x.yml', ['.github/**']));
});

test('jstDate: 日本時間で日付が変わる', () => {
  assert.equal(jstDate(new Date('2026-12-16T14:59:00Z')), '2026-12-16');
  assert.equal(jstDate(new Date('2026-12-16T15:00:00Z')), '2026-12-17');
});

test('リポジトリの実ファイルが検証に通る', () => {
  const r = validateState({ root: DEFAULT_ROOT });
  assert.deepEqual(r.errors, []);
});

test('validateBoard: 不正な課題を検出する', () => {
  const errs = validateBoard({ tasks: [task(), task(), task({ id: 'X', acceptance: [] }), task({ id: 'T-0003', status: 'blocked' }), task({ id: 'T-0004', attempts: 3 }), task({ id: 'T-0005', depends_on: ['T-9999'] })] }, policy);
  const all = errs.join('\n');
  assert.match(all, /重複/);
  assert.match(all, /T-0001 形式/);
  assert.match(all, /acceptance/);
  assert.match(all, /blocked には notes/);
  assert.match(all, /attempts が上限/);
  assert.match(all, /T-9999 が存在しない/);
});

test('nextTask: 優先度順、依存未完了・人間担当・審査中・却下は選ばない', () => {
  const board = { tasks: [
    task({ id: 'T-0001', priority: 2, role: 'human' }),
    task({ id: 'T-0002', priority: 1, depends_on: ['T-0001'] }),
    task({ id: 'T-0003', priority: 3 }),
    task({ id: 'T-0004', priority: 2 }),
    task({ id: 'T-0005', priority: 1 }),
    task({ id: 'T-0006', priority: 1 }),
  ] };
  const r = nextTask(board, { openTaskIds: new Set(['T-0005']), rejectedTaskIds: new Set(['T-0006']), maxAttempts: 3 });
  assert.equal(r.task.id, 'T-0004');
  assert.deepEqual(r.needs_triage, ['T-0006']);
  assert.deepEqual(r.in_review, ['T-0005']);
  assert.equal(nextTask({ tasks: [task({ role: 'human' })] }).task, null);
});

test('summarizePrs: 開いている PR は審査中、未マージで閉じた PR は却下', () => {
  const s = summarizePrs([
    pr({ number: 1, title: '[T-0001] a' }),
    pr({ number: 2, title: '[T-0002] b', state: 'closed' }),
    pr({ number: 3, title: '[T-0003] c', state: 'closed', merged_at: '2026-12-15T00:00:00Z' }),
    pr({ number: 4, title: '[T-0001] 再提出前の却下', state: 'closed' }),
    pr({ number: 5, title: '[T-0009] 人間の PR', head: { ref: 'feature/x' } }),
    pr({ number: 6, title: '[T-0007] 昨日', created_at: '2026-12-14T01:00:00Z' }),
  ], { now: NOW });
  assert.deepEqual([...s.openTaskIds].sort(), ['T-0001', 'T-0007']);
  assert.deepEqual([...s.rejectedTaskIds], ['T-0002']);
  assert.equal(s.open.length, 2);
  assert.equal(s.openedToday, 1);
});

test('board 操作: add / claim / finish / sweep', () => {
  const board = { tasks: [task()] };
  const t = addTask(board, { title: '新規', acceptance: ['a'] }, NOW);
  assert.equal(t.id, 'T-0002');
  assert.equal(claimTask(board, 'T-0002', policy, NOW).claimed, true);
  assert.equal(t.attempts, 1);
  finishTask(board, 'T-0002', 'done', 'できた', NOW);
  assert.equal(t.status, 'done');
  assert.throws(() => claimTask(board, 'T-0002', policy, NOW), /todo ではありません/);
  board.tasks[0].attempts = 3;
  assert.deepEqual(sweepBoard(board, policy, NOW), ['T-0001']);
  assert.equal(board.tasks[0].status, 'blocked');
  assert.deepEqual(validateBoard(board, policy), []);
});

test('claimTask: 上限を超える試行は blocked にして着手させない', () => {
  const board = { tasks: [task({ attempts: 3 })] };
  const r = claimTask(board, 'T-0001', policy, NOW);
  assert.equal(r.claimed, false);
  assert.equal(board.tasks[0].status, 'blocked');
});

const f = (filename, status = 'modified', extra = {}) => ({ filename, status, ...extra });

const release = (status) => ({ slug: 'demo', status, title: 't', price_jpy: 0, ai_disclosure: true, claims: [] });

test('classify: 社内の記録と下書きだけの変更は自動マージ可', () => {
  const base = makeRoot();
  const head = makeRoot([task()], { 'products/demo/release.json': release('draft') });
  const files = [f('company/log/2026-12-16/0930-T-0001.md', 'added'), f('company/STATE.md'), f('company/board/T-0002.json', 'added'), f('products/demo/index.html', 'added'), f('products/demo/release.json', 'added')];
  assert.deepEqual(classify({ files, policy, baseRoot: base.root, headRoot: head.root }), { tier: 'auto', reasons: [] });
});

test('classify: 保護パス・公開ゲート・対象外パスは人間の承認', () => {
  for (const file of ['CLAUDE.md', 'ops/cli.mjs', '.github/workflows/company-gate.yml', 'company/policy.json', 'company/CHARTER.md', 'company/HALT', 'company/inbox/order.md', 'tests/cli.test.mjs', '.claude/agents/builder.md', 'products/demo/release.json', 'products/demo/index.html', 'hello.py', 'site/index.html', 'company/DASHBOARD.md', 'company/metrics/2026-12-16.json']) {
    assert.equal(classify({ files: [f(file)], policy }).tier, 'human', file);
  }
  assert.equal(classify({ files: [], policy }).tier, 'human');
  assert.equal(classify({ files: Array.from({ length: 41 }, (_, i) => f(`company/log/${i}.md`)), policy }).tier, 'human');
});

test('classify: 保護パスからの改名(すり抜け)も人間の承認', () => {
  const r = classify({ files: [f('company/log/x.md', 'renamed', { previous_filename: 'ops/heartbeat.md' })], policy });
  assert.equal(r.tier, 'human');
});

test('classify: 処理済みの指示を inbox から移すのは自動、inbox への追加・書き換えは人間の承認', () => {
  const moved = [f('company/inbox/processed/order.md', 'renamed', { previous_filename: 'company/inbox/order.md' })];
  assert.equal(classify({ files: moved, policy }).tier, 'auto');
  assert.equal(classify({ files: [f('company/inbox/order.md', 'removed')], policy }).tier, 'auto');
  assert.equal(classify({ files: [f('company/inbox/order.md', 'added')], policy }).tier, 'human');
  assert.equal(classify({ files: [f('company/inbox/order.md', 'modified')], policy }).tier, 'human');
  // 他の保護パスは削除も人間の承認
  assert.equal(classify({ files: [f('ops/cli.mjs', 'removed')], policy }).tier, 'human');
  assert.equal(classify({ files: [f('tests/cli.test.mjs', 'removed')], policy }).tier, 'human');
});

test('classify: 作業記録は追加のみ自動。書き換え・削除・改名は人間の承認', () => {
  assert.equal(classify({ files: [f('company/log/2026-12-16/0930-T-0001.md', 'added'), f('company/reviews/2026-W51.md', 'added')], policy }).tier, 'auto');
  assert.match(classify({ files: [f('company/log/2026-12-15/0930-T-0001.md', 'modified')], policy }).reasons.join(), /既存の記録の変更/);
  assert.match(classify({ files: [f('company/log/2026-12-15/0930-T-0001.md', 'removed')], policy }).reasons.join(), /既存の記録の変更/);
  assert.match(classify({ files: [f('company/log/2026-12-16/x.md', 'renamed', { previous_filename: 'company/log/2026-12-15/0930-T-0001.md' })], policy }).reasons.join(), /既存の記録の変更/);
});

test('classify: 公開ゲート — 下書きは自動、公開申請と公開中の商品の変更は人間の承認', () => {
  const withRel = (status) => makeRoot([task()], status ? { 'products/demo/release.json': release(status) } : {});
  const none = withRel(null);
  const draft = withRel('draft');
  const live = withRel('approved');
  const retired = withRel('retired');
  const content = [f('products/demo/index.html')];
  const rel = [f('products/demo/release.json')];
  const run = (files, base, head) => classify({ files, policy, baseRoot: base.root, headRoot: head.root });

  assert.equal(run([...content, ...rel], none, draft).tier, 'auto'); // 新しい下書き
  assert.equal(run([...content, ...rel], draft, draft).tier, 'auto'); // 下書きの編集(価格・文言を含む)
  assert.match(run(rel, draft, live).reasons.join(), /公開申請/); // draft → approved
  assert.match(run(rel, none, live).reasons.join(), /公開申請/); // いきなり approved で追加
  assert.match(run(content, live, live).reasons.join(), /公開中/); // 公開中の中身
  assert.match(run(rel, live, draft).reasons.join(), /公開中/); // 公開中の取り下げ・価格変更
  assert.match(run([f('products/demo/release.json', 'removed')], live, none).reasons.join(), /公開中/); // ゲートの削除
  assert.equal(run([f('products/demo/release.json', 'removed')], draft, none).tier, 'auto'); // 下書きの破棄
  assert.match(run(content, retired, retired).reasons.join(), /取り下げ済み/);

  const broken = makeRoot([task()], { 'products/demo/release.json': '{' });
  assert.match(run(rel, draft, broken).reasons.join(), /読めません/);
  assert.equal(run(content, broken, draft).tier, 'human'); // main 側が壊れていたら安全側
  // 公開状態を確かめる材料がなければ安全側
  assert.equal(classify({ files: content, policy }).tier, 'human');
});

test('classify: 課題の削除・完了条件の書き換え・人間担当の課題の変更は人間の承認', () => {
  const base = makeRoot([task(), task({ id: 'T-0002', role: 'human' })]);
  const t1 = [f('company/board/T-0001.json')];
  const t2 = [f('company/board/T-0002.json')];
  const run = (files, head) => classify({ files, policy, baseRoot: base.root, headRoot: head.root });

  // 状態・試行回数・メモの更新と、課題の追加は自動
  const ok = makeRoot([task({ status: 'done', attempts: 1, notes: 'できた' }), task({ id: 'T-0002', role: 'human' }), task({ id: 'T-0003' })]);
  assert.equal(run([...t1, f('company/board/T-0003.json', 'added')], ok).tier, 'auto');

  const moved = makeRoot([task({ acceptance: ['もっと簡単な条件'] }), task({ id: 'T-0002', role: 'human' })]);
  assert.match(run(t1, moved).reasons.join(), /完了条件の変更: T-0001/);
  const retitled = makeRoot([task({ title: '別の課題' }), task({ id: 'T-0002', role: 'human' })]);
  assert.match(run(t1, retitled).reasons.join(), /題名\/完了条件の変更/);

  assert.match(run([f('company/board/T-0001.json', 'removed')], base).reasons.join(), /課題の削除/);
  assert.match(run([f('company/board/x.json', 'renamed', { previous_filename: 'company/board/T-0001.json' })], base).reasons.join(), /課題の削除/);

  // 人間担当の課題は、完了にするのも担当を奪うのも人間の承認
  const humanDone = makeRoot([task(), task({ id: 'T-0002', role: 'human', status: 'done' })]);
  assert.match(run(t2, humanDone).reasons.join(), /人間担当の課題の変更: T-0002/);
  const takeover = makeRoot([task(), task({ id: 'T-0002', role: 'analyst' })]);
  assert.match(run(t2, takeover).reasons.join(), /人間担当の課題の変更/);

  const broken = makeRoot([task(), task({ id: 'T-0002', role: 'human' })], { 'company/board/T-0001.json': '{ 壊れた JSON' });
  assert.match(run(t1, broken).reasons.join(), /課題を読めません/);
});

test('guard: 秘密情報を検出する', () => {
  const fake = ['sk-ant-' + 'a'.repeat(30), 'ghp_' + 'A1'.repeat(18), 'AKIA' + 'ABCDEFGHIJKLMNOP', 'sk_live_' + 'x1'.repeat(12)];
  for (const secret of fake) {
    const { root } = makeRoot([task()], { 'company/log/a.md': `token: ${secret}\n` });
    const r = guard({ root, files: ['company/log/a.md'], policy });
    assert.equal(r.ok, false, secret.slice(0, 8));
    assert.equal(r.findings[0].rule, 'secret');
  }
});

test('guard: 外に出る文章の禁止表現を検出し、社内文書の引用は許す', () => {
  const bad = ['誰でも簡単に稼げるテンプレート', '放置で月収が入る', '何もせず収益化', '必ず儲かる', '月収100万円を保証', '不労所得を実現', 'Guaranteed income', 'get rich quick'];
  for (const phrase of bad) {
    const { root } = makeRoot([task()], { 'products/demo/README.md': `# 商品\n${phrase}\n`, 'company/research/note.md': `引用: ${phrase}\n` });
    const r = guard({ root, files: ['products/demo/README.md', 'company/research/note.md'], policy });
    assert.equal(r.findings.length, 1, phrase);
    assert.equal(r.findings[0].rule, 'banned-claim');
    assert.equal(r.findings[0].file, 'products/demo/README.md');
  }
  const { root } = makeRoot([task()], { 'products/demo/README.md': '# 定期実行エージェントの承認ゲート付きテンプレート\n売上は保証しません。運用には人間の確認が必要です。\n' });
  assert.equal(guard({ root, files: ['products/demo/README.md'], policy }).ok, true);
});

test('guard: アフィリエイトリンクには冒頭の広告表示が必要', () => {
  const link = '[本](https://www.amazon.co.jp/dp/XXXX?tag=example-22)';
  const a = makeRoot([task()], { 'content/a.md': `# 記事\n${link}\n` });
  assert.equal(guard({ root: a.root, files: ['content/a.md'], policy }).findings[0].rule, 'ad-disclosure');
  const b = makeRoot([task()], { 'content/a.md': `【PR】本記事には広告が含まれます。\n# 記事\n${link}\n` });
  assert.equal(guard({ root: b.root, files: ['content/a.md'], policy }).ok, true);
});

test('validateRelease: AI 開示・価格・承認者を要求する', () => {
  const ok = { slug: 'demo', status: 'draft', title: 't', price_jpy: 980, ai_disclosure: true, claims: [] };
  assert.deepEqual(validateRelease(ok, 'demo'), []);
  assert.match(validateRelease({ ...ok, ai_disclosure: false }, 'demo').join(), /ai_disclosure/);
  assert.match(validateRelease({ ...ok, status: 'published' }, 'demo').join(), /status/);
  assert.match(validateRelease({ ...ok, price_jpy: -1 }, 'demo').join(), /price_jpy/);
  assert.match(validateRelease(ok, 'other').join(), /slug/);
  const { root } = makeRoot([task()], { 'products/demo/release.json': { ...ok, ai_disclosure: false } });
  assert.equal(guard({ root, files: ['products/demo/release.json'], policy }).findings[0].rule, 'release');
});

test('validateMetrics: 検証元のない売上は記録できない', () => {
  assert.deepEqual(validateMetrics({ revenue: { gross_jpy: 0, source: 'none', verified: false } }, 'm'), []);
  assert.match(validateMetrics({ revenue: { gross_jpy: 5000, source: 'none', verified: false } }, 'm').join(), /verified:true/);
  assert.match(validateMetrics({ revenue: { gross_jpy: 5000, source: 'polar', verified: false } }, 'm').join(), /verified:true/);
  assert.deepEqual(validateMetrics({ revenue: { gross_jpy: 5000, source: 'polar', verified: true } }, 'm'), []);
});

test('preflight: HALT・回数上限・承認待ち上限で止まり、壊れた状態は修復モード', () => {
  const ok = makeRoot();
  assert.deepEqual(preflight({ root: ok.root, now: NOW }), { date: '2026-12-16', runs_today: 0, open_prs: 0, proceed: true, mode: 'work' });

  const halted = makeRoot([task()], { 'company/HALT': 'stop' });
  assert.equal(preflight({ root: halted.root, now: NOW }).proceed, false);

  const max = policy.budget.max_heartbeats_per_day;
  const logs = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`company/log/2026-12-16/090${i}-T-0001.md`, '## 記録\n']));
  const busy = makeRoot([task()], { ...logs(max), 'company/log/2026-12-15/0900-T-0001.md': '昨日' });
  assert.match(preflight({ root: busy.root, now: NOW }).reason, /実行回数が上限/);

  // 未マージの PR に入っている本日の実行も1回として数える
  const viaPr = makeRoot([task()], logs(max - 1));
  assert.equal(preflight({ root: viaPr.root, now: NOW }).proceed, true);
  assert.equal(preflight({ root: viaPr.root, now: NOW, prs: [pr()] }).proceed, false);

  const queue = Array.from({ length: policy.budget.max_open_prs }, (_, i) => pr({ number: i + 1, created_at: '2026-12-10T00:00:00Z' }));
  assert.match(preflight({ root: ok.root, now: NOW, prs: queue }).reason, /承認待ち PR が上限/);

  const broken = makeRoot([task({ acceptance: [] })]);
  const r = preflight({ root: broken.root, now: NOW });
  assert.equal(r.proceed, true);
  assert.equal(r.mode, 'repair');
});

test('loadBoard: 1件1ファイルで読み、ファイル名と id の不一致や壊れた JSON を報告する', () => {
  const { root } = makeRoot([task(), task({ id: 'T-0002' })], { 'company/board/T-0009.json': task({ id: 'T-0003' }), 'company/board/T-0010.json': '{' });
  const b = loadBoard(root);
  assert.deepEqual(b.tasks.map((t) => t.id), ['T-0001', 'T-0002', 'T-0003']);
  assert.equal(b.errors.length, 2);
  assert.equal(validateState({ root }).ok, false);
});

test('metrics / dashboard: 売上は未接続なら 0・未検証のまま、人間の対応事項が載る', () => {
  const { root } = makeRoot([task({ id: 'T-0001', role: 'human', title: '口座を用意する' }), task({ id: 'T-0002', title: '下書きを作る' }), task({ id: 'T-0003', status: 'blocked', notes: '要判断' })], { 'company/outbox/2026-12-16-request.md': '依頼' });
  const snap = snapshotMetrics({ root, now: NOW });
  assert.deepEqual(snap.revenue, { gross_jpy: 0, source: 'none', verified: false });
  assert.equal(snap.ops.tasks_todo, 2);
  // コネクタが書いた売上は、再スナップショットで上書きしない
  const file = path.join(root, 'company/metrics/2026-12-16.json');
  fs.writeFileSync(file, JSON.stringify({ ...snap, revenue: { gross_jpy: 980, source: 'polar', verified: true } }));
  assert.equal(snapshotMetrics({ root, now: NOW }).revenue.gross_jpy, 980);

  const md = renderDashboard({ root, now: NOW, prs: [pr({ number: 7, title: '[T-0002] 下書き' })] });
  assert.match(md, /PR #7 の確認/);
  assert.match(md, /T-0001 口座を用意する/);
  assert.match(md, /T-0003 が停止中/);
  assert.match(md, /company\/outbox\/2026-12-16-request\.md/);
  assert.match(md, /¥980/);
  assert.equal(validateState({ root }).ok, true);
});
