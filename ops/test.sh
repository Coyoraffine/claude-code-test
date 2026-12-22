#!/usr/bin/env bash
# すべてのテストを動かす。商品が外部の部品を使うときは、先にその部品を入れる
# (入れないと、部品を使う商品が main に入ったあと、ほかの課題のテストまで必ず失敗する)。
# インストール時のスクリプトは動かさない。AI社員の手元と、Company gate の test ジョブの両方から呼ぶ。
set -euo pipefail
shopt -s nullglob
cd "$(dirname "${BASH_SOURCE[0]}")/.."

for lock in products/*/package-lock.json; do
  echo "部品を入れる: $lock"
  (cd "$(dirname "$lock")" && npm ci --ignore-scripts --no-audit --no-fund)
done

node --test
