#!/usr/bin/env node
'use strict';

// Run before every push. Fails if personal contact info is in any tracked
// file or past commit, if a commit uses a non-noreply email, or if the
// private files are not git-ignored.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const NOREPLY = '19338154+jameslai0110@users.noreply.github.com';

function secretsFrom(contact) {
  const out = [];
  if (contact.email) out.push(contact.email);
  if (contact.phone) {
    out.push(contact.phone);
    const digits = contact.phone.replace(/\D/g, '');
    out.push(digits);
    if (digits.startsWith('886')) out.push(`0${digits.slice(3)}`);
  }
  return out;
}

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' });
}

// git grep exits 1 when nothing matches.
function grep(args) {
  try {
    return git(['grep', '-F', '-I', '-l', ...args]).trim();
  } catch (e) {
    if (e.status === 1) return '';
    throw e;
  }
}

function main() {
  const problems = [];

  if (git(['config', 'user.email']).trim() !== NOREPLY) {
    problems.push(`git user.email is not ${NOREPLY}`);
  }

  const revs = git(['rev-list', '--all']).trim().split('\n').filter(Boolean);
  const emails = new Set(
    revs.length ? git(['log', '--all', '--format=%ae%n%ce']).trim().split('\n') : [],
  );
  for (const email of emails) {
    if (email !== NOREPLY) problems.push(`commit author/committer uses ${email}`);
  }

  for (const file of ['contact.local.js', 'private/resume-en.pdf']) {
    try {
      git(['check-ignore', '-q', file]);
    } catch (e) {
      problems.push(`${file} is not git-ignored`);
    }
  }

  const contactFile = path.join(ROOT, 'contact.local.js');
  if (fs.existsSync(contactFile)) {
    const patterns = secretsFrom(require(contactFile)).flatMap((s) => ['-e', s]);
    if (patterns.length) {
      const inIndex = grep(['--cached', ...patterns]);
      if (inIndex) problems.push(`personal info in staged/tracked files:\n${inIndex}`);
      const inHistory = revs.length ? grep([...patterns, ...revs]) : '';
      if (inHistory) problems.push(`personal info in commit history:\n${inHistory}`);
    }
  } else {
    console.warn('warning: contact.local.js not found; skipped the personal-info search');
  }

  if (problems.length) {
    console.error(`privacy check FAILED:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  console.log('privacy check OK');
}

module.exports = { secretsFrom };

if (require.main === module) main();
