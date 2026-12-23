const test = require('node:test');
const assert = require('node:assert/strict');
const { compareContent } = require('../scripts/check-content.js');

function lang(overrides = {}) {
  return {
    meta: { title: 'T', htmlLang: 'en' },
    ui: { summary: 'S', experience: 'E', skills: 'K', education: 'D', downloadPdf: 'P' },
    headline: 'H',
    location: 'L',
    summary: 'Sum',
    experience: [
      { company: 'Acme', title: 'Eng', period: '2020 – 2021', intro: 'Intro', bullets: ['a', 'b'] },
      { company: 'Beta', title: 'Dev', period: '2019 – 2020', bullets: ['c'] },
    ],
    skills: [{ category: 'Lang', items: ['Python', 'SQL'] }],
    education: [{ degree: 'M.S.', school: 'U', period: '2011 – 2013' }],
    ...overrides,
  };
}

const data = (en, zh) => ({ shared: { name: 'N', links: [] }, en, zh });

test('matching structure passes', () => {
  assert.deepEqual(compareContent(data(lang(), lang())), []);
});

test('different bullet counts are reported', () => {
  const zh = lang();
  zh.experience[0].bullets = ['a'];
  const errors = compareContent(data(lang(), zh));
  assert.equal(errors.length, 1);
  assert.match(errors[0], /experience\[0\] \(Acme\) bullets: en has 2, zh has 1/);
});

test('missing intro in one language is reported', () => {
  const zh = lang();
  delete zh.experience[0].intro;
  assert.match(compareContent(data(lang(), zh)).join('\n'), /experience\[0\] \(Acme\) intro/);
});

test('different period is reported', () => {
  const zh = lang();
  zh.experience[1].period = '2018 – 2020';
  assert.match(compareContent(data(lang(), zh)).join('\n'), /experience\[1\] period/);
});

test('different tags are reported', () => {
  const en = lang();
  const zh = lang();
  en.experience[0].tags = ['Django', 'MSSQL'];
  zh.experience[0].tags = ['Django'];
  assert.match(compareContent(data(en, zh)).join('\n'), /experience\[0\] \(Acme\) tags/);
});

test('different number of highlighted metrics is reported', () => {
  const en = lang();
  const zh = lang();
  en.experience[0].bullets = ['cut **35 to 10 min**', 'b'];
  zh.experience[0].bullets = ['縮到 10 分鐘', 'b'];
  assert.match(compareContent(data(en, zh)).join('\n'), /experience\[0\] \(Acme\) bullet 1 highlights: en has 1, zh has 0/);
});

test('translated company names are allowed', () => {
  const zh = lang();
  zh.experience[0].company = '巴可';
  assert.deepEqual(compareContent(data(lang(), zh)), []);
});

test('different job, skill, and education counts are reported', () => {
  const zh = lang({ experience: lang().experience.slice(0, 1), skills: [], education: [] });
  const out = compareContent(data(lang(), zh)).join('\n');
  assert.match(out, /experience count: en has 2, zh has 1/);
  assert.match(out, /skills count: en has 1, zh has 0/);
  assert.match(out, /education count: en has 1, zh has 0/);
});

test('different skill item counts are reported', () => {
  const zh = lang();
  zh.skills[0].items = ['Python'];
  assert.match(compareContent(data(lang(), zh)).join('\n'), /skills\[0\] \(Lang\) items: en has 2, zh has 1/);
});

test('different ui keys are reported', () => {
  const zh = lang();
  delete zh.ui.downloadPdf;
  assert.match(compareContent(data(lang(), zh)).join('\n'), /ui keys/);
});

test('empty strings are reported', () => {
  const zh = lang({ summary: '  ' });
  assert.match(compareContent(data(lang(), zh)).join('\n'), /zh\.summary is empty/);
});
