import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { collectPrs, repoFromUrl } from '../ops/list-prs.mjs';
import { DEFAULT_ROOT, readPrs } from '../ops/cli.mjs';

const REPO = { full_name: 'owner/repo' };
const pr = (number, over = {}) => ({
  number, title: `[T-${String(number).padStart(4, '0')}] 作業`, state: 'open', merged_at: null, created_at: '2026-12-16T01:00:00Z', labels: [], user: { login: 'someone' }, body: '本文', ...over,
  head: { ref: 'claude/hb', repo: REPO, ...over.head }, base: { ref: 'main', repo: REPO },
});
const fork = { head: { ref: 'claude/hb', repo: { full_name: 'stranger/repo' } } };

/** 実際の API のように、state・ページで区切って返す。 */
const api = ({ open = [], closed = [], files = {} }, seen = []) => (url) => {
  seen.push(url);
  const q = new URL(`https://x/${url}`);
  const page = Number(q.searchParams.get('page'));
  const list = /\/files$/.test(q.pathname) ? files[q.pathname.split('/').at(-2)] ?? [] : { open, closed }[q.searchParams.get('state')];
  return list.slice((page - 1) * 100, page * 100);
};

test('collectPrs: 他人の PR が何百件あっても、自分の承認待ちが漏れない', () => {
  const open = [pr(1), ...Array.from({ length: 250 }, (_, i) => pr(i + 2, fork))];
  const seen = [];
  const prs = collectPrs('owner/repo', api({ open, files: { 1: [{ filename: 'company/STATE.md', status: 'modified', patch: '...' }] } }, seen));
  assert.equal(prs.length, 251);
  assert.deepEqual(prs[0].changed_files, [{ filename: 'company/STATE.md', status: 'modified' }]);
  assert.deepEqual(seen.filter((u) => u.includes('/files')), ['repos/owner/repo/pulls/1/files?per_page=100&page=1']); // 他人の PR の中身は取りに行かない
  assert.ok(prs.every((p) => !('user' in p) && !('body' in p))); // 他人の名前や本文を保存しない
});

test('collectPrs: 読んでいる間に閉じられた PR は「閉じた」として扱い、改名元を残す', () => {
  const prs = collectPrs('owner/repo', api({
    open: [pr(1), pr(2)], closed: [pr(1, { state: 'closed' }), pr(3, { state: 'closed', merged_at: '2026-12-15T00:00:00Z' })],
    files: { 2: [{ filename: 'company/inbox/processed/a.md', status: 'renamed', previous_filename: 'company/inbox/a.md', sha: 'x' }] },
  }));
  assert.deepEqual(prs.map((p) => [p.number, p.state]), [[1, 'closed'], [2, 'open'], [3, 'closed']]);
  assert.equal(prs[1].changed_files[0].previous_filename, 'company/inbox/a.md');
  assert.equal(prs[0].changed_files, undefined);
});

test('collectPrs: 応答が一覧でない・開いている PR を読み切れないときは失敗する。閉じた PR は直近だけでよい', () => {
  assert.throws(() => collectPrs('owner/repo', () => ({ message: 'Not Found' })), /一覧ではない応答/);
  const many = (state) => Array.from({ length: 2100 }, (_, i) => pr(i + 1, { state, ...fork }));
  assert.throws(() => collectPrs('owner/repo', api({ open: many('open') })), /読み切れない/);
  assert.equal(collectPrs('owner/repo', api({ closed: many('closed') })).length, 300);
});

test('repoFromUrl: リモートの URL の書き方によらず owner/name を取り出す', () => {
  for (const url of ['https://github.com/Owner/my.repo\n', 'https://github.com/Owner/my.repo.git', 'git@github.com:Owner/my.repo.git', 'http://local_proxy@127.0.0.1:41000/git/Owner/my.repo']) assert.equal(repoFromUrl(url), 'Owner/my.repo', url);
  assert.equal(repoFromUrl(''), null);
});

test('list-prs: 途中で失敗したら、前回の一覧も残さない', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'list-prs-'));
  const out = path.join(dir, 'prs.json');
  const gh = (script) => fs.writeFileSync(path.join(dir, 'gh'), `#!/bin/sh\n${script}\n`, { mode: 0o755 });
  const run = () => spawnSync(process.execPath, [path.join(DEFAULT_ROOT, 'ops/list-prs.mjs'), '--out', out, '--repo', 'owner/repo'], { encoding: 'utf8', env: { ...process.env, PATH: `${dir}${path.delimiter}${process.env.PATH}` } });

  gh('echo "[]"');
  assert.equal(run().status, 0);
  assert.deepEqual(readPrs(out), []);

  gh('case "$2" in *state=open*) echo "[]";; *) echo "HTTP 502: Bad Gateway" >&2; exit 1;; esac');
  const r = run();
  assert.equal(r.status, 1);
  assert.match(r.stderr, /取れませんでした.*502/);
  assert.equal(fs.existsSync(out), false);
});
