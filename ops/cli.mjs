#!/usr/bin/env node
// ops/cli.mjs — AI社員システムの決定論的ツール群(依存パッケージなし)。
// エージェントの「判断」に任せてはいけない処理(予算・承認区分・表現検査・状態検証)をここに置く。
// 使い方: node ops/cli.mjs <command> [--key value ...]   (一覧は `node ops/cli.mjs help`)

import fs from 'node:fs';
import path from 'node:path';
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
    if (t.status === 'todo' && t.role !== 'human' && t.attempts >= max) errors.push(`${at}: attempts が上限(${max})。blocked にする`);
  }
  for (const t of board.tasks) {
    for (const d of t.depends_on ?? []) if (!ids.has(d)) errors.push(`task ${t.id}: depends_on の ${d} が存在しない`);
  }
  return errors;
}

const TASK_IN_TITLE = /\[(T-\d{4})\]/g;

/** GitHub の PR 一覧(state=all)から、ボード判断に必要な事実だけを取り出す。 */
export function summarizePrs(prs = [], { now = new Date(), headPrefix = 'claude/' } = {}) {
  const today = jstDate(now);
  const openTaskIds = new Set();
  const rejectedTaskIds = new Set();
  const open = [];
  let openedToday = 0;
  for (const pr of prs) {
    if (!String(pr.head?.ref ?? '').startsWith(headPrefix)) continue;
    const ids = [...String(pr.title ?? '').matchAll(TASK_IN_TITLE)].map((m) => m[1]);
    if (pr.state === 'open') {
      open.push({ number: pr.number, title: pr.title, created_at: pr.created_at, labels: (pr.labels ?? []).map((l) => l.name) });
      ids.forEach((id) => openTaskIds.add(id));
      if (pr.created_at && jstDate(new Date(pr.created_at)) === today) openedToday += 1;
    } else if (!pr.merged_at) {
      ids.forEach((id) => rejectedTaskIds.add(id));
    }
  }
  // 開いている PR がある課題は「審査中」であって却下ではない
  for (const id of openTaskIds) rejectedTaskIds.delete(id);
  return { openTaskIds, rejectedTaskIds, open, openedToday };
}

/** 次に着手する1件を決定論的に選ぶ。却下された PR の課題は needs_triage として返す。 */
export function nextTask(board, { openTaskIds = new Set(), rejectedTaskIds = new Set(), maxAttempts = 3 } = {}) {
  const byId = new Map(board.tasks.map((t) => [t.id, t]));
  const needsTriage = board.tasks.filter((t) => t.status === 'todo' && rejectedTaskIds.has(t.id)).map((t) => t.id);
  const eligible = board.tasks.filter(
    (t) =>
      t.status === 'todo' &&
      t.role !== 'human' &&
      !openTaskIds.has(t.id) &&
      !rejectedTaskIds.has(t.id) &&
      t.attempts < maxAttempts &&
      (t.depends_on ?? []).every((d) => byId.get(d)?.status === 'done'),
  );
  eligible.sort((a, b) => a.priority - b.priority || a.created.localeCompare(b.created) || a.id.localeCompare(b.id));
  return { task: eligible[0] ?? null, needs_triage: needsTriage, in_review: [...openTaskIds] };
}

export function addTask(board, { title, role = 'builder', priority = 3, acceptance = [], product, depends_on = [], notes }, now = new Date()) {
  const n = board.tasks.reduce((m, t) => Math.max(m, Number(String(t.id).slice(2)) || 0), 0) + 1;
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

/** attempts が上限に達した todo を blocked に倒す(無限リトライ防止)。 */
export function sweepBoard(board, policy, now = new Date()) {
  const max = policy?.budget?.max_task_attempts ?? 3;
  const swept = [];
  for (const t of board.tasks) {
    if (t.status === 'todo' && t.role !== 'human' && t.attempts >= max) {
      t.status = 'blocked';
      t.updated = jstDate(now);
      t.notes = `${t.notes ? t.notes + ' / ' : ''}試行${t.attempts}回で未完了のため自動停止。人間の判断が必要。`;
      swept.push(t.id);
    }
  }
  return swept;
}

// ───────────────────────── classify(承認区分) ─────────────────────────

const RELEASE_RE = /^products\/([^/]+)\/release\.json$/;
const PRODUCT_RE = /^products\/([^/]+)\//;

/**
 * PR の変更ファイルから「自動マージ可(auto)」か「人間の承認が必要(human)」かを決める。
 * policy と base は必ず main(信頼できる側)のものを使うこと。PR 側の policy は読まない。
 * @param files GitHub API の pulls/{n}/files 形式: [{ filename, status, previous_filename? }]
 */
export function classify({ files = [], policy, baseRoot, headRoot }) {
  const reasons = [];
  const a = policy.autonomy ?? {};
  const maxFiles = policy.budget?.max_files_changed_per_pr ?? 40;
  if (files.length === 0) reasons.push('変更ファイルがありません');
  if (files.length > maxFiles) reasons.push(`変更ファイル数 ${files.length} が上限 ${maxFiles} を超過`);

  // 書き込み(追加・変更・改名先)と、取り除き(削除・改名元)を分けて扱う
  const paths = new Set();
  const removedOnly = new Set();
  for (const f of files) {
    if (f.status === 'removed') removedOnly.add(f.filename);
    else paths.add(f.filename);
    if (f.previous_filename) removedOnly.add(f.previous_filename);
  }
  for (const p of paths) removedOnly.delete(p);
  // 追記専用パス(作業記録など): 追加だけを許し、既存ファイルの書き換え・削除・改名は人間の確認
  for (const f of files) {
    if (f.status !== 'added' && matchAny(f.filename, a.append_only_paths)) reasons.push(`既存の記録の変更: ${f.filename}`);
    if (f.previous_filename && matchAny(f.previous_filename, a.append_only_paths)) reasons.push(`既存の記録の変更: ${f.previous_filename}`);
  }
  for (const p of removedOnly) {
    if (TASK_FILE_RE.test(p)) { reasons.push(`課題の削除: ${p}`); continue; }
    // 例: 処理済みの指示を inbox から processed/ へ移す。取り除くだけなら自動で可。
    if (!matchAny(p, a.removable_paths)) paths.add(p);
  }

  for (const p of paths) {
    if (matchAny(p, a.protected_paths)) { reasons.push(`保護パス: ${p}`); continue; }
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
    }
    if (!matchAny(p, a.auto_merge_paths)) reasons.push(`自動マージ対象外のパス: ${p}`);
  }

  // 課題ボード: 題名や完了条件の書き換え(ゴールの移動)と、人間担当の課題の変更は人間の確認が必要
  if (baseRoot && headRoot) {
    for (const p of paths) {
      if (!TASK_FILE_RE.test(p)) continue;
      const base = readJson(path.join(baseRoot, p), null);
      if (!base) continue; // 新規の課題
      let head;
      try { head = readJson(path.join(headRoot, p), null); } catch { head = null; }
      if (!head) { reasons.push(`課題を読めません: ${p}`); continue; }
      if (base.role === 'human') {
        if (JSON.stringify(base) !== JSON.stringify(head)) reasons.push(`人間担当の課題の変更: ${base.id}`);
      } else if (head.id !== base.id || head.title !== base.title || JSON.stringify(head.acceptance) !== JSON.stringify(base.acceptance)) {
        reasons.push(`課題の題名/完了条件の変更: ${base.id}`);
      }
    }
  }

  return { tier: reasons.length ? 'human' : 'auto', reasons };
}

// ───────────────────────── guard(表現・秘密情報の検査) ─────────────────────────

const TEXT_EXT = new Set(['.md', '.mdx', '.html', '.htm', '.json', '.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.css', '.txt', '.yml', '.yaml', '.py', '.csv', '.svg', '.xml', '.toml', '.sh', '']);

export const SECRET_PATTERNS = [
  ['anthropic-key', /sk-ant-[A-Za-z0-9_-]{20,}/],
  ['github-token', /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['aws-access-key', /AKIA[0-9A-Z]{16}/],
  ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ['stripe-live-key', /(?:sk|rk)_live_[A-Za-z0-9]{20,}/],
  ['polar-token', /polar_(?:oat|pat|at)_[A-Za-z0-9]{20,}/],
  ['apify-token', /apify_api_[A-Za-z0-9]{20,}/],
  ['slack-token', /xox[baprs]-[A-Za-z0-9-]{10,}/],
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
 * @param files 検査対象の相対パス配列(存在しないファイルは無視)
 * @returns { ok, findings: [{ file, rule, detail, line? }] }
 */
export function guard({ root, files = [], policy }) {
  const findings = [];
  const g = policy.guard ?? {};
  const banned = (g.banned_patterns ?? []).map((p) => new RegExp(p, 'iu'));
  for (const file of files) {
    const abs = path.join(root, file);
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) continue;
    if (!TEXT_EXT.has(path.extname(file).toLowerCase())) continue;
    if (fs.statSync(abs).size > 1_000_000) continue;
    const text = fs.readFileSync(abs, 'utf8');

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

    if (matchAny(file, g.public_paths)) {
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
    if (!fs.existsSync(abs)) return;
    const st = fs.statSync(abs);
    if (st.isFile()) { out.push(rel); return; }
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

/**
 * ハートビートの最初に必ず呼ぶ。proceed:false ならトークンを使わず即終了する。
 * mode: 'work'(通常) / 'repair'(状態ファイルが壊れているので修復だけ行う)
 */
export function preflight({ root, prs = [], now = new Date() }) {
  const date = jstDate(now);
  if (fs.existsSync(path.join(root, 'company/HALT'))) return { proceed: false, reason: 'company/HALT があるため停止中(人間が削除するまで何もしない)', date };
  let policy;
  try { policy = loadPolicy(root); } catch (e) { return { proceed: false, reason: `policy.json を読めません: ${e.message}`, date }; }
  const b = policy.budget;
  const pr = summarizePrs(prs, { now });
  const runsToday = countHeartbeats(root, date) + pr.openedToday;
  const base = { date, runs_today: runsToday, open_prs: pr.open.length };
  if (runsToday >= b.max_heartbeats_per_day) return { ...base, proceed: false, reason: `本日の実行回数が上限(${b.max_heartbeats_per_day})に到達` };
  if (pr.open.length >= b.max_open_prs) return { ...base, proceed: false, reason: `人間の承認待ち PR が上限(${b.max_open_prs})に到達。これ以上積まない` };
  const v = validateState({ root });
  if (!v.ok) return { ...base, proceed: true, mode: 'repair', reason: '状態ファイルの検証に失敗。修復のみ行う', errors: v.errors };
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
  lines.push(`- 承認待ち PR: ${pr.open.length} / 上限 ${policy.budget.max_open_prs} 件`);
  if (m) {
    const r = m.revenue;
    lines.push(`- 売上(${m.date} 時点): ¥${r.gross_jpy.toLocaleString('ja-JP')}(取得元: ${r.source}${r.verified ? '・検証済み' : '・未接続'})`);
  }
  lines.push('', '## あなた(人間)の対応が必要なもの', '');
  const human = board.tasks.filter((t) => t.role === 'human' && t.status === 'todo');
  const blocked = by('blocked');
  if (!human.length && !blocked.length && !pr.open.length && !outbox.length) lines.push('なし');
  for (const p of pr.open) lines.push(`- PR #${p.number} の確認(マージ=承認 / クローズ=却下): ${p.title}`);
  for (const t of human) lines.push(`- ${t.id} ${t.title} — 完了条件: ${t.acceptance.join(' / ')}`);
  for (const t of blocked) lines.push(`- ${t.id} が停止中: ${t.title} — ${t.notes ?? ''}`);
  for (const f of outbox) lines.push(`- 依頼・報告: \`${f}\``);
  lines.push('', '## 次に着手する課題(優先順)', '');
  const { task } = nextTask(board, { openTaskIds: pr.openTaskIds, rejectedTaskIds: pr.rejectedTaskIds, maxAttempts: policy.budget.max_task_attempts });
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

const readPrs = (file) => (file ? readJson(path.resolve(file), []) : []);
const print = (o) => console.log(typeof o === 'string' ? o : JSON.stringify(o, null, 2));

const HELP = `AI社員システム CLI
  preflight [--prs prs.json]                 実行してよいか(HALT・回数上限・承認待ち上限・状態検証)
  validate  [--root dir] [--policy-root dir] 状態ファイルの検証(失敗時は終了コード1)
  guard     [--root dir] [--policy-root dir] [--files files.json | --all]   表現・秘密情報の検査
  classify  --files files.json --base dir --head dir [--policy-root dir]    承認区分(auto/human)
  board next [--prs prs.json]                次に着手する1件
  board add --title t --acceptance a [--acceptance b] [--role builder|analyst|human] [--priority 1-5] [--product slug] [--depends T-0001]
  board claim <id> | board finish <id> <done|blocked|rejected|todo> [--note 理由] | board sweep
  metrics [--prs prs.json]                   本日の KPI スナップショットを書き出す(GitHub Actions 専用)
  dashboard [--prs prs.json]                 company/DASHBOARD.md を再生成(GitHub Actions 専用)
prs.json は: gh api "repos/OWNER/REPO/pulls?state=all&per_page=50" > prs.json`;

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
      else files = listFiles(root, ['products', 'site', 'content', 'company', 'ops', 'README.md', 'CLAUDE.md', '.claude', '.github']);
      const r = guard({ root, files, policy });
      print(r);
      return r.ok ? 0 : 1;
    }
    case 'classify': {
      const r = classify({ files: readJson(path.resolve(args.files)), policy: loadPolicy(policyRoot), baseRoot: path.resolve(args.base), headRoot: path.resolve(args.head) });
      print(r);
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `tier=${r.tier}\nreasons=${JSON.stringify(r.reasons)}\n`);
      return 0;
    }
    case 'board': {
      const policy = loadPolicy(root);
      const board = loadBoard(root);
      if (board.errors.length) { print({ ok: false, errors: board.errors }); return 1; }
      if (sub === 'next') {
        const pr = summarizePrs(readPrs(args.prs));
        return print(nextTask(board, { openTaskIds: pr.openTaskIds, rejectedTaskIds: pr.rejectedTaskIds, maxAttempts: policy.budget.max_task_attempts }));
      }
      let result;
      if (sub === 'add') {
        result = addTask(board, {
          title: args.title, role: args.role ?? 'builder', priority: Number(args.priority ?? 3),
          acceptance: [].concat(args.acceptance ?? []), product: args.product === true ? undefined : args.product,
          depends_on: [].concat(args.depends ?? []), notes: args.note === true ? undefined : args.note,
        });
      } else if (sub === 'claim') result = claimTask(board, rest[0], policy);
      else if (sub === 'finish') result = finishTask(board, rest[0], rest[1], args.note === true ? undefined : args.note);
      else if (sub === 'sweep') result = { swept: sweepBoard(board, policy) };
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
