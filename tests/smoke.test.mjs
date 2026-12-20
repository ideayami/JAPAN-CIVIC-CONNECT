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
  assert.match(main, /215件/);
  assert.match(main, /7,524/);
});
