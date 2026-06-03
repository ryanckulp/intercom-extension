const { test } = require('node:test');
const assert = require('node:assert');
const { isArticlePath } = require('../lib.js');

test('isArticlePath matches article URLs', () => {
  assert.ok(isArticlePath('/en/articles/9483539-google-calendar'));
  assert.ok(isArticlePath('/en/articles/9736009'));
});

test('isArticlePath rejects non-article URLs', () => {
  assert.ok(!isArticlePath('/en/'));
  assert.ok(!isArticlePath('/en/collections/123-foo'));
  assert.ok(!isArticlePath('/'));
});
