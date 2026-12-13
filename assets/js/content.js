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
    // The icon wall in the hero: real app icons, in this order
    shelf: [
      "assets/img/if-then/icon.png", "assets/img/aristo/icon.png", "assets/img/pause/icon.png",
      "assets/img/planner/icon.png", "assets/img/locus/icon.png", "assets/img/dailyrunner/icon.png",
      "assets/img/circadia/icon.png", "assets/img/cogent/icon.png", "assets/img/scriptcam/icon.png",
      "assets/img/justwriting/icon.png", "assets/img/shelf/feed.png", "assets/img/shelf/dopamine.png",
      "assets/img/shelf/worthit.png", "assets/img/shelf/sleepsync.png", "assets/img/shelf/illum.png",
      "assets/img/shelf/food.png", "assets/img/shelf/meetups.png", "assets/img/day1/icon.png",
    ],
    shelfNote: { value: "20+", label: "apps built. These are 18 of them." },
    // Shown in the strip under the hero, after the live apps
    credentials: ["Apple Developer Academy", "MBA, Finance · Wayne State"],
    badge: "Apple Developer Academy", // small pill in the hero card
    resumeUrl: "assets/McDonnell_Sean_Resume.pdf",
    availability: "Open to iOS, Product Design & PM roles",
    // The hero headline: what you make, not just your range
    headline: "I design and build iPhone apps that help people change habits, without the guilt.",
    roles: ["iOS Developer", "Product Designer", "Project Manager"], // hero title line, under your name

    intro:
      "iOS developer and product designer at the Apple Developer Academy. I own every app end to end: the research, the interface, the Swift and the release. I also have a finance MBA, so I can make the business case too.",

    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sean07" },
      { label: "GitHub", url: "https://github.com/SeanMc100" },
      { label: "App Store", url: "https://apps.apple.com/us/developer/sean-alexander-mcdonnell/id6784014543" },
    ],
  },

  /* ----------------------------------------------------------------- Stats
     Shown directly under the hero. Keep to 4 for the cleanest grid.      */
  stats: [
    { value: "20+", label: "Apps built" },
    { value: "2", label: "Live on the App Store" },
    { value: "4", label: "Apple platforms: iPhone, iPad, Mac, Watch" },
    { value: "MBA", label: "Finance · Wayne State" },
  ],

  /* ------------------------------------------------------- Section headers */
  sections: {
    work: {
      title: "Selected work",
      lede: "Four apps, each picked to show something different: two live on the App Store, and two that show the hardest engineering and product thinking I've done.",
    },
    more: {
      title: "More I've built",
      lede: "Smaller apps, experiments and one team hackathon. Some have their own page.",
    },
    about: {
      title: "Every app starts with written rules.",
      lede:
        "Before I design a screen, I write down what the app must never do, and the research behind each rule. These four show up again and again.",
    },
    experience: {
      title: "From finance to Swift.",
      lede: "I modeled cash flows at Rocket Mortgage and advised graduate students on their careers. Now I build apps, and I still think about who pays for them and why.",
    },
    contact: {
      title: "Looking for iOS, product design and PM roles.",
      lede:
        "I'm looking for iOS development, product design and project management roles, and for programs where I can keep shipping. Email is the fastest way to reach me.",
    },
  },

  /* ------------------------------------------------------------- Principles
     Real rules from the apps' own design docs. Shown under "How I work". */
  principles: [
    { title: "No guilt mechanics", body: "No streaks, scores or overdue counts. If a pattern shows up, the app gives it to you as a count you can plan around.", from: "Planner, If/Then" },
    { title: "Target the cue, not the whole app", body: "Block one feed at 11pm, not all social media all day. The narrowest useful scope wins.", from: "Pause" },
    { title: "The user does the thinking", body: "AI can sort, find and ask questions. It never writes your plan or your reflection for you.", from: "Planner, Aristo" },
    { title: "Score it before shipping it", body: "Every idea gets a written ship-or-shelf evaluation of the problem, the market and the reach before I spend anything marketing it.", from: "Every app" },
  ],

  /* --------------------------------------------------------- More I've built
     Compact grid under Selected work. Projects with tier: "more" are listed
     first (they link to their case study); these extras have no page.     */
  more: [
    { name: "Detroit Fresh", icon: "assets/img/detroitfresh/icon.png", line: "Teaches Detroit residents to make food last longer by freezing and canning. An Academy team app, now on TestFlight." },
    { name: "Cogent", icon: "assets/img/cogent/icon.png", line: "54 lessons in reasoning and disagreeing well." },
    { name: "ScriptCam", icon: "assets/img/scriptcam/icon.png", line: "A teleprompter that follows your voice while you record." },
    { name: "Just Writing", icon: "assets/img/justwriting/icon.png", line: "A plain writing app for iPhone and Mac from one codebase, synced with iCloud." },
    { name: "Day 1 Detroit", icon: "assets/img/day1/icon.png", line: "A four-person hackathon build in Expo." },
  ],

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
     featured:  true → full-width card on the home page.
     hidden:    true → left off the site (card, filter, project page).    */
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
      featured: false,
      links: { appStore: "https://apps.apple.com/us/app/if-then-habits-adhd-plan/id6784014541", caseStudy: null, github: null },
      shows: "Shipping end to end: subscriptions, App Store review and two updates in the first two weeks.",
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
          lede: "Willpower runs out, and habit apps don't plan for that.",
          points: [
            "Breaking habits like scrolling or stress eating usually leans on willpower",
            "Most habit apps only track streaks and send reminders",
            "None of them deal with why the habit happens",
          ],
        },
        {
          title: "Approach",
          lede: "Commit to the plan in advance, then tie it to who you're becoming.",
          points: [
            "If/then plans: \"If I finish lunch, then I walk for 10 minutes\"",
            "Every plan is anchored to an identity, like The Calm",
            "Mornings: rehearse one plan in under a minute",
            "Evenings: a two-tap check-in",
            "Each follow-through counts as a vote toward that identity",
          ],
        },
        {
          title: "Outcome",
          lede: "Designed, built and shipped solo. Live on the App Store.",
          points: [
            "React Native + Expo, from TestFlight to the App Store in Aug 2026",
            "2 updates in 2 weeks: smarter reminders and a clearer check-in",
            "Freemium: a 7-day trial, then a monthly or annual plan",
            "Data stays on the device and syncs through iCloud",
            "I also designed and launched ifthenhabits.com",
          ],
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
      shows: "Native SwiftUI and a product with a clear voice. On-device AI asks questions but never writes for you.",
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
          lede: "Great ideas get collected, then forgotten.",
          points: [
            "One line from a book can change how you see things, for about a day",
            "Then the next book buries it",
            "Note apps are good at collecting but never bring ideas back",
          ],
        },
        {
          title: "Approach",
          lede: "Built for what happens after the highlight.",
          points: [
            "Opens already writing, so capture is one screen",
            "The deck shows the stalest idea first, with a question waiting",
            "Reflections are in your own words, never an AI summary",
            "Ink-on-paper look: serif for ideas, color used only as a signal",
          ],
        },
        {
          title: "Outcome",
          lede: "Shipped solo in SwiftUI, then 1.0 to 1.2 in two weeks.",
          points: [
            "Added iCloud sync, 26 backgrounds and 3 typefaces",
            "An optional supporter purchase that locks nothing",
            "On-device Apple Intelligence suggests tags",
            "A custom test harness checks AI questions before users see them",
            "No account and no tracking",
          ],
        },
      ],
    },
    {
      id: "pause",
      name: "Pause",
      tagline: "A social media blocker built on why blockers fail. It turns an automatic open into a choice, and never shames you for continuing.",
      platform: ["iOS", "macOS"],
      status: "prototype",
      year: "2026",
      role: "Solo: research, design, development",
      stack: ["Swift", "SwiftUI", "Family Controls", "DeviceActivity", "ManagedSettings", "Safari Web Extension", "XcodeGen"],
      accent: "#4C7A55", // the sprout green of the app icon
      icon: "assets/img/pause/icon.png",
      featured: false,
      links: { appStore: null, caseStudy: null, github: null },
      shows: "Apple's hardest frameworks: two shield extensions, an activity monitor and one Safari extension on two platforms.",
      // TODO: a 30-second screen recording of the shield and the Safari pause would prove more than mock screens
      devices: [{ type: "phone", screens: [null, null, null], captions: ["Soft pause", "Progress", "Your setup"] }],
      highlights: [
        { value: "8", label: "Targets, including two shield extensions, an activity monitor, a widget and a Mac menu bar app" },
        { value: "4", label: "Design rules every screen has to pass, taken from research on why blockers fail" },
        { value: "0", label: "Network calls. Every event stays in an on-device log" },
      ],
      sections: [
        {
          title: "Problem",
          lede: "Screen-time blockers fail in predictable ways.",
          points: [
            "They treat people as if they can't be trusted, so people resent them",
            "They block whole apps for whole days, so people turn them off",
            "They take something away and leave nothing in its place",
          ],
        },
        {
          title: "Approach",
          lede: "A soft pause aimed at one cue at a time.",
          points: [
            "Every block offers both Leave and Continue anyway, with no shame either way",
            "Interventions target a specific cue: a site, a time, a state",
            "Each pause offers one tiny alternative that fits the cue",
            "Progress is counted in free days, never streaks",
          ],
        },
        {
          title: "Under the hood",
          lede: "Apple's Screen Time APIs, which only run on a real device.",
          points: [
            "Shield configuration and action extensions draw and handle the soft block",
            "A DeviceActivity monitor re-shields when the grace window ends",
            "One Safari Web Extension runs on both iPhone and a Mac menu bar app",
            "Status: working prototype on my own phone, not yet on TestFlight",
          ],
        },
      ],
    },
    {
      id: "planner",
      name: "Planner",
      tagline: "Decide once, then live the day. A morning plan and an evening review, built to keep you out of the app.",
      platform: ["iOS", "macOS", "watchOS"],
      status: "dev",
      year: "2026",
      role: "Solo: design, development",
      stack: ["Swift", "SwiftUI", "SwiftData", "CloudKit", "WidgetKit", "XcodeGen"],
      accent: "#1F6FEB", // the blue of the app icon
      icon: "assets/img/planner/icon.png",
      featured: false,
      links: { appStore: null, caseStudy: null, github: null },
      shows: "One codebase on five Apple surfaces, and the call to split it out of my journaling app.",
      devices: [{ type: "phone", screens: [null, null, null], captions: ["Morning plan", "Today", "Evening review"] }],
      highlights: [
        { value: "5", label: "Surfaces from one codebase: iPhone, Mac, Watch, widgets and the share sheet" },
        { value: "1", label: "Shared core package, tested on the Mac with swift test" },
        { value: "0", label: "Streaks, scores or overdue counts" },
      ],
      sections: [
        {
          title: "Problem",
          lede: "Planning apps reward time spent in the app.",
          points: [
            "Feeds, badges and streaks pull you back in all day",
            "Missed tasks pile up as red counts and guilt",
            "Vague plans like \"work on project\" don't survive the day",
          ],
        },
        {
          title: "Approach",
          lede: "Plan once in the morning, review once at night.",
          points: [
            "One line per item, with the time written inside it",
            "Nudge once, then respect the answer",
            "Alarms for what matters, quiet for everything else",
            "AI can parse and sort, but never writes the plan",
          ],
        },
        {
          title: "Scope decision",
          lede: "Planner started inside my journaling app, Locus.",
          points: [
            "The planning features outgrew the journal, so I split them into their own app",
            "An AI coach in Locus did more harm than good, so I cut it",
            "Every new feature has to be used daily and add no setup, or it goes on the cut list",
          ],
        },
      ],
    },
    {
      id: "locus",
      tier: "more", // listed under "More I've built" with its own case study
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
          lede: "Therapy skills work, but they're never at hand when you need them.",
          points: [
            "Distress is often bigger than the facts behind it",
            "Tools like thought records help with exactly that",
            "But they live in worksheets, not in the moment",
          ],
        },
        {
          title: "Approach",
          lede: "A plain journal that helps you think without doing the thinking for you.",
          points: [
            "Write first, then work through it with CBT, DBT or ACT",
            "A short guide points you to the right skill",
            "Nothing writes your reframe for you",
            "A safety check shows crisis resources and never blocks you",
            "A morning plan and evening review bookend the day",
          ],
        },
        {
          title: "Outcome",
          lede: "Built solo in SwiftUI. Now on TestFlight.",
          points: [
            "Journal entries sync through iCloud, and skills work stays on the device",
            "Optional AI runs on Apple's on-device model, with guardrails",
            "UI tests cover every flow",
            "A PIN-locked demo mode never touches real entries",
          ],
        },
      ],
    },
    {
      id: "dailyrunner",
      tier: "more", // listed under "More I've built" with its own case study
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
          lede: "Beginner plans don't care how you slept.",
          points: [
            "Fixed calendars ask the same of you whether you're rested or sick",
            "People push through and get hurt, or fall behind and quit",
            "A daily habit needs a plan that bends but never pushes harder",
          ],
        },
        {
          title: "Approach",
          lede: "Research first, then a plan that adapts every morning.",
          points: [
            "Every threshold is backed by a graded study",
            "HRV, resting heart rate, sleep and temperature make each day green, amber or red",
            "No watch? A 4-tap check-in does the same job",
            "Readiness can shorten a run but never lengthen it",
            "You level up only after a full week of good signals",
            "Bad days get a 10-minute run or a rest that protects the streak",
          ],
        },
        {
          title: "Outcome",
          lede: "In development for iPhone and Apple Watch.",
          points: [
            "A shared pure-Swift training engine with 64 unit tests",
            "A command-line simulator plays out weeks of training",
            "HealthKit workouts, voice cues, wrist haptics and a watch complication",
            "The first real run (Oct 10, 2026) set the next priorities",
          ],
        },
      ],
    },
    {
      id: "circadia",
      tier: "more", // listed under "More I've built" with its own case study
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
          lede: "Sleep apps grade the night, but your body clock is set during the day.",
          points: [
            "Daylight, dim evenings and a steady wake time drive your rhythm",
            "Nothing tells you when to do them",
            "Or whether they worked for you",
          ],
        },
        {
          title: "Approach",
          lede: "Turn your rhythm into a few timed actions.",
          points: [
            "Reads sleep and daylight from Apple Health",
            "Suggests timed actions: outside by 9:30, last coffee by 2",
            "Each adjusts to sunrise and cloud cover, and explains why",
            "A 24-hour sky ring pins each habit to its time",
            "Insights show what lined up with better sleep, with sample sizes",
          ],
        },
        {
          title: "Outcome",
          lede: "Built solo in SwiftUI, with no accounts and no servers.",
          points: [
            "A phone-only mode for people without a watch",
            "Widgets and a \"tomorrow could be\" forecast",
            "Light Check uses the camera to estimate light exposure",
            "It stays held back until it's validated against a reference meter",
            "140 unit tests cover the engine",
          ],
        },
      ],
    },
    /* ---- Desktop ---- */
    {
      id: "digital-wellness-suite",
      hidden: true, // not ready yet — remove once filled in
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
      hidden: true, // not ready yet — remove once filled in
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
      when: "Aug 2026 — Present",
      title: "Apple Developer Academy",
      org: "Detroit, MI",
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
