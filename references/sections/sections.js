// Library sections engine: one rAF clock drives the halo; IntersectionObserver and scroll drive
// the statement unblur and the card reveal. Values are the pinned ones in each spec.md.
(() => {
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── fallengrey-halo ──────────────────────────────────────────────
  // data-k: overall scale (slot), data-cy: centre y in px from the halo box top (slot)
  for (const halo of document.querySelectorAll(".halo")) {
    const cards = [...halo.querySelectorAll(".art")];
    const n = cards.length;
    const TILT = (-12 * Math.PI) / 180, IDLE = 0.065; // rad/s
    let angle = 0.6, vel = IDLE, drag = null, last = performance.now(), paused = false;
    // pause control (WCAG 2.2.2): motion runs longer than 5 s, so it can be stopped
    const toggle = document.querySelector(`[data-halo-toggle]`);
    if (toggle) {
      toggle.hidden = reduce; // shown only when the script runs and motion is on
      toggle.addEventListener("click", () => {
        paused = !paused;
        toggle.textContent = paused ? "Play" : "Pause";
        toggle.setAttribute("aria-pressed", String(paused));
        if (!paused) { last = performance.now(); requestAnimationFrame(tick); }
      });
    }
    const k = () => {
      const w = innerWidth;
      const base = +halo.dataset.k || 1;
      return w < 760 ? Math.min(base, +halo.dataset.kPhone || 0.45) : w < 1100 ? base * 0.8 : base;
    };
    const place = () => {
      const s = k(), box = halo.getBoundingClientRect();
      const cyAttr = innerWidth < 760 && halo.dataset.cyPhone ? halo.dataset.cyPhone : halo.dataset.cy;
      const cx = box.width / 2, cy = cyAttr ? +cyAttr : box.height / 2;
      const rx = 400 * s, ry = 140 * s;
      for (let i = 0; i < n; i++) {
        const th = (2 * Math.PI * i) / n + angle;
        const ex = rx * Math.cos(th), ey = ry * Math.sin(th);
        const x = ex * Math.cos(TILT) - ey * Math.sin(TILT);
        const y = ex * Math.sin(TILT) + ey * Math.cos(TILT);
        const d = (Math.sin(th) + 1) / 2;
        const kc = innerWidth < 760 && halo.dataset.kCardPhone ? +halo.dataset.kCardPhone : s;
        const sc = (0.45 + 0.25 * d) * kc;
        const el = cards[i];
        el.style.transform = `translate(-50%,-50%) translate(${(x + cx - box.width / 2).toFixed(1)}px,${(y + cy - box.height / 2).toFixed(1)}px) scale(${sc.toFixed(4)})`;
        el.style.zIndex = String(Math.round(d * 100));
      }
    };
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (paused) return;
      if (!drag) { vel += (IDLE - vel) * Math.min(1, dt / 1.2 * 3); angle += vel * dt; }
      place();
      if (!reduce) requestAnimationFrame(tick);
    };
    halo.addEventListener("pointerdown", (e) => {
      if (reduce || paused) return;
      drag = { x: e.clientX, t: performance.now(), moved: 0 };
      halo.setPointerCapture(e.pointerId);
      halo.classList.add("dragging");
    });
    halo.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, now = performance.now();
      angle += dx * 0.005; drag.moved += Math.abs(dx);
      vel = (dx * 0.005) / Math.max(0.008, (now - drag.t) / 1000);
      drag.x = e.clientX; drag.t = now;
    });
    const end = () => { drag = null; halo.classList.remove("dragging"); };
    halo.addEventListener("pointerup", end); halo.addEventListener("pointercancel", end);
    addEventListener("resize", place);
    place();
    if (!reduce) requestAnimationFrame(tick);
    // pause when off screen
    if (!reduce) new IntersectionObserver(([en]) => { halo.style.visibility = en.isIntersecting ? "" : "hidden"; }).observe(halo);
  }

  // ── butter-statement: words unblur in order with scroll ─────────
  for (const sec of document.querySelectorAll(".bs")) {
    const h = sec.querySelector(".bs-h2");
    // split text nodes into word spans, keep chips in place
    // text nodes anywhere in the heading (a word may be glued to its chip in a nowrap span),
    // except inside the italic accent, which counts as one word
    const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest(".accent, .chip") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const texts = []; while (tw.nextNode()) texts.push(tw.currentNode);
    for (const node of texts) {
      const frag = document.createDocumentFragment();
      for (const part of node.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { frag.append(part); continue; }
        const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.append(s);
      }
      node.replaceWith(frag);
    }
    // italic accent spans count as words
    h.querySelectorAll(".accent").forEach((a) => a.classList.add("w"));
    const items = [...h.querySelectorAll(".w, .chip")];
    if (reduce) { items.forEach((i) => i.classList.add("on")); continue; }
    const update = () => {
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      // progress 0 when the section top is at 80% of the viewport, 1 when its centre is at the centre
      const start = vh * 0.8, endAt = vh / 2 - r.height / 2;
      const p = Math.max(0, Math.min(1, (start - r.top) / (start - endAt)));
      const words = items.filter((i) => i.classList.contains("w"));
      const per = 1 / Math.max(1, words.length) ;
      let wi = 0;
      for (const it of items) {
        if (it.classList.contains("w")) { it.classList.toggle("on", p >= wi * per * 0.92); wi++; }
        else { it.classList.toggle("on", p >= Math.max(0, wi - 1) * per * 0.92); }
      }
    };
    addEventListener("scroll", update, { passive: true }); addEventListener("resize", update); update();
  }

  // ── butter-feature-cards: staggered rise ────────────────────────
  const io = new IntersectionObserver((ents) => {
    for (const en of ents) if (en.isIntersecting) {
      en.target.querySelectorAll(".bf-item").forEach((it, i) => setTimeout(() => it.classList.add("on"), reduce ? 0 : i * 90));
      io.unobserve(en.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll(".bf-grid").forEach((g) => io.observe(g));

  // ── heartaerospace-photo-hero: pause control for the background video ──
  for (const btn of document.querySelectorAll(".hp-pause")) {
    const v = btn.closest(".hp")?.querySelector("video");
    if (!v) { btn.hidden = true; continue; }
    const set = () => { btn.textContent = v.paused ? "Play video" : "Pause video"; btn.setAttribute("aria-pressed", String(v.paused)); };
    if (reduce) { v.removeAttribute("autoplay"); v.pause(); }
    btn.addEventListener("click", () => { v.paused ? v.play() : v.pause(); set(); });
    v.addEventListener("play", set); v.addEventListener("pause", set); set();
  }

  // ── heartaerospace-bigword: the object rises against the word ──
  for (const sec of document.querySelectorAll(".hw")) {
    const obj = sec.querySelector(".hw-object");
    if (!obj || reduce) continue;
    const upd = () => { const r = sec.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))); obj.style.transform = `translateY(${((0.5 - p) * 0.3 * obj.offsetHeight).toFixed(1)}px)`; };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  // ── oriorai-portrait-hero: variants crossfade, chip follows ──
  for (const stage of document.querySelectorAll(".op-stage")) {
    const imgs = [...stage.querySelectorAll("img")]; const chip = stage.querySelector(".op-chip");
    if (!imgs.length) continue;
    imgs[0].classList.add("on");
    if (reduce || imgs.length < 2) continue;
    let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      imgs[i].classList.remove("on"); i = (i + 1) % imgs.length; imgs[i].classList.add("on");
      if (chip) { chip.classList.add("wait"); setTimeout(() => chip.classList.remove("wait"), 400); }
    }, 4000);
  }

  // ── fallengrey-offers: heading words turn ink; pager scrolls the track ──
  for (const sec of document.querySelectorAll(".fo")) {
    const h = sec.querySelector(".fo-h2");
    if (h) {
      h.innerHTML = h.textContent.split(/(\s+)/).map((w) => /\S/.test(w) ? `<span class="fw">${w}</span>` : w).join("");
      const ws = [...h.querySelectorAll(".fw")];
      const upd = () => { const r = sec.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * 0.4 + 1))); ws.forEach((w, k) => w.classList.toggle("on", reduce || p >= (k + 1) / ws.length)); };
      addEventListener("scroll", upd, { passive: true }); upd();
    }
    const track = sec.querySelector(".fo-track"); const btns = [...sec.querySelectorAll(".fo-pager button")]; const cards = [...sec.querySelectorAll(".fo-card")];
    if (!track || !btns.length) continue;
    btns.forEach((b, k) => b.addEventListener("click", () => track.scrollTo({ left: cards[k].offsetLeft - cards[0].offsetLeft, behavior: reduce ? "auto" : "smooth" })));
    const cur = () => { const k = cards.reduce((best, c, j) => Math.abs(c.offsetLeft - cards[0].offsetLeft - track.scrollLeft) < Math.abs(cards[best].offsetLeft - cards[0].offsetLeft - track.scrollLeft) ? j : best, 0); btns.forEach((b, j) => j === k ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); };
    track.addEventListener("scroll", cur, { passive: true }); cur();
  }

  // ── mckp-faq: heading and rows rise in ──
  const rio = new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting) { en.target.querySelectorAll("[data-rise]").forEach((el, k) => setTimeout(() => el.classList.add("on"), reduce ? 0 : k * 60)); rio.unobserve(en.target); } }, { threshold: 0.15 });
  document.querySelectorAll(".mf").forEach((s) => rio.observe(s));

  // ── rarebeauty-card-row: the arrow scrolls one card ──
  for (const sec of document.querySelectorAll(".rc")) {
    const track = sec.querySelector(".rc-track"), next = sec.querySelector(".rc-next");
    if (track && next) next.addEventListener("click", () => track.scrollBy({ left: 340, behavior: reduce ? "auto" : "smooth" }));
  }

  // ── stripe-stats: hover or focus sets the active stat; idle, it advances every 3 s on screen ──
  for (const row of document.querySelectorAll(".ss-row")) {
    const stats = [...row.querySelectorAll(".ss-stat")]; let i = 0, held = false, visible = false;
    const set = (k) => { i = k; stats.forEach((s, j) => s.classList.toggle("on", j === k)); };
    stats.forEach((s, k) => { s.addEventListener("mouseenter", () => { held = true; set(k); }); s.addEventListener("focus", () => { held = true; set(k); }); s.addEventListener("mouseleave", () => { held = false; }); });
    set(0);
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(row);
    if (!reduce) setInterval(() => { if (visible && !held && !document.hidden) set((i + 1) % stats.length); }, 3000);
  }

  // ── stripe-story-list: the picture settles as it enters ──
  const pio = new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting) { en.target.classList.add("on"); pio.unobserve(en.target); } }, { threshold: 0.2 });
  document.querySelectorAll(".sl-pic").forEach((p) => pio.observe(p));

  // ── stripe-news-accordion: the open item is wide, the rest narrow by distance ──
  for (const sec of document.querySelectorAll(".sn")) {
    const items = [...sec.querySelectorAll(".sn-item")]; const under = sec.querySelector(".sn-under p"); const link = sec.querySelector(".sn-under a");
    const widths = [798, 196, 96, 24, 12];
    const open = (k) => {
      items.forEach((it, j) => { const d = (j - k + items.length) % items.length; it.style.setProperty("--w", widths[Math.min(d, widths.length - 1)] + "px"); j === k ? it.setAttribute("aria-current", "true") : it.removeAttribute("aria-current"); });
      if (under) under.innerHTML = items[k].dataset.summary || "";
      idx.forEach((b, j) => j === k ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
      if (link && items[k].dataset.href) link.href = items[k].dataset.href;
      cur = k;
    };
    let cur = 0;
    const idx = [...sec.querySelectorAll(".sn-index button")];
    idx.forEach((b, k) => b.addEventListener("click", () => open(k)));
    items.forEach((it, k) => it.addEventListener("click", () => open(k)));
    sec.querySelector("[data-sn-prev]")?.addEventListener("click", () => open((cur - 1 + items.length) % items.length));
    sec.querySelector("[data-sn-next]")?.addEventListener("click", () => open((cur + 1) % items.length));
    open(0);
  }

  // ── makingsoftware-contents: columns fade in ──
  const cio = new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting) { en.target.querySelectorAll(".mc-col").forEach((c, k) => setTimeout(() => c.classList.add("on"), reduce ? 0 : k * 80)); cio.unobserve(en.target); } }, { threshold: 0.1 });
  document.querySelectorAll(".mc").forEach((m) => cio.observe(m));

  // ── shotbase-quotes: the eyebrow and each card fade in as they enter; the heading's words fade in 100 ms apart ──
  for (const sec of document.querySelectorAll(".sq")) {
    const h = sec.querySelector(".sq-h2");
    if (h) {
      // wrap words in place (text nodes only), so links and accent spans inside the heading survive
      const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); const texts = [];
      while (walker.nextNode()) if (!walker.currentNode.parentElement.closest(".accent")) texts.push(walker.currentNode);
      for (const node of texts) {
        const frag = document.createDocumentFragment();
        for (const part of node.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const s = document.createElement("span"); s.className = "sq-w"; s.textContent = part; frag.append(s);
        }
        node.replaceWith(frag);
      }
      h.querySelectorAll(".accent").forEach((a) => a.classList.add("sq-w"));
    }
    const words = [...sec.querySelectorAll(".sq-w")];
    const fading = [...sec.querySelectorAll("[data-sq-fade]")];
    if (reduce) { [...words, ...fading].forEach((e) => e.classList.add("on")); continue; }
    // an element already above the viewport (a jump link) is shown at once
    const watch = (els, margin, show) => {
      const o = new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting || en.boundingClientRect.bottom < 0) { show(en.target); o.unobserve(en.target); } }, { rootMargin: `0px 0px ${margin} 0px` });
      els.forEach((e) => o.observe(e));
    };
    watch(fading.filter((e) => !e.classList.contains("sq-card")), "-30px", (e) => e.classList.add("on"));
    watch(fading.filter((e) => e.classList.contains("sq-card")), "-90px", (e) => e.classList.add("on"));
    if (h) watch([h], "-33%", () => words.forEach((w, k) => setTimeout(() => w.classList.add("on"), k * 100)));
  }

  // ── butter-logo-row ──
  {
    // ── butter-logo-row: the marquee (147 px/s leftward, a short boost on scroll) ──
    document.querySelectorAll(".bl").forEach((sec) => {
      const track = sec.querySelector(".bl-track"), set = sec.querySelector(".bl-set"), btn = sec.querySelector(".bl-toggle");
      if (!track || !set) return;
      sec.classList.add("bl--js");
      const SPEED = 147, BOOST_MAX = 35, BOOST_PER_PX = .12, BOOST_TAU = .25;
      let x = 0, boost = 0, last = 0, raf = 0, inView = false, hover = false;
      let userPaused = reduce; // reduced motion: the row starts still; Play starts it on request
      const setLabel = () => { btn.setAttribute("aria-label", userPaused ? "Play logos" : "Pause logos"); };
      btn.hidden = false; setLabel();
      const running = () => inView && !userPaused && !hover;
      const frame = (t) => {
        const dt = last ? Math.min((t - last) / 1000, .1) : 0; last = t;
        boost *= Math.exp(-dt / BOOST_TAU);
        const w = set.offsetWidth;
        x -= (SPEED + boost) * dt;
        if (w && x <= -w) x += w;
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
        raf = running() ? requestAnimationFrame(frame) : 0;
      };
      const kick = () => { if (running() && !raf) { last = 0; raf = requestAnimationFrame(frame); } };
      new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        if (inView) sec.classList.add("is-in");
        kick();
      }, { threshold: .15 }).observe(sec);
      let lastY = scrollY;
      addEventListener("scroll", () => {
        const dy = Math.abs(scrollY - lastY); lastY = scrollY;
        if (running()) boost = Math.min(BOOST_MAX, boost + dy * BOOST_PER_PX);
      }, { passive: true });
      const row = sec.querySelector(".bl-row");
      row.addEventListener("pointerenter", () => { hover = true; });
      row.addEventListener("pointerleave", () => { hover = false; kick(); });
      btn.addEventListener("click", () => { userPaused = !userPaused; setLabel(); kick(); });
    });
  }

  // ── maximatherapy-steps ──
  {
    // maximatherapy-steps: icons pop in (scale 0 → 1.178 → 1, 1100 ms, 100 ms apart), each step's text
    // fades in 395 ms after its icon, the button pops 510 ms after the first icon. Nothing under reduced motion.
    if (!reduce && "IntersectionObserver" in window) {
      document.querySelectorAll(".mt").forEach((sec) => {
        sec.classList.add("is-armed");
        const items = [...sec.querySelectorAll(".mt-step"), sec.querySelector(".mt-btn")].filter(Boolean);
        const io = new IntersectionObserver((entries) => {
          let n = 0;
          entries.filter((e) => e.isIntersecting).forEach((e) => {
            if (e.target.classList.contains("mt-step")) e.target.style.setProperty("--mt-d", `${n++ * 100}ms`);
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          });
        }, { rootMargin: "0px 0px -8% 0px" });
        items.forEach((el) => io.observe(el));
      });
    }
  }

  // ── unitedcarriers-logo-grid ──
  {
    // unitedcarriers-logo-grid: each cell fades and rises once its top passes 80% of the viewport (or the page has
    // reached its end), 150 ms apart along its row. Without a script, or under reduced motion, every cell is simply shown.
    if (!reduce) {
      document.querySelectorAll(".ug").forEach((sec) => {
        const cells = [...sec.querySelectorAll(".ug-cell")];
        let left = cells.slice();
        sec.classList.add("ug--armed");
        const show = (el, i) => {
          el.style.transitionDelay = `${i * 150}ms`;
          el.classList.add("ug-in");
          el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
        };
        let queued = false;
        const check = () => {
          queued = false;
          const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
          const line = innerHeight * 0.8;
          const due = left.filter((c) => { const t = c.getBoundingClientRect().top; return t < line || (atEnd && t < innerHeight); });
          if (!due.length) return;
          left = left.filter((c) => !due.includes(c));
          // stagger along each row: cells sharing a top edge count 0, 1, 2…
          const rows = new Map();
          for (const c of due) { const k = c.offsetTop; rows.set(k, (rows.get(k) ?? -1) + 1); show(c, rows.get(k)); }
          if (!left.length) removeEventListener("scroll", onScroll);
        };
        const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
        addEventListener("scroll", onScroll, { passive: true });
        addEventListener("resize", onScroll);
        check();
      });
    }
  }

  // ── shotbase-pill-nav ──
  {
    // shotbase-pill-nav: Features (desktop) and Menu (phone) open the same menu inside the pill; the pill's height
    // springs open (54 → 481 → 475 px in about 380 ms) and closes with a 6 px dip (about 300 ms). Hover opens it on
    // fine pointers, click and Enter toggle it, Escape and a click or focus outside close it.
    for (const sec of document.querySelectorAll(".spn")) {
      const pill = sec.querySelector(".spn-pill");
      const menu = sec.querySelector(".spn-menu");
      const toggles = [...sec.querySelectorAll("[aria-controls='spn-menu']")];
      const features = sec.querySelector(".spn-features");
      if (!pill || !menu) continue;
      const fine = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 810px)");
      let isOpen = false, anim = null, leaveT = 0, opener = null, byHover = false;

      const animate = (from, to, opening, done) => {
        anim?.cancel();
        if (reduce || from === to) { done?.(); return; }
        pill.classList.add("spn-anim");
        const frames = opening
          ? [{ height: from + "px" }, { height: to + 6 + "px", offset: .55, easing: "cubic-bezier(.2,0,.4,1)" }, { height: to + "px" }]
          : [{ height: from + "px" }, { height: to - 6 + "px", offset: .7, easing: "cubic-bezier(.4,0,.6,1)" }, { height: to + "px" }];
        anim = pill.animate(frames, { duration: opening ? 380 : 300, easing: opening ? "cubic-bezier(.3,.7,.3,1)" : "cubic-bezier(.5,0,.3,1)" });
        anim.onfinish = () => { pill.classList.remove("spn-anim"); anim = null; done?.(); };
      };

      const set = (open, returnFocus) => {
        clearTimeout(leaveT);
        if (open === isOpen) return;
        isOpen = open;
        if (!open) byHover = false;
        toggles.forEach((b) => b.setAttribute("aria-expanded", String(open)));
        const from = pill.offsetHeight;
        if (open) {
          menu.hidden = false;
          animate(from, pill.offsetHeight, true);
        } else {
          menu.hidden = true;
          const to = pill.offsetHeight;
          menu.hidden = false;
          animate(from, to, false, () => { if (!isOpen) menu.hidden = true; });
          if (returnFocus && opener) opener.focus();
        }
      };

      // a pointer click on a menu the hover just opened keeps it open (the next click closes it); Enter and Space toggle
      toggles.forEach((b) => b.addEventListener("click", (e) => { opener = b; if (isOpen && byHover && e.detail > 0) { byHover = false; return; } byHover = false; set(!isOpen); }));
      features?.addEventListener("pointerenter", () => { if (fine.matches && !isOpen) { opener = features; byHover = true; set(true); } });
      pill.addEventListener("pointerenter", () => clearTimeout(leaveT));
      pill.addEventListener("pointerleave", () => { if (fine.matches && isOpen) leaveT = setTimeout(() => set(false), 130); });
      sec.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen) { e.preventDefault(); set(false, true); } });
      pill.addEventListener("focusout", (e) => { if (isOpen && e.relatedTarget && !pill.contains(e.relatedTarget)) set(false); });
      document.addEventListener("click", (e) => { if (isOpen && !pill.contains(e.target)) set(false); });
    }
  }
})();
