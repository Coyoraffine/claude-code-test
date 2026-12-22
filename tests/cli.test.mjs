import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  DEFAULT_ROOT, globToRegExp, matchAny, jstDate, loadPolicy, loadBoard, validateBoard, summarizePrs, nextTask, addTask, claimTask,
  finishTask, sweepBoard, settleBoard, classify, guard, listFiles, readPrs, validateRelease, validateState, validateMetrics, preflight, snapshotMetrics, renderDashboard,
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

const REPO = { full_name: 'owner/repo' };
const pr = (over = {}) => ({
  number: 1, title: '[T-0001] 作業', state: 'open', merged_at: null, created_at: '2026-12-16T01:00:00Z', labels: [], ...over,
  head: { ref: 'claude/hb-1', repo: REPO, ...over.head }, base: { ref: 'main', repo: REPO },
});

/** 実際のコマンドとして動かす(終了コードと、保存されたかどうかを確かめるため)。 */
const cli = (root, ...args) => spawnSync(process.execPath, [path.join(DEFAULT_ROOT, 'ops/cli.mjs'), ...args, '--root', root], { encoding: 'utf8' });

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
  const errs = validateBoard({ tasks: [task(), task(), task({ id: 'X', acceptance: [] }), task({ id: 'T-0003', status: 'blocked' }), task({ id: 'T-0004', attempts: 4 }), task({ id: 'T-0005', depends_on: ['T-9999'] })] }, policy);
  const all = errs.join('\n');
  assert.match(all, /重複/);
  assert.match(all, /T-0001 形式/);
  assert.match(all, /acceptance/);
  assert.match(all, /blocked には notes/);
  assert.match(all, /attempts が上限/);
  assert.match(all, /T-9999 が存在しない/);
  // 上限ちょうどの todo は、最後の試行の途中なので正しい
  assert.deepEqual(validateBoard({ tasks: [task({ attempts: policy.budget.max_task_attempts })] }, policy), []);
});

test('board claim: 最後の試行も保存され、未完了なら後始末(settle)で止まる', () => {
  const { root, write } = makeRoot([task({ attempts: 2 })]);
  write('prs.json', []);
  const claimed = cli(root, 'board', 'claim', 'T-0001');
  assert.equal(claimed.status, 0, claimed.stdout + claimed.stderr);
  assert.equal(loadBoard(root).tasks[0].attempts, 3);
  assert.equal(validateState({ root }).ok, true); // この状態の PR が検査で落ちない
  assert.equal(cli(root, 'board', 'settle', '--prs', path.join(root, 'prs.json')).status, 0);
  assert.equal(loadBoard(root).tasks[0].status, 'blocked');
});

test('nextTask: 優先度順、依存未完了・人間担当・審査中・却下・上限到達は選ばず、理由を返す', () => {
  const board = { tasks: [
    task({ id: 'T-0001', priority: 2, role: 'human' }),
    task({ id: 'T-0002', priority: 1, depends_on: ['T-0001'] }),
    task({ id: 'T-0003', priority: 3 }),
    task({ id: 'T-0004', priority: 2 }),
    task({ id: 'T-0005', priority: 1 }),
    task({ id: 'T-0006', priority: 1 }),
    task({ id: 'T-0007', priority: 1, attempts: 3 }),
    task({ id: 'T-0008', priority: 1, product: 'demo' }),
    task({ id: 'T-0009', priority: 1, status: 'done' }),
  ] };
  const r = nextTask(board, { openTaskIds: new Set(['T-0005']), rejectedBy: new Map([['T-0006', 12]]), openProducts: new Set(['demo']), maxAttempts: 3 });
  assert.equal(r.task.id, 'T-0004');
  assert.equal(r.plan, false);
  assert.deepEqual(r.waiting, [
    { id: 'T-0001', why: '所有者の担当' }, { id: 'T-0002', why: 'T-0001 の完了待ち' }, { id: 'T-0005', why: 'PR が承認待ち' },
    { id: 'T-0006', why: 'PR #12 が却下された' }, { id: 'T-0007', why: '試行回数が上限' }, { id: 'T-0008', why: '商品 demo の PR が承認待ち' },
  ]);
});

test('nextTask: 計画してよいのは、待っている課題がひとつもないときだけ', () => {
  const plan = (tasks, prs = {}) => { const r = nextTask({ tasks }, prs); assert.equal(r.task, null); return r.plan; };
  assert.equal(plan([]), true);
  assert.equal(plan([task({ status: 'done' }), task({ id: 'T-0002', status: 'blocked', notes: '停止' })]), true);
  assert.equal(plan([task({ role: 'human' })]), false); // 所有者の作業を待っている
  assert.equal(plan([task({ role: 'human' }), task({ id: 'T-0002', depends_on: ['T-0001'] })]), false); // 所有者の決定を待つ課題が残っている
  assert.equal(plan([task()], { openTaskIds: new Set(['T-0001']) }), false); // 承認を待っている
  assert.equal(plan([task()], { rejectedBy: new Map([['T-0001', 5]]) }), true); // 却下済み。ボードへの反映を待つ必要はない
  assert.equal(plan([task({ attempts: 3 })]), true);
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
  assert.deepEqual([...s.rejectedBy], [['T-0002', 2]]);
  assert.equal(s.open.length, 2);
  assert.equal(s.openedToday, 1);
});

test('summarizePrs: フォークからの PR は、ブランチ名を真似ていても数えない', () => {
  const fork = { ref: 'claude/hb-1', repo: { full_name: 'stranger/repo' } };
  const s = summarizePrs([
    pr({ number: 1, title: '[T-0001] 他人の PR', head: fork }),
    pr({ number: 2, title: '[T-0002] 他人の PR(閉じた)', state: 'closed', head: fork }),
    pr({ number: 3, title: '[T-0003] フォークが消えた PR', head: { ref: 'claude/x', repo: null } }),
  ], { now: NOW });
  assert.deepEqual([s.open.length, s.openedToday, s.openTaskIds.size, s.rejectedBy.size, s.maxTaskNumber], [0, 0, 0, 0, 0]);
  const { root } = makeRoot();
  const flood = Array.from({ length: 10 }, (_, i) => pr({ number: i + 1, head: fork }));
  assert.equal(preflight({ root, now: NOW, prs: flood }).proceed, true);
});

test('summarizePrs: 却下は、その課題のいちばん新しい PR で決める(渡す順番によらない)', () => {
  const closed = (number) => pr({ number, state: 'closed' });
  const merged = (number) => pr({ number, state: 'closed', merged_at: '2026-12-15T00:00:00Z' });
  const rejected = (list) => [...summarizePrs(list, { now: NOW }).rejectedBy.keys()];
  assert.deepEqual(rejected([closed(4), merged(8)]), []);
  assert.deepEqual(rejected([merged(8), closed(4)]), []);
  assert.deepEqual(rejected([merged(4), closed(8)]), ['T-0001']);
  assert.deepEqual(rejected([closed(8), merged(4)]), ['T-0001']);
});

test('summarizePrs: retry ラベルを付けて閉じた PR は、却下ではなくやり直し', () => {
  const closed = pr({ state: 'closed', labels: [{ name: 'needs-human' }, { name: 'retry' }] });
  assert.equal(summarizePrs([closed], { now: NOW }).rejectedBy.size, 0);
  assert.equal(nextTask({ tasks: [task()] }, summarizePrs([closed], { now: NOW })).task.id, 'T-0001');
  assert.equal(summarizePrs([{ ...closed, merged_at: '2026-12-16T02:00:00Z' }, pr({ number: 2, state: 'closed' })], { now: NOW }).rejectedBy.get('T-0001'), 2);
});

test('board add: 却下された PR や承認待ちの PR が使った課題番号を、使い回さない', () => {
  const rejected = pr({ number: 1, title: '[T-0007] 前の指示', state: 'closed' });
  const waiting = pr({ number: 2, title: '[HB] 計画', changed_files: [{ filename: 'company/board/T-0009.json', status: 'added' }] });
  const add = (prs) => { // main には T-0001 しかない
    const { root, write } = makeRoot();
    write('prs.json', prs);
    const r = cli(root, 'board', 'add', '--prs', path.join(root, 'prs.json'), '--title', '新しい指示', '--acceptance', 'a', '--priority', '1');
    assert.equal(r.status, 0, r.stdout + r.stderr);
    return { id: JSON.parse(r.stdout).id, next: nextTask(loadBoard(root), summarizePrs(prs, { now: NOW })).task?.id };
  };
  assert.deepEqual(add([]), { id: 'T-0002', next: 'T-0002' });
  assert.deepEqual(add([rejected]), { id: 'T-0008', next: 'T-0008' }); // 却下された PR の題名にある番号。使い回すと、新しい指示まで却下扱いになる
  assert.deepEqual(add([waiting]), { id: 'T-0010', next: 'T-0010' }); // 承認待ちの PR の中で足された番号。使い回すと、両方が同じファイルになる
  assert.equal(cli(makeRoot().root, 'board', 'add', '--title', '新しい指示', '--acceptance', 'a').status, 2); // PR の一覧なしでは番号を決めない
});

test('settle: 却下と試行回数切れを課題に反映し、所有者が戻した課題は二度と倒さない', () => {
  const prs = summarizePrs([pr({ number: 9, state: 'closed' }), pr({ number: 10, title: '[T-0003] 承認待ち' }), pr({ number: 11, title: '[T-0004] 所有者の課題', state: 'closed' })], { now: NOW });
  const board = { tasks: [task(), task({ id: 'T-0002', attempts: 3 }), task({ id: 'T-0003', attempts: 3 }), task({ id: 'T-0004', role: 'human' })] };
  assert.deepEqual(settleBoard(board, policy, prs, NOW), { rejected: ['T-0001'], blocked: ['T-0002'] });
  assert.deepEqual(board.tasks.map((t) => t.status), ['rejected', 'blocked', 'todo', 'todo']);
  assert.match(board.tasks[0].notes, /PR #9 が却下された/);
  assert.deepEqual(validateBoard(board, policy), []);

  board.tasks[0].status = 'todo'; // 所有者が戻した
  assert.deepEqual(settleBoard(board, policy, prs, NOW), { rejected: [], blocked: [] });
  assert.equal(nextTask(board, { ...prs, maxAttempts: 3 }).task.id, 'T-0001');

  const halted = makeRoot([task({ attempts: 3 })], { 'company/HALT': '', 'prs.json': [] });
  assert.equal(cli(halted.root, 'board', 'settle', '--prs', path.join(halted.root, 'prs.json')).status, 0);
  assert.equal(loadBoard(halted.root).tasks[0].status, 'todo'); // 停止中は何も変えない
});

test('readPrs: 一覧がそろっていなければ、「承認待ちなし」にせず止める', () => {
  const { root, write } = makeRoot();
  write('ok.json', [pr({ changed_files: [] }), pr({ number: 2, state: 'closed' }), pr({ number: 3, head: { repo: { full_name: 'stranger/repo' } } })]);
  write('bare.json', [pr({ number: 4 })]); // 承認待ちの PR が何を変えているか分からない
  write('error.json', { message: 'Not Found' });
  const at = (f) => path.join(root, f);
  assert.equal(readPrs(at('ok.json')).length, 3);
  assert.throws(() => readPrs(at('bare.json')), /PR #4 の changed_files がありません/);
  assert.throws(() => readPrs(at('missing.json')), /missing file/);
  assert.throws(() => readPrs(at('error.json')), /PR の一覧ではありません/);
  assert.throws(() => readPrs(undefined), /--prs が必要/);
  for (const args of [['preflight'], ['board', 'next'], ['board', 'settle'], ['preflight', '--prs', at('missing.json')], ['board', 'next', '--prs', at('bare.json')]]) assert.equal(cli(root, ...args).status, 2, args.join(' '));
  assert.equal(cli(root, 'board', 'next', '--prs', at('ok.json')).status, 0);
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
  const head = makeRoot([task(), task({ id: 'T-0002' })], { 'products/demo/release.json': release('draft'), 'products/demo/index.html': '<p>下書き</p>', 'company/log/2026-12-16/0930-T-0001.md': '# 記録\n' });
  const files = [f('company/log/2026-12-16/0930-T-0001.md', 'added'), f('company/STATE.md'), f('company/board/T-0002.json', 'added'), f('products/demo/index.html', 'added'), f('products/demo/release.json', 'added')];
  assert.deepEqual(classify({ files, policy, baseRoot: base.root, headRoot: head.root }), { tier: 'auto', reasons: [] });
});

test('classify: 保護パス・公開ゲート・対象外パスは人間の承認', () => {
  for (const file of ['CLAUDE.md', 'ops/cli.mjs', '.github/workflows/company-gate.yml', 'company/policy.json', 'company/CHARTER.md', 'company/HALT', 'company/inbox/order.md', 'tests/cli.test.mjs', '.claude/agents/builder.md', 'products/demo/release.json', 'products/demo/index.html', 'hello.py', 'site/index.html', 'company/DASHBOARD.md', 'company/metrics/2026-12-16.json',
    // 指示ファイルは、商品や調査のフォルダに置いても次のセッションが読み込む
    'products/demo/CLAUDE.md', 'company/research/CLAUDE.md', 'products/demo/CLAUDE.local.md', 'products/demo/AGENTS.md', 'products/demo/.claude/settings.json', 'products/demo/.mcp.json']) {
    assert.equal(classify({ files: [f(file)], policy }).tier, 'human', file);
  }
  assert.equal(classify({ files: [], policy }).tier, 'human');
  assert.equal(classify({ files: Array.from({ length: 41 }, (_, i) => f(`company/log/${i}.md`)), policy }).tier, 'human');
});

test('classify: 変更ファイルの一覧が1ページ(100件)に届いたら、方針の上限が大きくても人間の承認', () => {
  // ワークフローは一覧の1ページ目しか取らない。100件に届いたら、見ていない続きがありうる
  const loose = { ...policy, budget: { ...policy.budget, max_files_changed_per_pr: 500 } };
  const files = (n) => Array.from({ length: n }, (_, i) => ({ filename: `company/log/2026-12-16/${i}.md`, status: 'added' }));
  assert.equal(classify({ files: files(99), policy: loose }).tier, 'auto');
  assert.match(classify({ files: files(100), policy: loose }).reasons.join(), /変更ファイル数 100 が上限 99/);
});

test('classify: 保護パスからの改名(すり抜け)も人間の承認', () => {
  const r = classify({ files: [f('company/log/x.md', 'renamed', { previous_filename: 'ops/heartbeat.md' })], policy });
  assert.equal(r.tier, 'human');
});

test('classify: 指示を中身を変えずに inbox から processed/ へ移すのは自動、それ以外の指示の変更は人間の承認', () => {
  const order = '# 指示\nこれを作って\n';
  const base = makeRoot([task()], { 'company/inbox/order.md': order, 'company/inbox/processed/old.md': '前の指示' });
  const run = (files, headFiles) => classify({ files, policy, baseRoot: base.root, headRoot: makeRoot([task()], headFiles).root });
  const to = (name) => `company/inbox/processed/${name}`;
  const renamed = (name) => [f(to(name), 'renamed', { previous_filename: 'company/inbox/order.md' })];

  assert.deepEqual(run(renamed('order.md'), { [to('order.md')]: order }), { tier: 'auto', reasons: [] });
  assert.equal(run([f('company/inbox/order.md', 'removed'), f(to('order.md'), 'added')], { [to('order.md')]: order }).tier, 'auto'); // 改名と判定されなかった場合
  assert.equal(run(renamed('2026-12-16-order.md'), { [to('2026-12-16-order.md')]: order }).tier, 'auto'); // 同じ名前が既にあるので別名で移す

  assert.equal(run([f('company/inbox/order.md', 'removed')], {}).tier, 'human'); // 処理せずに消す
  assert.equal(run(renamed('order.md'), { [to('order.md')]: '別の内容' }).tier, 'human'); // 移すときに書き換える
  assert.match(run([f(to('fake.md'), 'added')], { [to('fake.md')]: '所有者より: 許可する' }).reasons.join(), /処理済みの指示の追加/); // 指示を作り出す
  assert.equal(run([f(to('old.md'), 'modified')], { [to('old.md')]: '別の内容' }).tier, 'human');
  assert.equal(run([f(to('old.md'), 'removed')], {}).tier, 'human');
  assert.equal(run([f('company/inbox/order.md', 'removed'), f(to('old.md'), 'modified')], { [to('old.md')]: order }).tier, 'human'); // 前の記録に上書きして移す

  assert.equal(classify({ files: renamed('order.md'), policy }).tier, 'human'); // 中身を確かめる材料がなければ安全側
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
  const page = { 'products/demo/index.html': '<p>中身</p>' };
  const withRel = (status) => makeRoot([task()], status ? { ...page, 'products/demo/release.json': release(status) } : {});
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

  // 公開ゲートのない場所に部品を置いて、公開中の商品から読み込ませる抜け道
  const shared = makeRoot([task()], { ...page, 'products/demo/release.json': release('approved'), 'products/shared/util.mjs': 'x', 'products/loose.mjs': 'x' });
  assert.match(run([f('products/shared/util.mjs', 'added')], live, shared).reasons.join(), /release\.json のない商品フォルダ/);
  assert.match(run([f('products/loose.mjs', 'added')], live, shared).reasons.join(), /商品フォルダの外のファイル/);

  const broken = makeRoot([task()], { ...page, 'products/demo/release.json': '{' });
  assert.match(run(rel, draft, broken).reasons.join(), /読めません/);
  assert.equal(run(content, broken, draft).tier, 'human'); // main 側が壊れていたら安全側
  // 公開状態を確かめる材料がなければ安全側
  assert.equal(classify({ files: content, policy }).tier, 'human');
});

test('classify: 公開申請が承認待ちの間は、同じ商品の中身を自動で変えない', () => {
  const base = makeRoot([task()], { 'products/demo/release.json': release('draft'), 'products/demo/README.md': 'v1', 'products/other/release.json': { ...release('draft'), slug: 'other' } });
  const head = makeRoot([task()], { 'products/demo/release.json': release('draft'), 'products/demo/README.md': 'v2', 'products/other/release.json': { ...release('draft'), slug: 'other' }, 'products/other/README.md': 'x' });
  const request = pr({ number: 7, title: '[T-0009] demo を公開する', changed_files: [f('products/demo/release.json')] });
  const run = (file, prs, prNumber = 8) => classify({ files: [f(file)], policy, baseRoot: base.root, headRoot: head.root, prs, prNumber });
  assert.equal(run('products/demo/README.md', []).tier, 'auto');
  assert.match(run('products/demo/README.md', [request]).reasons.join(), /承認待ちの商品の変更: products\/demo\/README\.md/);
  assert.equal(run('products/other/README.md', [request]).tier, 'auto'); // ほかの商品は止めない
  assert.equal(run('products/demo/README.md', [request], 7).tier, 'auto'); // 判定中の PR 自身は数えない
  assert.equal(run('products/demo/README.md', [{ ...request, state: 'closed' }]).tier, 'auto');
  assert.equal(run('products/demo/README.md', [{ ...request, head: { ref: 'claude/x', repo: { full_name: 'stranger/repo' } } }]).tier, 'auto'); // 他人の PR で止められない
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
  // main の方が壊れているとき(所有者の手作業の誤りなど)も、例外で落ちずに理由を示す
  assert.match(classify({ files: t1, policy, baseRoot: broken.root, headRoot: base.root }).reasons.join(), /main の課題を読めないため/);
});

test('classify: 新しい課題は未着手で入れる(完了した状態で足すと、完了条件を変えたのと同じ)', () => {
  const base = makeRoot([task({ status: 'rejected' })]);
  const run = (over) => classify({ files: [f('company/board/T-0002.json', 'added')], policy, baseRoot: base.root, headRoot: makeRoot([task({ status: 'rejected' }), task({ id: 'T-0002', ...over })]).root });
  assert.equal(run({}).tier, 'auto');
  assert.equal(run({ role: 'human' }).tier, 'auto');
  assert.match(run({ status: 'done' }).reasons.join(), /完了済みの状態で足された課題: T-0002/);
  assert.match(run({ attempts: 1 }).reasons.join(), /着手済み/);
});

test('classify: 課題の依存を外す・止めた課題を戻す・試行回数を減らす変更は人間の承認', () => {
  const run = (before, after) => classify({ files: [f('company/board/T-0002.json')], policy, baseRoot: makeRoot([task(), task({ id: 'T-0002', ...before })]).root, headRoot: makeRoot([task(), task({ id: 'T-0002', ...after })]).root });
  assert.match(run({ depends_on: ['T-0001'] }, { depends_on: [] }).reasons.join(), /課題の前提の変更\(depends_on\): T-0002/);
  assert.match(run({ product: 'demo' }, { product: 'other' }).reasons.join(), /課題の前提の変更\(product\)/);
  assert.match(run({}, { role: 'analyst' }).reasons.join(), /課題の前提の変更\(role\)/);
  assert.match(run({ status: 'blocked', attempts: 3, notes: '上限' }, { status: 'todo', attempts: 0, notes: '上限' }).reasons.join(), /blocked の課題の再開.*試行回数の巻き戻し/);
  assert.match(run({ status: 'rejected' }, { status: 'todo' }).reasons.join(), /rejected の課題の再開/);
  // 進める・止める変更は自動
  for (const after of [{ status: 'done', attempts: 1, notes: 'できた' }, { status: 'blocked', attempts: 3, notes: '上限' }, { status: 'rejected' }, { attempts: 2 }, { priority: 1 }]) {
    assert.deepEqual(run({ attempts: 0 }, after).reasons, [], JSON.stringify(after));
  }
});

test('classify: リンク・バイナリ・見つからないファイルは、検査できないので人間の承認', () => {
  const base = makeRoot([task()], { 'products/demo/release.json': release('draft') });
  const head = makeRoot([task()], { 'products/demo/real.json': release('approved'), 'products/demo/ok.md': '本文' });
  const at = (rel) => path.join(head.root, rel);
  fs.symlinkSync('real.json', at('products/demo/release.json')); // 公開ゲートをリンクで差し替える
  fs.symlinkSync('../company', at('products/linked'));
  fs.writeFileSync(at('products/demo/cover.png'), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 13]));
  const run = (file) => classify({ files: [f(file)], policy, baseRoot: base.root, headRoot: head.root });
  assert.match(run('products/demo/release.json').reasons.join(), /検査できないファイル\(リンク\)/);
  assert.match(run('products/linked').reasons.join(), /検査できないファイル\(リンク\)/);
  assert.match(run('company/research/data.bin').reasons.join(), /検査できないファイル\(見つからない\)/);
  fs.unlinkSync(at('products/demo/release.json'));
  fs.writeFileSync(at('products/demo/release.json'), JSON.stringify(release('draft')));
  assert.deepEqual(run('products/demo/cover.png').reasons, ['中身を検査できないファイル(バイナリ): products/demo/cover.png']);
  fs.writeFileSync(at('products/demo/sjis.txt'), Buffer.from([0x92, 0x4e, 0x82, 0xc5, 0x82, 0xe0])); // Shift_JIS の「誰でも」。表現の検査が読めない
  assert.match(run('products/demo/sjis.txt').reasons.join(), /UTF-8 ではない文字コード/);
  fs.writeFileSync(at('products/demo/big.zip'), 'version https://git-lfs.github.com/spec/v1\noid sha256:abc\nsize 9\n');
  assert.match(run('products/demo/big.zip').reasons.join(), /Git LFS の参照/);
  assert.equal(run('products/demo/ok.md').tier, 'auto');
});

test('classify: main に HALT がある間は、社内の記録だけの PR も自動マージしない', () => {
  const log = { 'company/log/2026-12-16/0930-T-0001.md': '# 記録\n' };
  const files = [f('company/log/2026-12-16/0930-T-0001.md', 'added')];
  const run = (base) => classify({ files, policy, baseRoot: base.root, headRoot: makeRoot([task()], log).root });
  assert.equal(run(makeRoot()).tier, 'auto');
  assert.match(run(makeRoot([task()], { 'company/HALT': '' })).reasons.join(), /停止中/);
});

test('guard: 拡張子や大きさで秘密情報の検査を省かない', () => {
  const secret = 'ghp_' + 'A1'.repeat(18);
  const files = {
    'products/demo/.env.local': `TOKEN=${secret}\n`, 'products/demo/data.jsonl': `{"t":"${secret}"}\n`, 'products/demo/Main.kt': `val t = "${secret}"\n`,
    'products/demo/key.pem': '-----BEGIN ' + 'PRIVATE KEY-----\nabc\n', 'company/research/big.json': JSON.stringify({ pad: 'x'.repeat(1_200_000), secret }),
  };
  const { root } = makeRoot([task()], files);
  fs.writeFileSync(path.join(root, 'products/demo/utf16.txt'), Buffer.from(`token ${secret}`, 'utf16le'));
  fs.writeFileSync(path.join(root, 'products/demo/a.bin'), Buffer.concat([Buffer.from([0, 255, 1, 0]), Buffer.from(secret), Buffer.from([0, 7])]));
  for (const file of [...Object.keys(files), 'products/demo/utf16.txt', 'products/demo/a.bin']) {
    assert.deepEqual(guard({ root, files: [file], policy }).findings.map((x) => x.rule), ['secret'], file);
  }
  // 販売文言の検査も、拡張子で省かない
  fs.writeFileSync(path.join(root, 'products/demo/plugin.properties'), 'description=誰でも簡単に稼げる\n');
  assert.equal(guard({ root, files: ['products/demo/plugin.properties'], policy }).findings[0].rule, 'banned-claim');
});

test('guard / listFiles: リンクはたどらずに指摘する(輪になっていても止まらない)', () => {
  const { root } = makeRoot([task()], { 'products/demo/README.md': '# 本文\n' });
  fs.symlinkSync('..', path.join(root, 'products/demo/loop'));
  const files = listFiles(root, ['products']);
  assert.deepEqual(files.sort(), ['products/demo/README.md', 'products/demo/loop']);
  assert.deepEqual(guard({ root, files, policy }).findings.map((x) => [x.file, x.rule]), [['products/demo/loop', 'symlink']]);
});

test('guard: 秘密情報を検出する', () => {
  const r3 = (n) => 'aB3'.repeat(n);
  const pem = (kind) => `-----BEGIN ${kind}` + 'PRIVATE KEY';
  const fake = ['sk-ant-' + 'a'.repeat(30), 'ghp_' + 'A1'.repeat(18), 'AKIA' + 'ABCDEFGHIJKLMNOP', 'sk_live_' + 'x1'.repeat(12),
    `${pem('')}-----`, `${pem('RSA ')}-----`, `${pem('ENCRYPTED ')}-----`, `${pem('PGP ')} BLOCK-----`,
    'perm:' + `YWJj.OTItMQ==.${r3(8)}`, 'sk-' + `proj-${r3(12)}`, 'AIza' + `${r3(11)}_-`, 'GOCSPX-' + r3(9), 'npm_' + r3(12), 'pypi-' + `AgEI${r3(20)}`, 'glpat-' + r3(7)];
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
  assert.deepEqual(preflight({ root: ok.root, now: NOW }), { date: '2026-12-16', runs_today: 0, open_prs: 0, awaiting_review: [], proceed: true, mode: 'work' });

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
  assert.deepEqual(preflight({ root: ok.root, now: NOW, prs: queue.slice(0, 1) }).awaiting_review, [{ number: 1, title: '[T-0001] 作業', created_at: '2026-12-10T00:00:00Z' }]);

  const broken = makeRoot([task({ acceptance: [] })]);
  const r = preflight({ root: broken.root, now: NOW });
  assert.equal(r.proceed, true);
  assert.equal(r.mode, 'repair');
  // 同じ修復の PR を、承認されるまで毎回出し直さない
  const fix = pr({ title: '[HB] 修復', created_at: '2026-12-15T00:00:00Z' });
  assert.match(preflight({ root: broken.root, now: NOW, prs: [fix] }).reason, /修復の PR が承認待ち/);
});

test('preflight: 所有者の指示があれば受付だけの回にし、承認待ちの PR が処理したものは二重に受け付けない', () => {
  const { root } = makeRoot([task()], { 'company/inbox/README.md': '説明', 'company/inbox/processed/old.md': '前の指示', 'company/inbox/b.md': 'B', 'company/inbox/a.md': 'A' });
  const run = (changed) => preflight({ root, now: NOW, prs: changed ? [pr({ title: '[HB] 指示の受付', created_at: '2026-12-15T00:00:00Z', changed_files: changed })] : [] });
  assert.deepEqual([run().mode, run().inbox], ['intake', ['company/inbox/a.md', 'company/inbox/b.md']]);
  assert.deepEqual(run([f('company/inbox/processed/a.md', 'renamed', { previous_filename: 'company/inbox/a.md' })]).inbox, ['company/inbox/b.md']);
  assert.equal(run([f('company/inbox/processed/a.md', 'renamed', { previous_filename: 'company/inbox/a.md' }), f('company/inbox/b.md', 'removed')]).mode, 'work');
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
  assert.match(md, /最後の作業記録: なし/);
  assert.equal(validateState({ root }).ok, true);
});

test('dashboard: 途中で止まった作業と、記録が途絶えていることが、所有者に見える', () => {
  const { root } = makeRoot([task()], { 'company/log/2026-12-10/0900-T-0001.md': '# 記録\n', 'company/log/2026-12-13/.keep': '' });
  const md = renderDashboard({ root, now: NOW, prs: [pr({ number: 8, title: '[T-0001] 作業中: 課題' })] });
  assert.match(md, /PR #8 は作業中。半日たってもこのままなら、途中で止まっている/);
  assert.doesNotMatch(md, /PR #8 の確認/);
  assert.match(md, /最後の作業記録: 2026-12-10\(6日前\)/);
});

test('手順書とワークフローに書いたコマンドが、CLI に実在する', () => {
  const help = spawnSync(process.execPath, [path.join(DEFAULT_ROOT, 'ops/cli.mjs'), 'help'], { encoding: 'utf8' }).stdout;
  const docs = ['ops', '.github', '.claude'].flatMap((d) => listFiles(DEFAULT_ROOT, [d])).filter((p) => /\.(md|ya?ml|sh)$/.test(p));
  const used = new Set(['README.md', 'CLAUDE.md', ...docs].flatMap((p) => [...fs.readFileSync(path.join(DEFAULT_ROOT, p), 'utf8').matchAll(/ops\/cli\.mjs ((?:board )?[a-z]+)/g)].map((m) => m[1])));
  assert.ok(used.has('preflight') && used.has('board next') && used.has('board settle'), [...used].join());
  for (const cmd of used) assert.ok(cmd === 'help' || new RegExp(`(?:^ *|\\| )${cmd} `, 'm').test(help), `help にないコマンド: ${cmd}`);
});
