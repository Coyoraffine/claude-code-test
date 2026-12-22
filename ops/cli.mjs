#!/usr/bin/env node
// ops/cli.mjs — AI社員システムの決定論的ツール群(依存パッケージなし)。
// エージェントの「判断」に任せてはいけない処理(予算・承認区分・表現検査・状態検証)をここに置く。
// 使い方: node ops/cli.mjs <command> [--key value ...]   (一覧は `node ops/cli.mjs help`)

import fs from 'node:fs';
import path from 'node:path';
import { isUtf8 } from 'node:buffer';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_ROOT = path.resolve(HERE, '..');

// ───────────────────────── helpers ─────────────────────────

export function globToRegExp(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') {
        if (glob[i + 2] === '/') { re += '(?:.*/)?'; i += 2; } else { re += '.*'; i += 1; }
      } else re += '[^/]*';
    } else if ('\\^$+?.()|{}[]'.includes(c)) re += '\\' + c;
    else re += c;
  }
  return new RegExp('^' + re + '$');
}

export const matchAny = (file, globs = []) => globs.some((g) => globToRegExp(g).test(file));

export function readJson(file, fallback) {
  if (!fs.existsSync(file)) {
    if (fallback !== undefined) return fallback;
    throw new Error(`missing file: ${file}`);
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const writeJson = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
};

/** 日付は日本時間で数える(1日の実行回数上限などに使う)。 */
export function jstDate(now = new Date()) {
  return new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export const loadPolicy = (root) => readJson(path.join(root, 'company/policy.json'));

const BOARD_DIR = 'company/board';
const TASK_FILE_RE = /^company\/board\/(T-\d{4})\.json$/;

/** 課題は1件1ファイル(company/board/T-0001.json)。承認待ちの PR が長く開いていても競合しにくくするため。 */
export function loadBoard(root) {
  const dir = path.join(root, BOARD_DIR);
  const tasks = [];
  const errors = [];
  if (!fs.existsSync(dir)) return { tasks, errors: [`${BOARD_DIR} がありません`] };
  for (const name of fs.readdirSync(dir).filter((n) => /^T-\d{4}\.json$/.test(n)).sort()) {
    try {
      const t = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
      if (`${t.id}.json` !== name) errors.push(`${BOARD_DIR}/${name}: ファイル名と id(${t.id})が一致しない`);
      tasks.push(t);
    } catch (e) {
      errors.push(`${BOARD_DIR}/${name}: JSON として読めません(${e.message})`);
    }
  }
  return { tasks, errors };
}

const saveBoard = (root, board) => {
  for (const t of board.tasks) writeJson(path.join(root, BOARD_DIR, `${t.id}.json`), t);
};

// ───────────────────────── board ─────────────────────────

export const TASK_STATUS = ['todo', 'done', 'blocked', 'rejected'];
export const TASK_ROLES = ['builder', 'analyst', 'human'];
const ID_RE = /^T-\d{4}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;

export function validateBoard(board, policy) {
  const errors = [];
  if (!board || !Array.isArray(board.tasks)) return ['課題ボードを読めません'];
  const max = policy?.budget?.max_task_attempts ?? 3;
  const ids = new Set();
  for (const t of board.tasks) {
    const at = `task ${t?.id ?? '(idなし)'}`;
    if (!ID_RE.test(t.id ?? '')) errors.push(`${at}: id は T-0001 形式`);
    if (ids.has(t.id)) errors.push(`${at}: id が重複`);
    ids.add(t.id);
    if (typeof t.title !== 'string' || !t.title.trim() || t.title.length > 120) errors.push(`${at}: title は1〜120文字`);
    if (!TASK_ROLES.includes(t.role)) errors.push(`${at}: role は ${TASK_ROLES.join('/')}`);
    if (!TASK_STATUS.includes(t.status)) errors.push(`${at}: status は ${TASK_STATUS.join('/')}`);
    if (!Number.isInteger(t.priority) || t.priority < 1 || t.priority > 5) errors.push(`${at}: priority は 1(最優先)〜5`);
    if (!Number.isInteger(t.attempts) || t.attempts < 0) errors.push(`${at}: attempts は0以上の整数`);
    if (!Array.isArray(t.acceptance) || t.acceptance.length === 0 || t.acceptance.some((a) => typeof a !== 'string' || !a.trim())) {
      errors.push(`${at}: acceptance(完了条件)を1つ以上書く`);
    }
    if (!DATE_RE.test(t.created ?? '') || !DATE_RE.test(t.updated ?? '')) errors.push(`${at}: created/updated は YYYY-MM-DD`);
    if (t.product !== undefined && !SLUG_RE.test(t.product)) errors.push(`${at}: product は英小文字・数字・ハイフン`);
    if (t.status === 'blocked' && !(typeof t.notes === 'string' && t.notes.trim())) errors.push(`${at}: blocked には notes(理由)が必要`);
    // 上限ちょうどは「最後の試行の途中」なので正しい状態。次の実行の sweep が blocked に倒す
    if (t.status === 'todo' && t.role !== 'human' && t.attempts > max) errors.push(`${at}: attempts が上限(${max})を超えている。blocked にする`);
  }
  for (const t of board.tasks) {
    for (const d of t.depends_on ?? []) if (!ids.has(d)) errors.push(`task ${t.id}: depends_on の ${d} が存在しない`);
  }
  return errors;
}

const TASK_IN_TITLE = /\[(T-\d{4})\]/g;
const WIP_TITLE = /^\[[^\]]*\] *作業中/; // 着手してすぐ出す PR の題名。終わると「作業中」を外す
const REPAIR_TITLE = /^\[HB\] *修復/;
const RETRY_LABEL = 'retry'; // 所有者がこのラベルを付けて閉じた PR は、却下ではなく「やり直し」
const RELEASE_RE = /^products\/([^/]+)\/release\.json$/;
const PRODUCT_RE = /^products\/([^/]+)\//;
const INBOX_RE = /^company\/inbox\/[^/]+$/;

/**
 * AI社員が出した PR か。公開リポジトリには誰でもフォークから PR を出せるので、ブランチ名だけでは信用しない。
 * 同じリポジトリのブランチから PR を出すには書き込み権限が要る。フォークが消えていると head.repo は null になる。
 */
export function isOwnPr(pr, headPrefix = 'claude/') {
  const repo = pr?.base?.repo?.full_name;
  return Boolean(repo) && pr.head?.repo?.full_name === repo && String(pr.head?.ref ?? '').startsWith(headPrefix);
}

/**
 * GitHub の PR 一覧(ops/list-prs.mjs が保存したもの)から、判断に必要な事実だけを取り出す。
 * 開いている PR の changed_files から、審査中の商品、処理済みの指示、使用中の課題番号も拾う。
 */
export function summarizePrs(prs = [], { now = new Date(), headPrefix = 'claude/' } = {}) {
  const today = jstDate(now);
  const openTaskIds = new Set();
  const openProducts = new Set();
  const takenInbox = new Set();
  const rejectedBy = new Map(); // 却下された課題 → 却下された PR の番号
  const latest = new Map(); // 課題 → いちばん新しい PR
  const open = [];
  let openedToday = 0;
  let maxTaskNumber = 0; // 一度でも使った番号は、PR が却下されても使い回さない(前の PR の却下が、新しい課題に及ぶため)
  const used = (id) => { maxTaskNumber = Math.max(maxTaskNumber, Number(id.slice(2))); };
  for (const pr of prs) {
    if (!isOwnPr(pr, headPrefix)) continue;
    const ids = [...String(pr.title ?? '').matchAll(TASK_IN_TITLE)].map((m) => m[1]);
    ids.forEach(used);
    const labels = (pr.labels ?? []).map((l) => l.name);
    if (pr.state !== 'open' && !pr.merged_at && labels.includes(RETRY_LABEL)) continue;
    for (const id of ids) if (!(latest.get(id)?.number > pr.number)) latest.set(id, pr);
    if (pr.state !== 'open') continue;
    open.push({ number: pr.number, title: pr.title, created_at: pr.created_at, labels, wip: WIP_TITLE.test(pr.title ?? '') });
    ids.forEach((id) => openTaskIds.add(id));
    if (pr.created_at && jstDate(new Date(pr.created_at)) === today) openedToday += 1;
    for (const f of pr.changed_files ?? []) {
      const task = TASK_FILE_RE.exec(f.filename);
      if (task) used(task[1]);
      const product = PRODUCT_RE.exec(f.filename);
      if (product) openProducts.add(product[1]);
      const from = f.status === 'removed' ? f.filename : f.previous_filename;
      if (from && INBOX_RE.test(from)) takenInbox.add(from);
    }
  }
  // 却下は、その課題のいちばん新しい PR で決める(前の PR が却下でも、出し直しがマージされていれば却下ではない)。
  // 開いている PR がある課題は「審査中」であって却下ではない。
  for (const [id, pr] of latest) if (pr.state !== 'open' && !pr.merged_at && !openTaskIds.has(id)) rejectedBy.set(id, pr.number);
  return { openTaskIds, rejectedBy, openProducts, takenInbox, maxTaskNumber, open, openedToday };
}

const rejectionNote = (number) => `PR #${number} が却下された`;
/** 却下がまだ課題に反映されていないか。反映済み(メモに残っている)なのに todo なら、所有者が戻したということなので、却下とは扱わない。 */
const isRejected = (t, rejectedBy) => rejectedBy.has(t.id) && !String(t.notes ?? '').includes(rejectionNote(rejectedBy.get(t.id)));

/**
 * 次に着手する1件を決定論的に選ぶ。
 * @returns task: 着手する課題(なければ null)/ plan: 残りの課題が尽きていて、計画してよいか / waiting: 着手できない課題と理由
 */
export function nextTask(board, { openTaskIds = new Set(), rejectedBy = new Map(), openProducts = new Set(), maxAttempts = 3 } = {}) {
  const byId = new Map(board.tasks.map((t) => [t.id, t]));
  const todo = board.tasks.filter((t) => t.status === 'todo');
  const over = (t) => isRejected(t, rejectedBy) || (t.role !== 'human' && t.attempts >= maxAttempts && !openTaskIds.has(t.id));
  const why = (t) => {
    if (openTaskIds.has(t.id)) return 'PR が承認待ち';
    if (isRejected(t, rejectedBy)) return rejectionNote(rejectedBy.get(t.id));
    if (t.role === 'human') return '所有者の担当';
    if (t.attempts >= maxAttempts) return '試行回数が上限';
    const deps = (t.depends_on ?? []).filter((d) => byId.get(d)?.status !== 'done');
    if (deps.length) return `${deps.join(', ')} の完了待ち`;
    // 所有者が見ている間に中身が変わらないよう、同じ商品の PR は1つずつにする
    if (t.product && openProducts.has(t.product)) return `商品 ${t.product} の PR が承認待ち`;
    return null;
  };
  const waiting = todo.map((t) => ({ id: t.id, why: why(t) })).filter((w) => w.why);
  const eligible = todo.filter((t) => !waiting.some((w) => w.id === t.id));
  eligible.sort((a, b) => a.priority - b.priority || a.created.localeCompare(b.created) || a.id.localeCompare(b.id));
  return { task: eligible[0] ?? null, plan: todo.every(over), waiting };
}

/** @param usedUpTo PR が使ったことのあるいちばん大きい番号(summarizePrs の maxTaskNumber)。main に無くても避ける */
export function addTask(board, { title, role = 'builder', priority = 3, acceptance = [], product, depends_on = [], notes, usedUpTo = 0 }, now = new Date()) {
  const n = board.tasks.reduce((m, t) => Math.max(m, Number(String(t.id).slice(2)) || 0), usedUpTo) + 1;
  const today = jstDate(now);
  const task = { id: `T-${String(n).padStart(4, '0')}`, title, role, status: 'todo', priority, attempts: 0, acceptance, depends_on, created: today, updated: today };
  if (product) task.product = product;
  if (notes) task.notes = notes;
  board.tasks.push(task);
  return task;
}

export function claimTask(board, id, policy, now = new Date()) {
  const t = board.tasks.find((x) => x.id === id);
  if (!t) throw new Error(`task not found: ${id}`);
  if (t.status !== 'todo') throw new Error(`${id} は todo ではありません(${t.status})`);
  const max = policy?.budget?.max_task_attempts ?? 3;
  t.attempts += 1;
  t.updated = jstDate(now);
  if (t.attempts > max) {
    t.status = 'blocked';
    t.notes = `${t.notes ? t.notes + ' / ' : ''}試行回数が上限(${max})を超えたため自動停止。人間の判断が必要。`;
    return { claimed: false, task: t };
  }
  return { claimed: true, task: t };
}

export function finishTask(board, id, status, note, now = new Date()) {
  const t = board.tasks.find((x) => x.id === id);
  if (!t) throw new Error(`task not found: ${id}`);
  if (!TASK_STATUS.includes(status)) throw new Error(`status は ${TASK_STATUS.join('/')}`);
  t.status = status;
  t.updated = jstDate(now);
  if (note) t.notes = `${t.notes ? t.notes + ' / ' : ''}${note}`;
  return t;
}

/** attempts が上限に達した todo を blocked に倒す(無限リトライ防止)。PR が開いている課題は、結果が出るまで待つ。 */
export function sweepBoard(board, policy, now = new Date(), openTaskIds = new Set()) {
  const max = policy?.budget?.max_task_attempts ?? 3;
  const swept = [];
  for (const t of board.tasks) {
    if (t.status === 'todo' && t.role !== 'human' && t.attempts >= max && !openTaskIds.has(t.id)) {
      finishTask(board, t.id, 'blocked', `試行${t.attempts}回で未完了のため自動停止。人間の判断が必要(続けるなら status を todo、attempts を 0 に戻す)。`, now);
      swept.push(t.id);
    }
  }
  return swept;
}

/**
 * 規則だけで決まる後始末(却下された課題を rejected に、試行回数が尽きた課題を blocked に)。
 * GitHub Actions が main で行う。AI社員の PR に混ぜると、マージされるまで毎回くり返され、承認待ちの PR と衝突する。
 */
export function settleBoard(board, policy, { openTaskIds = new Set(), rejectedBy = new Map() } = {}, now = new Date()) {
  const rejected = [];
  for (const t of board.tasks) {
    if (t.status !== 'todo' || t.role === 'human' || !isRejected(t, rejectedBy)) continue;
    finishTask(board, t.id, 'rejected', rejectionNote(rejectedBy.get(t.id)), now);
    rejected.push(t.id);
  }
  return { rejected, blocked: sweepBoard(board, policy, now, openTaskIds) };
}

// ───────────────────────── classify(承認区分) ─────────────────────────

const ARCHIVE_DIR = 'company/inbox/processed/';
const TASK_GOAL_KEYS = ['id', 'title', 'acceptance'];
const TASK_PROGRESS_KEYS = ['status', 'attempts', 'updated', 'notes', 'priority'];

const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** 既存の課題について、自動で反映してよいのは「進める・止める」だけ。それ以外の変更の理由を返す。 */
function taskChangeReasons(base, head) {
  if (base.role === 'human') return sameJson(base, head) ? [] : [`人間担当の課題の変更: ${base.id}`];
  const reasons = [];
  const changed = [...new Set([...Object.keys(base), ...Object.keys(head)])].filter((k) => !sameJson(base[k], head[k]));
  if (changed.some((k) => TASK_GOAL_KEYS.includes(k))) reasons.push(`課題の題名/完了条件の変更: ${base.id}`);
  const terms = changed.filter((k) => !TASK_GOAL_KEYS.includes(k) && !TASK_PROGRESS_KEYS.includes(k));
  if (terms.length) reasons.push(`課題の前提の変更(${terms.join(', ')}): ${base.id}`);
  if (base.status !== 'todo' && head.status !== base.status) reasons.push(`${base.status} の課題の再開: ${base.id}`);
  if (!(head.attempts >= base.attempts)) reasons.push(`試行回数の巻き戻し: ${base.id}`);
  return reasons;
}

/** 規則で検査できないもの(リンク、バイナリ、見つからないもの)の理由。普通のテキストファイルなら null。 */
function uninspectable(root, file) {
  const abs = path.join(root, file);
  let st;
  try { st = fs.lstatSync(abs); } catch { return '見つからない'; }
  if (st.isSymbolicLink()) return 'リンク';
  if (!st.isFile()) return '普通のファイルではない'; // サブモジュールなど
  const buf = fs.readFileSync(abs);
  if (buf.includes(0)) return 'バイナリ';
  if (!isUtf8(buf)) return 'UTF-8 ではない文字コード'; // 表現の検査が文字を読み取れない
  if (buf.subarray(0, 40).toString().startsWith('version https://git-lfs.github.com/')) return 'Git LFS の参照'; // 中身は別の場所にある
  return null;
}

/**
 * 所有者の指示(company/inbox/)を、中身を変えずに processed/ へ移した組を探す。
 * @returns Map(元のパス → 移した先)。消しただけ、書き換えた、移したことにして作った、は含まれない。
 */
function archivedInstructions({ written, removed, baseRoot, headRoot }) {
  const moves = new Map();
  if (!baseRoot || !headRoot) return moves;
  const read = (root, file) => { try { return fs.readFileSync(path.join(root, file)); } catch { return null; } };
  const targets = [...written].filter((p) => p.startsWith(ARCHIVE_DIR) && read(baseRoot, p) === null);
  for (const from of [...removed].filter((p) => INBOX_RE.test(p))) {
    const body = read(baseRoot, from);
    const i = body ? targets.findIndex((to) => read(headRoot, to)?.equals(body)) : -1;
    if (i >= 0) moves.set(from, targets.splice(i, 1)[0]);
  }
  return moves;
}

/**
 * PR の変更ファイルから「自動マージ可(auto)」か「人間の承認が必要(human)」かを決める。
 * policy と base は必ず main(信頼できる側)のものを使うこと。PR 側の policy は読まない。
 * @param files GitHub API の pulls/{n}/files 形式: [{ filename, status, previous_filename? }]
 * @param prs 開いている PR の一覧(changed_files 付き)と、判定中の PR の番号。公開申請の審査中に中身が変わるのを防ぐために使う
 */
export function classify({ files = [], policy, baseRoot, headRoot, prs = [], prNumber }) {
  const reasons = [];
  const a = policy.autonomy ?? {};
  // 変更ファイルの一覧は1ページ目(100件)しか取らない。100件に届いたら続きがありうるので、方針の上限が大きくても自動では通さない
  const maxFiles = Math.min(policy.budget?.max_files_changed_per_pr ?? 40, 99);
  if (files.length === 0) reasons.push('変更ファイルがありません');
  if (files.length > maxFiles) reasons.push(`変更ファイル数 ${files.length} が上限 ${maxFiles} を超過`);
  if (baseRoot && fs.existsSync(path.join(baseRoot, 'company/HALT'))) reasons.push('停止中(company/HALT がある間は自動マージしない)');

  // 書き込み(追加・変更・改名先)と、取り除き(削除・改名元)を分けて扱う
  const paths = new Set();
  const removedOnly = new Set();
  for (const f of files) {
    if (f.status === 'removed') removedOnly.add(f.filename);
    else paths.add(f.filename);
    if (f.previous_filename) removedOnly.add(f.previous_filename);
  }
  for (const p of paths) removedOnly.delete(p);
  if (headRoot) {
    for (const p of paths) {
      const why = uninspectable(headRoot, p);
      if (why) reasons.push(`中身を検査できないファイル(${why}): ${p}`);
    }
  }
  // 追記専用パス(作業記録など): 追加だけを許し、既存ファイルの書き換え・削除・改名は人間の確認
  for (const f of files) {
    if (f.status !== 'added' && matchAny(f.filename, a.append_only_paths)) reasons.push(`既存の記録の変更: ${f.filename}`);
    if (f.previous_filename && matchAny(f.previous_filename, a.append_only_paths)) reasons.push(`既存の記録の変更: ${f.previous_filename}`);
  }
  // 処理済みの指示を inbox から processed/ へ移すのは自動でよい。指示を消す・変える・作り出すのは所有者の確認
  const moves = archivedInstructions({ written: paths, removed: removedOnly, baseRoot, headRoot });
  const archived = new Set(moves.values());
  for (const p of removedOnly) {
    if (TASK_FILE_RE.test(p)) { reasons.push(`課題の削除: ${p}`); continue; }
    if (!moves.has(p)) paths.add(p);
  }

  // 別の PR が release.json を変えようとしている商品(公開申請など)。所有者が見ている間は、ほかの PR で中身を変えない
  const inReview = new Set();
  for (const pr of prs) {
    if (pr.state !== 'open' || pr.number === prNumber || !isOwnPr(pr)) continue;
    for (const f of pr.changed_files ?? []) { const m = RELEASE_RE.exec(f.filename); if (m) inReview.add(m[1]); }
  }

  for (const p of paths) {
    if (matchAny(p, a.protected_paths)) { reasons.push(`保護パス: ${p}`); continue; }
    if (p.startsWith(ARCHIVE_DIR) && !archived.has(p)) { reasons.push(`処理済みの指示の追加・変更・削除: ${p}`); continue; }
    const m = PRODUCT_RE.exec(p);
    if (m) {
      // 公開ゲート: 下書き(draft)の間は自由に作ってよい。公開中の商品に触れる変更と、
      // 状態を draft 以外にする変更(公開申請・取り下げ)は所有者のマージが承認になる。
      if (!baseRoot || !headRoot) { reasons.push(`公開状態を確認できない商品の変更: ${p}`); continue; }
      const relPath = path.join('products', m[1], 'release.json');
      let baseRel = null;
      let headRel = null;
      try { baseRel = readJson(path.join(baseRoot, relPath), null); } catch { baseRel = { status: 'approved' }; }
      try { headRel = readJson(path.join(headRoot, relPath), null); } catch { reasons.push(`release.json を読めません: ${relPath}`); continue; }
      if (baseRel && baseRel.status !== 'draft') { reasons.push(`公開中または取り下げ済みの商品の変更: ${p}`); continue; }
      if (headRel && headRel.status !== 'draft') { reasons.push(`公開申請(release.json の status が ${headRel.status}): ${p}`); continue; }
      if (!baseRel && !headRel) { reasons.push(`release.json のない商品フォルダの変更: ${p}`); continue; }
      if (inReview.has(m[1])) { reasons.push(`release.json の変更が承認待ちの商品の変更: ${p}`); continue; }
    } else if (p.startsWith('products/')) { reasons.push(`商品フォルダの外のファイル(公開ゲートがない): ${p}`); continue; }
    if (!matchAny(p, a.auto_merge_paths)) reasons.push(`自動マージ対象外のパス: ${p}`);
  }

  // 課題ボード: 題名・完了条件・依存の書き換え、止めた課題の再開、人間担当の課題の変更は人間の確認が必要。
  // 新しい課題は未着手で入れる(条件を緩めた課題を、完了した状態で足すと、完了条件を変えたのと同じになる)
  if (baseRoot && headRoot) {
    for (const p of paths) {
      if (!TASK_FILE_RE.test(p)) continue;
      const read = (root) => { try { return readJson(path.join(root, p), null); } catch { return 'broken'; } };
      const base = read(baseRoot);
      const head = read(headRoot);
      if (!head || typeof head !== 'object') { reasons.push(`課題を読めません: ${p}`); continue; }
      if (base === null) {
        if (head.status !== 'todo' || head.attempts !== 0) reasons.push(`着手済み・完了済みの状態で足された課題: ${head.id}`);
      } else if (typeof base !== 'object') reasons.push(`main の課題を読めないため、変更を確かめられません: ${p}`);
      else reasons.push(...taskChangeReasons(base, head));
    }
  }

  return { tier: reasons.length ? 'human' : 'auto', reasons };
}

// ───────────────────────── guard(表現・秘密情報の検査) ─────────────────────────

export const SECRET_PATTERNS = [
  ['anthropic-key', /sk-ant-[A-Za-z0-9_-]{20,}/],
  ['github-token', /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['aws-access-key', /AKIA[0-9A-Z]{16}/],
  ['private-key', /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY(?: BLOCK)?-----/],
  ['stripe-live-key', /(?:sk|rk)_live_[A-Za-z0-9]{20,}/],
  ['polar-token', /polar_(?:oat|pat|at)_[A-Za-z0-9]{20,}/],
  ['apify-token', /apify_api_[A-Za-z0-9]{20,}/],
  ['slack-token', /xox[baprs]-[A-Za-z0-9-]{10,}/],
  ['jetbrains-token', /perm:[A-Za-z0-9+/=_-]+\.[A-Za-z0-9+/=_-]+\.[A-Za-z0-9+/=_-]{20,}/],
  ['openai-key', /sk-(?:proj|svcacct|admin)-[A-Za-z0-9_-]{20,}/],
  ['google-api-key', /AIza[A-Za-z0-9_-]{35}/],
  ['google-oauth-secret', /GOCSPX-[A-Za-z0-9_-]{20,}/],
  ['npm-token', /npm_[A-Za-z0-9]{36}/],
  ['pypi-token', /pypi-AgE[A-Za-z0-9_-]{50,}/],
  ['gitlab-token', /glpat-[A-Za-z0-9_-]{20,}/],
];

const AFFILIATE_PATTERNS = [
  /amazon\.co\.jp\/[^\s"')]*[?&]tag=/i,
  /amzn\.(?:to|asia)\//i,
  /px\.a8\.net/i,
  /af\.moshimo\.com/i,
  /hb\.afl\.rakuten\.co\.jp/i,
  /ck\.jp\.ap\.valuecommerce\.com/i,
];
const DISCLOSURE_RE = /(【PR】|【広告】|\[PR\]|本(?:ページ|記事|サイト)(?:に|は)[^。\n]{0,20}(?:プロモーション|広告)|アフィリエイト広告)/;

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

export function validateRelease(rel, slug) {
  const errors = [];
  if (rel.slug !== slug) errors.push(`slug はディレクトリ名(${slug})と一致させる`);
  if (!['draft', 'approved', 'retired'].includes(rel.status)) errors.push('status は draft/approved/retired');
  if (typeof rel.title !== 'string' || !rel.title.trim()) errors.push('title が必要');
  if (!Number.isInteger(rel.price_jpy) || rel.price_jpy < 0) errors.push('price_jpy は0以上の整数');
  if (rel.ai_disclosure !== true) errors.push('ai_disclosure は true(AI を使って制作したことを開示する)');
  if (!Array.isArray(rel.claims)) errors.push('claims(販売ページで主張する事実の一覧)は配列');
  return errors;
}

/**
 * 拡張子や大きさで検査を省かない(.env や .pem、大きな JSON に紛れた秘密情報を見逃すため)。
 * @param files 検査対象の相対パス配列(存在しないファイルは無視)
 * @returns { ok, findings: [{ file, rule, detail, line? }] }
 */
export function guard({ root, files = [], policy }) {
  const findings = [];
  const g = policy.guard ?? {};
  const banned = (g.banned_patterns ?? []).map((p) => new RegExp(p, 'iu'));
  for (const file of files) {
    const abs = path.join(root, file);
    let st;
    try { st = fs.lstatSync(abs); } catch { continue; }
    if (st.isSymbolicLink()) { findings.push({ file, rule: 'symlink', detail: 'リンクは置けない(検査した中身と実際の中身が変わりうる)。ファイルとして置く' }); continue; }
    if (!st.isFile()) continue;
    const buf = fs.readFileSync(abs);
    const binary = buf.includes(0);
    // バイナリも、読める文字の並びとして秘密情報だけは探す(NUL を除くと UTF-16 の文章も拾える)
    const text = binary ? buf.toString('latin1').replaceAll('\0', '') : buf.toString('utf8');

    for (const [name, re] of SECRET_PATTERNS) {
      const m = re.exec(text);
      if (m) findings.push({ file, rule: 'secret', detail: `秘密情報らしき文字列(${name})`, line: lineOf(text, m.index) });
    }

    const rm = RELEASE_RE.exec(file);
    if (rm) {
      try {
        for (const e of validateRelease(JSON.parse(text), rm[1])) findings.push({ file, rule: 'release', detail: e });
      } catch (e) {
        findings.push({ file, rule: 'release', detail: `JSON として読めません: ${e.message}` });
      }
    }

    if (!binary && matchAny(file, g.public_paths)) {
      for (const re of banned) {
        const m = re.exec(text);
        if (m) findings.push({ file, rule: 'banned-claim', detail: `禁止表現: 「${m[0]}」`, line: lineOf(text, m.index) });
      }
      if (AFFILIATE_PATTERNS.some((re) => re.test(text)) && !DISCLOSURE_RE.test(text.slice(0, 800))) {
        findings.push({ file, rule: 'ad-disclosure', detail: 'アフィリエイトリンクがあるのに、冒頭に広告である旨の表示(【PR】等)がありません' });
      }
    }
  }
  return { ok: findings.length === 0, findings };
}

export function listFiles(root, dirs) {
  const out = [];
  const walk = (rel) => {
    const abs = path.join(root, rel);
    let st;
    try { st = fs.lstatSync(abs); } catch { return; }
    if (!st.isDirectory()) { out.push(rel); return; } // リンクはたどらず、リンクのまま一覧に入れる
    for (const name of fs.readdirSync(abs)) {
      if (name === '.git' || name === 'node_modules') continue;
      walk(rel ? `${rel}/${name}` : name);
    }
  };
  dirs.forEach(walk);
  return out;
}

// ───────────────────────── validate(状態の検証) ─────────────────────────

export function validatePolicy(policy) {
  const errors = [];
  const a = policy?.autonomy;
  const b = policy?.budget;
  if (!a || !Array.isArray(a.auto_merge_paths) || !Array.isArray(a.protected_paths)) errors.push('policy.autonomy.auto_merge_paths / protected_paths が必要');
  for (const k of ['max_heartbeats_per_day', 'max_open_prs', 'max_task_attempts', 'max_new_tasks_per_planning', 'max_files_changed_per_pr']) {
    if (!Number.isInteger(b?.[k]) || b[k] < 0) errors.push(`policy.budget.${k} は0以上の整数`);
  }
  for (const p of policy?.guard?.banned_patterns ?? []) {
    try { new RegExp(p, 'iu'); } catch (e) { errors.push(`policy.guard.banned_patterns の正規表現が不正: ${p}`); }
  }
  return errors;
}

export function validateMetrics(snap, file) {
  const errors = [];
  const r = snap?.revenue;
  if (!r) return [`${file}: revenue がありません`];
  if (!Number.isFinite(r.gross_jpy) || r.gross_jpy < 0) errors.push(`${file}: revenue.gross_jpy は0以上の数値`);
  // 売上は販売基盤の API から機械的に取得した値だけを記録する(エージェントの手入力・推測は不可)
  if (r.gross_jpy > 0 && !(r.verified === true && r.source && r.source !== 'none')) errors.push(`${file}: 売上 > 0 は source(取得元)と verified:true が必須`);
  return errors;
}

export function validateState({ root, policyRoot = root }) {
  const errors = [];
  let policy;
  try { policy = loadPolicy(policyRoot); errors.push(...validatePolicy(policy)); } catch (e) { errors.push(`policy.json: ${e.message}`); }
  const board = loadBoard(root);
  errors.push(...board.errors, ...validateBoard(board, policy));
  const state = path.join(root, 'company/STATE.md');
  if (!fs.existsSync(state)) errors.push('company/STATE.md がありません');
  else if (fs.readFileSync(state, 'utf8').split('\n').length > 150) errors.push('company/STATE.md は150行以内に保つ(古い内容は log へ)');
  if (!fs.existsSync(path.join(root, 'company/CHARTER.md'))) errors.push('company/CHARTER.md がありません');
  const mdir = path.join(root, 'company/metrics');
  if (fs.existsSync(mdir)) {
    for (const f of fs.readdirSync(mdir).filter((x) => x.endsWith('.json'))) {
      try { errors.push(...validateMetrics(readJson(path.join(mdir, f)), `company/metrics/${f}`)); } catch (e) { errors.push(`company/metrics/${f}: ${e.message}`); }
    }
  }
  return { ok: errors.length === 0, errors };
}

// ───────────────────────── preflight(実行してよいか) ─────────────────────────

/** 作業記録は1回の実行につき1ファイル(company/log/YYYY-MM-DD/HHMM-件名.md)。その日のファイル数=実行回数。 */
export function countHeartbeats(root, date) {
  const dir = path.join(root, 'company/log', date);
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).filter((n) => n.endsWith('.md')).length;
}

/** 受け付けていない所有者の指示(company/inbox/ の直下)。承認待ちの PR が処理したものは、main に残っていても除く。 */
export function pendingInbox(root, takenInbox = new Set()) {
  const dir = path.join(root, 'company/inbox');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.isDirectory() && e.name !== 'README.md' && !e.name.startsWith('.'))
    .map((e) => `company/inbox/${e.name}`)
    .filter((p) => !takenInbox.has(p))
    .sort();
}

/**
 * ハートビートの最初に必ず呼ぶ。proceed:false ならトークンを使わず即終了する。
 * mode: 'repair'(状態ファイルが壊れているので修復だけ行う)/ 'intake'(所有者の指示を課題にするだけの回)/ 'work'(通常)
 * 指示の受付を課題の実装と分けるのは、同じ PR に入れると、成果が却下されたときに指示まで巻き込まれるため。
 */
export function preflight({ root, prs = [], now = new Date() }) {
  const date = jstDate(now);
  if (fs.existsSync(path.join(root, 'company/HALT'))) return { proceed: false, reason: 'company/HALT があるため停止中(人間が削除するまで何もしない)', date };
  let policy;
  try { policy = loadPolicy(root); } catch (e) { return { proceed: false, reason: `policy.json を読めません: ${e.message}`, date }; }
  const b = policy.budget;
  const pr = summarizePrs(prs, { now });
  const runsToday = countHeartbeats(root, date) + pr.openedToday;
  const base = { date, runs_today: runsToday, open_prs: pr.open.length, awaiting_review: pr.open.map(({ number, title, created_at }) => ({ number, title, created_at })) };
  if (runsToday >= b.max_heartbeats_per_day) return { ...base, proceed: false, reason: `本日の実行回数が上限(${b.max_heartbeats_per_day})に到達` };
  if (pr.open.length >= b.max_open_prs) return { ...base, proceed: false, reason: `人間の承認待ち PR が上限(${b.max_open_prs})に到達。これ以上積まない` };
  const v = validateState({ root });
  if (!v.ok) {
    if (pr.open.some((p) => REPAIR_TITLE.test(p.title ?? ''))) return { ...base, proceed: false, reason: '修復の PR が承認待ち。同じ修復を重ねない' };
    return { ...base, proceed: true, mode: 'repair', reason: '状態ファイルの検証に失敗。修復のみ行う', errors: v.errors };
  }
  const inbox = pendingInbox(root, pr.takenInbox);
  if (inbox.length) return { ...base, proceed: true, mode: 'intake', inbox };
  return { ...base, proceed: true, mode: 'work' };
}

// ───────────────────────── metrics / dashboard ─────────────────────────

export function snapshotMetrics({ root, prs = [], now = new Date() }) {
  const date = jstDate(now);
  const board = loadBoard(root);
  const count = (s) => board.tasks.filter((t) => t.status === s).length;
  const file = path.join(root, 'company/metrics', `${date}.json`);
  const prev = readJson(file, {});
  const pr = summarizePrs(prs, { now });
  const snap = {
    date,
    ops: { tasks_todo: count('todo'), tasks_done: count('done'), tasks_blocked: count('blocked'), tasks_rejected: count('rejected'), open_prs: pr.open.length, heartbeats_today: countHeartbeats(root, date) },
    // revenue / traffic は販売基盤・解析基盤のコネクタだけが書き込む。未接続の間は 0・source:none のまま。
    revenue: prev.revenue ?? { gross_jpy: 0, source: 'none', verified: false },
    traffic: prev.traffic ?? { visits: null, source: 'none' },
  };
  writeJson(file, snap);
  return snap;
}

/** 最後の作業記録の日付(なければ null)。止まっていることに所有者が気づけるよう、ダッシュボードに出す。 */
function lastLogDate(root) {
  const dir = path.join(root, 'company/log');
  if (!fs.existsSync(dir)) return null;
  return fs.readdirSync(dir).filter((d) => DATE_RE.test(d) && countHeartbeats(root, d) > 0).sort().at(-1) ?? null;
}

function latestMetrics(root) {
  const dir = path.join(root, 'company/metrics');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  return files.length ? readJson(path.join(dir, files.at(-1))) : null;
}

export function renderDashboard({ root, prs = [], now = new Date() }) {
  const policy = loadPolicy(root);
  const board = loadBoard(root);
  const pr = summarizePrs(prs, { now });
  const m = latestMetrics(root);
  const halted = fs.existsSync(path.join(root, 'company/HALT'));
  const outbox = listFiles(root, ['company/outbox']).filter((f) => f.endsWith('.md'));
  const by = (s) => board.tasks.filter((t) => t.status === s);
  const row = (t) => `| ${t.id} | ${t.title} | ${t.role} | ${t.priority} | ${t.attempts} |`;
  const lines = [];
  lines.push('# ダッシュボード', '', `> 自動生成(${jstDate(now)})。手で編集しない。生成: \`node ops/cli.mjs dashboard\``, '');
  lines.push(`- 稼働状態: ${halted ? '**停止中(company/HALT あり)**' : '稼働中'}`);
  lines.push(`- 本日の実行: ${countHeartbeats(root, jstDate(now))} / 上限 ${policy.budget.max_heartbeats_per_day} 回`);
  const last = lastLogDate(root);
  lines.push(`- 最後の作業記録: ${last ? `${last}(${Math.round((Date.parse(jstDate(now)) - Date.parse(last)) / 864e5)}日前)` : 'なし'}`);
  lines.push(`- 承認待ち PR: ${pr.open.length} / 上限 ${policy.budget.max_open_prs} 件`);
  if (m) {
    const r = m.revenue;
    lines.push(`- 売上(${m.date} 時点): ¥${r.gross_jpy.toLocaleString('ja-JP')}(取得元: ${r.source}${r.verified ? '・検証済み' : '・未接続'})`);
  }
  lines.push('', '## あなた(人間)の対応が必要なもの', '');
  const human = board.tasks.filter((t) => t.role === 'human' && t.status === 'todo');
  const blocked = by('blocked');
  if (!human.length && !blocked.length && !pr.open.length && !outbox.length) lines.push('なし');
  for (const p of pr.open) {
    if (p.wip) lines.push(`- PR #${p.number} は作業中。半日たってもこのままなら、途中で止まっている(クローズ=却下 / \`${RETRY_LABEL}\` ラベルを付けてからクローズ=やり直し): ${p.title}`);
    else lines.push(`- PR #${p.number} の確認(マージ=承認 / クローズ=却下 / \`${RETRY_LABEL}\` ラベルを付けてからクローズ=やり直し): ${p.title}`);
  }
  for (const t of human) lines.push(`- ${t.id} ${t.title} — 完了条件: ${t.acceptance.join(' / ')}`);
  for (const t of blocked) lines.push(`- ${t.id} が停止中: ${t.title} — ${t.notes ?? ''}`);
  for (const f of outbox) lines.push(`- 依頼・報告: \`${f}\``);
  lines.push('', '## 次に着手する課題(優先順)', '');
  const { task } = nextTask(board, { ...pr, maxAttempts: policy.budget.max_task_attempts });
  const todo = by('todo').filter((t) => t.role !== 'human').sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id));
  if (!todo.length) lines.push('なし(次回の計画で補充)');
  else {
    lines.push('| ID | 課題 | 担当 | 優先度 | 試行 |', '|---|---|---|---|---|', ...todo.slice(0, 10).map(row));
    if (task) lines.push('', `次回の着手予定: **${task.id}**`);
  }
  lines.push('', '## 進捗', '', `- 完了 ${by('done').length} 件 / 未着手 ${by('todo').length} 件 / 停止 ${blocked.length} 件 / 却下 ${by('rejected').length} 件`, '');
  const out = lines.join('\n');
  fs.writeFileSync(path.join(root, 'company/DASHBOARD.md'), out);
  return out;
}

// ───────────────────────── CLI ─────────────────────────

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[i + 1];
      if (v === undefined || v.startsWith('--')) args[k] = true;
      else { (args[k] = k in args ? [].concat(args[k], v) : v); i++; }
    } else args._.push(a);
  }
  return args;
}

/**
 * ops/list-prs.mjs が保存した PR の一覧を読む。
 * 渡し忘れ・取得の失敗・情報の不足を「承認待ちなし」と取り違えないよう、そろっていなければ止める。
 */
export function readPrs(file) {
  if (typeof file !== 'string') throw new Error('--prs が必要です(node ops/list-prs.mjs で作る)');
  const prs = readJson(path.resolve(file));
  if (!Array.isArray(prs)) throw new Error(`PR の一覧ではありません: ${file}`);
  const bare = prs.find((pr) => pr.state === 'open' && isOwnPr(pr) && !Array.isArray(pr.changed_files));
  if (bare) throw new Error(`PR #${bare.number} の changed_files がありません(node ops/list-prs.mjs で作り直す)`);
  return prs;
}

const print = (o) => console.log(typeof o === 'string' ? o : JSON.stringify(o, null, 2));

const HELP = `AI社員システム CLI(--prs には node ops/list-prs.mjs --out prs.json で作った PR の一覧を渡す)
  preflight --prs prs.json                   実行してよいか(HALT・回数上限・承認待ち上限・状態検証・未処理の指示)
  validate  [--root dir] [--policy-root dir] 状態ファイルの検証(失敗時は終了コード1)
  guard     [--root dir] [--policy-root dir] [--files files.json | --all]   表現・秘密情報の検査
  classify  --files files.json --base dir --head dir --prs prs.json --pr 番号 [--policy-root dir]   承認区分(auto/human)
  board next --prs prs.json                  次に着手する1件(なければ、計画してよいかと待っている理由)
  board add --prs prs.json --title t --acceptance a [--acceptance b] [--role builder|analyst|human] [--priority 1-5] [--product slug] [--depends T-0001] [--note 補足]
  board claim <id> | board finish <id> <done|blocked|rejected|todo> [--note 理由]
  board settle --prs prs.json                却下された課題と試行回数が尽きた課題を止める(GitHub Actions 専用)
  metrics --prs prs.json                     本日の KPI スナップショットを書き出す(GitHub Actions 専用)
  dashboard --prs prs.json                   company/DASHBOARD.md を再生成(GitHub Actions 専用)`;

function main(argv) {
  const args = parseArgs(argv);
  const [cmd, sub, ...rest] = args._;
  const root = path.resolve(args.root ?? DEFAULT_ROOT);
  const policyRoot = path.resolve(args['policy-root'] ?? root);
  switch (cmd) {
    case 'preflight': return print(preflight({ root, prs: readPrs(args.prs) }));
    case 'validate': {
      const r = validateState({ root, policyRoot });
      print(r);
      return r.ok ? 0 : 1;
    }
    case 'guard': {
      const policy = loadPolicy(policyRoot);
      let files;
      if (args.files) files = readJson(path.resolve(args.files)).filter((f) => f.status !== 'removed').map((f) => f.filename);
      else files = listFiles(root, ['products', 'site', 'content', 'company', 'ops', 'tests', 'reports', 'research_notes', 'README.md', 'CLAUDE.md', '.claude', '.github']);
      const r = guard({ root, files, policy });
      print(r);
      return r.ok ? 0 : 1;
    }
    case 'classify': {
      if (!Number.isInteger(Number(args.pr))) throw new Error('--pr(判定する PR の番号)が必要です');
      const r = classify({
        files: readJson(path.resolve(args.files)), policy: loadPolicy(policyRoot), baseRoot: path.resolve(args.base), headRoot: path.resolve(args.head),
        prs: readPrs(args.prs), prNumber: Number(args.pr),
      });
      print(r);
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `tier=${r.tier}\nreasons=${JSON.stringify(r.reasons)}\n`);
      return 0;
    }
    case 'board': {
      const policy = loadPolicy(root);
      const board = loadBoard(root);
      if (board.errors.length) { print({ ok: false, errors: board.errors }); return 1; }
      const pr = ['next', 'add', 'settle'].includes(sub) ? summarizePrs(readPrs(args.prs)) : null;
      if (sub === 'next') return print(nextTask(board, { ...pr, maxAttempts: policy.budget.max_task_attempts }));
      if (sub === 'settle' && fs.existsSync(path.join(root, 'company/HALT'))) return print({ skipped: 'company/HALT がある間は何も変えない' });
      let result;
      if (sub === 'add') {
        result = addTask(board, {
          title: args.title, role: args.role ?? 'builder', priority: Number(args.priority ?? 3),
          acceptance: [].concat(args.acceptance ?? []), product: args.product === true ? undefined : args.product,
          depends_on: [].concat(args.depends ?? []), notes: args.note === true ? undefined : args.note, usedUpTo: pr.maxTaskNumber,
        });
      } else if (sub === 'claim') result = claimTask(board, rest[0], policy);
      else if (sub === 'finish') result = finishTask(board, rest[0], rest[1], args.note === true ? undefined : args.note);
      else if (sub === 'settle') result = settleBoard(board, policy, pr);
      else { print(HELP); return 1; }
      const errors = validateBoard(board, policy);
      if (errors.length) { print({ ok: false, errors }); return 1; }
      saveBoard(root, board);
      return print(result);
    }
    case 'metrics': return print(snapshotMetrics({ root, prs: readPrs(args.prs) }));
    case 'dashboard': renderDashboard({ root, prs: readPrs(args.prs) }); return print({ ok: true, file: 'company/DASHBOARD.md' });
    default: print(HELP); return cmd && cmd !== 'help' ? 1 : 0;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2)) ?? 0;
  } catch (e) {
    console.error(`error: ${e.message}`);
    process.exitCode = 2;
  }
}
