/* ==========================================================================
   COMPONENTS — small functions that turn content into HTML strings.
   Shared by every page so a card, frame or pill looks the same everywhere.
   ========================================================================== */

(function () {
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);


  /* ------------------------------------------------------------- Icons */
  const icon = {
    moon: '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
    sun: '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    arrow: '<svg class="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    external: '<svg class="i-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 10l6 6 6-6M5 20h14"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 9h18M9 21V9"/></svg>',
    plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M4 12h16M4 18h7"/><circle cx="18" cy="6" r="2"/><circle cx="15" cy="18" r="2"/></svg>',
  };

  const STATUS = {
    live: "Live on App Store",
    beta: "In beta",
    dev: "In development",
    prototype: "Prototype",
    concept: "Concept",
  };
  // Windows / non-store apps read better as "Released"
  const statusLabel = (p) => (p.status === "live" && !p.platform.includes("iOS") ? "Released" : STATUS[p.status] || p.status);

  const statusPill = (p) =>
    `<span class="pill status--${esc(p.status)}"><span class="status-dot"></span>${esc(statusLabel(p))}</span>`;

  const appIcon = (p, size = "") =>
    `<span class="app-icon ${size}" style="--tint:${esc(p.accent)}" aria-hidden="true">${
      p.icon ? `<img src="${esc(p.icon)}" alt="" />` : esc(p.name.charAt(0))
    }</span>`;

  const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  /* ============================================== Placeholder screens
     Shown whenever a screen image is null. Index varies the layout so a
     gallery of placeholders doesn't look like the same picture repeated. */
  const rows = (n) =>
    Array.from({ length: n }, () => '<div class="ph__row"><span class="ph__dot"></span><div class="ph__lines"><span></span><span></span></div></div>').join("");
  const bars = (vals) => `<div class="ph__chart">${vals.map((v) => `<span style="height:${v}%"></span>`).join("")}</div>`;

  const placeholder = {
    phone(p, i) {
      const status = '<div class="ph__status" style="margin:-0.6em -1.3em 0"><span>9:41</span><i></i></div>';
      const tabbar = '<div class="ph__tabbar"><span></span><span></span><span></span><span></span></div>';
      const bodies = [
        `<div class="ph__title">${esc(p.name)}</div><div class="ph__sub">Today</div>${rows(4)}`,
        `<div class="ph__title">Overview</div>
         <div class="ph__grid">${[1, 2, 3, 4].map(() => `<div class="ph__tile"><span class="ph__dot"></span></div>`).join("")}</div>${rows(1)}`,
        `<div class="ph__title">Trends</div><div class="ph__sub">Last 7 days</div>
         ${bars([40, 65, 50, 80, 95, 60, 70])}${rows(2)}`,
      ];
      return `<div class="ph ph--phone">${status}${bodies[i % bodies.length]}${tabbar}</div>`;
    },
    tablet(p, i) {
      return placeholder.desktop(p, i);
    },
    watch() {
      return '<div class="ph ph--watch"><div class="ph__ring"></div><b>72</b></div>';
    },
    desktop(p, i) {
      const panels = [
        `<div class="ph__panel ph__panel--accent"><span>Active</span><b>3</b></div>
         <div class="ph__panel"><span>Saved</span><b>12</b></div>
         <div class="ph__panel"><span>Displays</span><b>2</b></div>
         <div class="ph__panel ph__panel--wide">${rows(1)}${rows(1)}</div>
         <div class="ph__panel">${bars([50, 80, 40, 90, 60])}</div>`,
        `<div class="ph__panel ph__panel--wide">${bars([30, 55, 45, 70, 85, 60, 75, 50, 65])}</div>
         <div class="ph__panel ph__panel--accent"><span>Done</span><b>98%</b></div>
         <div class="ph__panel ph__panel--wide">${rows(2)}</div>
         <div class="ph__panel"><span>Queue</span><b>0</b></div>`,
      ];
      return `<div class="ph ph--desktop">
        <div class="ph__side"><span></span><span></span><span></span><span></span><span></span></div>
        <div class="ph__main">
          <div class="ph__titlebar"><span>${esc(p.name)}</span><span class="ph__win"><i></i><i></i><i></i></span></div>
          <div class="ph__content">${panels[i % panels.length]}</div>
        </div>
      </div>`;
    },
  };

  /* ============================================== Mock screens
     A screen given as { mock: "<layout>", ...copy } renders a simplified,
     placeholder-style version of a real app screen. Copy and colors come
     from content.js; the area palette is the project's `areas` list.   */
  const areaColor = (p, id) => (p.areas || []).find((a) => a.id === id)?.color || p.accent;

  const mock = {
    today(p, s) {
      const items = s.items
        .map((it) => {
          const c = areaColor(p, it.area);
          return it.open
            ? `<div class="mk__card" style="--c:${esc(c)}"><div class="mk__item"><span class="mk__ico"></span><div class="mk__text"><b>${esc(it.title)}</b><em class="mk__cue">${esc(it.cue)}</em></div></div>
               <div class="mk__choices"><span>✓</span><span>✕</span></div></div>`
            : `<div class="mk__card is-done" style="--c:${esc(c)}"><div class="mk__item"><span class="mk__ico"></span><div class="mk__text"><b>${esc(it.title)}</b><em>${esc(s.vote)}</em></div><span class="mk__check">✓</span></div></div>`;
        })
        .join("");
      return `<div class="mk__head"><div class="mk__h1">${esc(s.title)}</div><div class="mk__sub">${esc(s.sub)}</div></div>${items}`;
    },
    form(p, s) {
      const chips = (p.areas || [])
        .slice(0, s.chips)
        .map((a) => `<span class="mk__chip" style="--c:${esc(a.color)}"><i></i>${esc(a.name)}</span>`)
        .join("");
      return `<div class="mk__sheet"><div class="mk__bar"><b>${esc(s.title)}</b><span>✕</span></div>
        <div class="mk__formcard">
          ${s.fields.map((f) => `<label class="mk__label">${esc(f.label)}</label><div class="mk__input">${esc(f.hint)}</div>`).join("")}
          <label class="mk__label">${esc(s.areaLabel)}</label><div class="mk__chips">${chips}</div>
        </div>
        <div class="mk__cta">${esc(s.cta)}</div></div>`;
    },
    wheel(p, s) {
      const areas = p.areas || [];
      const petals = areas
        .map((a, k) => `<span class="mk__petal" style="--c:${esc(a.color)};--v:${(s.ratings[k] || 0) / 10};rotate:${k * (360 / areas.length)}deg"><i></i></span>`)
        .join("");
      const tiles = areas
        .slice(0, s.tiles)
        .map((a, k) => `<span class="mk__tile${k < s.covered ? " is-on" : ""}" style="--c:${esc(a.color)}"><i></i>${esc(a.name)}</span>`)
        .join("");
      return `<div class="mk__nav"><b>${esc(s.title)}</b></div>
        <div class="mk__h2">${esc(s.heading)}</div>
        <div class="mk__wheelcard"><div class="mk__wheel">${petals}<b>${esc(s.score)}</b></div></div>
        <div class="mk__tiles">${tiles}</div>`;
    },
    log(p, s) {
      const filters = [s.all, ...(p.areas || []).slice(0, 2).map((a) => a.name)]
        .map((f, k) => `<span class="mk__filter${k === 0 ? " is-on" : ""}">${esc(f)}</span>`)
        .join("");
      const entries = s.entries
        .map((e) => {
          const a = (p.areas || []).find((x) => x.id === e.area) || { name: "", color: p.accent };
          return `<div class="mk__entry" style="--c:${esc(a.color)}"><span class="mk__tag">${esc(a.name)}</span>
            <p><span>${esc(s.when)}</span> ${esc(e.when)},</p><p><span>${esc(s.will)}</span> ${esc(e.will)}.</p></div>`;
        })
        .join("");
      return `<div class="mk__nav"><b>${esc(s.title)}</b></div><div class="mk__filters">${filters}</div><div class="mk__group">${esc(s.group)}</div>${entries}`;
    },

    /* ---- Aristo: ink on paper, serif for the ideas themselves ---- */
    idea(p, s) {
      return `<div class="mk__center"><blockquote class="mk__quote mk__quote--lg">${esc(s.quote)}</blockquote>
        <span class="mk__pill">${esc(s.action)}</span></div>`;
    },
    capture(p, s) {
      const keys = (n) => `<div class="mk__keyrow">${"<i></i>".repeat(n)}</div>`;
      return `<div class="mk__toprow"><span class="mk__label">${esc(s.label)}</span><span class="mk__round">→</span></div>
        <p class="mk__serif mk__typing">${esc(s.text)}<i class="mk__caret"></i></p>
        <div class="mk__keyboard">${keys(10)}${keys(9)}${keys(7)}<div class="mk__keyrow"><i class="is-wide"></i></div></div>`;
    },
    reflect(p, s) {
      const tags = s.tags.map((t, k) => `<span class="mk__tagchip${k === 0 ? " is-on" : ""}">${esc(t)}</span>`).join("");
      return `<div class="mk__toprow"><span class="mk__round">‹</span><span class="mk__round">⋯</span></div>
        <span class="mk__label">${esc(s.label)}</span><blockquote class="mk__quote">${esc(s.quote)}</blockquote>
        <span class="mk__label">${esc(s.sourceLabel)}</span><p class="mk__muted">${esc(s.source)}</p>
        <span class="mk__label">${esc(s.thoughtsLabel)}</span><p class="mk__serif mk__note">${esc(s.thought)}</p>
        <div class="mk__prompt"><span>${esc(s.prompt)}</span><b>+</b></div>
        <span class="mk__label">${esc(s.tagsLabel)}</span><div class="mk__tagchips">${tags}</div>`;
    },
    deck(p, s) {
      return `<div class="mk__toprow mk__toprow--end"><span class="mk__pill">${esc(s.action)}</span></div>
        <div class="mk__deck">${s.ideas.map((q) => `<blockquote class="mk__quote">${esc(q)}</blockquote>`).join("")}</div>`;
    },

    /* ---- Locus: monochrome, hairline cards, a muted hue per method ---- */
    journal(p, s) {
      return `<div class="mk__toprow"><b class="mk__brand">${esc(s.title)}</b><span class="mk__round">◷</span></div>
        <p class="mk__prompttext">${esc(s.prompt)}</p>
        <div class="mk__body">${s.body.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
        <div class="mk__foot"><span>${esc(s.meta)}</span></div>
        <div class="mk__toolbar">${s.tabs.map((t, k) => `<span${k === s.tabs.length - 1 ? ' class="is-on"' : ""}>${esc(t)}</span>`).join("")}</div>`;
    },
    toolkit(p, s) {
      const rows = s.methods
        .map((m) => `<div class="mk__method" style="--c:${esc(m.color)}"><i></i><div class="mk__text"><b>${esc(m.name)}</b><em class="mk__cue">${esc(m.sub)}</em></div><span>›</span></div>`)
        .join("");
      return `<div class="mk__nav"><b>${esc(s.title)}</b></div>
        <span class="mk__label">${esc(s.todayLabel)}</span>
        <div class="mk__card mk__plancard"><b>${esc(s.planTitle)}</b>${s.planSub ? `<p class="mk__muted">${esc(s.planSub)}</p>` : ""}<div class="mk__cta">${esc(s.planCta)}</div></div>
        <span class="mk__label">${esc(s.skillsLabel)}</span><div class="mk__list">${rows}</div>`;
    },
    quick(p, s) {
      const chips = s.feelings.map((f, k) => `<span class="mk__filter${k === s.selected ? " is-on" : ""}">${esc(f)}</span>`).join("");
      return `<div class="mk__nav mk__nav--sides"><span>${esc(s.cancel)}</span><b>${esc(s.title)}</b><span></span></div>
        <span class="mk__label">${esc(s.thoughtLabel)}</span><div class="mk__input mk__input--filled">“${esc(s.thought)}”</div>
        <span class="mk__label">${esc(s.feelingLabel)}</span><div class="mk__chipwrap">${chips}</div>
        <div class="mk__toprow"><span class="mk__label">${esc(s.strengthLabel)}</span><b class="mk__value">${esc(s.strength)}/10</b></div>
        <div class="mk__slider" style="--v:${s.strength / 10}"><i></i></div>
        <div class="mk__cta mk__cta--end">${esc(s.cta)}</div>`;
    },
    plan(p, s) {
      return `<div class="mk__nav"><b>${esc(s.title)}</b></div>
        ${s.items.map((it) => `<div class="mk__card mk__planitem"><span class="mk__label">${esc(it.label)}</span><p>${esc(it.text)}</p></div>`).join("")}
        <div class="mk__cta mk__cta--end">${esc(s.cta)}</div>`;
    },

    /* ---- DailyRunner: "Cobalt", white on electric blue, condensed caps ---- */
    masthead(p, s) {
      return `<div class="mk__mtop"><span class="mk__kick">${s.date.map(esc).join("<br>")}</span>
          <span class="mk__streak"><b class="mk__c">${esc(s.streak)}</b><small>${esc(s.streakLabel)}</small></span></div>
        <div class="mk__mast mk__c">${s.mast.map(esc).join("<br>")}</div>
        <div class="mk__meta">${s.meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
        <div class="mk__ready"><i></i>${esc(s.ready)}</div>
        <div class="mk__spec">${s.rows.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
        <div class="mk__go mk__c">${esc(s.cta)}</div>
        <div class="mk__why">${esc(s.why)}</div>`;
    },
    run(p, s) {
      return `<span class="mk__kick">${esc(s.eyebrow)}</span>
        <div class="mk__phase mk__c">${esc(s.phase)}</div>
        <div class="mk__timer mk__c">${esc(s.timer)}</div>
        ${segments(s.blocks, s.current)}
        <div class="mk__stats">${s.stats.map(([v, l]) => `<div><b class="mk__c">${esc(v)}</b><small>${esc(l)}</small></div>`).join("")}</div>
        <div class="mk__ctl"><span class="mk__pause">❚❚</span><span class="mk__go mk__c">${esc(s.cta)}</span></div>`;
    },
    rpe(p, s) {
      const grid = Array.from({ length: 10 }, (_, k) => `<span class="mk__c${k + 1 === s.selected ? " is-on" : ""}">${k + 1}</span>`).join("");
      const groups = s.groups
        .map((g) => `<span class="mk__kick mk__kick--label">${esc(g.label)}</span>
          <div class="mk__seg">${g.options.map((o, k) => `<span class="mk__c${k === g.on ? " is-on" : ""}">${esc(o)}</span>`).join("")}</div>`)
        .join("");
      return `<span class="mk__kick">${esc(s.eyebrow)}</span>
        <div class="mk__q mk__c">${s.question.map(esc).join("<br>")}</div>
        <div class="mk__rpegrid">${grid}</div>
        <div class="mk__scale">${s.scale.map((l) => `<span>${esc(l)}</span>`).join("")}</div>
        ${groups}
        <div class="mk__go mk__c">${esc(s.cta)}</div>`;
    },
    wtoday(p, s) {
      return `<div class="mk__wtop">${s.top.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <span class="mk__kick">${esc(s.kicker)}</span>
        <div class="mk__wbig mk__c">${esc(s.big)}<small> ${esc(s.unit)}</small></div>
        <div class="mk__wsub">${esc(s.sub)}</div>
        <div class="mk__go mk__c">${esc(s.cta)}</div>`;
    },
    wrun(p, s) {
      return `<div class="mk__wtop">${s.top.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="mk__wphase mk__c">${esc(s.phase)}</div>
        <div class="mk__wbig mk__c">${esc(s.timer)}</div>
        ${segments(s.blocks, s.current)}
        <div class="mk__stats">${s.stats.map(([v, l]) => `<div><b class="mk__c">${esc(v)}</b><small>${esc(l)}</small></div>`).join("")}</div>`;
    },
    walert(p, s) {
      return `<div class="mk__wtop">${s.top.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="mk__alert"><div class="mk__wbig mk__c">${s.words.map(esc).join("<br>")}</div><div class="mk__wsub">${esc(s.sub)}</div></div>`;
    },

    /* ---- Circadia: the "morning" sky palette, a 24-hour ring, cards on the sky ---- */
    ring(p, s) {
      const R = 6.75; // em, from the ring's centre to the middle of its band
      const pos = (min, r) => {
        const a = ((180 + min / 4) * Math.PI) / 180; // midnight at the bottom, noon at the top
        return `left:calc(50% + ${(Math.sin(a) * r).toFixed(2)}em);top:calc(50% - ${(Math.cos(a) * r).toFixed(2)}em)`;
      };
      const pins = s.pins
        .map((pin) => `<span class="mk__pin mk__pin--${esc(pin.kind)}" style="${pos(pin.at, R)}">${glyph[pin.kind] || ""}</span>
          <span class="mk__pinlabel" style="${pos(pin.at, R - 1.75)}">${esc(pin.label)}</span>`)
        .join("");
      return `<div class="mk__nav mk__nav--sky"><span>?</span><span>⚙</span></div>
        <div class="mk__h1">${esc(s.title)}</div>
        <div><div class="mk__greet">${esc(s.greeting)}</div><div class="mk__sub">${esc(s.date)}</div></div>
        <div class="mk__ring" style="--sky:${skyGradient(s.wake, s.bed)}">
          <span class="mk__band"></span>${pins}
          <span class="mk__hand" style="${pos(s.now, R)};rotate:${180 + s.now / 4}deg"></span>
          <div class="mk__score"><b>${esc(s.score)}</b><span>${esc(s.caption)}</span></div>
        </div>
        <p class="mk__note">${esc(s.note)}</p>
        ${skyTabs(0)}`;
    },
    suggest(p, s) {
      return `<span class="mk__label">${esc(s.section)}</span>
        <div class="mk__card mk__rec">
          <div class="mk__toprow"><span class="mk__glyph">${glyph.light}</span><span class="mk__now">${esc(s.urgency)}</span></div>
          <b>${esc(s.heading)}</b>
          <p>${esc(s.body)}</p>
          <span class="mk__lightcheck">${esc(s.check)}</span>
          <div class="mk__whybox"><span>${esc(s.why)}</span><i>⌄</i></div>
          <div class="mk__recfoot"><span>${esc(s.criteria)}</span><span class="mk__btn">${esc(s.skip)}</span><span class="mk__btn is-on">${esc(s.done)}</span></div>
        </div>
        <div class="mk__card mk__skystrip">${s.sky.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
        ${skyTabs(0)}`;
    },
    forecast(p, s) {
      const steps = s.steps
        .map((st) => `<div class="mk__step"><span class="mk__glyph mk__glyph--${esc(st.kind)}">${glyph[st.kind] || ""}</span><span>${esc(st.text)}</span>
          <b class="${st.points.startsWith("+") ? "is-up" : ""}">${esc(st.points)}</b></div>`)
        .join("");
      return `<span class="mk__label">${esc(s.section)}</span>
        <div class="mk__card mk__fc">
          <div class="mk__toprow"><div><span class="mk__muted">${esc(s.lead)}</span><b class="mk__big">${esc(s.projected)}</b></div><span class="mk__badge">${esc(s.change)}</span></div>
          ${steps}
          <p class="mk__muted">${esc(s.footnote)}</p>
        </div>
        ${skyTabs(0)}`;
    },
    trend(p, s) {
      const W = 180, H = 70;
      const lo = Math.min(...s.days) - 6, hi = Math.max(...s.days) + 4;
      const x = (k, n) => ((k / (n - 1)) * (W - 8) + 4).toFixed(1);
      const y = (v) => (H - ((v - lo) / (hi - lo)) * H).toFixed(1);
      const avg = s.days.map((_, k) => {
        const w = s.days.slice(Math.max(0, k - 6), k + 1);
        return w.reduce((a, b) => a + b, 0) / w.length;
      });
      const dots = s.days.map((v, k) => `<circle cx="${x(k, s.days.length)}" cy="${y(v)}" r="2" />`).join("");
      const line = avg.map((v, k) => `${x(k, avg.length)},${y(v)}`).join(" ");
      const mids = s.mids.map((v, k) => `${x(k, s.mids.length)},${(H - v).toFixed(1)}`).join(" ");
      return `<div class="mk__h1">${esc(s.title)}</div>
        <div class="mk__seg mk__seg--sky">${s.ranges.map((r, k) => `<span${k === s.range ? ' class="is-on"' : ""}>${esc(r)}</span>`).join("")}</div>
        <div class="mk__card mk__chartcard">
          <div class="mk__toprow"><div><b>${esc(s.card)}</b><p class="mk__muted">${esc(s.cardSub)}</p></div><b class="mk__big mk__big--sm">${esc(s.value)}</b></div>
          <svg viewBox="0 0 ${W} ${H}" class="mk__chart" aria-hidden="true"><g class="mk__dots">${dots}</g><polyline points="${line}" /></svg>
          <span class="mk__up">${esc(s.change)}</span>
        </div>
        <div class="mk__card mk__chartcard">
          <b>${esc(s.card2)}</b><p class="mk__muted">${esc(s.card2Sub)}</p>
          <svg viewBox="0 0 ${W} ${H}" class="mk__chart" aria-hidden="true"><rect x="0" y="${H - 58}" width="${W}" height="16" class="mk__bandrect" /><polyline points="${mids}" class="mk__mid" /></svg>
        </div>
        ${skyTabs(1)}`;
    },
  };

  /* DailyRunner's interval bar: run blocks (wide) and walks (narrow), done / now / to come */
  const segments = (blocks, current) =>
    `<div class="mk__segs">${Array.from({ length: blocks }, (_, k) => {
      const run = k + 1 < current ? "is-done" : k + 1 === current ? "is-now" : "";
      const walk = k + 1 < current ? "is-done" : "";
      return `<i class="${run}" style="flex:6"></i><i class="${walk}" style="flex:1"></i>`;
    }).join("")}</div>`;

  /* Circadia: tiny line glyphs standing in for its SF Symbols */
  const g = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const glyph = {
    wake: g('<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M5 4 3 6M19 4l2 2"/>'),
    light: g('<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 6v3M5 10l1.5 1.5M19 10l-1.5 1.5"/>'),
    caffeine: g('<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9ZM16 11h1.5a2.5 2.5 0 0 1 0 5H16"/>'),
    dim: g('<path d="M8 4h8l3 8H5l3-8ZM12 12v6M8 20h8"/>'),
    sleep: g('<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.5h.01"/>'),
  };

  /* The ring's sky, rotated so it starts at wake (same stops as CircadianRing.skyGradient) */
  function skyGradient(wake, bed) {
    const awake = (bed - wake + 1440) % 1440;
    const dim = Math.max(awake - 150, 120);
    const stops = [
      [0, "var(--sk-dawn)"], [90, "var(--sk-morning)"], [(90 + dim) / 2, "var(--sk-day)"], [dim - 45, "var(--sk-afternoon)"],
      [dim, "var(--sk-dusk)"], [awake - 45, "var(--sk-twilight)"], [awake + 30, "var(--sk-night)"], [1350, "var(--sk-night)"],
      [1380, "var(--sk-predawn)"], [1440, "var(--sk-dawn)"],
    ];
    return `conic-gradient(from ${180 + wake / 4}deg, ${stops.map(([m, c]) => `${c} ${m / 4}deg`).join(", ")})`;
  }

  const skyTabs = (on) =>
    `<div class="mk__skytabs">${["Today", "Trends", "Insights", "Learn"].map((t, k) => `<span${k === on ? ' class="is-on"' : ""}>${t}</span>`).join("")}</div>`;

  const mockScreen = (p, s, type = "phone") => {
    const status = type === "phone" ? '<div class="ph__status" style="margin:-0.6em -1.3em 0"><span>9:41</span><i></i></div>' : "";
    const body = (mock[s.mock] || (() => ""))(p, s);
    // mockTheme: { bg, ink } gives the app its own ground in both site themes;
    // { look } adds an app-specific class (ph--cobalt, ph--sky) for type and palette
    const t = p.mockTheme || {};
    const look = t.look ? ` ph--${esc(t.look)}` : "";
    const theme = t.bg ? ` ph--themed" style="--mt-bg:${esc(t.bg)};--mt-ink:${esc(t.ink)}` : "";
    const kind = type === "watch" ? "ph--wmock" : "ph--phone";
    return `<div class="ph ${kind} ph--mock mk--${esc(s.mock)}${look}${theme}" role="img" aria-label="${esc(p.name)}: ${esc(s.title || "")}">${status}${body}</div>`;
  };

  /* ====================================================== Device frame
     type: phone | watch | tablet | desktop
     src:  image path, a { mock } object, or null (null → generated placeholder) */
  function device(type, project, src, i = 0, extraClass = "") {
    const screen =
      src && typeof src === "object"
        ? mockScreen(project, src, type)
        : src
          ? `<img src="${esc(src)}" alt="${esc(project.name)} screen ${i + 1}" loading="lazy" />`
          : (placeholder[type] || placeholder.phone)(project, i);
    const cls = `device device--${type} ${extraClass}`.trim();
    const style = `style="--tint:${esc(project.accent)}"`;

    if (type === "watch") {
      return `<figure class="${cls}" ${style}><div class="device__band"></div><div class="device__body"><div class="device__screen">${screen}</div><span class="device__crown"></span></div><div class="device__band"></div></figure>`;
    }
    if (type === "desktop") {
      return `<figure class="${cls}" ${style}><div class="device__body"><div class="device__screen">${screen}</div></div><div class="device__neck"></div><div class="device__base"></div></figure>`;
    }
    const island = type === "phone" ? '<span class="device__island"></span>' : "";
    return `<figure class="${cls}" ${style}><div class="device__body">${island}<div class="device__screen">${screen}</div></div></figure>`;
  }

  /* Picks which frames to show on a stage (home card or project hero).
     Primary device first screen in the middle, an optional second screen
     of the same device behind it, then a first screen of each other device. */
  function stageFrames(p, { max = 3, allowSecond = true } = {}) {
    const [primary, ...others] = p.devices;
    const frames = [];
    if (!primary) return "";
    const second = allowSecond && primary.type !== "desktop" && primary.screens.length > 1;
    if (second) frames.push(device(primary.type, p, primary.screens[1], 1, "is-secondary"));
    frames.push(device(primary.type, p, primary.screens[0], 0, "is-primary"));
    others.forEach((d) => frames.push(device(d.type, p, d.screens[0], 0)));
    return frames.slice(0, max).join("");
  }

  /* Project hero: up to three screens of the primary device fanned out,
     first screen in the middle. Non-phone devices fall back to stageFrames. */
  function fan(p) {
    const primary = p.devices[0];
    if (!primary) return "";
    if (primary.type !== "phone") return `<div class="fan fan--flat">${stageFrames(p, { max: 3 })}</div>`;
    const [c, l, r] = primary.screens;
    return `<div class="fan">
      ${l !== undefined ? device("phone", p, l, 1, "is-left") : ""}
      ${r !== undefined ? device("phone", p, r, 2, "is-right") : ""}
      ${device("phone", p, c, 0, "is-center")}
    </div>`;
  }

  /* ========================================================= Components */
  const C = {
    esc,
    icon,
    statusPill,
    appIcon,
    projectUrl,
    device,
    stageFrames,
    fan,

    nav(person, page) {
      const href = (hash) => (page === "home" ? hash : `index.html${hash}`);
      return `<nav class="nav" aria-label="Primary">
        <div class="container nav__inner">
          <a class="brand" href="${page === "home" ? "#top" : "index.html"}">
            <span class="brand__mark">${esc(person.initials)}</span><span>${esc(person.name)}</span>
          </a>
          <div class="nav__links">
            <a href="${href("#work")}">Work</a>
            <a href="${href("#about")}">How I work</a>
            <a href="${href("#experience")}">Experience</a>
            <a href="${href("#contact")}">Contact</a>
          </div>
          <div class="nav__actions">
            <button class="icon-btn theme-toggle" type="button" aria-label="Toggle dark mode">${icon.moon}${icon.sun}</button>
            <a class="btn btn--primary btn--sm" href="${esc(person.resumeUrl)}">Résumé</a>
          </div>
        </div>
      </nav>`;
    },

    /* Hero showcase: three phone screens fanned out. Uses person.heroProjects
       (ids, centre first) or falls back to the first three projects with a phone. */
    showcase(person, projects) {
      const withPhone = (p) => p.devices.find((d) => d.type === "phone");
      const picks = (person.heroProjects?.length
        ? person.heroProjects.map((id) => projects.find((p) => p.id === id)).filter(Boolean)
        : projects
      ).filter(withPhone).slice(0, 3);
      if (!picks.length) return "";
      const [center, left = center, right = center] = picks;
      const frame = (p, cls) => device("phone", p, withPhone(p).screens[0], 0, cls);
      return `<div class="showcase" style="--c1:${esc(left.accent)};--c2:${esc(center.accent)};--c3:${esc(right.accent)}">
        ${picks.length > 1 ? frame(left, "is-left") : ""}
        ${frame(center, "is-center")}
        ${picks.length > 2 ? frame(right, "is-right") : ""}
        <div class="hero-caption">
          <div><span>Based in</span><strong>${esc(person.location)}</strong></div>
          ${person.badge ? `<span class="pill">${esc(person.badge)}</span>` : ""}
        </div>
      </div>`;
    },

    hero(person, projects) {
      return `<div class="hero__grid">
        <div class="hero__copy">
          <p class="hero__who reveal">${esc(person.name)} · ${esc(person.roles.slice(0, 2).join(" and "))}</p>
          <h1 class="h-display hero__line">${esc(person.headline)}</h1>
          <p class="hero__intro reveal" style="--delay:520ms">${esc(person.intro)}</p>
          <div class="hero__actions reveal" style="--delay:620ms">
            <a class="btn btn--primary" href="#work">See the work</a>
            <a class="btn btn--secondary" href="mailto:${esc(person.email)}">Email me</a>
            <a class="btn btn--ghost" href="${esc(person.resumeUrl)}">${icon.download} Résumé</a>
          </div>
        </div>
        <div class="hero__media">${C.showcase(person, projects)}</div>
      </div>`;
    },

    stats(stats) {
      return `<div class="stats reveal">${stats
        .map((s) => `<div class="stat"><span class="stat__value">${esc(s.value)}</span><span class="stat__label">${esc(s.label)}</span></div>`)
        .join("")}</div>`;
    },

    sectionHead(s, extra = "") {
      return `<div class="section-head reveal">
        ${s.eyebrow ? `<span class="eyebrow">${esc(s.eyebrow)}</span>` : ""}
        <h2 class="h-section">${esc(s.title)}</h2>
        ${s.lede ? `<p class="lede">${esc(s.lede)}</p>` : ""}
        ${extra}
      </div>`;
    },

    discipline(d, i) {
      return `<article class="discipline reveal" style="--delay:${i * 80}ms">
        <span class="discipline__icon">${icon[d.icon] || icon.code}</span>
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.body)}</p>
        <div class="discipline__skills">${d.skills.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
      </article>`;
    },

    principle(r, i) {
      return `<article class="principle reveal" style="--delay:${i * 60}ms">
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.body)}</p>
        <span class="principle__from">${esc(r.from)}</span>
      </article>`;
    },

    /* Compact tile for "More I've built". p is a project (links to its page) or a SITE.more entry. */
    moreTile(p) {
      const inner = `${p.id ? appIcon(p) : `<span class="app-icon"><img src="${esc(p.icon)}" alt=""></span>`}
        <div><h3>${esc(p.name)}</h3><p>${esc(p.line || p.tagline)}</p></div>`;
      return p.id
        ? `<a class="more-tile reveal" href="${projectUrl(p)}">${inner}</a>`
        : `<div class="more-tile reveal">${inner}</div>`;
    },

    filters(platforms) {
      return `<div class="segmented" role="group" aria-label="Filter projects">
        ${["All", ...platforms].map((p, i) => `<button type="button" data-filter="${esc(p)}" aria-pressed="${i === 0}">${esc(p)}</button>`).join("")}
      </div>`;
    },

    card(p, i) {
      return `<article class="card ${p.featured ? "card--featured" : ""} reveal" style="--tint:${esc(p.accent)};--delay:${(i % 2) * 80}ms" data-id="${esc(p.id)}" data-platforms="${esc(p.platform.join(","))}">
        <div class="card__stage">
          <div class="card__meta">${statusPill(p)}<span class="pill">${esc(p.platform.join(" · "))}</span></div>
          ${stageFrames(p, { allowSecond: !!p.featured })}
        </div>
        <div class="card__body">
          ${appIcon(p)}
          <div>
            <h3 class="card__title">${esc(p.name)}</h3>
            <p class="card__tagline">${esc(p.tagline)}</p>
          </div>
        </div>
        <a class="card__link" href="${projectUrl(p)}" aria-label="Open ${esc(p.name)} case study"></a>
      </article>`;
    },

    timelineItem(e, i) {
      return `<article class="tl-item reveal" style="--delay:${i * 60}ms">
        <span class="tl-item__when">${esc(e.when)}</span>
        <div>
          <h3>${esc(e.title)}</h3>
          <div class="tl-item__org">${esc(e.org)}</div>
          ${e.body ? `<p class="tl-item__body">${esc(e.body)}</p>` : ""}
          ${e.tags?.length ? `<div class="tl-item__tags">${e.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
        </div>
        <span class="pill tl-item__type">${e.type === "education" ? "Education" : "Work"}</span>
      </article>`;
    },

    contact(s, person) {
      return `<div class="contact reveal">
        <h2 class="h-section">${esc(s.title)}</h2>
        <p class="lede">${esc(s.lede)}</p>
        <a class="contact__email" href="mailto:${esc(person.email)}">${esc(person.email)}</a>
        <div class="hero__actions" style="justify-content:center">
          <a class="btn btn--primary" href="mailto:${esc(person.email)}">${icon.mail} Email me</a>
          <a class="btn btn--secondary" href="${esc(person.resumeUrl)}">${icon.download} Résumé</a>
        </div>
      </div>`;
    },

    footer(person) {
      return `<div class="footer"><div class="container footer__inner">
        <span>© ${new Date().getFullYear()} ${esc(person.name)}. Designed and built by hand.</span>
        <div class="footer__links">${person.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</div>
      </div></div>`;
    },
  };

  window.C = C;
})();
