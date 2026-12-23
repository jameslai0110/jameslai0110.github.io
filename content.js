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
          'Took ownership of an internal Django test reporting platform (MSSQL, 500GB dataset, 30–40 active users); resolved multiple N+1 query patterns in the Django ORM, reducing key API response times from 10–20s to under 3s',
          'Visualized product test results in Grafana by building REST APIs on the test reporting platform, showing each build\'s results by product feature (tests run, outcomes, and failures) at a glance; also exposed APIs for users to query test data directly',
          'Developed a JavaScript photo gallery in Django templates that displays screenshots captured at the moment of failure, making it easier to see what went wrong',
          'Cut the hardware-based component test stage from 35 to 10 minutes (~70%) on every PR build by using `git diff` and a component mapping table to run only the affected suites on physical devices, while unit tests still ran in full',
          "Rebuilt the CI result-reporting plugin as a versioned, unit-tested Python package when the team migrated from nose to pytest, keeping every CI run's results syncing automatically to the test management platform",
          "Extended the shared device-control package for the company's move to Android products, implementing fastboot firmware flashing and ADB functions behind a config-driven unified API shared by 2 Android products with minimal per-product code",
          "Developed an AI skill for GitHub Copilot and Claude Code that analyzes Jenkins failure logs from a build link and summarizes likely root causes, plus a companion skill that turns the findings into Jira tickets in the team's standard format, making failed-build triage a background task",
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
          '負責內部 Django 測試報告平台（MSSQL、500GB 資料、30–40 位活躍使用者）；解決 Django ORM 中多處 N+1 查詢問題，將關鍵 API 回應時間從 10–20 秒降至 3 秒以內',
          '負責產品測試結果視覺化：在測試報告平台開發 REST API 串接 Grafana，依 build 與產品功能呈現測試數量、結果與失敗項目，一眼掌握測試狀況；並提供 API 讓使用者直接查詢測試資料',
          '以 JavaScript 在 Django template 中開發相片廊，顯示測試失敗當下的截圖，更容易掌握失敗時的狀況',
          '每次 PR build 的元件測試階段從 35 分鐘縮短至 10 分鐘（約 70%）：以 `git diff` 搭配元件對應表，只在實體裝置上執行受影響的測試套件，單元測試則維持全部執行',
          '團隊從 nose 遷移至 pytest 時，將 CI 測試結果回報外掛重構為具版本管理與單元測試的 Python 套件，確保每次 CI 執行結果自動同步至測試管理平台',
          '因應公司轉向 Android 產品，擴充共用的裝置控制套件，實作 fastboot 韌體燒錄與 ADB 功能，並封裝為設定驅動的統一 API，由 2 個 Android 產品共用，各產品幾乎不需額外程式碼',
          '為 GitHub Copilot 與 Claude Code 開發 AI skill：提供 build 連結即可分析 Jenkins 失敗 log、整理可能原因；並搭配另一個 skill，將結果開成團隊標準格式的 Jira ticket，讓失敗 build 的排查變成背景作業',
          '以 Appium 從零建立團隊的行動裝置 UI 自動化框架，當時是團隊中唯一具備相關專長的工程師；框架至今仍在使用',
          '曾在 5 人跨職能小組中擔任唯一的測試人員，為期一年，依規格撰寫端對端測試案例與驗收標準',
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
