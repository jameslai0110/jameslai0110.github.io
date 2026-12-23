const test = require('node:test');
const assert = require('node:assert/strict');
const { pickLang, splitCode, pdfPath, isPrivateAllowed } = require('../app.js');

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

test('splitCode: marks backtick segments as code', () => {
  assert.deepEqual(splitCode('use `git diff` here'), [
    { code: false, text: 'use ' },
    { code: true, text: 'git diff' },
    { code: false, text: ' here' },
  ]);
});

test('splitCode: plain text is one segment', () => {
  assert.deepEqual(splitCode('plain'), [{ code: false, text: 'plain' }]);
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
