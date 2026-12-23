// All resume text. Keep en and zh in the same structure;
// run `node scripts/check-content.js` after editing.
// Wrap code in backticks, e.g. `git diff`.
const RESUME = {
  shared: {
    links: [
      { label: 'GitHub', url: 'https://github.com/jameslai0110' },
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
    },
    headline: 'Software Engineer – Backend & Test Infrastructure',
    location: 'New Taipei City, Taiwan',
    summary:
      'Software engineer with 10+ years across backend systems, test infrastructure, and embedded Linux. Builds backend services and REST APIs in Python (Django, Flask), along with the CI/CD pipelines and test frameworks that keep them reliable. Experienced in database query optimization, leading a small cross-functional team, and using AI agents (GitHub Copilot, Claude Code) for build-failure triage.',
    experience: [
      {
        company: 'Barco',
        title: 'Senior Software Design Engineer in Test',
        period: '2020.05 – 2026.10',
        intro: 'Developed internal tooling and co-maintained backend services and CI/CD for a globally distributed test organization.',
        bullets: [
          'Owned an internal Django test reporting platform (MSSQL, 500GB, 30–40 active users); resolved multiple N+1 query patterns with `select_related` / `prefetch_related`, cutting key API response times from 10–20s to under 3s',
          'Cut the physical-device component test stage from 35 to 10 min on every PR build with change-based test selection: a component mapping table routes `git diff` changes to affected suites; unit tests still run in full',
          'Built REST APIs on the reporting platform for Grafana dashboards (tests run, results, and failures per build and product feature) and direct user queries',
          'Built a screenshot gallery (Django templates, JavaScript) showing each test\'s screen at the moment of failure, making failures easier to diagnose',
          'Rebuilt the CI result-reporting plugin on pytest as a versioned, unit-tested Python package during the nose → pytest migration; every CI run\'s results sync automatically to the test management platform',
          'Designed the fastboot module (firmware flashing) and added ADB APIs to the shared device-control package, behind a config-driven unified API shared by 2 Android products',
          'Built two AI skills (GitHub Copilot, Claude Code): one summarizes likely root causes from a Jenkins build\'s failure log in the background; the other turns the analysis into a Jira ticket in the team\'s standard format',
          'Redesigned the team\'s existing Appium mobile automation code around the Page Object Model and added features, so testers can quickly extend tests when products add new pages; still in use',
          'Sole QA in a 5-person cross-functional squad for one year: wrote end-to-end test cases and acceptance criteria from specifications; automated 90% of test items for my features, including peripheral plug/unplug simulated by commands; stabilized flaky tests by improving waits for delayed hardware responses',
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
    },
    headline: '軟體工程師－後端與測試基礎架構',
    location: '台灣新北市',
    summary:
      '擁有 10 年以上後端系統、測試基礎架構與嵌入式 Linux 經驗的軟體工程師。以 Python（Django、Flask）開發後端服務與 REST API，並建置確保系統穩定的 CI/CD 流程與測試框架。具備資料庫查詢優化、帶領小型跨職能團隊，以及運用 AI agent（GitHub Copilot、Claude Code）排查 build 失敗的經驗。',
    experience: [
      {
        company: 'Barco',
        title: '資深軟體設計測試工程師',
        period: '2020.05 – 2026.10',
        intro: '為全球分散的測試組織開發內部工具，並共同維護後端服務與 CI/CD。',
        bullets: [
          '負責內部 Django 測試報告平台（MSSQL、500GB、30–40 位活躍使用者）；以 `select_related`／`prefetch_related` 解決多處 Django ORM N+1 查詢，關鍵 API 回應時間從 10–20 秒降至 3 秒內',
          '每次 PR build 的實機元件測試從 35 分鐘降至 10 分鐘：依變更選擇測試，以元件對應表依 `git diff` 只執行受影響的測試套件；單元測試仍全數執行',
          '在測試報告平台上開發 REST API，供 Grafana 依 build 與產品功能呈現測試數、結果與失敗項目，並供使用者直接查詢',
          '以 Django template 與 JavaScript 開發失敗截圖瀏覽頁，呈現每個測試失敗當下的畫面，方便判讀失敗原因',
          'nose 遷移至 pytest 時，以 pytest 重建 CI 結果回報外掛，改為具版本管理與單元測試的 Python 套件；每次 CI 結果自動同步至測試管理平台',
          '設計共用裝置控制套件的 fastboot 模組（韌體燒錄）並新增 ADB API，透過設定驅動的統一 API 供 2 個 Android 產品共用',
          '開發兩個 AI skill（GitHub Copilot、Claude Code）：一個依 build 連結在背景分析 Jenkins 失敗 log、歸納可能原因；另一個將分析結果開成團隊標準格式的 Jira ticket',
          '在團隊既有的 Appium 程式碼上重新設計 POM 架構並擴充功能，讓測試人員在產品新增頁面時能快速擴充與修改測試；至今仍在使用',
          '在 5 人跨職能 squad 中擔任唯一 QA 一年：依規格撰寫端對端測試案例與驗收標準；負責功能的測試項目自動化率達 90%，包括以指令模擬使用者插拔周邊裝置；改善等待機制以因應硬體延遲反應，穩定原本不穩定的測試',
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
