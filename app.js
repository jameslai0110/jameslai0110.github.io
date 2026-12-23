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

  // ---- DOM rendering (browser only) ----

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function richText(tag, text) {
    const node = el(tag);
    for (const part of splitCode(text)) {
      node.append(part.code ? el('code', null, part.text) : document.createTextNode(part.text));
    }
    return node;
  }

  function section(title, body) {
    const node = el('section', 'section');
    node.append(el('h2', 'section-title', title), body);
    return node;
  }

  function displayUrl(url) {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  function renderHeader(shared, t, contact) {
    const header = el('header', 'header');
    const list = el('ul', 'contact');
    list.append(el('li', null, t.location));
    if (contact) list.append(el('li', null, contact.email), el('li', null, contact.phone));
    for (const link of shared.links) {
      const a = el('a');
      a.href = link.url;
      a.rel = 'noopener';
      // The label shows on screen; the URL shows in print.
      a.append(el('span', 'link-label', link.label), el('span', 'link-url', displayUrl(link.url)));
      const item = el('li');
      item.append(a);
      list.append(item);
    }
    header.append(el('h1', 'name', shared.name), el('p', 'headline', t.headline), list);
    return header;
  }

  function renderJob(job) {
    const item = el('li', 'job');
    const title = el('h3', 'job-title');
    title.append(el('span', 'company', job.company), el('span', 'role', job.title));
    const head = el('div', 'job-head');
    head.append(title, el('span', 'period', job.period));
    item.append(head);
    if (job.intro) item.append(el('p', 'job-intro', job.intro));
    const bullets = el('ul', 'bullets');
    for (const text of job.bullets) bullets.append(richText('li', text));
    item.append(bullets);
    return item;
  }

  function renderSkills(skills) {
    const list = el('dl', 'skills');
    for (const skill of skills) list.append(el('dt', null, skill.category), el('dd', null, skill.items.join(' · ')));
    return list;
  }

  function renderEducation(education) {
    const list = el('ul', 'education');
    for (const edu of education) {
      const main = el('div', 'edu-main');
      main.append(el('span', 'degree', edu.degree), el('span', 'school', edu.school));
      const item = el('li', 'edu');
      item.append(main, el('span', 'period', edu.period));
      list.append(item);
    }
    return list;
  }

  function render(data, lang, contact) {
    const t = data[lang];
    const timeline = el('ol', 'timeline');
    for (const job of t.experience) timeline.append(renderJob(job));

    document.getElementById('resume').replaceChildren(
      renderHeader(data.shared, t, contact),
      section(t.ui.summary, el('p', 'summary', t.summary)),
      section(t.ui.experience, timeline),
      section(t.ui.skills, renderSkills(t.skills)),
      section(t.ui.education, renderEducation(t.education)),
    );

    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    const pdf = document.getElementById('pdf-link');
    pdf.href = pdfPath(lang);
    pdf.textContent = t.ui.downloadPdf;
    for (const button of document.querySelectorAll('[data-lang]')) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    }
  }

  function readStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Storage unavailable (private window, blocked); the page still works.
    }
  }

  function init() {
    let lang = pickLang(
      new URLSearchParams(location.search).get('lang'),
      readStoredLang(),
      navigator.languages || [navigator.language],
    );
    let contact = null;
    const show = () => render(root.RESUME, lang, contact);

    for (const button of document.querySelectorAll('[data-lang]')) {
      button.addEventListener('click', () => {
        lang = button.dataset.lang;
        storeLang(lang);
        const params = new URLSearchParams(location.search);
        params.set('lang', lang);
        history.replaceState(null, '', `${location.pathname}?${params}`);
        show();
      });
    }

    if (isPrivateAllowed(location.search, location.hostname)) {
      const script = document.createElement('script');
      script.src = 'contact.local.js';
      script.onload = () => {
        contact = root.CONTACT || null;
        show();
      };
      script.onerror = show;
      document.head.append(script);
    } else {
      show();
    }
  }

  const api = { pickLang, splitCode, pdfPath, isPrivateAllowed };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') init();
})(typeof window !== 'undefined' ? window : globalThis);
