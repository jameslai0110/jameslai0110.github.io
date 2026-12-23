const test = require('node:test');
const assert = require('node:assert/strict');
const { pickLang, parseInline, pdfPath, isPrivateAllowed } = require('../app.js');

test('pickLang: URL param wins', () => {
  assert.equal(pickLang('zh', 'en', ['en-US']), 'zh');
  assert.equal(pickLang('en', 'zh', ['zh-TW']), 'en');
});

test('pickLang: stored choice is used when param is missing or invalid', () => {
  assert.equal(pickLang(null, 'zh', ['en-US']), 'zh');
  assert.equal(pickLang('fr', 'zh', ['en-US']), 'zh');
});

test('pickLang: falls back to the first browser language', () => {
  assert.equal(pickLang(null, null, ['zh-TW', 'en-US']), 'zh');
  assert.equal(pickLang(null, null, ['en-US', 'zh-TW']), 'en');
  assert.equal(pickLang(null, null, ['ZH-Hant']), 'zh');
  assert.equal(pickLang(null, null, []), 'en');
  assert.equal(pickLang(null, null, undefined), 'en');
});

test('parseInline: marks backtick segments as code', () => {
  assert.deepEqual(parseInline('use `git diff` here'), [
    { type: 'text', text: 'use ' },
    { type: 'code', text: 'git diff' },
    { type: 'text', text: ' here' },
  ]);
});

test('parseInline: marks **double-asterisk** segments as strong', () => {
  assert.deepEqual(parseInline('from **35 to 10 min** by'), [
    { type: 'text', text: 'from ' },
    { type: 'strong', text: '35 to 10 min' },
    { type: 'text', text: ' by' },
  ]);
});

test('parseInline: code and strong in one string', () => {
  assert.deepEqual(parseInline('`a` then **b**'), [
    { type: 'code', text: 'a' },
    { type: 'text', text: ' then ' },
    { type: 'strong', text: 'b' },
  ]);
});

test('parseInline: plain text is one segment', () => {
  assert.deepEqual(parseInline('plain'), [{ type: 'text', text: 'plain' }]);
});

test('pdfPath: per-language public PDF', () => {
  assert.equal(pdfPath('en'), 'pdf/resume-en.pdf');
  assert.equal(pdfPath('zh'), 'pdf/resume-zh.pdf');
});

test('isPrivateAllowed: only with private=1 on localhost', () => {
  assert.equal(isPrivateAllowed('?lang=en&private=1', '127.0.0.1'), true);
  assert.equal(isPrivateAllowed('?private=1', 'localhost'), true);
  assert.equal(isPrivateAllowed('?private=1', 'jameslai0110.github.io'), false);
  assert.equal(isPrivateAllowed('?lang=en', '127.0.0.1'), false);
  assert.equal(isPrivateAllowed('?private=0', '127.0.0.1'), false);
});
