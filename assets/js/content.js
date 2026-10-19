/* ==========================================================================
   CONTENT — the only file you need to edit to change what the site says.
   --------------------------------------------------------------------------
   • Every page renders from this object. No text lives in the HTML.
   • Images: put files in /assets/img and reference them by path,
     e.g. "assets/img/tempo/home.png". Leave null to show a placeholder.
   • Anything marked  // PLACEHOLDER  is invented copy — replace it.
   ========================================================================== */

window.SITE = {
  /* ---------------------------------------------------------------- Person */
  person: {
    name: "Sean McDonnell",
    initials: "SM",
    location: "Farmington Hills, MI",
    email: "seanmcdonnell2000@gmail.com",
    heroProjects: ["if-then", "aristo", "locus"], // phones in the hero, centre first
    badge: "Apple Developer Academy", // small pill in the hero card
    resumeUrl: "assets/McDonnell_Sean_Resume.pdf",
    availability: "Open to iOS, Product Design & PM roles",
    roles: ["iOS Developer", "Product Designer", "Project Manager"], // hero title line, under your name

    intro:
      "Finance MBA from Wayne State, now building at the Apple Developer Academy. I take products from a sketch to the App Store, owning the code, the interface, and the business case behind them.",

    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sean07" },
      { label: "GitHub", url: "#" }, // PLACEHOLDER
      { label: "App Store", url: "#" }, // PLACEHOLDER — developer page
    ],
  },

  /* ----------------------------------------------------------------- Stats
     Shown directly under the hero. Keep to 4 for the cleanest grid.      */
  stats: [
    { value: "5", label: "iOS apps built" },
    { value: "2", label: "Live on the App Store" },
    { value: "MBA", label: "Finance · Wayne State" },
    { value: "3.85", label: "Graduate GPA" },
  ],

  /* ------------------------------------------------------- Section headers */
  sections: {
    about: {
      eyebrow: "About",
      title: "One person across the whole product.",
      lede:
        "Before I wrote Swift, I modeled cash flows at Rocket Mortgage and advised graduate students on their careers. Today I write the code, design the interface, and run the plan, so decisions hold up from the spec through to the shipped build.",
    },
    work: {
      eyebrow: "Selected work",
      title: "Apps I've designed and shipped.",
      lede: "Mostly iOS, with a couple of Windows tools I built along the way.",
    },
    experience: {
      eyebrow: "Experience",
      title: "Where I've been building.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something worth shipping.",
      lede:
        "I'm looking for roles in iOS development, product design, or project management. The quickest way to reach me is email.",
    },
  },

  /* ------------------------------------------------------------ Disciplines
     The three hats. Shown as cards in the About section.                 */
  disciplines: [
    {
      icon: "code",
      title: "Development",
      body: "Native iOS apps from data model to TestFlight and App Store submission. I'm also fluent in React Native and Expo for cross-platform builds.",
      skills: ["Swift", "SwiftUI", "React Native", "Expo / EAS", "Python", "Git"],
    },
    {
      icon: "design",
      title: "Design · UI/UX",
      body: "Interfaces that follow the Human Interface Guidelines and still have a point of view. I research, prototype, and test before I write any code.",
      skills: ["Figma", "Prototyping", "HIG", "User research", "Accessibility"],
    },
    {
      icon: "plan",
      title: "Project Management",
      body: "My finance MBA applied to software: scoping, budgeting, and mapping a process to remove the steps that slow a team down. At my last front-line role, that cut customer wait times by 66%.",
      skills: ["Roadmapping", "Process mapping", "Budgeting & forecasting", "Power BI", "Excel modeling"],
    },
  ],

  /* --------------------------------------------------------------- Projects
     platform:  "iOS" | "watchOS" | "Windows" | "macOS" — drives the filter
     devices:   which frames to show. type: "phone" | "watch" | "tablet" | "desktop"
                screens: array of image paths (null = generated placeholder).
                captions: optional label under each screen in the project gallery.
                The first screen of the first device is used on the home card.
     accent:    tints the card, the placeholder screens, and the project page.
     featured:  true → full-width card on the home page.                  */
  projects: [
    /* ---- Mobile ---- */
    {
      id: "if-then",
      name: "If/Then Habits",
      tagline: "Impulse control, not willpower. A habit app built on if/then plans, morning rehearsal and identity.",
      platform: ["iOS"],
      status: "live",
      year: "2026",
      role: "Solo: concept, design, development, release",
      stack: ["React Native", "Expo", "EAS", "AsyncStorage", "iCloud"],
      accent: "#157847", // the app's check-mark green (was raspberry #C42B52)
      icon: "assets/img/if-then/icon.png",
      featured: true,
      links: { appStore: "https://apps.apple.com/us/app/if-then-habits-adhd-plan/id6784014541", caseStudy: null, github: null },
      // The eight wellness areas, used by the mock screens below
      areas: [
        { id: "physical", name: "Physical", color: "#4E8A2E" },
        { id: "emotional", name: "Emotional", color: "#A3457E" },
        { id: "intellectual", name: "Intellectual", color: "#2F62AE" },
        { id: "social", name: "Social", color: "#B8741F" },
        { id: "spiritual", name: "Spiritual", color: "#6B48A8" },
        { id: "environmental", name: "Environmental", color: "#1F7F74" },
        { id: "financial", name: "Financial", color: "#9C861F" },
        { id: "occupational", name: "Occupational", color: "#56677F" },
      ],
      devices: [
        {
          type: "phone",
          // Simplified mock screens modeled on the real app. To go back to the
          // real screenshots, swap in assets/img/if-then/01-today.webp,
          // 02-new-habit.webp, 03-mastery.webp and 04-history.webp.
          screens: [
            {
              mock: "today",
              title: "Today",
              sub: "4 of 7 logged",
              vote: "+1 vote for Physical",
              items: [
                { title: "Put my phone away", cue: "When my 8:50 alarm rings", area: "physical", open: true },
                { title: "Take vitamins", area: "physical" },
                { title: "Light walk", area: "physical" },
              ],
            },
            {
              mock: "form",
              title: "New habit",
              fields: [
                { label: "I will", hint: "go outside for a workout…" },
                { label: "When", hint: "I get out of bed…" },
              ],
              areaLabel: "Area",
              chips: 4, // how many of `areas` to show
              cta: "Set habit",
            },
            {
              mock: "wheel",
              title: "Mastery",
              heading: "Your eight areas",
              ratings: [2, 8, 6, 7, 9, 6, 5, 4], // same order as `areas`
              score: "6.0",
              tiles: 4, // how many of `areas` to show as tiles
              covered: 2,
            },
            {
              mock: "log",
              title: "History",
              all: "All",
              group: "Yesterday",
              when: "When",
              will: "I will",
              entries: [
                { area: "physical", when: "my 8:50 alarm rings", will: "put my phone away" },
                { area: "emotional", when: "my 8:00 alarm rings", will: "write in my journal" },
                { area: "intellectual", when: "I finish breakfast", will: "read for 20 minutes" },
              ],
            },
          ],
          captions: ["Today", "New habit", "Wellness balance", "History"],
        },
      ],
      highlights: [
        { value: "< 1 min", label: "Morning rehearsal of one plan" },
        { value: "2 taps", label: "Evening check-in: cue happened, followed through" },
        { value: "3 releases", label: "1.0 to 1.0.2 in under two weeks after launch" },
      ],
      sections: [
        {
          title: "Problem",
          body: "Most people trying to break a habit like mindless scrolling, skipped workouts or stress eating lean on willpower, and willpower runs out. Existing habit apps track streaks and send reminders. They tell you what to do but ignore why the habit happens and who you need to become to keep the change.",
        },
        {
          title: "Approach",
          body: "I built the app around two evidence-based ideas. Implementation intentions turn a goal into a pre-committed script: \"If I finish lunch, then I walk for 10 minutes.\" Identity anchoring ties every plan to who you're becoming, like The Calm or The Disciplined. The day runs as a closed loop: rehearse one plan each morning, check in each evening with one yes and one no, and watch every follow-through count as a vote toward an identity on the Mastery screen.",
        },
        {
          title: "Outcome",
          body: "I designed, built and shipped it solo with React Native and Expo, taking it from TestFlight to the App Store in August 2026. Two updates followed within two weeks, adding habit-specific reminders and a clearer evening check-in. It's free to download, with a 7-day trial and then a monthly or annual subscription. Plans stay on-device with AsyncStorage and sync through iCloud. I also designed and launched its marketing site at ifthenhabits.com.",
        },
      ],
    },
    {
      id: "aristo",
      name: "Aristo",
      tagline: "A home for the lines that change how you think. Capture an idea in seconds, then keep meeting it until it's yours.",
      platform: ["iOS"],
      status: "live",
      year: "2026",
      role: "Solo: concept, design, development, release",
      stack: ["Swift", "SwiftUI", "SwiftData", "CloudKit", "Foundation Models", "RevenueCat"],
      accent: "#7A1C2E", // wine, from the app icon and App Store frames
      icon: "assets/img/aristo/icon.png",
      mockTheme: { bg: "#4E101C", ink: "#F5E3E6" }, // the app's burgundy ground with its soft-white ink
      featured: false,
      links: { appStore: "https://apps.apple.com/us/app/aristo-ideas-that-argue-back/id6809473169", caseStudy: null, github: null },
      devices: [
        {
          type: "phone",
          // Simplified mock screens modeled on the App Store screenshots in
          // ~/Downloads/Ideas App/AppStoreScreenshots
          screens: [
            {
              mock: "idea",
              title: "Idea",
              quote: "The apartment felt bigger the day I stopped filling it with noise.",
              action: "✦ Reflect",
            },
            {
              mock: "capture",
              title: "Capture",
              label: "Idea",
              text: "The idea that keeps interrupting your shower",
            },
            {
              mock: "reflect",
              title: "Reflect",
              label: "Idea",
              quote: "Every blessing ignored becomes a curse.",
              sourceLabel: "Source",
              source: "Where it came from (optional)",
              thoughtsLabel: "Your thoughts",
              thought: "I keep skipping the follow-up because it feels too small to matter.",
              prompt: "How does this apply to your life?",
              tagsLabel: "Tags",
              tags: ["Emotional", "Gratitude", "Mindfulness"],
            },
            {
              mock: "deck",
              title: "Collection",
              action: "Done",
              ideas: [
                "Nobody warns you that getting stronger is mostly showing up on the days you don't want to.",
                "Pay yourself first, then live on what's left.",
                "Every blessing ignored becomes a curse.",
                "I keep specializing anyway, and I think that's the actual answer.",
              ],
            },
          ],
          captions: ["Idea", "Capture", "Reflect", "Collection"],
        },
      ],
      highlights: [
        { value: "0 steps", label: "Opens straight to a blank page. No account, no setup" },
        { value: "26", label: "Backgrounds, each checked to a 7:1 text contrast" },
        { value: "v1.2", label: "iCloud sync, themes and a supporter purchase in the first two weeks" },
      ],
      sections: [
        {
          title: "Problem",
          body: "You finish a book and one line stops you cold. For a day or two it changes how you see things, then the next book starts and the line is buried. Highlighting and note apps are good at collecting, but nothing brings the idea back, so most of what moves us never gets the chance to actually change us.",
        },
        {
          title: "Approach",
          body: "I designed Aristo around what happens after the moment. Capture is one screen: the app opens already writing, and the source is optional. Ideas live in a deck ordered stalest-first, so the one you've gone longest without thinking about is always on top, with a question waiting under it. Reflections stay as your own notes on the idea, never an AI summary. The visual system is ink on paper: serif for the ideas, sans for everything else, and color used only as a signal.",
        },
        {
          title: "Outcome",
          body: "I built and shipped it solo in SwiftUI and SwiftData, then went from 1.0 to 1.2 in two weeks, adding iCloud sync, a full appearance system with 26 backgrounds and 3 typefaces, and an optional one-time supporter purchase through RevenueCat. Nothing is locked behind it. On-device Apple Intelligence suggests tags, and I wrote a separate test harness to check whether the model's reflection questions were good enough to show. Everything stays on the device, with no account and no tracking.",
        },
      ],
    },
    {
      id: "locus",
      name: "Locus",
      tagline: "A journal for emotional fitness. Write down what happened, then work through it with real CBT, DBT and ACT skills.",
      platform: ["iOS"],
      status: "beta",
      year: "2026",
      role: "Solo: concept, design, development",
      stack: ["Swift", "SwiftUI", "SwiftData", "CloudKit", "Foundation Models"],
      accent: "#2A4D5C", // slate teal, from the app icon and support site
      icon: "assets/img/locus/icon.png",
      featured: false,
      links: { appStore: null, caseStudy: null, github: null }, // TODO
      devices: [
        {
          type: "phone",
          // Simplified mock screens modeled on the SwiftUI views in ~/Downloads/LocusApp
          screens: [
            {
              mock: "journal",
              title: "Locus",
              prompt: "What's on your mind?",
              body: [
                "The meeting got moved again and I assumed it meant they'd already decided against the project.",
                "Writing it down, I'm not sure that's true. Nobody actually said that.",
              ],
              meta: "38 words · Saved",
              tabs: ["History", "Toolkit"],
            },
            {
              mock: "toolkit",
              title: "Toolkit",
              todayLabel: "Today",
              planTitle: "Plan your day",
              planCta: "Begin",
              skillsLabel: "Skills",
              methods: [
                { name: "CBT", sub: "Test the thought", color: "#4D668F" },
                { name: "DBT", sub: "Regulate first", color: "#4A7866" },
                { name: "ACT", sub: "Unhook and act on values", color: "#9E6E42" },
                { name: "Savoring", sub: "Stay with the good", color: "#995C73" },
              ],
            },
            {
              mock: "quick",
              title: "Quick capture",
              cancel: "Cancel",
              thoughtLabel: "What's the thought?",
              thought: "They've already decided it's not happening.",
              feelingLabel: "Feeling",
              feelings: ["Anxious", "Frustrated", "Sad", "Embarrassed", "Hopeless"],
              selected: 0,
              strengthLabel: "How strong?",
              strength: 7,
              cta: "Save to inbox",
            },
            {
              mock: "plan",
              title: "Today's plan",
              items: [
                { label: "The one thing", text: "Send the project update before lunch" },
                { label: "Looking forward to", text: "Dinner with Sam" },
                { label: "The hard part", text: "The 3 PM review. First move: open the doc at 2:30." },
              ],
              cta: "Look back on today",
            },
          ],
          captions: ["Journal", "Toolkit", "Quick capture", "Day plan"],
        },
      ],
      highlights: [
        { value: "4 methods", label: "CBT, DBT, ACT and Savoring, with a guide for picking one" },
        { value: "On-device", label: "Optional AI only asks questions. It never writes the answer for you" },
        { value: "65", label: "UI tests walking every skill flow end to end" },
      ],
      sections: [
        {
          title: "Problem",
          body: "We're disturbed less by events than by our judgements about them, and the distress worth working on is the kind that's bigger than the facts support. Therapy skills like thought records and opposite action help with that, but they live in worksheets and workbooks, so they're rarely there in the moment you need them.",
        },
        {
          title: "Approach",
          body: "Locus starts as a plain journal. After you save an entry, it offers to work through it with structured CBT, DBT and ACT skills, and a short guide asks a few questions to point you to the right one. The rule throughout is that you do the thinking: nothing writes a balanced thought or a reframe for you. A safety check runs on every entry and every step, showing crisis resources without ever blocking you. A morning plan and evening review bookend the day, so the deciding gets done early and the app can stay closed.",
        },
        {
          title: "Outcome",
          body: "I built it solo in SwiftUI with two SwiftData stores: journal entries sync through iCloud, while skills work stays local-only with file protection. Optional AI runs on Apple's on-device model behind guardrails, timeouts and offline fallbacks. I also built and then removed an AI \"coach\" after testing it on 29 real-world cases and finding it gave harmful advice for real hardship, replacing it with a static method guide. A full UI test suite covers every flow, and a PIN-locked demo mode runs on a separate store, so real entries are never touched.",
        },
      ],
    },
    {
      id: "dailyrunner",
      name: "DailyRunner",
      tagline: "A daily running habit that reads your recovery each morning. It can make today's run easier, never harder.",
      platform: ["iOS", "watchOS"],
      status: "dev",
      year: "2026",
      role: "Solo: research, design, development",
      stack: ["Swift", "SwiftUI", "SwiftData", "HealthKit", "WatchConnectivity", "WidgetKit"],
      accent: "#1E3BFF", // "Cobalt", the app's electric blue
      icon: "assets/img/dailyrunner/icon.png",
      mockTheme: { bg: "#1E3BFF", ink: "#FFFFFF", look: "cobalt" }, // white on cobalt, Archivo condensed caps
      featured: false,
      links: { appStore: null, caseStudy: null, github: null },
      devices: [
        {
          type: "phone",
          // Simplified mock screens modeled on the "Cobalt" design in
          // ~/Downloads/DailyRunner/docs/mockups/redesign-combined.html
          screens: [
            {
              mock: "masthead",
              title: "Today",
              date: ["Fri · Oct 10", "Week 9 · Day 5"],
              streak: "12",
              streakLabel: "Day streak",
              mast: ["22 min", "easy"],
              meta: ["Standard", "Level 9", "Run/walk"],
              ready: "Green · ready to run",
              rows: [
                ["Structure", "3:00 run / 0:30 walk × 6"],
                ["Heart rate", "128–145 bpm"],
                ["Easy pace", "12:30–14:00 /mi"],
              ],
              cta: "Start run",
              why: "Why this run?",
            },
            {
              mock: "run",
              title: "Live run",
              eyebrow: "Block 3 of 6 · Next: walk 0:30",
              phase: "Run",
              timer: "2:14",
              blocks: 6, // run blocks, each followed by a walk
              current: 3,
              stats: [["138", "BPM"], ["12:48", "/mi"], ["8:41", "Total"]],
              cta: "Hold to end",
            },
            {
              mock: "rpe",
              title: "Reflection",
              eyebrow: "Nice work · 22:04 · 2.1 mi",
              question: ["How hard did", "that feel?"],
              selected: 4,
              scale: ["Very easy", "All out"],
              groups: [
                { label: "Compared to what you expected", options: ["Easier", "About right", "Harder"], on: 1 },
                { label: "Any pain?", options: ["None", "A little", "Yes"], on: 0 },
              ],
              cta: "Save",
            },
          ],
          captions: ["Today", "Live run", "Reflection"],
        },
        {
          type: "watch",
          screens: [
            { mock: "wtoday", title: "Today", top: ["12 days", "7:12"], kicker: "Today · Standard · L9", big: "22", unit: "min", sub: "3:00 run / 0:30 walk × 6", cta: "Start" },
            { mock: "wrun", title: "Live run", top: ["3 / 6", "♥ 138"], phase: "Run", timer: "2:14", blocks: 6, current: 3, stats: [["12:48", "/mi"], ["13:19", "To go"]] },
            { mock: "walert", title: "Ease up", top: ["3 / 6", "♥ 152"], words: ["Ease", "up"], sub: "Heart rate above 148" },
          ],
          captions: ["Today", "Live run", "Ease-up alert"],
        },
      ],
      highlights: [
        { value: "22 levels", label: "A run/walk ladder from 30-second intervals to 30 minutes continuous" },
        { value: "Down only", label: "Morning readiness can shorten today's run but never lengthen it" },
        { value: "Every rule", label: "Tied to a cited study and an evidence grade in a 700-line research spec" },
      ],
      sections: [
        {
          title: "Problem",
          body: "Beginner running plans are fixed calendars. Week three says run longer whether you slept four hours, are coming down with something or have a sore shin. People either push through and get hurt, or miss a day, feel behind and quit. A daily habit needs a plan that bends to the day without ever getting more aggressive.",
        },
        {
          title: "Approach",
          body: "I started with research, not screens: a spec built on the published individualized training trials, with every threshold graded by its evidence. Each morning, overnight HRV, resting heart rate, sleep and wrist temperature set a green, amber or red day. Without a watch, a 4-tap check-in does the same. Readiness can only make the run shorter. After each run, a one-screen reflection of effort, expectation and pain feeds a weekly review, and you level up only after a whole week of good signals. Bad days get a 10-minute minimum run or a streak-protected rest, so the habit survives. The \"Cobalt\" look, white on electric blue with condensed caps, is built to read at a glance mid-stride.",
        },
        {
          title: "Outcome",
          body: "I'm building it solo for iPhone and Apple Watch. All the training logic lives in a pure-Swift package shared by both apps, with 64 unit tests and a command-line simulator for playing out weeks of training. Runs record as HealthKit workouts on either device, with voice cues on the phone, wrist haptics on the watch and a watch-face complication showing today's run. It's in development: my first real-world run on it, on Oct 10, 2026, made reliable audio cues and an on-watch run review the next two priorities.",
        },
      ],
    },
    {
      id: "circadia",
      name: "Circadia",
      tagline: "A coach for your body clock. It reads your sleep and daylight, then tells you what to do, when, and why it works.",
      platform: ["iOS"],
      status: "dev",
      year: "2026",
      role: "Solo: concept, design, development",
      stack: ["Swift", "SwiftUI", "SwiftData", "HealthKit", "WeatherKit", "WidgetKit"],
      accent: "#4A4EA6", // the app's sleep indigo
      icon: "assets/img/circadia/icon.png",
      mockTheme: { look: "sky" }, // the app's "morning" sky gradient, light and dark
      featured: false,
      links: { appStore: null, caseStudy: null, github: null },
      devices: [
        {
          type: "phone",
          // Simplified mock screens modeled on the current SwiftUI views in
          // ~/Downloads/Project Circadia (not its Screenshots/ folder, which is the old UI).
          // All four use the app's "morning" sky palette.
          screens: [
            {
              mock: "ring",
              title: "Today",
              greeting: "Good morning",
              date: "Monday, October 19",
              score: "84",
              caption: "alignment estimate",
              now: 460, // minutes after midnight, for the white "now" hand
              wake: 420,
              bed: 1395,
              pins: [
                { kind: "wake", at: 420, label: "7a" },
                { kind: "light", at: 570, label: "9:30a" },
                { kind: "caffeine", at: 840, label: "2p" },
                { kind: "dim", at: 1260, label: "9p" },
                { kind: "sleep", at: 1395, label: "11:15p" },
              ],
              note: "Your ideal day. Tap an icon to see when and why.",
            },
            {
              mock: "suggest",
              title: "Right now",
              section: "Right now",
              urgency: "Now",
              heading: "Go outside now for about 30 minutes",
              body: "It's overcast, so today's goal is a longer 30 minutes. Window until 9:30 AM.",
              check: "Check how bright it is",
              why: "Why this works",
              criteria: "30 min outside",
              skip: "Skip",
              done: "Done",
              sky: [["Sunrise", "7:58 AM"], ["Sunset", "6:47 PM"], ["Sky", "Overcast"]],
            },
            {
              mock: "forecast",
              title: "Tomorrow",
              section: "Tomorrow",
              lead: "Tomorrow could be",
              projected: "88",
              change: "▲ 4 vs today",
              steps: [
                { kind: "light", text: "30 min outside by 9:30 AM", points: "+3" },
                { kind: "caffeine", text: "Last caffeine by 2:00 PM", points: "keep" },
                { kind: "dim", text: "Dim the lights from 9:00 PM", points: "+1" },
                { kind: "sleep", text: "In bed by 11:15 PM", points: "keep" },
              ],
              footnote: "Repeating last night's timing with no more outdoor light today would give about 84.",
            },
            {
              mock: "trend",
              title: "Trends",
              ranges: ["7d", "30d", "90d"],
              range: 1,
              card: "Alignment estimate",
              cardSub: "Dots: each day. Line: 7-day average.",
              value: "84",
              change: "▲ 6 since Sep 19",
              days: [62, 70, 58, 66, 71, 64, 69, 73, 60, 72, 75, 70, 68, 77, 74, 79, 71, 76, 80, 74, 78, 82, 77, 81, 85, 79, 83, 86, 82, 84],
              card2: "Sleep midpoint vs baseline",
              card2Sub: "Shaded band: baseline ±30 min. Higher is later.",
              mids: [52, 48, 60, 45, 50, 66, 70, 47, 44, 49, 46, 58, 62, 45],
            },
          ],
          captions: ["Today", "Right now", "Tomorrow", "Trends"],
        },
      ],
      highlights: [
        { value: "140", label: "Unit tests across the circadian model, engines and Light Check" },
        { value: "0 servers", label: "Deterministic, on-device logic. No accounts and no third-party code" },
        { value: "2 modes", label: "Reads sleep from an Apple Watch, or you log it on iPhone alone" },
      ],
      sections: [
        {
          title: "Problem",
          body: "Most sleep apps grade the night after it's over. But the things that set your body clock, like when you see daylight, when you dim the lights and how steady your wake time is, all happen during the day. Nothing tells you when to do them, or whether doing them made any difference for you.",
        },
        {
          title: "Approach",
          body: "Circadia reads your rhythm from Apple Health sleep and time in daylight, then turns it into a few timed actions: get outside by 9:30, last coffee by 2, dim the lights from 9. Each one knows the sunrise and the cloud cover, and comes with the mechanism behind it. Today is a 24-hour ring tinted like the sky, with each habit pinned to its time, and the whole app follows the sun, shifting its palette from pre-dawn to golden hour. Insights then check your own data for whether following a suggestion lined up with earlier sleep, stated as associations with sample sizes, never as proof.",
        },
        {
          title: "Outcome",
          body: "I'm building it solo in SwiftUI, with no accounts, servers or third-party dependencies, and every tunable number in one config file. An iPhone on its own records no sleep, so I added a phone-only mode where you log nights yourself. I also built home and lock screen widgets, a \"tomorrow could be\" forecast and Light Check, which turns the camera's exposure into an estimate of how strongly your light affects your clock. Light Check stays held back until it passes a validation against a reference meter on three iPhones. 140 unit tests cover the engine.",
        },
      ],
    },
    /* ---- Desktop ---- */
    {
      id: "digital-wellness-suite",
      name: "Digital Wellness Suite",
      tagline: "Description coming soon.", // TODO
      platform: ["Windows"],
      status: "dev", // TODO — "live" | "beta" | "dev" | "concept"
      year: "", // TODO
      role: "", // TODO
      stack: [], // TODO
      accent: "#2FB36B", // TODO — the app's brand color
      featured: false,
      links: { appStore: null, caseStudy: null, github: null }, // TODO
      devices: [{ type: "desktop", screens: [null, null, null] }], // TODO — assets/img/digital-wellness-suite/
      highlights: [], // TODO
      sections: [], // TODO — problem / approach / outcome
    },
    {
      id: "essentialist",
      name: "Essentialist",
      tagline: "Description coming soon.", // TODO
      platform: ["Windows"],
      status: "dev", // TODO — "live" | "beta" | "dev" | "concept"
      year: "", // TODO
      role: "", // TODO
      stack: [], // TODO
      accent: "#00A3A3", // TODO — the app's brand color
      featured: false,
      links: { appStore: null, caseStudy: null, github: null }, // TODO
      devices: [{ type: "desktop", screens: [null, null, null] }], // TODO — assets/img/essentialist/
      highlights: [], // TODO
      sections: [], // TODO — problem / approach / outcome
    },
  ],

  /* ------------------------------------------------------------- Experience
     Newest first. Use "type" to group: "work" | "education".             */
  experience: [
    {
      type: "education",
      when: "2026 — Present", // PLACEHOLDER — confirm start date
      title: "Apple Developer Academy",
      org: "Detroit, MI", // PLACEHOLDER — confirm location
      body: "An intensive program in Swift, design, and product thinking. I ship apps in small cross-functional teams.",
      tags: ["Swift", "SwiftUI", "Design", "Teamwork"],
    },
    {
      type: "education",
      when: "May 2026",
      title: "MBA, Finance",
      org: "Wayne State University · Mike Ilitch School of Business",
      body: "3.85 GPA. Recipient of the Norris and Vivilore Hitchman Endowed Scholarship. Coursework in corporate finance, accounting, investment policy, and M&A.",
      tags: ["Finance", "Valuation", "Strategy"],
    },
    {
      type: "work",
      when: "Sep 2024 — Jan 2026",
      title: "Career Advisor",
      org: "Mike Ilitch School of Business · Career Planning & Placement",
      body: "Designed career resource guides that streamlined the advising process, and coordinated career fairs connecting graduate students with recruiters. Used labor-market research to align student positioning with hiring trends.",
      tags: ["Program design", "Research", "Event coordination"],
    },
    {
      type: "work",
      when: "Aug 2023 — Apr 2024",
      title: "Mortgage Banker",
      org: "Rocket Mortgage",
      body: "Modeled cash-flow and debt-repayment scenarios that cut clients' monthly costs by 15–20% on average. Managed a high-volume pipeline of 300+ calls a day, tracking conversion metrics.",
      tags: ["Financial modeling", "Salesforce", "Pipeline metrics"],
    },
    {
      type: "education",
      when: "May 2023",
      title: "BA, Communication",
      org: "Michigan State University",
      body: "Dean's List, 2021–2023.",
      tags: ["Communication"],
    },
  ],
};
