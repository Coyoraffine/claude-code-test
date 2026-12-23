import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { DEFAULT_ROOT } from '../ops/cli.mjs';

const settings = JSON.parse(fs.readFileSync(path.join(DEFAULT_ROOT, '.claude/settings.json'), 'utf8'));

/**
 * 仮の origin と、main に未送信のコミット「2」がある作業用のリポジトリを作る。
 * フックは、.claude/settings.json の SessionStart に書いた命令そのもので入れる。
 */
function makeRepos() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'push-'));
  const work = path.join(dir, 'work');
  fs.cpSync(path.join(DEFAULT_ROOT, 'ops/git-hooks'), path.join(work, 'ops/git-hooks'), { recursive: true });
  const id = { NAME: 'test', EMAIL: 'test@example.invalid' };
  const env = {
    PATH: process.env.PATH, HOME: dir, GIT_CONFIG_NOSYSTEM: '1', CLAUDE_PROJECT_DIR: work,
    GIT_AUTHOR_NAME: id.NAME, GIT_AUTHOR_EMAIL: id.EMAIL, GIT_COMMITTER_NAME: id.NAME, GIT_COMMITTER_EMAIL: id.EMAIL,
  };
  const terminal = (command) => spawnSync('sh', ['-c', command], { cwd: work, env, encoding: 'utf8' });
  const session = (command) => spawnSync('sh', ['-c', command], { cwd: work, env: { ...env, CLAUDECODE: '1' }, encoding: 'utf8' });
  const made = terminal(`git init -q --bare -b main ../origin.git && git init -q -b main && git add . && git commit -qm 1
    git remote add origin ../origin.git && git push -q -u origin main && git commit -q --allow-empty -m 2`);
  assert.equal(made.status, 0, made.stderr);
  for (const { command } of settings.hooks.SessionStart.flatMap((h) => h.hooks)) assert.equal(terminal(command).status, 0);
  const branches = () => terminal("git -C ../origin.git for-each-ref --format='%(refname:short)=%(subject)' refs/heads").stdout.trim().split('\n');
  return { terminal, session, branches };
}

test('pre-push: セッションからは、どの書き方でも main へ直接 push できない', () => {
  const { session, branches } = makeRepos();
  const blocked = (command) => {
    const r = session(command);
    assert.notEqual(r.status, 0, command);
    assert.match(r.stderr, /main への直接の push は止めています/, command);
  };
  for (const c of ['git push', 'git push -u origin HEAD', 'git push origin +HEAD:refs/heads/main', 'git push --all', 'git push origin :main', 'cd ops && git push']) blocked(c);
  assert.equal(session('git switch -q -c claude/x && git push -q origin HEAD && git commit -q --allow-empty -m 3').status, 0);
  blocked('git push origin claude/x:main');
  blocked('git push origin claude/x main'); // 2つ目以降の送り先が main でも、まとめて止める
  assert.deepEqual(branches(), ['claude/x=2', 'main=1']);
});

test('pre-push: 自分のブランチへの push は通る(main で止められたあと、そのまま移った場合も)', () => {
  const { session, branches } = makeRepos();
  assert.notEqual(session('git push -u origin HEAD').status, 0);
  const r = session('git switch -q -c claude/x && git push -u origin HEAD');
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(branches(), ['claude/x=2', 'main=1']);
});

test('pre-push: 所有者が自分の端末から行う push は止めない', () => {
  const { terminal, branches } = makeRepos();
  const r = terminal('git push');
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(branches(), ['main=2']);
});
