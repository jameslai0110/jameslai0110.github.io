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
      'Software engineer with 10+ years, mostly in Python backend. At Barco, implemented the fastboot flashing module and added ADB APIs for Android devices, built CI tooling for physical-device tests, and owned a Django test reporting platform. Before that, built API services for a forex trading platform and online games, and backend services for an enterprise cloud storage product. Started out in embedded Linux at NEXCOM, developing a Linux BSP (Yocto, kernel drivers) for an industrial product. Main stack: Python, Django, Flask, MySQL/MSSQL, Redis, Linux, and Docker.',
    experience: [
      {
        company: 'Barco',
        title: 'Senior Software Design Engineer in Test',
        period: '2020.05 – 2026.10',
        tags: ['Python', 'Django', 'MSSQL', 'REST API', 'Grafana', 'Jenkins', 'pytest', 'Appium'],
        intro: 'Developed internal tooling and co-maintained backend services and CI/CD for a global test organization.',
        bullets: [
          'Implemented a generic fastboot flashing module and extended ADB APIs so CI pipelines automatically flash the firmware under test onto any Android product.',
          'Optimized the PR CI pipeline: instead of running every physical-device component test, CI uses a component mapping table to run only tests affected by the `git diff`, cutting the stage from **35 to 10 min**. Unit tests still run in full.',
          'Owned the internal Django test reporting platform (MSSQL, 500GB, about 30–40 users). Fixed N+1 queries, indexed the most-queried fields, and added Django caching to cut database load, bringing key API response times from **10–20s to under 3s**.',
          'Built AI skills for GitHub Copilot and Claude Code that let AI query test data, analyze Jenkins failure logs, and file Jira tasks and defects in a consistent format.',
          'Implemented a pytest plugin that records CI test results and uploads them to the internal reporting platform and PractiTest, packaged as a versioned, unit-tested Python package for the move from nose to pytest.',
          'Built REST APIs on the reporting platform that feed Grafana with test counts, results, and failures per build and product feature, and serve direct user queries.',
          'QA for a 5-person development team. Wrote system tests, raised test automation for owned features to **90%**, and stabilized flaky test scripts based on hardware behavior.',
          "Refactored the team's existing Appium tests around the Page Object Model, keeping each page's elements and actions in one place, so testers only add a page object when a product adds a page.",
          'Built a failure screenshot gallery (Django templates, htmx, JavaScript) that shows a thumbnail of each failed test\'s screen, loaded dynamically with a loading animation.',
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
          'Wrote a Python API wrapping the GlusterFS CLI with an object interface, used by other services in an enterprise cloud storage product.',
          'Developed cloud storage backend services (LVM, KVM) and web backends in Django and Tornado.',
          'Automated storage validation (FIO, socket-level tests, Selenium) and build/deploy environments (Ansible, Docker, Jenkins).',
        ],
      },
      {
        company: 'NEXCOM International',
        title: 'Board Support Package Engineer',
        period: '2015.03 – 2016.07',
        tags: ['Linux', 'Yocto', 'C/C++', 'OpenWrt', 'LuCI', 'Node-RED'],
        bullets: [
          'Developed the Linux BSP for NIO100, an x86 industrial product, building images with Yocto (applications, daemons, shell scripts, GRUB) and reducing the image size.',
          'Ported drivers, including Wi-Fi and Bluetooth, and applications at the kernel level (C/C++, menuconfig).',
          'Built an OpenWrt web management UI with LuCI (Lua, JavaScript, PHP) and IoT data flows with Node-RED.',
        ],
      },
    ],
    skills: [
      { category: 'Embedded & Devices', items: ['Yocto', 'OpenWrt', 'Linux kernel drivers', 'ADB', 'fastboot'] },
      { category: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'C/C++', 'Shell'] },
      { category: 'Infra & DevOps', items: ['Linux', 'Docker', 'Docker Compose', 'Docker Swarm', 'Nginx', 'Jenkins', 'GitLab CI/CD', 'Ansible', 'Git'] },
      { category: 'Backend', items: ['Django', 'Flask', 'Tornado', 'Celery', 'SQLAlchemy', 'REST APIs', 'WebSocket', 'JWT'] },
      { category: 'Databases', items: ['MSSQL', 'MySQL', 'MariaDB', 'Redis'] },
      { category: 'AI Tools', items: ['GitHub Copilot', 'Claude Code'] },
      { category: 'Testing', items: ['pytest', 'Selenium', 'Appium', 'TDD'] },
      { category: 'Others', items: ['VS Code', 'Grafana', 'Jira', 'PractiTest'] },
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
      '10 年以上軟體開發經驗，以 Python 後端為主。在巴可實作 Android 裝置的 fastboot 燒錄模組並擴充 ADB API、開發實機測試的 CI 工具，並負責 Django 測試報告平台；之前開發過外匯交易平台與遊戲的 API 服務、企業雲端儲存產品的後端；職涯從新漢的嵌入式 Linux 開始，為工業級產品開發 Linux BSP（Yocto、kernel 驅動程式）。熟悉 Python、Django、Flask、MySQL／MSSQL、Redis、Linux 與 Docker。',
    experience: [
      {
        company: '巴可',
        title: 'Senior Software Design Engineer in Test（SDET）',
        period: '2020.05 – 2026.10',
        tags: ['Python', 'Django', 'MSSQL', 'REST API', 'Grafana', 'Jenkins', 'pytest', 'Appium'],
        intro: '在跨國測試部門開發內部工具，並與同事維護後端服務與 CI/CD。',
        bullets: [
          '實作通用的 fastboot 燒錄模組並擴充 ADB API，讓 Android 產品能在 CI pipeline 中自動燒錄待測版本的韌體。',
          '優化 PR 的 CI pipeline：原本每次都在實機上執行全部元件測試，改為依 `git diff` 比對元件對應表，只執行受影響的測試，實機測試階段從 **35 分鐘縮短至 10 分鐘**；單元測試仍全部執行。',
          '負責內部 Django 測試報告平台（MSSQL、500GB 資料、約 30–40 位使用者）。解決 N+1 查詢、為常用查詢欄位建立 index、以 Django cache 減輕資料庫負載，關鍵 API 回應時間從 **10–20 秒縮短至 3 秒內**。',
          '開發支援 GitHub Copilot 與 Claude Code 的 AI skill，讓 AI 能查詢測試資料、分析 Jenkins 的失敗 log，並依需求開立格式統一的 Jira Task 與 Defect。',
          '實作 pytest plugin，記錄 CI 測試結果並上傳至內部測試報告平台與 PractiTest；plugin 包裝成有版本號與單元測試的 Python 套件，讓 CI 從 nose 遷移至 pytest。',
          '開發測試報告平台的 REST API，供 Grafana 依 build 與產品功能顯示測試數量、結果與失敗項目，並開放使用者直接查詢。',
          '擔任 5 人開發團隊的 QA，負責撰寫系統測試，將負責功能的測試自動化率提升至 **90%**，並依硬體特性優化不穩定的測試腳本。',
          '以 Page Object Model（POM）重構團隊既有的 Appium 測試程式，將各頁面的元素與操作集中管理；產品新增頁面時，測試人員只需新增對應的頁面物件即可撰寫測試。',
          '實作失敗截圖的縮圖頁面（Django template、htmx、JavaScript），列出每個測試失敗當下的畫面；以 htmx 動態載入，並加入載入動畫。',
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
          '用 Python 封裝 GlusterFS CLI，提供物件化介面，供企業雲端儲存產品的其他服務呼叫。',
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
          '為 x86 架構的工業級產品 NIO100 開發 Linux BSP，以 Yocto 建置映像檔（含應用程式、daemon、shell script、GRUB 設定），並縮減映像檔大小。',
          '在 kernel 層移植 Wi-Fi、藍牙等驅動程式與應用程式（C/C++、menuconfig）。',
          '用 LuCI（Lua、JavaScript、PHP）開發 OpenWrt 網頁管理介面，並以 Node-RED 建立 IoT 資料流程。',
        ],
      },
    ],
    skills: [
      { category: '嵌入式與裝置控制', items: ['Yocto', 'OpenWrt', 'Linux kernel 驅動程式', 'ADB', 'fastboot'] },
      { category: '程式語言', items: ['Python', 'SQL', 'JavaScript', 'C/C++', 'Shell'] },
      { category: '基礎架構與 DevOps', items: ['Linux', 'Docker', 'Docker Compose', 'Docker Swarm', 'Nginx', 'Jenkins', 'GitLab CI/CD', 'Ansible', 'Git'] },
      { category: '後端', items: ['Django', 'Flask', 'Tornado', 'Celery', 'SQLAlchemy', 'REST APIs', 'WebSocket', 'JWT'] },
      { category: '資料庫', items: ['MSSQL', 'MySQL', 'MariaDB', 'Redis'] },
      { category: 'AI 工具', items: ['GitHub Copilot', 'Claude Code'] },
      { category: '測試', items: ['pytest', 'Selenium', 'Appium', 'TDD'] },
      { category: '其他', items: ['VS Code', 'Grafana', 'Jira', 'PractiTest'] },
    ],
    education: [
      { degree: '資訊工程學系 碩士', school: '輔仁大學', period: '2011 – 2013' },
      { degree: '電子工程系 學士', school: '龍華科技大學', period: '2007 – 2011' },
    ],
  },
};

if (typeof window !== 'undefined') window.RESUME = RESUME;
if (typeof module !== 'undefined' && module.exports) module.exports = RESUME;
