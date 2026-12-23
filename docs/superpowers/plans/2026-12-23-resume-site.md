# Resume Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page bilingual (English/Chinese) resume website for GitHub Pages, with public PDFs for download and private PDFs (with email and phone) built locally.

**Architecture:** Plain HTML/CSS/JavaScript with no build step. All text lives in `content.js` (`shared`, `en`, `zh`); `app.js` picks the language and renders the page with DOM APIs. Pure logic in `app.js` and the Node scripts is exported for unit tests. Headless Chrome prints the page to PDF using the print stylesheet.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node 24 (`node:test` for tests, scripts), Python 3 (`http.server` for local preview), Google Chrome (headless PDF printing), GitHub CLI (publishing).

**Spec:** `docs/superpowers/specs/2026-12-23-resume-site-design.md`

**Conventions:**
- Run every command from `/Users/jameslai/git/resume`.
- The repo's git email is already set to `19338154+jameslai0110@users.noreply.github.com`. Do not change it.
- Never write the personal email address or phone number into any tracked file, including this plan, commit messages, and test fixtures. They live only in the git-ignored `contact.local.js`.
- End every commit message with a blank line and `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Chrome path, used in several steps:
  `CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`

## File map

| File | Responsibility |
|---|---|
| `.gitignore` | Ignores `contact.local.js`, `private/`, `.DS_Store` |
| `.nojekyll` | Serve files as is on GitHub Pages |
| `index.html` | Page shell: toolbar, `#resume` container, `<noscript>` fallback |
| `content.js` | All resume text: `shared` (name, links), `en`, `zh` |
| `app.js` | Pure helpers (`pickLang`, `splitCode`, `pdfPath`, `isPrivateAllowed`) + DOM rendering and init |
| `styles.css` | Screen, dark mode, phone, and print layout |
| `contact.local.example.js` | Committed template for `contact.local.js` |
| `contact.local.js` | Real email and phone (git-ignored) |
| `scripts/check-content.js` | `compareContent(data)`: en/zh structure parity; CLI entry |
| `scripts/check-privacy.js` | `secretsFrom(contact)` + CLI: no personal info in git, correct authors, ignore rules |
| `scripts/build-pdf.sh` | Builds `pdf/*.pdf`, and `private/*.pdf` when `contact.local.js` exists |
| `pdf/resume-en.pdf`, `pdf/resume-zh.pdf` | Public PDFs (committed) |
| `tests/app.test.js` | Tests for `app.js` pure helpers |
| `tests/check-content.test.js` | Tests for `compareContent` |
| `tests/check-privacy.test.js` | Tests for `secretsFrom` |
| `README.md` | How to edit, preview, test, build PDFs, publish |

---

### Task 1: Scaffold repo files

**Files:**
- Create: `.gitignore`, `.nojekyll`, `contact.local.example.js`

- [ ] **Step 1: Create `.gitignore`**

```gitignore
# Private contact info and private PDFs: never commit
contact.local.js
private/

.DS_Store
```

- [ ] **Step 2: Create an empty `.nojekyll`**

Run: `touch .nojekyll`

- [ ] **Step 3: Create `contact.local.example.js`**

```js
// Copy this file to contact.local.js (git-ignored) and fill in real values.
// It is loaded only when building private PDFs on localhost.
const CONTACT = {
  email: 'you@example.com',
  phone: '+886 900 000 000',
};

if (typeof window !== 'undefined') window.CONTACT = CONTACT;
if (typeof module !== 'undefined' && module.exports) module.exports = CONTACT;
```

- [ ] **Step 4: Verify the ignore rules**

Run: `git check-ignore -v contact.local.js private/resume-en.pdf`
Expected: two lines, both pointing at `.gitignore`.

- [ ] **Step 5: Commit**

```bash
git add .gitignore .nojekyll contact.local.example.js
git commit -m "chore: scaffold repo files and ignore private contact data

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: `app.js` pure helpers (TDD)

**Files:**
- Create: `tests/app.test.js`
- Create: `app.js`

- [ ] **Step 1: Write the failing tests**

`tests/app.test.js`:

```js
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
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/*.test.js`
Expected: FAIL with `Cannot find module '../app.js'`.

- [ ] **Step 3: Write `app.js` with the pure helpers**

```js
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
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test tests/*.test.js`
Expected: all 7 tests pass.

- [ ] **Step 5: Commit**

```bash
git add app.js tests/app.test.js
git commit -m "feat: add language, code-span, and PDF path helpers

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Content parity checker (TDD)

**Files:**
- Create: `tests/check-content.test.js`
- Create: `scripts/check-content.js`

- [ ] **Step 1: Write the failing tests**

`tests/check-content.test.js`:

```js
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

test('different company or period is reported', () => {
  const zh = lang();
  zh.experience[1].company = 'Gamma';
  zh.experience[1].period = '2018 – 2020';
  const out = compareContent(data(lang(), zh)).join('\n');
  assert.match(out, /experience\[1\] company/);
  assert.match(out, /experience\[1\] period/);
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
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/*.test.js`
Expected: FAIL with `Cannot find module '../scripts/check-content.js'`.

- [ ] **Step 3: Write `scripts/check-content.js`**

```js
#!/usr/bin/env node
'use strict';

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
    same(`experience[${i}] company`, job.company, other.company);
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
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node --test tests/*.test.js`
Expected: all tests pass (7 from Task 2 + 8 new).

- [ ] **Step 5: Commit**

```bash
git add scripts/check-content.js tests/check-content.test.js
git commit -m "feat: add en/zh content parity checker

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Resume content (`content.js`)

**Files:**
- Create: `content.js`

- [ ] **Step 1: Write `content.js`**

The English text is copied from the spec. The Chinese text is a translation for James to review in Task 10.

```js
// All resume text. Keep en and zh in the same structure;
// run `node scripts/check-content.js` after editing.
// Wrap code in backticks, e.g. `git diff`.
const RESUME = {
  shared: {
    name: 'Tsung-Yuan Lai (James)',
    links: [
      { label: 'GitHub', url: 'https://github.com/jameslai0110' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/james-lai-0213a510a/' },
    ],
  },

  en: {
    meta: { title: 'Tsung-Yuan Lai (James) — Resume', htmlLang: 'en' },
    ui: {
      summary: 'Summary',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      downloadPdf: 'Download PDF',
    },
    headline: 'Software Engineer – Backend & Test Infrastructure',
    location: 'New Taipei City, Taiwan',
    summary:
      'Software engineer with 10+ years across backend systems, test infrastructure, and embedded Linux. Builds backend services and REST APIs in Python (Django, Flask), along with the CI/CD pipelines and test frameworks that keep them reliable. Experienced in database query optimization, leading a small cross-functional team, and integrating AI agents into engineering workflows.',
    experience: [
      {
        company: 'Barco',
        title: 'Senior Software Design Engineer in Test',
        period: '2020.05 – 2026.10',
        intro:
          'Developed internal tooling and co-maintained the backend services and CI/CD infrastructure behind a globally distributed test organization.',
        bullets: [
          'Owned the backend of an internal Django test reporting platform (MSSQL, 500GB dataset, 30–40 active users); resolved multiple N+1 query patterns in the Django ORM, reducing key API response times from 10–20s to under 3s',
          'Built REST APIs that let users query test data directly and feed Grafana dashboards showing per-build, per-function test results at a glance',
          'Developed a JavaScript photo gallery in Django templates that displays screenshots captured at the moment of failure, speeding up failure investigation',
          'Cut the hardware-based component test stage from 35 to 10 minutes (~70%) on every PR build by using `git diff` and a component mapping table to run only the affected suites on physical devices, while unit tests continue to run in full',
          "Rebuilt the CI result-reporting plugin as a versioned, unit-tested Python package when migrating from nose to pytest, keeping every CI run's results syncing automatically to the test management platform",
          "Extended the shared device-control package for the company's move to Android products, implementing fastboot firmware flashing and ADB functions behind a config-driven unified API shared by 2 Android products with minimal per-product code",
          "Built AI skills for GitHub Copilot and Claude Code that analyze Jenkins failure logs from a build link, summarize likely root causes, and convert the findings into Jira tickets in the team's standard format, turning failed-build triage into a background task",
          "Built the team's Appium-based mobile UI automation framework from scratch as the only engineer with the relevant expertise; still in active use",
          'Served one year as the sole tester in a 5-person cross-functional squad, writing end-to-end test cases and acceptance criteria from specifications',
        ],
      },
      {
        company: 'Golden Crown Technology',
        title: 'Senior Back-end Engineer',
        period: '2019.09 – 2020.02',
        bullets: [
          'Led a 4-person cross-functional team (2 backend, 2 frontend) delivering a foreign exchange trading platform, owning API architecture and delivery',
          'Developed core API services (Flask, MySQL, Redis, SQLAlchemy, JWT) containerized with Docker',
          'Established GitLab CI/CD pipelines and introduced TDD practice for backend service development',
        ],
      },
      {
        company: 'Chun Tso Technology',
        title: 'Back-end Engineer',
        period: '2018.07 – 2019.06',
        bullets: [
          'Built game backend services (Flask, WebSocket, REST API) and core API services (Django, Celery, Redis, MariaDB) with SHA/AES encryption',
          'Designed deployment architecture using Docker Swarm, GitLab CI/CD, and Nginx',
        ],
      },
      {
        company: 'Promise Technology',
        title: 'Software Engineer',
        period: '2016.09 – 2018.05',
        bullets: [
          'Implemented a Python API wrapping the GlusterFS CLI, exposing a clean object interface consumed by other services in an enterprise cloud storage product',
          'Developed cloud storage backend services spanning LVM volume management and KVM virtualization',
          'Built web backend services with Django and Tornado',
          'Automated storage validation using FIO benchmarking, socket-level testing, and Selenium',
          'Automated build and deployment environments with Ansible, Docker, and Jenkins',
        ],
      },
      {
        company: 'NEXCOM International',
        title: 'Board Support Package Engineer',
        period: '2015.03 – 2016.07',
        bullets: [
          'Developed the Linux BSP for NIO100, an industrial-grade product, building images with Yocto and covering applications, daemons, shell scripts, and GRUB bootloader configuration',
          'Ported device drivers and applications at the Linux kernel level (C/C++, kernel menuconfig)',
          'Built and deployed the web management interface on OpenWrt using LuCI (Lua, JavaScript, PHP), and developed IoT data flows with Node-RED',
        ],
      },
    ],
    skills: [
      { category: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'C/C++', 'Shell'] },
      { category: 'Backend', items: ['Django', 'Flask', 'Tornado', 'Celery', 'SQLAlchemy', 'REST APIs', 'WebSocket', 'JWT'] },
      { category: 'Databases', items: ['MSSQL', 'MySQL', 'MariaDB', 'Redis'] },
      { category: 'Infra & DevOps', items: ['Linux', 'Docker', 'Docker Swarm', 'Nginx', 'Jenkins', 'GitLab CI/CD', 'Ansible', 'Git'] },
      { category: 'Testing', items: ['pytest', 'Selenium', 'Appium', 'TDD'] },
      { category: 'Embedded & Devices', items: ['Yocto', 'OpenWrt', 'Linux kernel drivers', 'ADB', 'fastboot'] },
      { category: 'AI Tools', items: ['GitHub Copilot', 'Claude Code'] },
      { category: 'Others', items: ['Grafana', 'Jira'] },
    ],
    education: [
      { degree: 'M.S., Computer Science', school: 'Fu Jen Catholic University', period: '2011 – 2013' },
      { degree: 'B.S., Electronic Engineering', school: 'Lung Hwa University of Science and Technology', period: '2007 – 2011' },
    ],
  },

  zh: {
    meta: { title: 'Tsung-Yuan Lai (James) — 履歷', htmlLang: 'zh-Hant' },
    ui: {
      summary: '摘要',
      experience: '工作經歷',
      skills: '技能',
      education: '學歷',
      downloadPdf: '下載 PDF',
    },
    headline: '軟體工程師－後端與測試基礎架構',
    location: '台灣新北市',
    summary:
      '擁有 10 年以上後端系統、測試基礎架構與嵌入式 Linux 經驗的軟體工程師。以 Python（Django、Flask）開發後端服務與 REST API，並建置確保系統穩定的 CI/CD 流程與測試框架。具備資料庫查詢優化、帶領小型跨職能團隊，以及將 AI agent 導入工程流程的經驗。',
    experience: [
      {
        company: 'Barco',
        title: '資深軟體設計測試工程師',
        period: '2020.05 – 2026.10',
        intro: '為全球分散的測試組織開發內部工具，並共同維護其後端服務與 CI/CD 基礎架構。',
        bullets: [
          '負責內部 Django 測試報告平台的後端（MSSQL、500GB 資料、30–40 位活躍使用者）；解決 Django ORM 中多處 N+1 查詢問題，將關鍵 API 回應時間從 10–20 秒降至 3 秒以內',
          '開發 REST API，讓使用者可直接查詢測試資料，並提供資料給 Grafana 儀表板，一眼掌握每個 build、每個功能的測試結果',
          '以 JavaScript 在 Django template 中開發相片廊，顯示測試失敗當下的截圖，加速失敗原因調查',
          '針對需在實體裝置上執行的元件測試，以 `git diff` 搭配元件對應表只執行受影響的測試套件，單元測試則維持全部執行，使每次 PR build 的元件測試階段從 35 分鐘縮短至 10 分鐘（約 70%）',
          '在從 nose 遷移至 pytest 時，將 CI 測試結果回報外掛重構為具版本管理與單元測試的 Python 套件，確保每次 CI 執行結果自動同步至測試管理平台',
          '因應公司轉向 Android 產品，擴充共用的裝置控制套件，實作 fastboot 韌體燒錄與 ADB 功能，並封裝為設定驅動的統一 API，由 2 個 Android 產品共用，各產品幾乎不需額外程式碼',
          '為 GitHub Copilot 與 Claude Code 開發 AI skill：提供 build 連結即可分析 Jenkins 失敗 log、整理可能原因，並轉為團隊標準格式的 Jira ticket，讓失敗 build 的排查變成背景作業',
          '以 Appium 從零建立團隊的行動裝置 UI 自動化框架，當時是團隊中唯一具備相關專長的工程師；框架至今仍在使用',
          '曾擔任 5 人跨職能小組中唯一的測試人員一年，依規格撰寫端對端測試案例與驗收標準',
        ],
      },
      {
        company: 'Golden Crown Technology',
        title: '資深後端工程師',
        period: '2019.09 – 2020.02',
        bullets: [
          '帶領 4 人跨職能團隊（2 位後端、2 位前端）交付外匯交易平台，負責 API 架構與交付',
          '以 Flask、MySQL、Redis、SQLAlchemy、JWT 開發核心 API 服務，並以 Docker 容器化',
          '建立 GitLab CI/CD 流程，並在後端服務開發中導入 TDD',
        ],
      },
      {
        company: 'Chun Tso Technology',
        title: '後端工程師',
        period: '2018.07 – 2019.06',
        bullets: [
          '開發遊戲後端服務（Flask、WebSocket、REST API）與核心 API 服務（Django、Celery、Redis、MariaDB），並使用 SHA/AES 加密',
          '以 Docker Swarm、GitLab CI/CD 與 Nginx 設計部署架構',
        ],
      },
      {
        company: 'Promise Technology',
        title: '軟體工程師',
        period: '2016.09 – 2018.05',
        bullets: [
          '以 Python API 封裝 GlusterFS CLI，提供簡潔的物件介面，供企業雲端儲存產品中的其他服務使用',
          '開發涵蓋 LVM 磁碟區管理與 KVM 虛擬化的雲端儲存後端服務',
          '以 Django 與 Tornado 開發 Web 後端服務',
          '以 FIO 效能測試、socket 層級測試與 Selenium 自動化儲存驗證',
          '以 Ansible、Docker 與 Jenkins 自動化建置與部署環境',
        ],
      },
      {
        company: 'NEXCOM International',
        title: 'BSP 工程師',
        period: '2015.03 – 2016.07',
        bullets: [
          '為工業級產品 NIO100 開發 Linux BSP，以 Yocto 建置映像檔，涵蓋應用程式、daemon、shell script 與 GRUB 開機設定',
          '在 Linux kernel 層級移植裝置驅動程式與應用程式（C/C++、kernel menuconfig）',
          '以 LuCI（Lua、JavaScript、PHP）在 OpenWrt 上建置並部署網頁管理介面，並以 Node-RED 開發 IoT 資料流程',
        ],
      },
    ],
    skills: [
      { category: '程式語言', items: ['Python', 'SQL', 'JavaScript', 'C/C++', 'Shell'] },
      { category: '後端', items: ['Django', 'Flask', 'Tornado', 'Celery', 'SQLAlchemy', 'REST APIs', 'WebSocket', 'JWT'] },
      { category: '資料庫', items: ['MSSQL', 'MySQL', 'MariaDB', 'Redis'] },
      { category: '基礎架構與 DevOps', items: ['Linux', 'Docker', 'Docker Swarm', 'Nginx', 'Jenkins', 'GitLab CI/CD', 'Ansible', 'Git'] },
      { category: '測試', items: ['pytest', 'Selenium', 'Appium', 'TDD'] },
      { category: '嵌入式與裝置', items: ['Yocto', 'OpenWrt', 'Linux kernel 驅動程式', 'ADB', 'fastboot'] },
      { category: 'AI 工具', items: ['GitHub Copilot', 'Claude Code'] },
      { category: '其他', items: ['Grafana', 'Jira'] },
    ],
    education: [
      { degree: '資訊工程學系 碩士', school: '輔仁大學', period: '2011 – 2013' },
      { degree: '電子工程系 學士', school: '龍華科技大學', period: '2007 – 2011' },
    ],
  },
};

if (typeof window !== 'undefined') window.RESUME = RESUME;
if (typeof module !== 'undefined' && module.exports) module.exports = RESUME;
```

- [ ] **Step 2: Run the parity check**

Run: `node scripts/check-content.js`
Expected: `content OK: en and zh match`

- [ ] **Step 3: Confirm no personal info slipped in**

Run: `grep -nE '@gmail|\+886' content.js || echo clean`
Expected: `clean`

- [ ] **Step 4: Commit**

```bash
git add content.js
git commit -m "feat: add English and Chinese resume content

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Page shell and rendering

**Files:**
- Create: `index.html`
- Modify: `app.js` (add DOM rendering and init)

- [ ] **Step 1: Create `index.html`**

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tsung-Yuan Lai (James) — Resume</title>
  <meta name="description" content="Resume of Tsung-Yuan Lai (James), software engineer focused on backend and test infrastructure.">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="toolbar" role="toolbar" aria-label="Page options">
    <div class="lang-toggle" role="group" aria-label="Language">
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
      <button type="button" data-lang="zh" aria-pressed="false">中文</button>
    </div>
    <a class="pdf-link" id="pdf-link" href="pdf/resume-en.pdf" download>Download PDF</a>
  </div>

  <main id="resume" class="resume"></main>

  <noscript>
    <p class="noscript">
      This page needs JavaScript. Download the resume as PDF:
      <a href="pdf/resume-en.pdf">English</a> · <a href="pdf/resume-zh.pdf">中文</a>
    </p>
  </noscript>

  <script src="content.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: Add rendering and init to `app.js`**

Replace the last two lines of `app.js`:

```js
  const api = { pickLang, splitCode, pdfPath, isPrivateAllowed };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
```

with:

```js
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
```

- [ ] **Step 3: Run the unit tests (rendering code must not break Node loading)**

Run: `node --test tests/*.test.js`
Expected: all tests pass.

- [ ] **Step 4: Check rendering in headless Chrome**

Start a server in the background:
Run: `python3 -m http.server 8765 --bind 127.0.0.1` (run in background)

Then:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for lang in en zh; do
  "$CHROME" --headless=new --user-data-dir="$(mktemp -d)" --virtual-time-budget=3000 \
    --dump-dom "http://127.0.0.1:8765/?lang=$lang" 2>/dev/null > "/tmp/resume-$lang.html"
done
grep -c 'Senior Software Design Engineer in Test' /tmp/resume-en.html
grep -c '資深軟體設計測試工程師' /tmp/resume-zh.html
grep -o 'lang="[^"]*"' /tmp/resume-zh.html | head -1
grep -o '<code>git diff</code>' /tmp/resume-en.html
```

Expected: `1`, `1`, `lang="zh-Hant"`, `<code>git diff</code>`.

Keep the server running for Tasks 6–8; stop it at the end of Task 10.

- [ ] **Step 5: Commit**

```bash
git add index.html app.js
git commit -m "feat: render resume page with language toggle

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Styles (screen, dark mode, phone, print)

**Files:**
- Create: `styles.css`

- [ ] **Step 1: Write `styles.css`**

```css
:root {
  --bg: #ffffff;
  --text: #1f2328;
  --muted: #59636e;
  --accent: #9a6700;
  --line: #d1d9e0;
  --dot: #8c959f;
  --code-bg: #eff2f5;
  --btn-bg: #f6f8fa;
  --btn-active-bg: #1f2328;
  --btn-active-text: #ffffff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0d1117;
    --text: #e6edf3;
    --muted: #9198a1;
    --accent: #d29922;
    --line: #3d444d;
    --dot: #656c76;
    --code-bg: #262c36;
    --btn-bg: #151b23;
    --btn-active-bg: #e6edf3;
    --btn-active-text: #0d1117;
  }
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial,
    "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Toolbar */
.toolbar {
  max-width: 800px;
  margin: 0 auto;
  padding: 16px 16px 0;
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}

.lang-toggle {
  display: inline-flex;
  border: 1px solid var(--line);
  border-radius: 6px;
  overflow: hidden;
}

.lang-toggle button,
.pdf-link {
  min-height: 36px;
  padding: 6px 12px;
  font: inherit;
  font-size: 14px;
  color: var(--text);
  background: var(--btn-bg);
  cursor: pointer;
}

.lang-toggle button {
  border: 0;
}

.lang-toggle button[aria-pressed="true"] {
  background: var(--btn-active-bg);
  color: var(--btn-active-text);
}

.pdf-link {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 6px;
  text-decoration: none;
}

/* Page */
.resume {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}

.name {
  margin: 0;
  font-size: 32px;
  font-weight: 600;
  line-height: 1.25;
}

.headline {
  margin: 4px 0 8px;
  font-size: 18px;
  color: var(--muted);
}

.contact {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 15px;
  color: var(--muted);
}

.contact a {
  color: var(--accent);
  text-decoration: none;
}

.contact a:hover {
  text-decoration: underline;
}

.link-url {
  display: none;
}

.section {
  margin-top: 32px;
}

.section-title {
  margin: 0 0 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--line);
  font-size: 22px;
  font-weight: 600;
}

.summary {
  margin: 0;
}

/* Experience timeline */
.timeline {
  margin: 0 0 0 5px;
  padding: 0 0 0 20px;
  list-style: none;
  border-left: 2px solid var(--line);
}

.job {
  position: relative;
  padding-bottom: 20px;
}

.job:last-child {
  padding-bottom: 0;
}

.job::before {
  content: "";
  position: absolute;
  left: -26px;
  top: 8px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--dot);
}

.job-head,
.edu {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 4px 16px;
}

.job-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
}

.company::after {
  content: " · ";
  font-weight: 400;
  color: var(--muted);
}

.role {
  color: var(--accent);
}

.period {
  font-size: 15px;
  color: var(--muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.job-intro {
  margin: 4px 0 0;
  color: var(--muted);
}

.bullets {
  margin: 6px 0 0;
  padding-left: 20px;
}

.bullets li {
  margin: 3px 0;
}

code {
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--code-bg);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.9em;
}

/* Skills and education */
.skills {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 6px 16px;
  margin: 0;
}

.skills dt {
  font-weight: 600;
}

.skills dd {
  margin: 0;
}

.education {
  margin: 0;
  padding: 0;
  list-style: none;
}

.edu {
  padding: 4px 0;
}

.degree {
  font-weight: 600;
}

.school::before {
  content: " — ";
  color: var(--muted);
}

.noscript {
  max-width: 800px;
  margin: 24px auto;
  padding: 0 16px;
}

/* Phone */
@media (max-width: 600px) {
  .name {
    font-size: 26px;
  }

  .job-head,
  .edu {
    flex-direction: column;
    gap: 0;
  }

  .skills {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .skills dd {
    margin-bottom: 8px;
  }
}

/* Print / PDF */
@page {
  size: A4;
  margin: 14mm 16mm;
}

@media print {
  :root {
    --bg: #ffffff;
    --text: #000000;
    --muted: #333333;
    --accent: #7a5200;
    --line: #bbbbbb;
    --dot: #888888;
    --code-bg: transparent;
  }

  body {
    font-size: 10.5pt;
    line-height: 1.45;
  }

  .toolbar,
  .noscript {
    display: none;
  }

  .resume {
    max-width: none;
    padding: 0;
  }

  .name {
    font-size: 20pt;
  }

  .headline {
    font-size: 12pt;
  }

  .contact,
  .period {
    font-size: 10pt;
  }

  .contact a {
    color: inherit;
  }

  .link-label {
    display: none;
  }

  .link-url {
    display: inline;
  }

  .section {
    margin-top: 14pt;
  }

  .section-title {
    margin-bottom: 6pt;
    font-size: 13pt;
    break-after: avoid;
  }

  .job {
    padding-bottom: 8pt;
  }

  .job-title {
    font-size: 11pt;
  }

  .job-head {
    break-after: avoid;
  }

  .bullets li {
    break-inside: avoid;
  }

  code {
    padding: 0;
  }
}
```

- [ ] **Step 2: Screenshot desktop and phone widths in both languages**

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for lang in en zh; do
  "$CHROME" --headless=new --user-data-dir="$(mktemp -d)" --hide-scrollbars --virtual-time-budget=3000 \
    --window-size=1200,2400 --screenshot="/tmp/resume-desktop-$lang.png" "http://127.0.0.1:8765/?lang=$lang" 2>/dev/null
  "$CHROME" --headless=new --user-data-dir="$(mktemp -d)" --hide-scrollbars --virtual-time-budget=3000 \
    --window-size=375,4000 --screenshot="/tmp/resume-phone-$lang.png" "http://127.0.0.1:8765/?lang=$lang" 2>/dev/null
done
ls -1 /tmp/resume-*.png
```

Open each PNG (Read tool) and check: timeline dots sit on the line; job title and dates on one line at desktop width and stacked at phone width; no text cut off or overflowing at 375px; toggle shows the current language highlighted; `git diff` shown as code.

Also check dark mode: repeat the desktop screenshot for `en` with `--force-dark-mode` added and confirm text is light on a dark background.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: add screen, dark mode, phone, and print styles

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Private contact file and privacy checker (TDD)

**Files:**
- Create: `contact.local.js` (git-ignored, never committed)
- Create: `tests/check-privacy.test.js`
- Create: `scripts/check-privacy.js`

- [ ] **Step 1: Create `contact.local.js` with real values**

Copy the template: `cp contact.local.example.js contact.local.js`

Then replace the placeholder `email` and `phone` in `contact.local.js` with James's real email and phone number from his resume PDF (`~/Downloads/JamesLai.pdf`, page 1 header). Do not paste these values anywhere else.

Run: `git status --porcelain contact.local.js`
Expected: no output (the file is ignored).

- [ ] **Step 2: Write the failing tests**

`tests/check-privacy.test.js` (fixtures use fake values only):

```js
const test = require('node:test');
const assert = require('node:assert/strict');
const { secretsFrom } = require('../scripts/check-privacy.js');

test('secretsFrom: email and phone variants', () => {
  assert.deepEqual(secretsFrom({ email: 'a@example.com', phone: '+886 900 123 456' }), [
    'a@example.com',
    '+886 900 123 456',
    '886900123456',
    '0900123456',
  ]);
});

test('secretsFrom: non-Taiwan phone has no local variant', () => {
  assert.deepEqual(secretsFrom({ email: 'a@example.com', phone: '+1 555 0100' }), [
    'a@example.com',
    '+1 555 0100',
    '15550100',
  ]);
});

test('secretsFrom: missing fields are skipped', () => {
  assert.deepEqual(secretsFrom({}), []);
});
```

- [ ] **Step 3: Run the tests to verify they fail**

Run: `node --test tests/*.test.js`
Expected: FAIL with `Cannot find module '../scripts/check-privacy.js'`.

- [ ] **Step 4: Write `scripts/check-privacy.js`**

```js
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
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `node --test tests/*.test.js`
Expected: all tests pass.

- [ ] **Step 6: Run the privacy check against the repo**

Run: `node scripts/check-privacy.js`
Expected: `privacy check OK`

- [ ] **Step 7: Commit**

```bash
git add scripts/check-privacy.js tests/check-privacy.test.js
git commit -m "feat: add privacy check for personal info and commit emails

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: PDF build script and PDFs

**Files:**
- Create: `scripts/build-pdf.sh`
- Create (generated): `pdf/resume-en.pdf`, `pdf/resume-zh.pdf`
- Create (generated, ignored): `private/resume-en.pdf`, `private/resume-zh.pdf`

- [ ] **Step 1: Write `scripts/build-pdf.sh`**

```bash
#!/usr/bin/env bash
# Builds the public PDFs (pdf/) and, if contact.local.js exists,
# the private PDFs with email and phone (private/, git-ignored).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-8799}"
BASE="http://127.0.0.1:$PORT"

cd "$ROOT"

python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER_PID=$!
PROFILE="$(mktemp -d)"
trap 'kill "$SERVER_PID" 2>/dev/null; wait "$SERVER_PID" 2>/dev/null || true; rm -rf "$PROFILE"' EXIT

for _ in $(seq 1 50); do
  curl -sf "$BASE/" >/dev/null && break
  sleep 0.1
done

print_pdf() {
  local url="$1" out="$2"
  "$CHROME" --headless=new --disable-gpu --user-data-dir="$PROFILE" \
    --no-pdf-header-footer --virtual-time-budget=5000 \
    --print-to-pdf="$out" "$url" >/dev/null 2>&1
  echo "wrote ${out#"$ROOT"/}"
}

mkdir -p pdf
for lang in en zh; do
  print_pdf "$BASE/?lang=$lang" "$ROOT/pdf/resume-$lang.pdf"
done

if [ -f contact.local.js ]; then
  mkdir -p private
  for lang in en zh; do
    print_pdf "$BASE/?lang=$lang&private=1" "$ROOT/private/resume-$lang.pdf"
  done
else
  echo "contact.local.js not found; skipped private PDFs"
fi
```

Run: `chmod +x scripts/build-pdf.sh`

- [ ] **Step 2: Build the PDFs**

Run: `scripts/build-pdf.sh`
Expected:
```
wrote pdf/resume-en.pdf
wrote pdf/resume-zh.pdf
wrote private/resume-en.pdf
wrote private/resume-zh.pdf
```

- [ ] **Step 3: Check page counts**

```bash
for f in pdf/*.pdf private/*.pdf; do
  python3 -c "import re,sys;d=open(sys.argv[1],'rb').read();print(sys.argv[1], len(re.findall(rb'/Type\s*/Page[^s]',d)))" "$f"
done
```

Expected: each file shows `2` (3 is acceptable only for zh if en is 2; if any file shows more than 2, reduce `body { font-size }` in the print block of `styles.css` from `10.5pt` to `10pt`, rebuild, and recheck).

- [ ] **Step 4: Check contact info in public vs. private output**

The PDF text is compressed, so check the rendered pages instead:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
EMAIL="$(node -e "process.stdout.write(require('./contact.local.js').email)")"
"$CHROME" --headless=new --user-data-dir="$(mktemp -d)" --virtual-time-budget=3000 \
  --dump-dom "http://127.0.0.1:8765/?lang=en" 2>/dev/null | grep -cF "$EMAIL" || true
"$CHROME" --headless=new --user-data-dir="$(mktemp -d)" --virtual-time-budget=3000 \
  --dump-dom "http://127.0.0.1:8765/?lang=en&private=1" 2>/dev/null | grep -cF "$EMAIL"
```

Expected: `0` for the public page, `1` for the private page.

Then open `pdf/resume-en.pdf` and `private/resume-en.pdf` (Read tool) and confirm: the public header shows `github.com/jameslai0110` and `linkedin.com/in/james-lai-0213a510a` but no email or phone; the private header also shows email and phone; no toolbar; no date/URL header or footer.

- [ ] **Step 5: Confirm private PDFs are not staged**

Run: `git status --porcelain`
Expected: shows `scripts/build-pdf.sh` and `pdf/`, and nothing under `private/`.

- [ ] **Step 6: Commit**

```bash
git add scripts/build-pdf.sh pdf/resume-en.pdf pdf/resume-zh.pdf
git commit -m "feat: add PDF build script and public PDFs

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write `README.md`**

````markdown
# Resume website

Live site: https://jameslai0110.github.io/ (`?lang=en` or `?lang=zh` to link a specific language)

## Edit the resume

All text is in `content.js`: `shared` (name, links), `en`, and `zh`. Keep the two languages in the same structure, then run:

```bash
node scripts/check-content.js
```

Wrap code in backticks inside bullets, e.g. `` `git diff` ``.

## Preview locally

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/ (add `?lang=zh` for Chinese).

## Tests

```bash
node --test tests/*.test.js
```

## PDFs

```bash
scripts/build-pdf.sh
```

- `pdf/` — public PDFs (no email or phone), committed and linked from the site.
- `private/` — PDFs with email and phone for job applications. Git-ignored.

Private PDFs need `contact.local.js` (git-ignored). Create it once:

```bash
cp contact.local.example.js contact.local.js   # then fill in email and phone
```

Rebuild the PDFs after every content change.

## Before pushing

```bash
node scripts/check-privacy.js
```

It fails if your email or phone appears in any tracked file or commit, if a commit uses a non-noreply email, or if the private files are not ignored.
````

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add README

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Final verification and review with James

**Files:** none (verification only)

- [ ] **Step 1: Run all checks**

```bash
node --test tests/*.test.js
node scripts/check-content.js
node scripts/check-privacy.js
```

Expected: all tests pass, `content OK: en and zh match`, `privacy check OK`.

- [ ] **Step 2: Check the toggle, URL, and storage behavior in a real browser**

With the server from Task 5 still running, open `http://127.0.0.1:8765/` in Chrome and check:
1. Clicking 中文 switches the page to Chinese, the URL becomes `?lang=zh`, the tab title changes, and the Download PDF link points to `pdf/resume-zh.pdf`.
2. Reloading `http://127.0.0.1:8765/` (no param) stays in Chinese (stored choice).
3. `?lang=en` switches back to English.
4. Download PDF downloads the matching file.

- [ ] **Step 3: Stop the preview server**

Stop the background `python3 -m http.server 8765` process.

- [ ] **Step 4: Ask James to review**

Give James:
- The local preview command and URL from the README.
- The screenshots from Task 6 and the public and private PDFs from Task 8.
- Points to check in the Chinese version: the translated Barco title (資深軟體設計測試工程師), the school and degree names, and the overall wording.

Apply his edits to `content.js`, then rerun `node scripts/check-content.js` and `scripts/build-pdf.sh`, and commit:

```bash
git add content.js pdf/resume-en.pdf pdf/resume-zh.pdf
git commit -m "content: apply review edits

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11: Publish to GitHub Pages (only after James approves)

**Do not start this task without James's explicit approval in chat.** It creates a public repo and publishes the site. Note for James: the `docs/` folder (spec and plan) will also be public; neither contains personal contact info.

- [ ] **Step 1: Final privacy check**

Run: `node scripts/check-privacy.js`
Expected: `privacy check OK`. Stop if it fails.

- [ ] **Step 2: Create the repo and push**

Run: `gh repo create jameslai0110.github.io --public --source . --remote origin --push`
Expected: the repo URL `https://github.com/jameslai0110/jameslai0110.github.io` is printed and `main` is pushed.

- [ ] **Step 3: Confirm GitHub Pages is serving `main`**

Run: `gh api repos/jameslai0110/jameslai0110.github.io/pages --jq '.html_url + " " + .source.branch'`
Expected: `https://jameslai0110.github.io/ main`.

If it returns 404, enable Pages:
Run: `gh api -X POST repos/jameslai0110/jameslai0110.github.io/pages -f 'source[branch]=main' -f 'source[path]=/'`

- [ ] **Step 4: Check the live site**

Wait for the Pages build (`gh api repos/jameslai0110/jameslai0110.github.io/pages/builds/latest --jq .status` shows `built`), then:

Run: `curl -s -o /dev/null -w '%{http_code}\n' https://jameslai0110.github.io/` → `200`
Run: `curl -s -o /dev/null -w '%{http_code}\n' https://jameslai0110.github.io/pdf/resume-zh.pdf` → `200`
Run: `curl -s -o /dev/null -w '%{http_code}\n' https://jameslai0110.github.io/contact.local.js` → `404`

Open `https://jameslai0110.github.io/?lang=zh` in Chrome and confirm the page renders.
