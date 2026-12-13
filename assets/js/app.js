/* ==========================================================================
   APP — renders the current page from SITE (content.js) using C
   (components.js), then wires up theme, nav and filters.
   Motion (reveal, scroll effects) lives in motion.js.
   ========================================================================== */

(function () {
  const { person, stats, sections, disciplines, experience, principles = [], more = [] } = window.SITE;
  const projects = window.SITE.projects.filter((p) => !p.hidden);
  const page = document.body.dataset.page;
  const $ = (sel, root = document) => root.querySelector(sel);
  const mount = (name, html) => {
    const el = $(`[data-mount="${name}"]`);
    if (el) el.innerHTML = html;
  };

  const DEVICE_LABEL = { phone: "iPhone", watch: "Apple Watch", tablet: "iPad", desktop: "Desktop" };

  /* ---------------------------------------------------------- Shared */
  mount("nav", C.nav(person, page));
  mount("footer", C.footer(person));

  /* ------------------------------------------------------------ Home */
  function renderHome() {
    mount("hero", C.hero(person, projects));
    mount("stats", C.stats(stats));

    mount(
      "about",
      C.sectionHead(sections.about) +
        `<div class="principles">${principles.map(C.principle).join("")}</div>
         <div class="disciplines">${disciplines.map(C.discipline).join("")}</div>`
    );

    const selected = projects.filter((p) => p.tier !== "more");
    mount(
      "work",
      `<div class="work-head">${C.sectionHead(sections.work)}</div>
       <div class="work-grid">${selected.map(C.card).join("")}</div>`
    );

    mount(
      "more",
      C.sectionHead(sections.more) +
        `<div class="more-grid">${[...projects.filter((p) => p.tier === "more"), ...more].map(C.moreTile).join("")}</div>`
    );

    mount(
      "experience",
      C.sectionHead(sections.experience) + `<div class="timeline">${experience.map(C.timelineItem).join("")}</div>`
    );

    mount("contact", C.contact(sections.contact, person));
    wireFilters();
  }

  /* --------------------------------------------------------- Project */
  function renderProject() {
    const id = new URLSearchParams(location.search).get("id");
    const i = projects.findIndex((p) => p.id === id);
    const p = projects[i];

    if (!p) {
      mount(
        "project",
        `<div class="container empty"><h1 class="h-section">Project not found</h1>
         <p class="lede">That link doesn't match any project.</p>
         <a class="btn btn--primary" href="index.html#work">Back to work</a></div>`
      );
      return;
    }

    document.title = `${p.name} — ${person.name}`;
    const next = projects[(i + 1) % projects.length];
    const esc = C.esc;

    const actions = [
      p.links?.appStore && `<a class="btn btn--primary" href="${esc(p.links.appStore)}" target="_blank" rel="noopener">${C.icon.apple} View on the App Store</a>`,
      p.links?.github && `<a class="btn btn--secondary" href="${esc(p.links.github)}" target="_blank" rel="noopener">Source code ${C.icon.external}</a>`,
      p.links?.caseStudy && `<a class="btn btn--secondary" href="${esc(p.links.caseStudy)}" target="_blank" rel="noopener">Full case study ${C.icon.external}</a>`,
    ].filter(Boolean).join("");

    const facts = [
      ["Role", esc(p.role)],
      ["Year", esc(p.year)],
      ["Platform", esc(p.platform.join(" · "))],
      ["Built with", p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")],
    ];

    const gallery = p.devices
      .map((d) => {
        const n = d.screens.length;
        return `<div class="reveal">
          <div class="gallery__label">${DEVICE_LABEL[d.type] || d.type} · ${n} screen${n === 1 ? "" : "s"}</div>
          <div class="gallery__track gallery__track--center" style="--tint:${esc(p.accent)}">${d.screens
            .map((src, k) => {
              const cap = d.captions?.[k];
              return cap ? `<div class="shot">${C.device(d.type, p, src, k)}<p class="shot__cap">${esc(cap)}</p></div>` : C.device(d.type, p, src, k);
            })
            .join("")}</div>
        </div>`;
      })
      .join("");

    mount(
      "project",
      `<div class="container">
        <a class="p-back" href="index.html#work">${C.icon.back} All work</a>
        <section class="p-hero" style="--tint:${esc(p.accent)}">
          <div class="p-hero__copy">
            ${C.appIcon(p, "app-icon--lg")}
            <h1 class="h-display">${esc(p.name)}</h1>
            <p class="p-hero__tagline">${esc(p.tagline)}</p>
            <div class="p-hero__row">${C.statusPill(p)}<span class="pill">${esc(p.platform.join(" · "))}</span></div>
            ${actions ? `<div class="p-hero__row">${actions}</div>` : ""}
          </div>
          <div class="p-hero__stage">${C.fan(p)}</div>
        </section>

        <dl class="p-facts reveal">${facts.map(([k, v]) => `<div class="p-fact"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>

        ${p.highlights?.length ? `<div class="p-highlights">${p.highlights.map((h, k) => `<div class="p-highlight reveal" style="--delay:${k * 60}ms"><b>${esc(h.value)}</b><span>${esc(h.label)}</span></div>`).join("")}</div>` : ""}

        <div class="p-sections" style="--tint:${esc(p.accent)}">${p.sections
          .map(
            (s) => `<div class="p-section reveal"><h2>${esc(s.title)}</h2><div>
              ${s.lede ? `<p class="p-section__lede">${esc(s.lede)}</p>` : ""}
              ${s.points ? `<ul class="p-points">${s.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : `<p>${esc(s.body)}</p>`}
            </div></div>`
          )
          .join("")}</div>
      </div>

      <section class="section"><div class="container">
        ${C.sectionHead({ eyebrow: "Screens", title: "A closer look." })}
        <div class="gallery">${gallery}</div>
      </div></section>

      <section class="section"><div class="container">
        <a class="p-next reveal" href="${C.projectUrl(next)}" style="--tint:${esc(next.accent)}">
          ${C.appIcon(next)}
          <div><small>Next project</small><strong>${esc(next.name)}</strong></div>
          ${C.icon.arrow}
        </a>
      </div></section>`
    );
  }

  /* ------------------------------------------------------- Behaviours */
  function wireTheme() {
    const root = document.documentElement;
    const meta = $('meta[name="theme-color"]');
    const sync = () => meta && (meta.content = getComputedStyle(root).getPropertyValue("--bg").trim());
    sync();
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".theme-toggle")) return;
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      try { localStorage.setItem("theme", nextTheme); } catch (err) {}
      sync();
    });
  }

  function wireNav() {
    const nav = $(".nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function wireFilters() {
    const group = $(".segmented");
    if (!group) return;
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      const f = btn.dataset.filter;
      group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      document.querySelectorAll(".card").forEach((card) => {
        card.hidden = f !== "All" && !card.dataset.platforms.split(",").includes(f);
      });
    });
  }

  if (page === "home") renderHome();
  if (page === "project") renderProject();
  wireTheme();
  wireNav();

  // Jump to an anchor after render (e.g. index.html#work from a project page)
  if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView());
})();
