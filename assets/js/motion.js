/* ==========================================================================
   MOTION — runs after app.js has rendered the page. Splits headlines,
   reveals blocks on scroll, counts up stats, and drives the scroll- and
   pointer-linked custom properties that motion.css reads.
   With prefers-reduced-motion everything stays in its finished state.
   ========================================================================== */

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const page = document.body.dataset.page;

  /* ------------------------------------------------------- Split words
     Wraps each word in a span (keeps the heading's text for screen readers). */
  function splitWords(el, cls) {
    const text = el.textContent.trim();
    el.setAttribute("aria-label", text);
    el.classList.add(cls);
    el.innerHTML = text
      .split(/\s+/)
      .map((w, i) => `<span class="split-w" aria-hidden="true" style="--i:${i}"><span>${C.esc(w)}</span></span>`)
      .join(" ");
    return $$(".split-w", el);
  }

  /* ------------------------------------------------------------ Reveal */
  function wireReveal() {
    const items = $$(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    // Anything already on screen animates in right away; the rest waits for scroll.
    requestAnimationFrame(() =>
      items.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
        else io.observe(el);
      })
    );
  }

  /* ---------------------------------------------------------- Count up
     Numbers ("5", "3.85", "+40%") count from zero the first time they show. */
  function countUp(el) {
    const m = el.textContent.trim().match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num);
    const dp = (num.split(".")[1] || "").length;
    const show = (v) => (el.textContent = pre + v.toFixed(dp) + post);
    show(0);
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1500 + Math.min(target, 10) * 40;
      const tick = (t) => {
        const k = clamp((t - t0) / dur);
        show(k === 1 ? target : target * (1 - Math.pow(2, -10 * k)));
        if (k < 1) requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), 250);
    }, { threshold: 0.6 });
    io.observe(el);
  }

  /* ------------------------------------------------------ Scroll engine
     One rAF per scroll; each scrubber gets its element's rect and the
     viewport height, and writes custom properties. */
  const scrubbers = [];
  const scrub = (el, fn) => el && scrubbers.push({ el, fn });
  let queued = false;
  function frame() {
    queued = false;
    const vh = window.innerHeight;
    scrubbers.forEach(({ el, fn }) => fn(el.getBoundingClientRect(), vh, el));
  }
  const request = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(frame);
    }
  };
  const set = (el, prop, v) => el.style.setProperty(prop, v);

  /* Fanned phones: parallax with the pointer (depth per phone) and spread
     apart as the stage scrolls away. host = the element whose scroll drives it. */
  function stage(el, host) {
    if (!el) return;
    const devs = $$(".device", el).map((d) => ({
      d,
      side: d.classList.contains("is-left") ? -1 : d.classList.contains("is-right") ? 1 : 0,
    }));
    const s = { hp: 0, mx: 0, my: 0, tx: 0, ty: 0 };
    const write = () => {
      devs.forEach(({ d, side }) => {
        const depth = side ? 0.5 : 1;
        set(d, "--tx", `${(s.mx * 18 * depth + side * s.hp * 70).toFixed(2)}px`);
        set(d, "--ty", `${(s.my * 14 * depth - s.hp * (side ? 20 : 70)).toFixed(2)}px`);
      });
      set(el, "--gx", s.mx.toFixed(3));
      set(el, "--gy", s.my.toFixed(3));
    };
    scrub(host, (r) => {
      s.hp = clamp(-r.top / (r.height * 0.9));
      write();
    });

    if (!finePointer) return;
    let raf = 0;
    const ease = () => {
      s.mx += (s.tx - s.mx) * 0.08;
      s.my += (s.ty - s.my) * 0.08;
      write();
      raf = Math.abs(s.tx - s.mx) + Math.abs(s.ty - s.my) > 0.001 ? requestAnimationFrame(ease) : 0;
    };
    const kick = () => raf || (raf = requestAnimationFrame(ease));
    host.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      s.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      s.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      kick();
    });
    host.addEventListener("pointerleave", () => {
      s.tx = s.ty = 0;
      kick();
    });
  }

  /* Klarna-style: words go from faint to full as the heading scrolls up. */
  function illuminate(h) {
    const words = splitWords(h, "illum");
    const n = words.length;
    let last = -1;
    scrub(h, (r, vh) => {
      const p = clamp((vh * 0.9 - r.top) / (vh * 0.4));
      if (p === last) return;
      last = p;
      words.forEach((w, i) => set(w, "--lit", clamp(p * n - i).toFixed(3)));
    });
  }

  /* Reading-progress hairline under the nav */
  function progressBar() {
    const nav = $(".nav");
    if (!nav) return;
    const tint = $(".p-hero")?.style.getPropertyValue("--tint");
    if (tint) set(nav, "--bar", tint);
    scrub(document.documentElement, (r, vh) => set(nav, "--sp", clamp(-r.top / Math.max(1, r.height - vh)).toFixed(4)));
  }

  function timeline() {
    const tl = $(".timeline");
    if (!tl) return;
    const items = $$(".tl-item", tl);
    tl.classList.add("is-tracking");
    scrub(tl, (r, vh) => {
      const line = vh * 0.62;
      set(tl, "--tp", clamp((line - r.top) / r.height).toFixed(4));
      items.forEach((it) => it.classList.toggle("is-lit", it.getBoundingClientRect().top + 24 < line));
    });
  }

  function cards() {
    $$(".card").forEach((card) =>
      scrub(card, (r, vh) => {
        const c = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        set(card, "--cp", clamp(c, -1, 1).toFixed(3));
      })
    );
  }

  function contact() {
    const el = $(".contact");
    scrub(el, (r, vh) => set(el, "--k", clamp((vh - r.top) / (vh * 0.65)).toFixed(3)));
  }

  /* ------------------------------------------------------- Pointer FX */
  function spotlight() {
    document.addEventListener("pointermove", (e) => {
      const t = e.target.closest?.(".card, .discipline, .p-next");
      if (!t) return;
      const host = t.querySelector(".card__stage") || t;
      const r = host.getBoundingClientRect();
      set(host, "--mx", `${e.clientX - r.left}px`);
      set(host, "--my", `${e.clientY - r.top}px`);
    });
  }

  /* Primary CTAs lean slightly toward the cursor. */
  function magnetic() {
    $$(".hero__actions .btn, .contact .btn, .p-hero__row .btn").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        b.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      b.addEventListener("pointerleave", () => (b.style.translate = ""));
    });
  }

  /* Shared element for the cross-page view transition: the app icon. */
  function iconTransitions() {
    const name = (id) => `icon-${String(id).replace(/[^a-z0-9-]/gi, "")}`;
    $$(".card[data-id]").forEach((card) => {
      const icon = $(".card__body .app-icon", card);
      if (icon) icon.style.viewTransitionName = name(card.dataset.id);
    });
    const id = new URLSearchParams(location.search).get("id");
    const heroIcon = $(".p-hero .app-icon");
    if (page === "project" && id && heroIcon) heroIcon.style.viewTransitionName = name(id);
  }

  /* ------------------------------------------------------------ Boot */
  // Display headlines split even with reduced motion (CSS then skips the animation).
  $$(".hero .h-display, .p-hero .h-display").forEach((h) => splitWords(h, "split-mask"));
  $$(".gallery__track").forEach((t) => [...t.children].forEach((c, i) => set(c, "--i", i)));
  iconTransitions();
  wireReveal();

  if (reduced) return;

  $$(".stat__value, .p-highlight b").forEach(countUp);
  $$(".section-head .h-section, .contact .h-section").forEach(illuminate);
  stage($(".showcase"), $(".hero"));
  stage($(".p-hero .fan:not(.fan--flat)"), $(".p-hero"));
  timeline();
  cards();
  contact();
  progressBar();
  if (finePointer) {
    spotlight();
    magnetic();
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  request();
})();
