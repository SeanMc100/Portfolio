# Sean McDonnell — Portfolio

This is Sean's personal portfolio site. Its job is to get him hired in iOS development, product design (UI/UX) or project management.

## Architecture (keep it this way)

- Plain HTML, CSS and JS. There's no framework and no build step, and `index.html` opens directly from disk. Scripts are classic `<script>` tags, not ES modules, so `file://` keeps working.
- **All content lives in `assets/js/content.js`** (`window.SITE`). The HTML files contain only `data-mount` slots. Never hard-code copy in HTML or JS.
- `assets/css/tokens.css`: design tokens (color, type, spacing, radii, shadows), with a light default and `[data-theme="dark"]` overrides. Use tokens rather than literal values.
- `assets/css/styles.css`: layout and components.
- `assets/js/components.js` (`window.C`): pure functions that return HTML strings for the nav, hero, stats, cards, device frames, timeline and so on.
- `assets/js/app.js`: renders the page named by `<body data-page>`, either `home` or `project`. It also handles the theme toggle, the scrolled-nav state and the platform filters.
- `assets/js/motion.js` + `assets/css/motion.css`: the motion layer (inspired by PayPal and Klarna). It runs after app.js, and covers reveal-on-scroll, the masked word rise on display headings, the stage clip-path open, phones flying in, then idle bob plus pointer/scroll parallax (`--tx`/`--ty`), section headings lighting up word by word (`--lit`), stat count-up, card parallax (`--cp`), the timeline rail (`--tp`), contact scale-in (`--k`), the nav progress line (`--sp`), the cursor spotlight, magnetic CTAs and the cross-page app-icon view transition. CSS defaults are the finished state, so the page is fine without JS. Respect `prefers-reduced-motion`. Use the `translate`/`rotate`/`scale` properties for motion so they compose with the layout `transform`s.
- `project.html?id=<id>` is the single case-study template used for every project.
  - Its hero is one panel, with the copy on the left and the first 3 screens fanned on the right (`C.fan`). The stage stays light in light mode, even for apps with a dark UI. Sean tried a dark stage and rejected it. An optional `captions` array on a device labels each gallery screen.

### Device frames
`C.device(type, project, src, index)` supports `phone`, `watch`, `tablet` and `desktop`. Each frame scales from one CSS variable, `--w`. Inside a frame, `1em = --w/24` (or `/48` for tablet and desktop), so **`--w` must be a fixed length such as px or vw, never a %**. A `null` screen renders a generated placeholder UI tinted with the project's `accent`.

Screenshot aspect ratios: phone 9:19.5, desktop 16:10, watch 41:50, iPad 4:3 landscape.

### Hero
There is no photo. Sean decided against using one. The hero's right side is a **showcase** (`C.showcase`) of three fanned phone frames, taken from `person.heroProjects` (ids, with the centre phone listed first). Each phone shows the first screen of its project, and the backdrop glows in the projects' accent colors. Once the real projects are added, put the three strongest live apps here.

## Design direction
Clean and intentional, in the spirit of Apple, Bevel and Linear. The default theme is light, with a dark toggle. The type is SF Pro with an Inter fallback. Use tight tracking on display text, generous whitespace, hairline borders, and accent-tinted "stages" behind the device frames.

## Facts about Sean (from his résumé, Oct 2026)
- Lives in Farmington Hills, MI. Email: seanmcdonnell2000@gmail.com. LinkedIn: linkedin.com/in/sean07.
- He is in the Apple Developer Academy. The start date and location are still unconfirmed.
- MBA in Finance from Wayne State University (Mike Ilitch School of Business), May 2026. GPA 3.85. Recipient of the Hitchman Endowed Scholarship.
- BA in Communication from Michigan State University, May 2023, with Dean's List 2021–2023.
- Career Advisor at the Ilitch School Career Planning & Placement Center, Sep 2024 – Jan 2026.
- Mortgage Banker at Rocket Mortgage, Aug 2023 – Apr 2024.
- He has built 5 iOS apps, 2 of which are live on the App Store. He has also built a few Windows apps.
- Real project known so far: **If/Then Behavioral Journal**, built with React Native, Expo, EAS, AsyncStorage and iCloud, and released to TestFlight in 2026.
- Sean chose not to show a photo on the site.
- The résumé PDF is at `assets/McDonnell_Sean_Resume.pdf` and is linked from the site. It includes his phone number.

## Status / next session
- **Dec 13, 2026 redesign (branch `claude/project-thread-sz5cvn`):** follows the strategy at https://claude.ai/artifact/Cx2Xm79G9ehVnxDzKC26JD. Audience is job and program search first.
  - **New look (Sean approved the comp https://claude.ai/artifact/9DpSVmYbHy98XLauSanKGV):** Futura headings and UI (Jost fallback from Google Fonts), Charter serif body, black, white and ruby, the same feel as his Feed app. Home: black hero with an icon wall (`person.shelf`), proof strip, featured apps as editorial spreads with the big app icon on the app's color field (Sean prefers the big icons to screenshots here; screens live on the case study pages), More I've built list, ruby rules band, about + timeline, black contact band. New-look CSS is the last block of styles.css. Sean called the old If/Then screenshots blurry and outdated, so don't feature them.
  - Palette is black, white and ruby (`--accent #9b1b30`, dark `#f27a8b`), from Sean's Feed app. Apply the anti-slop-design skill to all design work: no glows, blur, gradients or hover lifts (all removed), no eyebrow labels.
  - Home order: hero (positioning line in `person.headline`), stats, Selected work (If/Then, Aristo, Pause, Planner), More I've built (`tier: "more"` projects plus `SITE.more`), How I work (`SITE.principles` + disciplines), experience, contact.
  - Pause (status `prototype`, not on TestFlight) and Planner (`dev`) use generic placeholder screens. Next: real screenshots, or a 30-second screen recording for Pause.
  - Don't show download counts (both live apps are under 50). Live on GitHub Pages at https://seanmc100.github.io/Portfolio/ (served from `main`, `.nojekyll`), no domain yet. Link-preview image: `assets/og/cover.png`, rendered from `assets/og/card.html` with headless Chrome at 1200x630. All repos may go public after a secrets check; `links.github` still null everywhere.
  - If the live site goes blank, check that the live JS/CSS files aren't empty (fetch them with a cache-busting query). On Dec 14, 2026 Pages served `app.js` and `tokens.css` as 0 bytes even though the repo was fine; a fresh deploy (a new push to `main`) fixed it.
- Still placeholders: the GitHub and App Store developer links in `person.socials`, and the Academy entry's dates and location.
- **Preview:** sandboxed Python can't read `~/Downloads`. Rsync the site to a scratchpad mirror and serve it there (`python3 -m http.server 4350`), or open `index.html` directly.

## Products to feature (running todo)
Seven products in total: five mobile and two desktop. Each one already has a card on the page under "Apps I've designed and shipped". Fill in each box, then add the images and update its entry in `content.js`.

### Mobile apps
#### 1. If/Then Habits ✅ done (Oct 19, 2026)
- id: `if-then` · images: `assets/img/if-then/` (icon + 4 phone screens, taken from the landing page in github.com/SeanMc100/If-Then, cloned to `~/Developer/If-Then`)
- Live on the App Store (id6784014541). Accent `#157847`, the green of the app's check marks (Sean switched it from raspberry `#C42B52` on Oct 19, 2026). Copy comes from the repo's landing page and concept doc.
- Screenshots updated Oct 19, 2026 with the current light UI, which Sean supplied: today, new habit, mastery and history, as `.webp` at 921×2000.
- Oct 19, 2026: Sean preferred the placeholder look, so the site now shows **mock screens** instead (`{ mock: "today" | "form" | "wheel" | "log", ...copy }` in `screens`, rendered by `mock` in components.js, styled `.mk__*`). They use the project's `areas` palette. The real `.webp` files are still in the folder if he wants them back.
- App Store: https://apps.apple.com/us/app/if-then-habits-adhd-plan/id6784014541. The listing is titled "If/Then Habits: ADHD Plan", with the subtitle "Impulse Control, Not Willpower". It's Health & Fitness, freemium ($6.99/mo or $39.99/yr, 7-day trial), and v1.0 shipped Aug 27, 2026, followed by 1.0.1 and 1.0.2 (Sep 9).
- Open items: the app source isn't in that repo, because `chat-app` is a submodule with no URL, so `links.github` is null. There are no real usage metrics yet, so highlights use product facts instead.

#### 2. Aristo
- id: `aristo` · images: `assets/img/aristo/`
- Source: `~/Downloads/Ideas App` (Xcode project `IdeasApp`). Oct 19, 2026: icon added, accent `#7A1C2E` (wine), and 4 mock screens (`idea`, `capture`, `reflect`, `deck`) modeled on its `AppStoreScreenshots/`. Mocks use `mockTheme` (burgundy `#4E101C`, ink `#F5E3E6`), which Sean asked for. Copy filled in from its README, listing and CLAUDE.md. Live on the App Store as "Aristo: Ideas That Argue Back": https://apps.apple.com/us/app/aristo-ideas-that-argue-back/id6809473169
- [ ] Tagline (one line):
- [ ] Description (2–3 sentences):
- [ ] Platform(s):
- [ ] Status (Live / TestFlight / In development):
- [ ] Year:
- [ ] Role:
- [ ] Stack:
- [ ] Accent color (hex):
- [ ] App Store / TestFlight link:
- [ ] App icon
- [ ] Screenshots (phone, 9:19.5), 3–5 screens
- [ ] Highlights (3 bullets):
- [ ] Problem:
- [ ] Approach:
- [ ] Outcome:
- [ ] Added to `content.js`

#### 3. Locus
- id: `locus` · images: `assets/img/locus/`
- Source: `~/Downloads/LocusApp` (no screenshots; see its CLAUDE.md). Oct 19, 2026: icon added, accent `#2A4D5C` (slate teal), and 4 mock screens (`journal`, `toolkit`, `quick`, `plan`) modeled on its SwiftUI views. The journal heading is slate teal at Sean's request. Copy filled in from its CLAUDE.md. Status `beta`: on TestFlight (Sean confirmed).
- [ ] Tagline (one line):
- [ ] Description (2–3 sentences):
- [ ] Platform(s):
- [ ] Status (Live / TestFlight / In development):
- [ ] Year:
- [ ] Role:
- [ ] Stack:
- [ ] Accent color (hex):
- [ ] App Store / TestFlight link:
- [ ] App icon
- [ ] Screenshots (phone, 9:19.5), 3–5 screens
- [ ] Highlights (3 bullets):
- [ ] Problem:
- [ ] Approach:
- [ ] Outcome:
- [ ] Added to `content.js`

#### 4. DailyRunner ✅ done (Oct 19, 2026)
- id: `dailyrunner` · images: `assets/img/dailyrunner/` (icon only)
- Source: `~/Downloads/DailyRunner`. Oct 19, 2026: icon added (its placeholder icon from `scripts/make-icon.swift`), accent `#1E3BFF` (Cobalt), copy from its README, DECISIONS.md and RESEARCH.md. Mock screens follow its "Cobalt" design (`docs/mockups/redesign-combined.html`): `mockTheme: { bg, ink, look: "cobalt" }`, Archivo condensed caps (loaded from Google Fonts in both HTML files). 3 phone mocks (`masthead`, `run`, `rpe`) plus a watch device with 3 mocks (`wtoday`, `wrun`, `walert`), so it's listed as iOS · watchOS. Status `dev` (v0.1.0, first real run Oct 10, 2026); no store link yet.

#### 5. Circadia ✅ done (Oct 19, 2026)
- id: `circadia` · images: `assets/img/circadia/` (icon only)
- Source: `~/Downloads/Project Circadia`. **Its `Screenshots/` folder is the old UI; Sean said not to use it.** Mocks are modeled on the current SwiftUI views instead (sky-gradient Today ring, recommendation card, "Tomorrow could be" forecast, Trends), all in the app's "morning" sky palette via `mockTheme: { look: "sky" }`, with light and dark variants. Oct 19, 2026: icon added, accent `#4A4EA6` (the app's sleep indigo), copy from its README, docs and code. Status `dev` (v0.1.0); no store link yet.

### Desktop apps
Both are set to `hidden: true` in `content.js` (Oct 19, 2026) until Sean has their info. Remove the flag to bring a card back.

#### 1. Digital Wellness Suite
- id: `digital-wellness-suite` · images: `assets/img/digital-wellness-suite/`
- [ ] Tagline (one line):
- [ ] Description (2–3 sentences):
- [ ] Platform(s):
- [ ] Status (Live / TestFlight / In development):
- [ ] Year:
- [ ] Role:
- [ ] Stack:
- [ ] Accent color (hex):
- [ ] Download / Store link:
- [ ] App icon
- [ ] Screenshots (desktop, 16:10), 3–5 screens
- [ ] Highlights (3 bullets):
- [ ] Problem:
- [ ] Approach:
- [ ] Outcome:
- [ ] Added to `content.js`

#### 2. Essentialist
- id: `essentialist` · images: `assets/img/essentialist/`
- [ ] Tagline (one line):
- [ ] Description (2–3 sentences):
- [ ] Platform(s):
- [ ] Status (Live / TestFlight / In development):
- [ ] Year:
- [ ] Role:
- [ ] Stack:
- [ ] Accent color (hex):
- [ ] Download / Store link:
- [ ] App icon
- [ ] Screenshots (desktop, 16:10), 3–5 screens
- [ ] Highlights (3 bullets):
- [ ] Problem:
- [ ] Approach:
- [ ] Outcome:
- [ ] Added to `content.js`
