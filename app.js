(function (root) {
  'use strict';

  const LANGS = ['en', 'zh'];
  const STORAGE_KEY = 'resume-lang';

  // URL param > stored choice > first browser language > English.
  function pickLang(param, stored, browserLangs) {
    if (LANGS.includes(param)) return param;
    if (LANGS.includes(stored)) return stored;
    const first = String((browserLangs || [])[0] || '').toLowerCase();
    return first.startsWith('zh') ? 'zh' : 'en';
  }

  // Splits "a `b` c" into text and inline-code segments.
  function splitCode(text) {
    return text
      .split('`')
      .map((part, i) => ({ code: i % 2 === 1, text: part }))
      .filter((part) => part.text !== '');
  }

  function pdfPath(lang) {
    return `pdf/resume-${lang}.pdf`;
  }

  // Private contact info is only ever loaded on a local server.
  function isPrivateAllowed(search, hostname) {
    const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
    return isLocal && new URLSearchParams(search).get('private') === '1';
  }

  const api = { pickLang, splitCode, pdfPath, isPrivateAllowed };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
