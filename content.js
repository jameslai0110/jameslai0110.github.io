// All resume text. Keep en and zh in the same structure;
// run `node scripts/check-content.js` after editing.
// Wrap code in backticks, e.g. `git diff`.
const RESUME = {
  shared: {
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/james-lai-0213a510a/' },
    ],
  },

  en: {
    meta: { title: 'Tsung-Yuan Lai (James) — Resume', htmlLang: 'en' },
    name: 'Tsung-Yuan Lai (James)',
    ui: {
      summary: 'Summary',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      downloadPdf: 'Download PDF',
      backToTop: 'Back to top',
      sections: 'Sections',
    },
    headline: 'Software Engineer – Backend & Test Infrastructure',
    location: 'New Taipei City, Taiwan',
    summary:
      'Software engineer with 10+ years, mostly in Python backend. Built API services for a forex trading platform and online games, and backend services for an enterprise cloud storage product. For the past six years at Barco, owned a Django test reporting platform and built CI and test tooling. Works mainly with Django, Flask, MySQL/MSSQL, Redis, and Docker, with a background in Linux BSP work.',
    experience: [
      {
        company: 'Barco',
        title: 'Senior Software Design Engineer in Test',
        period: '2020.05 – 2026.10',
        tags: ['Python', 'Django', 'MSSQL', 'REST API', 'Grafana', 'Jenkins', 'pytest', 'Appium'],
        intro: 'Developed internal tooling and co-maintained backend services and CI/CD for a globally distributed test organization.',
        bullets: [
          'Owned the internal Django test reporting platform (MSSQL, 500GB, 30–40 active users). Fixed several N+1 query patterns with `select_related` and `prefetch_related`, bringing key API response times from **10–20s to under 3s**.',
          'Built REST APIs on the platform that Grafana uses to show test counts, results, and failures per build and product feature. Users also query the APIs directly.',
          'Built a failure screenshot gallery (Django templates, JavaScript) that shows what was on screen when each test failed.',
          "Rebuilt the CI result-reporting plugin for pytest, replacing the unmaintained nose, as a versioned, unit-tested Python package. Every CI run's results sync automatically to the in-house Django reporting platform and PractiTest.",
          'Cut the physical-device component test stage on every PR build from **35 to 10 min** by running only the suites affected by the `git diff`, using a component mapping table. Unit tests still run in full.',
          'Designed the fastboot (firmware flashing) module and added ADB APIs in the shared device-control package. Both sit behind one config-driven API shared by 2 Android products.',
          "Wrote several AI skills for GitHub Copilot and Claude Code that connect AI agents to internal systems. Given a Jenkins build link, one analyzes the failure log in the background and summarizes likely causes, and another files the result as a Jira ticket in the team's format. Others query test data through the reporting platform's API and the PractiTest API.",
          "Redesigned the team's existing Appium code around the Page Object Model and added features, so testers can extend tests quickly when products add pages. Still in use.",
          'Sole QA in a 5-person cross-functional squad for one year. Wrote E2E test cases and acceptance criteria from specs, and automated **90%** of test items for owned features, including peripheral plug/unplug simulated by commands. Stabilized flaky tests by improving waits for slow hardware responses.',
        ],
      },
      {
        company: 'Golden Crown Technology',
        title: 'Senior Back-end Engineer',
        period: '2019.09 – 2020.02',
        tags: ['Flask', 'MySQL', 'Redis', 'SQLAlchemy', 'JWT', 'Docker', 'GitLab CI/CD'],
        bullets: [
          'Led a 4-person cross-functional team (2 backend, 2 frontend) building a foreign exchange trading platform; owned the API architecture.',
          'Developed core API services (Flask, MySQL, Redis, SQLAlchemy, JWT), containerized with Docker.',
          'Set up GitLab CI/CD pipelines and introduced TDD for backend development.',
        ],
      },
      {
        company: 'Chun Tso Technology',
        title: 'Back-end Engineer',
        period: '2018.07 – 2019.06',
        tags: ['Flask', 'Django', 'Celery', 'Redis', 'MariaDB', 'WebSocket', 'Docker Swarm', 'Nginx'],
        bullets: [
          'Built game backend services (Flask, WebSocket, REST API) and core API services (Django, Celery, Redis, MariaDB), using SHA hashing and AES encryption for tokens.',
          'Designed the deployment architecture with Docker Swarm, GitLab CI/CD, and Nginx.',
        ],
      },
      {
        company: 'Promise Technology',
        title: 'Software Engineer',
        period: '2016.09 – 2018.05',
        tags: ['Python', 'GlusterFS', 'Django', 'Tornado', 'Ansible', 'Docker', 'Jenkins'],
        bullets: [
          'Wrote a Python API wrapping the GlusterFS CLI with a clean object interface, used by other services in an enterprise cloud storage product.',
          'Built cloud storage backend services (LVM, KVM) and web backends in Django and Tornado.',
          'Automated storage validation (FIO, socket-level tests, Selenium) and build/deploy environments (Ansible, Docker, Jenkins).',
        ],
      },
      {
        company: 'NEXCOM International',
        title: 'Board Support Package Engineer',
        period: '2015.03 – 2016.07',
        tags: ['Linux', 'Yocto', 'C/C++', 'OpenWrt', 'LuCI', 'Node-RED'],
        bullets: [
          'Built the Linux BSP for NIO100, an industrial product, with Yocto (applications, daemons, shell scripts, GRUB), and ported drivers and applications at the kernel level (C/C++, menuconfig).',
          'Built an OpenWrt web management UI with LuCI (Lua, JavaScript, PHP) and IoT data flows with Node-RED.',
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
      { category: 'Others', items: ['Grafana', 'Jira', 'PractiTest'] },
    ],
    education: [
      { degree: 'M.S., Computer Science', school: 'Fu Jen Catholic University', period: '2011 – 2013' },
      { degree: 'B.S., Electronic Engineering', school: 'Lung Hwa University of Science and Technology', period: '2007 – 2011' },
    ],
  },

  zh: {
    meta: { title: '賴宗遠 Tsung-Yuan Lai (James) — 履歷', htmlLang: 'zh-Hant' },
    name: '賴宗遠',
    // Shown after the name in smaller text.
    nameAlt: 'Tsung-Yuan Lai (James)',
    ui: {
      summary: '摘要',
      experience: '工作經歷',
      skills: '技能',
      education: '學歷',
      downloadPdf: '下載 PDF',
      backToTop: '回到頂端',
      sections: '目錄',
    },
    headline: '軟體工程師－後端與測試基礎架構',
    location: '台灣新北市',
    summary:
      '10 年以上軟體開發經驗，以 Python 後端為主。曾開發外匯交易平台與遊戲的 API 服務、企業雲端儲存產品的後端；近六年在巴可負責 Django 測試報告平台，並開發 CI 與測試工具。熟悉 Django、Flask、MySQL／MSSQL、Redis 與 Docker，也具備 Linux BSP 的系統層經驗。',
    experience: [
      {
        company: '巴可',
        title: 'Senior Software Design Engineer in Test（SDET）',
        period: '2020.05 – 2026.10',
        tags: ['Python', 'Django', 'MSSQL', 'REST API', 'Grafana', 'Jenkins', 'pytest', 'Appium'],
        intro: '在跨國測試部門開發內部工具，並與同事共同維護後端服務與 CI/CD。',
        bullets: [
          '負責內部 Django 測試報告平台（MSSQL、500GB 資料、30–40 位活躍使用者）。以 `select_related`、`prefetch_related` 解決多處 N+1 查詢問題，關鍵 API 回應時間從 **10–20 秒縮短至 3 秒內**。',
          '在測試報告平台上開發 REST API，讓 Grafana 依 build 與產品功能呈現測試數量、結果與失敗項目，使用者也能直接透過 API 查詢資料。',
          '使用 Django template 與 JavaScript 開發失敗截圖頁面，可直接查看每個測試失敗當下的畫面。',
          '因 nose 已停止維護，改用 pytest 時重新開發 CI 測試結果回報外掛，並包裝成具版本管理與單元測試的 Python 套件；每次 CI 執行結果會自動同步至公司自建的 Django 測試報告平台與 PractiTest。',
          '依 `git diff` 比對自行建立的元件對應表，每次 PR build 只執行受影響的實機元件測試，測試時間從 **35 分鐘縮短至 10 分鐘**；單元測試仍全部執行。',
          '在共用的裝置控制套件中設計 fastboot 燒錄模組，並擴充 ADB API；兩者共用同一套以設定檔驅動的 API，支援 2 個 Android 產品。',
          '開發多個 AI skill（支援 GitHub Copilot 與 Claude Code），讓 AI 能直接存取內部系統：貼上 Jenkins build 連結即可在背景分析失敗 log、整理可能原因，再依團隊格式開立 Jira 單；也能透過測試報告平台與 PractiTest 的 API 查詢測試資料。',
          '將團隊既有的 Appium 程式重構為 POM 架構並擴充功能，產品新增頁面時，測試人員可快速擴充測試；此架構至今仍由團隊使用。',
          '在 5 人開發團隊擔任 QA，依規格撰寫端對端測試案例與驗收標準。負責功能的測試項目自動化比例達 **90%**，包含用指令模擬插拔周邊裝置；並針對硬體反應延遲調整等待機制，改善不穩定的測試（flaky test）。',
        ],
      },
      {
        company: '金冠科技',
        title: '資深後端工程師',
        period: '2019.09 – 2020.02',
        tags: ['Flask', 'MySQL', 'Redis', 'SQLAlchemy', 'JWT', 'Docker', 'GitLab CI/CD'],
        bullets: [
          '帶領 4 人團隊（後端、前端各 2 人）開發外匯交易平台，負責 API 架構設計。',
          '開發核心 API 服務（Flask、MySQL、Redis、SQLAlchemy、JWT），並以 Docker 容器化。',
          '建置 GitLab CI/CD 流程，並在後端開發中導入 TDD。',
        ],
      },
      {
        company: '群作科技',
        title: '後端工程師',
        period: '2018.07 – 2019.06',
        tags: ['Flask', 'Django', 'Celery', 'Redis', 'MariaDB', 'WebSocket', 'Docker Swarm', 'Nginx'],
        bullets: [
          '開發遊戲後端（Flask、WebSocket、REST API）與核心 API 服務（Django、Celery、Redis、MariaDB），token 採用 SHA 雜湊與 AES 加密。',
          '使用 Docker Swarm、GitLab CI/CD 與 Nginx 規劃部署架構。',
        ],
      },
      {
        company: '喬鼎資訊',
        title: '軟體工程師',
        period: '2016.09 – 2018.05',
        tags: ['Python', 'GlusterFS', 'Django', 'Tornado', 'Ansible', 'Docker', 'Jenkins'],
        bullets: [
          '用 Python 封裝 GlusterFS CLI，提供簡潔的物件化介面，讓企業雲端儲存產品中的其他服務呼叫。',
          '開發雲端儲存後端服務（LVM、KVM），以及 Django、Tornado 的 Web 後端。',
          '以 FIO、socket 層級測試與 Selenium 自動化儲存驗證，並以 Ansible、Docker、Jenkins 自動化建置與部署環境。',
        ],
      },
      {
        company: '新漢',
        title: 'BSP 工程師',
        period: '2015.03 – 2016.07',
        tags: ['Linux', 'Yocto', 'C/C++', 'OpenWrt', 'LuCI', 'Node-RED'],
        bullets: [
          '為工業級產品 NIO100 開發 Linux BSP，以 Yocto 建置映像檔（含應用程式、daemon、shell script、GRUB 設定），並在 kernel 層移植驅動程式與應用程式（C/C++、menuconfig）。',
          '用 LuCI（Lua、JavaScript、PHP）開發 OpenWrt 網頁管理介面，並以 Node-RED 建立 IoT 資料流程。',
        ],
      },
    ],
    skills: [
      { category: '程式語言', items: ['Python', 'SQL', 'JavaScript', 'C/C++', 'Shell'] },
      { category: '後端', items: ['Django', 'Flask', 'Tornado', 'Celery', 'SQLAlchemy', 'REST APIs', 'WebSocket', 'JWT'] },
      { category: '資料庫', items: ['MSSQL', 'MySQL', 'MariaDB', 'Redis'] },
      { category: '基礎架構與 DevOps', items: ['Linux', 'Docker', 'Docker Swarm', 'Nginx', 'Jenkins', 'GitLab CI/CD', 'Ansible', 'Git'] },
      { category: '測試', items: ['pytest', 'Selenium', 'Appium', 'TDD'] },
      { category: '嵌入式與裝置控制', items: ['Yocto', 'OpenWrt', 'Linux kernel 驅動程式', 'ADB', 'fastboot'] },
      { category: 'AI 工具', items: ['GitHub Copilot', 'Claude Code'] },
      { category: '其他', items: ['Grafana', 'Jira', 'PractiTest'] },
    ],
    education: [
      { degree: '資訊工程學系 碩士', school: '輔仁大學', period: '2011 – 2013' },
      { degree: '電子工程系 學士', school: '龍華科技大學', period: '2007 – 2011' },
    ],
  },
};

if (typeof window !== 'undefined') window.RESUME = RESUME;
if (typeof module !== 'undefined' && module.exports) module.exports = RESUME;
