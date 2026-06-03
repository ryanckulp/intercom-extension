const { test } = require('node:test');
const assert = require('node:assert');
const { isArticlePath, extractNextData, buildEditorUrl } = require('../lib.js');
const fs = require('node:fs');
const path = require('node:path');

const fixture = fs.readFileSync(
  path.join(__dirname, 'fixtures', 'article.html'),
  'utf8'
);

test('isArticlePath matches article URLs', () => {
  assert.ok(isArticlePath('/en/articles/9483539-google-calendar'));
  assert.ok(isArticlePath('/en/articles/9736009'));
});

test('isArticlePath rejects non-article URLs', () => {
  assert.ok(!isArticlePath('/en/'));
  assert.ok(!isArticlePath('/en/collections/123-foo'));
  assert.ok(!isArticlePath('/'));
});

test('buildEditorUrl builds the correct editor URL from a real article', () => {
  assert.strictEqual(
    buildEditorUrl(fixture),
    'https://app.intercom.com/a/apps/v9ws3u2x/knowledge-hub/all-content?activeContentId=9736009&activeContentType=article&editorMode=edit&native_content=false'
  );
});

test('buildEditorUrl throws when __NEXT_DATA__ is missing', () => {
  assert.throws(() => buildEditorUrl('<html></html>'), /NEXT_DATA_NOT_FOUND/);
});

test('extractNextData throws on malformed JSON', () => {
  assert.throws(
    () => extractNextData('<script id="__NEXT_DATA__">{bad}</script>'),
    /NEXT_DATA_PARSE_FAILED/
  );
});

test('buildEditorUrl throws when articleContent.id is missing', () => {
  const html =
    '<script id="__NEXT_DATA__" type="application/json">' +
    '{"props":{"pageProps":{"app":{"id":"v9ws3u2x"}}}}</script>';
  assert.throws(() => buildEditorUrl(html), /CONTENT_ID_NOT_FOUND/);
});

test('buildEditorUrl throws when app.id is missing', () => {
  const html =
    '<script id="__NEXT_DATA__" type="application/json">' +
    '{"props":{"pageProps":{"articleContent":{"id":"9736009"}}}}</script>';
  assert.throws(() => buildEditorUrl(html), /APP_ID_NOT_FOUND/);
});
