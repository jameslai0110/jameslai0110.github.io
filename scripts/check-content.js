#!/usr/bin/env node
'use strict';

function countHighlights(text) {
  return (text.match(/\*\*[^*]+\*\*/g) || []).length;
}

// Checks that the en and zh content have the same structure, so a job,
// bullet, or skill can't be added in one language and forgotten in the other.
function compareContent(data) {
  const { en, zh } = data;
  const errors = [];
  const same = (label, a, b) => {
    if (a !== b) errors.push(`${label}: en has ${a}, zh has ${b}`);
  };

  same('experience count', en.experience.length, zh.experience.length);
  en.experience.forEach((job, i) => {
    const other = zh.experience[i];
    if (!other) return;
    const label = `experience[${i}] (${job.company})`;
    same(`${label} bullets`, job.bullets.length, other.bullets.length);
    same(`${label} intro`, Boolean(job.intro), Boolean(other.intro));
    // Tech tags are not translated, so they must be identical.
    same(`${label} tags`, (job.tags || []).join(', '), (other.tags || []).join(', '));
    // The same results must be highlighted (**...**) in both languages.
    job.bullets.forEach((bullet, b) => {
      if (other.bullets[b] == null) return;
      same(`${label} bullet ${b + 1} highlights`, countHighlights(bullet), countHighlights(other.bullets[b]));
    });
    // Company names may be translated; the period must match exactly.
    same(`experience[${i}] period`, job.period, other.period);
  });

  same('skills count', en.skills.length, zh.skills.length);
  en.skills.forEach((skill, i) => {
    const other = zh.skills[i];
    if (other) same(`skills[${i}] (${skill.category}) items`, skill.items.length, other.items.length);
  });

  same('education count', en.education.length, zh.education.length);
  en.education.forEach((edu, i) => {
    const other = zh.education[i];
    if (other) same(`education[${i}] period`, edu.period, other.period);
  });

  same('ui keys', Object.keys(en.ui).sort().join(','), Object.keys(zh.ui).sort().join(','));

  const walk = (path, value) => {
    if (typeof value === 'string') {
      if (!value.trim()) errors.push(`${path} is empty`);
    } else if (Array.isArray(value)) {
      value.forEach((item, i) => walk(`${path}[${i}]`, item));
    } else if (value && typeof value === 'object') {
      for (const [key, item] of Object.entries(value)) walk(`${path}.${key}`, item);
    }
  };
  walk('en', en);
  walk('zh', zh);

  return errors;
}

module.exports = { compareContent };

if (require.main === module) {
  const errors = compareContent(require('../content.js'));
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log('content OK: en and zh match');
}
