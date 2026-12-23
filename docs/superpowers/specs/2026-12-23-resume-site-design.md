# Resume Website — Design

Date: 2026-12-23

## Goal

A one-page personal resume website hosted on GitHub Pages, with English/Chinese switching and a PDF download for each language. It positions James as a **software engineer focused on backend and test infrastructure** and replaces the hand-maintained PDF resume.

## Hosting

- Local repo: `/Users/jameslai/git/resume`
- GitHub repo: `jameslai0110/jameslai0110.github.io` (public), served from the `main` branch root
- URL: `https://jameslai0110.github.io/`
- The GitHub repo is created and pushed only after James approves the local preview.

## Approach

Plain HTML/CSS/JavaScript with no build step and no dependencies. All resume text for both languages lives in one data file; a small script renders the page in the selected language.

## File structure

| File | Purpose |
|---|---|
| `index.html` | Page shell: toolbar, empty content container, `<noscript>` fallback linking to the PDFs |
| `content.js` | `window.RESUME = { en: {...}, zh: {...} }` — all text for both languages, same structure |
| `app.js` | Picks the language, renders content, handles the toggle and the PDF link |
| `styles.css` | Screen layout, dark mode, phone layout, print/PDF layout |
| `pdf/resume-en.pdf`, `pdf/resume-zh.pdf` | Public PDFs (no email or phone), committed to the repo |
| `contact.local.js` | Private email and phone, read only when building private PDFs. Git-ignored; never committed |
| `contact.local.example.js` | Committed template showing the format of `contact.local.js`, with placeholder values |
| `private/resume-en.pdf`, `private/resume-zh.pdf` | Private PDFs with email and phone, for job applications. Git-ignored; never committed |
| `scripts/build-pdf.sh` | Regenerates the public PDFs, and the private PDFs when `contact.local.js` exists, with headless Chrome |
| `.gitignore` | Ignores `contact.local.js` and `private/` |
| `scripts/check-content.js` | Checks that `en` and `zh` have the same structure (same jobs, same number of bullets) |
| `README.md` | How to edit content, regenerate PDFs, and preview locally |
| `.nojekyll` | Tells GitHub Pages to serve files as is |

## Language behavior

1. Language is chosen in this order: `?lang=en|zh` in the URL → the visitor's last choice (localStorage) → browser language (`zh*` → Chinese, otherwise English).
2. The toggle `[ EN | 中文 ]` re-renders the page, updates the URL with `history.replaceState`, sets `<html lang>` (`en` / `zh-Hant`) and the page title, and saves the choice.
3. localStorage access is wrapped in try/catch; the page works without it.
4. Shareable links: `https://jameslai0110.github.io/?lang=zh` (e.g. for 104) and `?lang=en` (e.g. for LinkedIn).

## PDF download

- The toolbar's **Download PDF** button links to `pdf/resume-<lang>.pdf` for the current language.
- `scripts/build-pdf.sh` serves the site locally, prints `?lang=en` and `?lang=zh` with headless Chrome using the print stylesheet, and writes both public PDFs.
- If `contact.local.js` exists, the script also prints both languages with `?private=1`. In that mode, and only when served locally, the page loads `contact.local.js` and adds the email and phone to the header. The output goes to `private/`. The public site never loads `contact.local.js`, and the file is not on GitHub.
- The PDFs must be regenerated after any content change. A GitHub Action to automate this can be added later if needed (out of scope now).

## Layout

Single column, max width about 800px, matching the style of the current PDF:

1. **Toolbar** (top right): language toggle, Download PDF. Hidden in print.
2. **Header**: name, headline, location, LinkedIn link. Private PDFs also show email and phone.
3. **Summary**
4. **Experience**: vertical timeline with dots. Each job shows company, title, dates, optional one-line intro, and bullets.
5. **Skills**: category label + values.
6. **Education**: degree, school, years. No project lines.

Interaction:
- **Collapsible sections**: each section heading (Summary, Experience, Skills, Education) is a disclosure button with a chevron. All sections start expanded. Collapsed state is kept when switching language but not saved across page loads. Print always shows every section, without chevrons.
- **Hover highlight** (mouse devices only, `@media (hover: hover)`): hovering a job gives it a light background and turns its timeline dot to the accent color; the hovered bullet gets a stronger background. Skill rows and education rows also highlight. No transitions when the visitor prefers reduced motion.

Visual refinements (2026-12-23):
- **Hero**: larger name (44px, 32px on phones), headline in the accent color, summary set as a lead paragraph. Latin text uses IBM Plex Sans / Plex Mono (Google Fonts); Chinese uses system fonts.
- **Highlighted results**: `**…**` in content renders as bold accent text. Only outcome numbers are highlighted (10–20s → under 3s, 35 → 10 min, 90%). `check-content.js` requires the same highlights in both languages.
- **Tech tags**: one row of tags per job (identical in both languages, checked). Hidden in print to keep two pages.
- **Side table of contents**: on screens ≥1200px, fixed left of the column; marks the section being read (scroll position, last section wins at the page bottom); a link to a collapsed section opens it. Hidden on narrower screens and in print.
- **Hover focus**: no background boxes. The hovered job's timeline segment and dot turn to the accent color and other jobs fade to 70%; the hovered bullet's marker becomes a filled accent-colored dot and its sibling bullets fade to 35% opacity (no weight change, so nothing reflows). Skill and education rows behave like bullets: the hovered row gets a filled accent dot on its left and the other rows fade to 35%.
- **GitHub link removed**: the candidate's projects are private. Only LinkedIn is shown.

Visual style: white background, dark text, one accent color for job titles, system fonts (with PingFang TC / Noto Sans TC for Chinese). Dark mode follows the system setting.

Phone layout: same order; dates move under the company name; 16px side margins; no horizontal scrolling.

Print/PDF: A4, toolbar hidden, links printed as text, black on white, target two pages per language.

## Privacy

Public site and public PDFs show: name, location (New Taipei City, Taiwan), LinkedIn. Recruiters contact James through LinkedIn.

Never public: email, phone number, address, birthday. Email and phone appear only in the private PDFs, which are built locally and not committed.

Git commits in this repo use the GitHub noreply address (`19338154+jameslai0110@users.noreply.github.com`), set in the repo's local git config, so the personal email is not exposed in the commit history. No file committed to the repo contains the personal email or phone number.

## Content (English, source of truth)

### Header

- Name: Tsung-Yuan Lai (James); Chinese version: 賴宗遠, followed by "Tsung-Yuan Lai (James)" in smaller text
- Headline: Software Engineer – Backend & Test Infrastructure
- Location: New Taipei City, Taiwan
- GitHub: https://github.com/jameslai0110
- LinkedIn: https://www.linkedin.com/in/james-lai-0213a510a/

### Summary

Software engineer with 10+ years across backend systems, test infrastructure, and embedded Linux. Builds backend services and REST APIs in Python (Django, Flask), along with the CI/CD pipelines and test frameworks that keep them reliable. Experienced in database query optimization, leading a small cross-functional team, and integrating AI agents into engineering workflows.

### Experience

**Barco — Senior Software Design Engineer in Test — 2020.05 – 2026.10**
Developed internal tooling and co-maintained the backend services and CI/CD infrastructure behind a globally distributed test organization.

- Owned the backend of an internal Django test reporting platform (MSSQL, 500GB dataset, 30–40 active users); resolved multiple N+1 query patterns in the Django ORM, reducing key API response times from 10–20s to under 3s
- Built REST APIs that let users query test data directly and feed Grafana dashboards showing per-build, per-function test results at a glance
- Developed a JavaScript photo gallery in Django templates that displays screenshots captured at the moment of failure, speeding up failure investigation
- Cut the hardware-based component test stage from 35 to 10 minutes (~70%) on every PR build by using `git diff` and a component mapping table to run only the affected suites on physical devices, while unit tests continue to run in full
- Rebuilt the CI result-reporting plugin as a versioned, unit-tested Python package when migrating from nose to pytest, keeping every CI run's results syncing automatically to the test management platform
- Extended the shared device-control package for the company's move to Android products, implementing fastboot firmware flashing and ADB functions behind a config-driven unified API shared by 2 Android products with minimal per-product code
- Built AI skills for GitHub Copilot and Claude Code that analyze Jenkins failure logs from a build link, summarize likely root causes, and convert the findings into Jira tickets in the team's standard format, turning failed-build triage into a background task
- Built the team's Appium-based mobile UI automation framework from scratch as the only engineer with the relevant expertise; still in active use
- Served one year as the sole tester in a 5-person cross-functional squad, writing end-to-end test cases and acceptance criteria from specifications

**Golden Crown Technology — Senior Back-end Engineer — 2019.09 – 2020.02**

- Led a 4-person cross-functional team (2 backend, 2 frontend) delivering a foreign exchange trading platform, owning API architecture and delivery
- Developed core API services (Flask, MySQL, Redis, SQLAlchemy, JWT) containerized with Docker
- Established GitLab CI/CD pipelines and introduced TDD practice for backend service development

**Chun Tso Technology — Back-end Engineer — 2018.07 – 2019.06**

- Built game backend services (Flask, WebSocket, REST API) and core API services (Django, Celery, Redis, MariaDB) with SHA/AES encryption
- Designed deployment architecture using Docker Swarm, GitLab CI/CD, and Nginx

**Promise Technology — Software Engineer — 2016.09 – 2018.05**

- Implemented a Python API wrapping the GlusterFS CLI, exposing a clean object interface consumed by other services in an enterprise cloud storage product
- Developed cloud storage backend services spanning LVM volume management and KVM virtualization
- Built web backend services with Django and Tornado
- Automated storage validation using FIO benchmarking, socket-level testing, and Selenium
- Automated build and deployment environments with Ansible, Docker, and Jenkins

**NEXCOM International — Board Support Package Engineer — 2015.03 – 2016.07**

- Developed the Linux BSP for NIO100, an industrial-grade product, building images with Yocto and covering applications, daemons, shell scripts, and GRUB bootloader configuration
- Ported device drivers and applications at the Linux kernel level (C/C++, kernel menuconfig)
- Built and deployed the web management interface on OpenWrt using LuCI (Lua, JavaScript, PHP), and developed IoT data flows with Node-RED

### Skills

- Languages: Python, SQL, JavaScript, C/C++, Shell
- Backend: Django, Flask, Tornado, Celery, SQLAlchemy, REST APIs, WebSocket, JWT
- Databases: MSSQL, MySQL, MariaDB, Redis
- Infra & DevOps: Linux, Docker, Docker Swarm, Nginx, Jenkins, GitLab CI/CD, Ansible, Git
- Testing: pytest, Selenium, Appium, TDD
- Embedded & Devices: Yocto, OpenWrt, Linux kernel drivers, ADB, fastboot
- AI Tools: GitHub Copilot, Claude Code
- Others: Grafana, Jira

### Education

- M.S., Computer Science — Fu Jen Catholic University — 2011 – 2013
- B.S., Electronic Engineering — Lung Hwa University of Science and Technology — 2007 – 2011

## Chinese version

Translated from the English content above during implementation, then reviewed by James. Company names and technology names stay in English; the name is shown as 賴宗遠 with the English name after it; job titles, descriptions, and section headings are translated. Traditional Chinese (Taiwan usage).

## Testing

- `scripts/check-content.js` passes (both languages have matching structure).
- Manual check in Chrome: desktop width and phone width (375px), both languages, light and dark mode, toggle and `?lang=` links, Download PDF link.
- Both PDFs: open correctly, text is selectable, fit in about two A4 pages, no toolbar.
- Public PDFs contain no email or phone; private PDFs contain both.
- Before every push: `git grep` finds no personal email or phone number in tracked files, and `git log --format='%ae %ce'` shows only the noreply address.

## Out of scope

- GitHub Action for automatic PDF generation
- Projects section, blog, analytics, custom domain
