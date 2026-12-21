import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /digital\.go\.jp/);
  assert.match(main, /soumu\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('実データUIと出典表示がある', () => {
  assert.match(main, /municipalities-1\.json/);
  assert.match(main, /public-comments\.json/);
  assert.match(main, /PDL1\.0/);
  assert.match(main, /1,965/);
});

test('追加実データUIと出典表示がある', () => {
  assert.match(main, /public-comment-results\.json/);
  assert.match(main, /civic-statistics\.json/);
  assert.match(main, /datagojp-catalog\.json/);
  assert.match(main, /213件/);
  assert.match(main, /7,524/);
});

test('分析ダッシュボードと集計の注意表示がある', () => {
  assert.match(main, /#\/analysis/);
  assert.match(main, /分析ダッシュボード/);
  assert.match(main, /住民全体の意思/);
  assert.match(main, /80\.1%/);
});
test('結果公示フィルター・並び替えと自治体CSVがある', () => {
  assert.match(main, /opinions-desc/);
  assert.match(main, /すべてのカテゴリー/);
  assert.match(main, /japan-civic-connect-municipalities\.csv/);
  assert.match(main, /絞り込み結果をCSVで保存/);
});

test('2026-12-22更新データと締切フィルターがある', () => {
  assert.match(main, /77件/);
  assert.match(main, /210件/);
  assert.match(main, /締切まで7日以内/);
});
test('意見募集・結果公示CSVとカタログ検索語フィルターがある', () => {
  assert.match(main, /japan-civic-connect-public-comments\.csv/);
  assert.match(main, /japan-civic-connect-public-comment-results\.csv/);
  assert.match(main, /すべての検索語/);
});
