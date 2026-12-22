#!/usr/bin/env node
// ops/list-prs.mjs — PR の一覧を GitHub から取り、1つのファイルに保存する(ops/cli.mjs の --prs に渡す)。
// 使い方: node ops/list-prs.mjs --out .git/hb-prs.json [--repo owner/name]
// AI社員が出した承認待ちの PR には、変更したファイルの一覧(changed_files)も付ける。
// 途中で失敗したら何も保存しない。「取れなかった」を「承認待ちがない」と取り違えると、上限を超えて仕事を積むため。

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isOwnPr } from './cli.mjs';

const PER_PAGE = 100;

/** 満杯でないページが出るまで順に読む(gh の --paginate は、最初のページで黙って止まることがある)。 */
function readPages(fetchJson, url, maxPages, { mustFinish = true } = {}) {
  const all = [];
  for (let page = 1; page <= maxPages; page++) {
    const list = fetchJson(`${url}${url.includes('?') ? '&' : '?'}per_page=${PER_PAGE}&page=${page}`);
    if (!Array.isArray(list)) throw new Error(`一覧ではない応答: ${url}`);
    all.push(...list);
    if (list.length < PER_PAGE) return all;
  }
  if (mustFinish) throw new Error(`件数が多すぎて読み切れない: ${url}`);
  return all;
}

/** 判断に使う項目だけを残す(他人の PR の本文や名前を保存しない)。 */
const slim = (pr) => ({
  number: pr.number, title: pr.title, state: pr.state, created_at: pr.created_at, merged_at: pr.merged_at ?? null,
  labels: (pr.labels ?? []).map((l) => ({ name: l.name })),
  head: { ref: pr.head?.ref, repo: pr.head?.repo ? { full_name: pr.head.repo.full_name } : null },
  base: { ref: pr.base?.ref, repo: { full_name: pr.base?.repo?.full_name } },
});

/** @param fetchJson GitHub REST API のパスを受け取り、応答を返す関数 */
export function collectPrs(repo, fetchJson) {
  const url = `repos/${repo}/pulls`;
  // 開いている PR は全部読む(まとめて新しい順に取ると、他人の PR に埋もれて自分の承認待ちが漏れる)。閉じた PR は直近だけでよい
  const open = readPages(fetchJson, `${url}?state=open&sort=created&direction=asc`, 20);
  const closed = readPages(fetchJson, `${url}?state=closed&sort=updated&direction=desc`, 3, { mustFinish: false });
  const byNumber = new Map();
  // 読んでいる間に閉じられた PR は両方に出る。後から読んだ「閉じた」の方を使う
  for (const pr of [...open, ...closed]) byNumber.set(pr.number, slim(pr));
  const prs = [...byNumber.values()];
  for (const pr of prs) {
    if (pr.state !== 'open' || !isOwnPr(pr)) continue;
    pr.changed_files = readPages(fetchJson, `${url}/${pr.number}/files`, 30)
      .map(({ filename, status, previous_filename }) => ({ filename, status, ...(previous_filename ? { previous_filename } : {}) }));
  }
  return prs;
}

/** リモートの URL の最後の2つが owner/name(クラウドでは中継用の URL になっていることもある)。 */
export const repoFromUrl = (url) => /([^/:\s]+\/[^/\s]+?)(?:\.git)?\/?\s*$/.exec(url ?? '')?.[1] ?? null;

function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (r.error || r.status !== 0) throw new Error(`${cmd} ${args.join(' ')}: ${(r.error?.message ?? r.stderr ?? '').trim().split('\n')[0]}`);
  return r.stdout;
}

function main(argv) {
  const opt = (name) => { const i = argv.indexOf(`--${name}`); return i >= 0 ? argv[i + 1] : undefined; };
  const out = opt('out');
  if (!out) throw new Error('--out(保存先)が必要です');
  fs.rmSync(out, { force: true }); // 失敗したときに、前回の一覧が使われないようにする
  const repo = opt('repo') ?? process.env.GITHUB_REPOSITORY ?? repoFromUrl(run('git', ['remote', 'get-url', 'origin']));
  if (!repo) throw new Error('リポジトリ名が分かりません(--repo owner/name を付ける)');
  const prs = collectPrs(repo, (url) => JSON.parse(run('gh', ['api', url])));
  fs.writeFileSync(out, JSON.stringify(prs, null, 1) + '\n');
  console.log(JSON.stringify({ repo, open: prs.filter((p) => p.state === 'open').length, own_open: prs.filter((p) => p.changed_files).length, saved: out }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); } catch (e) {
    console.error(`error: PR の一覧を取れませんでした: ${e.message}`);
    process.exitCode = 1;
  }
}
