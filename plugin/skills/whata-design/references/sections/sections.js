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

  // ── butter-wordmark-footer ──
  {
    // ── butter-wordmark-footer: fit the name into the letter box, and the colour's pause ──
    document.querySelectorAll(".bw").forEach((sec) => {
      const svg = sec.querySelector(".bw-svg"), word = sec.querySelector(".bw-word");
      const reg = sec.querySelector(".bw-reg"), btn = sec.querySelector(".bw-pause");
      if (!svg || !word) return;
      // Scale the word's ink box to the source's letter box: 1750.6 wide, left edge at x 61.5, bottom at
      // y 509.1. A word with a taller shape than "Butter" grows the viewBox upward; the shadows follow.
      const [bx, by, bw, bh] = svg.dataset.box.split(" ").map(Number);
      const fit = () => {
        const cs = getComputedStyle(word), size = 400, track = (parseFloat(cs.letterSpacing) || 0) / (parseFloat(cs.fontSize) || size);
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
        if ("letterSpacing" in ctx) ctx.letterSpacing = `${track * size}px`;
        const m = ctx.measureText(word.textContent.trim());
        const left = -m.actualBoundingBoxLeft, right = m.actualBoundingBoxRight, top = -m.actualBoundingBoxAscent, bottom = m.actualBoundingBoxDescent;
        if (!(right - left > 0)) return;
        const s = bw / (right - left), tx = bx - left * s, ty = by + bh - bottom * s;
        word.style.fontSize = `${+(size * s).toFixed(2)}px`;
        word.setAttribute("x", +tx.toFixed(2)); word.setAttribute("y", +ty.toFixed(2));
        const inkTop = by + bh - (bottom - top) * s, vy = Math.min(0, inkTop - by);
        svg.setAttribute("viewBox", `0 ${+vy.toFixed(1)} 1867 ${+(800 - vy).toFixed(1)}`);
        // The registered mark sits at the letters' right edge, its top 26.1% down the letters' ink height.
        if (reg) reg.setAttribute("transform", `translate(${bx + bw} ${(inkTop + .261 * (by + bh - inkTop)).toFixed(1)})`);
      };
      if (document.fonts) document.fonts.load(`400 40px ${getComputedStyle(word).fontFamily.split(",")[0]}`, word.textContent).then(fit, fit);
      else fit();
      // The colour turns once every 5 s; a Pause control (WCAG 2.2.2) unless reduced motion keeps it still.
      if (reduce || !btn) return;
      const text = btn.querySelector(".bw-pause-text");
      btn.hidden = false;
      btn.addEventListener("click", () => {
        const paused = sec.classList.toggle("is-paused");
        text.textContent = paused ? "Play colour" : "Pause colour";
      });
    });
  }

  // ── stripe-menu-header ──
  {
    // ── stripe-menu-header: hover intent, keyboard, panel switching, the phone sheet ──
    // Timings are the measured ones (spec.md): open 100 ms after the pointer rests on a trigger, close 40 ms after it
    // leaves the bar and panel, the bar card stays 250 ms while the panel closes. Under reduced motion CSS drops every
    // transition and the waits that only serve an animation are 0.
    for (const root of document.querySelectorAll(".sm")) {
      const head = root.querySelector(".sm-head"), nav = root.querySelector(".sm-nav"), bar = root.querySelector(".sm-bar");
      const popup = root.querySelector(".sm-popup"), vp = root.querySelector(".sm-vp");
      const panels = [...root.querySelectorAll(".sm-panel")];
      const triggers = [...root.querySelectorAll(".sm-trigger[data-menu]")];
      const mtriggers = [...root.querySelectorAll(".sm-mtrigger[data-menu]")];
      const burger = root.querySelector(".sm-burger"), back = root.querySelector(".sm-back"), strip = root.querySelector(".sm-strip");
      const phone = matchMedia("(max-width: 939px)");
      const pageUse = root.matches(".sm--page, .sm--fixed");
      let current = null, sub = null, openTimer = 0, closeTimer = 0, closingTimer = 0, hoverOpenedAt = 0;

      // room under the bar: the frame's bottom in the check page, the viewport's on a real page
      const measure = () => {
        const b = bar.getBoundingClientRect();
        const bottom = pageUse ? innerHeight : root.getBoundingClientRect().bottom;
        root.style.setProperty("--sm-avail", Math.max(200, bottom - b.bottom) + "px");
        if (pageUse) root.style.setProperty("--sm-ov-top", Math.max(0, b.bottom) + "px");
        root.style.setProperty("--sm-head-h", head.offsetHeight + "px");
      };
      const panelOf = (key) => panels.find((p) => p.dataset.menu === key);
      const sizeTo = (p) => vp.style.setProperty("--sm-h", p.offsetHeight + "px");

      const show = (key) => {
        measure();
        const idx = panels.indexOf(panelOf(key));
        const fresh = !current;
        if (fresh) popup.classList.add("is-instant"); // a first open shows the panel in place; switching slides
        panels.forEach((p, i) => { p.classList.toggle("is-active", i === idx); p.dataset.side = i < idx ? "before" : "after"; });
        sizeTo(panels[idx]);
        current = key;
        triggers.forEach((t) => t.setAttribute("aria-expanded", String(t.dataset.menu === key)));
        clearTimeout(closingTimer);
        root.classList.remove("is-closing");
        root.classList.add("is-open");
        if (fresh) requestAnimationFrame(() => requestAnimationFrame(() => popup.classList.remove("is-instant")));
      };
      const close = (focusTrigger) => {
        if (!current) return;
        const t = triggers.find((x) => x.dataset.menu === current);
        current = null;
        triggers.forEach((x) => x.setAttribute("aria-expanded", "false"));
        root.classList.remove("is-open");
        root.classList.add("is-closing");
        clearTimeout(closingTimer);
        closingTimer = setTimeout(() => { root.classList.remove("is-closing"); if (!current) panels.forEach((p) => p.classList.remove("is-active")); }, reduce ? 0 : 250);
        if (focusTrigger && t) t.focus();
      };

      // desktop: hover intent with a mouse, click or Enter/Space on the button, Escape back to the button
      for (const t of triggers) {
        t.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse" || phone.matches) return;
          clearTimeout(closeTimer); clearTimeout(openTimer);
          openTimer = setTimeout(() => { if (current !== t.dataset.menu) { hoverOpenedAt = performance.now(); show(t.dataset.menu); } }, 100);
        });
        t.addEventListener("pointerleave", () => clearTimeout(openTimer));
        t.addEventListener("click", () => {
          clearTimeout(openTimer);
          if (current !== t.dataset.menu) show(t.dataset.menu);
          else if (performance.now() - hoverOpenedAt > 500) close(); // a click right after hover-open keeps it open
        });
      }
      nav.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse" || phone.matches) return;
        clearTimeout(openTimer); clearTimeout(closeTimer);
        closeTimer = setTimeout(() => close(), 40);
      });
      nav.addEventListener("pointerenter", () => clearTimeout(closeTimer));
      // keyboard order as in the source: Tab from an open trigger enters its panel; Tab off the panel's end goes on to
      // the next item in the bar and closes; Shift+Tab off the panel's start returns to the trigger
      const focusables = (el) => [...el.querySelectorAll("a[href], button:not([hidden])")];
      for (const t of triggers) t.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || e.shiftKey || current !== t.dataset.menu || phone.matches) return;
        const first = focusables(panelOf(current))[0];
        if (first) { e.preventDefault(); first.focus(); }
      });
      popup.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || !current || phone.matches) return;
        const list = focusables(panelOf(current)), t = triggers.find((x) => x.dataset.menu === current);
        if (!e.shiftKey && document.activeElement === list[list.length - 1]) {
          const inBar = focusables(bar).filter((x) => x.offsetParent);
          const next = inBar[inBar.indexOf(t) + 1];
          if (next) { e.preventDefault(); close(); next.focus(); }
        } else if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); t.focus(); }
      });
      nav.addEventListener("focusout", (e) => { if (current && e.relatedTarget && !nav.contains(e.relatedTarget)) close(); });

      // phones: the burger opens the sheet; a menu slides over it; Back returns
      const subClose = (focus) => {
        if (!sub) return;
        const p = panelOf(sub), t = mtriggers.find((x) => x.dataset.menu === sub);
        p.classList.remove("is-active"); p.dataset.side = "leave";
        setTimeout(() => { if (!p.classList.contains("is-active")) p.dataset.side = "after"; }, reduce ? 0 : 500);
        sub = null;
        root.classList.remove("is-sub");
        back.hidden = true;
        t.setAttribute("aria-expanded", "false");
        if (focus) t.focus();
      };
      const sheet = (open, focusBurger) => {
        measure();
        if (!open) subClose(false);
        root.classList.toggle("is-sheet", open);
        burger.setAttribute("aria-expanded", String(open));
        if (!open && focusBurger) burger.focus();
      };
      burger.addEventListener("click", () => sheet(burger.getAttribute("aria-expanded") !== "true"));
      for (const t of mtriggers) {
        t.addEventListener("click", () => {
          const p = panelOf(t.dataset.menu);
          panels.forEach((x) => { if (x !== p) { x.classList.remove("is-active"); x.dataset.side = "after"; } });
          p.dataset.side = "after";
          p.scrollTop = 0;
          requestAnimationFrame(() => p.classList.add("is-active"));
          sub = t.dataset.menu;
          root.classList.add("is-sub");
          back.hidden = false;
          t.setAttribute("aria-expanded", "true");
          back.focus();
        });
      }
      back.addEventListener("click", () => subClose(true));

      root.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        if (current) close(true);
        else if (sub) subClose(true);
        else if (root.classList.contains("is-sheet")) sheet(false, true);
      });

      // the strip's dismiss: rows collapse in 400 ms, focus moves to the wordmark
      root.querySelector(".sm-strip-x")?.addEventListener("click", () => {
        strip.classList.add("is-gone");
        root.querySelector(".sm-logo").focus();
        setTimeout(() => { strip.hidden = true; measure(); }, reduce ? 0 : 400);
      });

      phone.addEventListener("change", () => { close(); subClose(false); sheet(false); });
      addEventListener("resize", () => { measure(); if (current) sizeTo(panelOf(current)); }, { passive: true });
      if (pageUse) addEventListener("scroll", () => { root.classList.toggle("is-scrolled", scrollY > 0); if (current || root.classList.contains("is-sheet")) measure(); }, { passive: true });
      measure();
    }
  }

  // ── longbow-signup ──
  {
    // longbow-signup: the block fades in and rises 20 px once (2 s cubic-bezier(.16,1,.3,1), 200 ms delay) when it
    // crosses 12% into view, or at once if it is already in view on load. Nothing under reduced motion.
    if (!reduce && "IntersectionObserver" in window) {
      document.querySelectorAll(".lg").forEach((sec) => {
        const inner = sec.querySelector(".lg-inner");
        if (!inner) return;
        if (inner.getBoundingClientRect().top < innerHeight * 0.9) return; // in view on load: shown as is
        sec.classList.add("lg--armed");
        const io = new IntersectionObserver((entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          inner.classList.add("is-in");
          io.disconnect();
        }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
        io.observe(inner);
      });
    }
  }

  // ── clay-prompt-signup: the placeholder types the example prompts and the box breathes, on one rAF clock that runs
  // only while the section is in view. Typing 45 ms a letter, a 1.5 s hold, deleting 27 ms a letter, 565 ms empty,
  // then the next prompt; a "|" caret blinks every 500 ms. The box scales 1 → 1.01 → 1 every 1.8 s (sine in-out).
  // Both stop while the field has focus or text, behind the Pause control, and under reduced motion (Play starts them).
  document.querySelectorAll(".cyp").forEach((sec) => {
    const input = sec.querySelector(".cyp-input"), scale = sec.querySelector(".cyp-scale"), btn = sec.querySelector(".cyp-toggle");
    const phrases = [...sec.querySelectorAll(".cyp-loop li")].map((li) => li.textContent.trim()).filter(Boolean);
    // Chips: put their prompt in the field and focus it, caret at the end (the source's behaviour).
    sec.querySelectorAll(".cyp-chip").forEach((chip) => chip.addEventListener("click", () => {
      input.value = chip.querySelector(".cyp-prompt")?.textContent.trim() ?? "";
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }));
    if (!input || !scale || !btn || !phrases.length) return;
    const TYPE = 45, DELETE = 27, HOLD = 1500, EMPTY = 565, BLINK = 500, BREATH = 1800, DEPTH = .01;
    let i = 0, n = phrases[0].length, phase = "hold", due = 0, raf = 0, inView = false, focused = false;
    let userPaused = reduce; // reduced motion: everything starts still; Play starts it on request
    const setLabel = () => btn.setAttribute("aria-label", userPaused ? "Play animation" : "Pause animation");
    const showToggle = () => { btn.hidden = input.value !== ""; };
    btn.hidden = false; setLabel(); showToggle();
    const running = () => inView && !userPaused && !focused && input.value === "" && !document.hidden;
    // Stopped: the whole current prompt, no caret, box at rest; the next run starts with the hold.
    const rest = () => { input.placeholder = phrases[i]; scale.style.transform = ""; n = phrases[i].length; phase = "hold"; due = 0; };
    const frame = (t) => {
      if (!running()) { raf = 0; rest(); return; }
      if (!due) due = t + HOLD;
      while (t >= due) {
        if (phase === "hold") { phase = "delete"; due += DELETE; }
        else if (phase === "delete") { n--; if (n <= 0) { n = 0; phase = "empty"; due += EMPTY; } else due += DELETE; }
        else if (phase === "empty") { i = (i + 1) % phrases.length; phase = "type"; due += TYPE; }
        else { n++; if (n >= phrases[i].length) { n = phrases[i].length; phase = "hold"; due += HOLD; } else due += TYPE; }
      }
      const caret = Math.floor(t / BLINK) % 2 === 0 ? "|" : "";
      const text = phrases[i].slice(0, n) + caret;
      if (input.placeholder !== text) input.placeholder = text;
      const s = 1 + DEPTH * (1 - Math.cos((2 * Math.PI * t) / BREATH)) / 2;
      scale.style.transform = `scale(${s.toFixed(4)})`;
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (running() && !raf) raf = requestAnimationFrame(frame); else if (!running() && !raf) rest(); };
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; kick(); }, { threshold: .15 }).observe(sec);
    input.addEventListener("focus", () => { focused = true; });
    input.addEventListener("blur", () => { focused = false; kick(); });
    input.addEventListener("input", () => { showToggle(); kick(); });
    document.addEventListener("visibilitychange", kick);
    btn.addEventListener("click", () => { userPaused = !userPaused; setLabel(); kick(); });
  });

  // ── fauna-video-showcase ──
  // The play button reveals the client's film; three small icons move on one rAF clock (values in spec.md).
  // `reduce` comes from the shared engine (prefers-reduced-motion: reduce): under it the icons keep their rest poses.
  document.querySelectorAll(".fv").forEach((sec) => {
    const card = sec.querySelector(".fv-card"), video = sec.querySelector(".fv-video"), btn = sec.querySelector(".fv-play");
    if (card && video && btn) {
      btn.addEventListener("click", () => {
        if (video.dataset.src && !video.getAttribute("src")) video.src = video.dataset.src;
        video.hidden = false;
        card.classList.add("is-playing");
        video.focus({ preventScroll: true }); // the button fades out: keyboard focus goes to the film's own controls
        const p = video.play(); if (p) p.catch(() => {});
      });
    }

    const $ = (k) => sec.querySelector(`[data-fv="${k}"]`);
    const sqA = $("sq-a"), sqB = $("sq-b"), arch = $("arch"), bar = $("bar"), d = $("d");
    if (!sqA || !sqB || !arch || !bar || !d) return;
    const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    const lerp = (a, b, f) => a + (b - a) * f;
    // Each icon: a pose for its own time t (s), its step length and when in the step it comes to rest.
    const CORNERS = [[1, 1], [32, 1], [32, 32], [1, 32]];   // icon 1: TL, TR, BR, BL (31 px squares)
    const CENTRES = [[19, 19], [44, 19], [44, 44], [19, 44]]; // icon 3: the D's centre at each corner
    const icons = [
      { step: 1, rest: .7, pose(t) { // two squares step one corner clockwise every 1 s (0.7 s move, 0.3 s still)
        const k = Math.floor(t), f = ease((t - k) / .7);
        const at = (i) => { const a = CORNERS[(i + k) % 4], b = CORNERS[(i + k + 1) % 4]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
        const [ax, ay] = at(0), [bx, by] = at(2);
        sqA.setAttribute("x", ax.toFixed(2)); sqA.setAttribute("y", ay.toFixed(2));
        sqB.setAttribute("x", bx.toFixed(2)); sqB.setAttribute("y", by.toFixed(2));
      } },
      { step: 1.5, rest: 1.1, pose(t) { // arch and bar trade heights every 1.5 s (1.1 s move, 0.4 s still)
        const k = Math.floor(t / 1.5), f = ease((t - k * 1.5) / 1.1), up = k % 2 === 0;
        const top = up ? lerp(35, 8, f) : lerp(8, 35, f), barTop = up ? lerp(10, 38, f) : lerp(38, 10, f);
        arch.setAttribute("d", `M4 63V${(top + 14).toFixed(2)}A14 14 0 0 1 32 ${(top + 14).toFixed(2)}V63Z`);
        bar.setAttribute("y", barTop.toFixed(2)); bar.setAttribute("height", (62 - barTop).toFixed(2));
      } },
      { step: 1.7, rest: 1.1, pose(t) { // the D rolls one corner clockwise every 1.7 s: 0.6 s move, 0.5 s quarter turn, 0.6 s still
        const k = Math.floor(t / 1.7), u = t - k * 1.7, f = ease(u / .6);
        const a = CENTRES[k % 4], b = CENTRES[(k + 1) % 4];
        const rot = 90 * k + 90 * ease((u - .6) / .5);
        d.setAttribute("transform", `translate(${lerp(a[0], b[0], f).toFixed(2)} ${lerp(a[1], b[1], f).toFixed(2)}) rotate(${(rot % 360).toFixed(2)})`);
      } },
    ];
    if (reduce) return; // rest poses only, as drawn in the markup
    // WCAG 2.2.2: each run lasts at most 5 s and ends on a rest pose. A run starts when the section comes into view
    // (30%, as the source's Rive player) and when the pointer enters an item (that item's icon).
    const LIMIT = 5;
    const clocks = icons.map(() => ({ t: 0, stop: 0 }));
    const lastRest = (ic, upTo) => { const k = Math.floor((upTo - ic.rest) / ic.step); return Math.max(0, k * ic.step + ic.rest); };
    let raf = 0, last = 0;
    const frame = (now) => {
      const dt = last ? Math.min((now - last) / 1000, .1) : 0; last = now;
      let busy = false;
      icons.forEach((ic, i) => {
        const c = clocks[i];
        if (c.t >= c.stop) return;
        c.t = Math.min(c.t + dt, c.stop); ic.pose(c.t);
        if (c.t < c.stop) busy = true;
      });
      raf = busy ? requestAnimationFrame(frame) : 0;
    };
    const run = (which) => {
      which.forEach((i) => { const c = clocks[i]; if (c.t >= c.stop) c.stop = lastRest(icons[i], c.t + LIMIT); });
      if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
    };
    const grid = sec.querySelector(".fv-grid");
    if (grid && "IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) run([0, 1, 2]); }, { threshold: .3 }).observe(grid);
    }
    sec.querySelectorAll(".fv-item").forEach((item, i) => item.addEventListener("pointerenter", () => run([i])));
  });

  // ── butter-product-window ──
  {
    // butter-product-window: from 1024 px up, the window is held vertically centred while the scroll slides
    // the row left by its overflow (0 → 720 px at 1440 × 900, linear in scroll, over 100vh + (100vh − window)/2
    // of scroll), so the window ends as one wide rounded window on the content edges. One rAF frame per
    // scroll or resize event (the shared clock pattern: frames run only while something changes).
    // The eyebrow, the statement's words and the window reveal once, when each top passes 100 px above the
    // viewport bottom. Under reduced motion the script does nothing: the section stays still, stacked,
    // with everything shown (the layout the source uses below 1024 px). Without the script, the same.
    if (!reduce) {
      document.querySelectorAll(".bpw").forEach((sec) => {
        const track = sec.querySelector(".bpw-track"), pin = sec.querySelector(".bpw-pin"), row = sec.querySelector(".bpw-row");
        const eyebrow = sec.querySelector(".bpw-eyebrow"), h2 = sec.querySelector(".bpw-h2"), win = sec.querySelector(".bpw-window");
        if (!track || !pin || !row) return;
        // split the statement into words (text nodes only, spaces kept) for the word-by-word reveal
        if (h2) {
          let i = 0;
          const walker = document.createTreeWalker(h2, NodeFilter.SHOW_TEXT), texts = [];
          while (walker.nextNode()) texts.push(walker.currentNode);
          for (const node of texts) {
            const frag = document.createDocumentFragment();
            for (const part of node.textContent.split(/(\s+)/)) {
              if (!part) continue;
              if (/^\s+$/.test(part)) { frag.append(part); continue; }
              const s = document.createElement("span"); s.className = "bpw-w"; s.style.setProperty("--i", i++); s.textContent = part; frag.append(s);
            }
            node.replaceWith(frag);
          }
        }
        sec.classList.add("bpw--js");
        // reveal: once, when the element's top is 100 px inside the viewport (or it is already above it)
        const io = new IntersectionObserver((ents) => {
          for (const en of ents) if (en.isIntersecting || en.boundingClientRect.bottom < 0) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        }, { rootMargin: "0px 0px -100px 0px" });
        [eyebrow, h2, win].filter(Boolean).forEach((el) => io.observe(el));
        // the slide
        const wide = matchMedia("(min-width: 1024px)");
        let raf = 0;
        const frame = () => {
          raf = 0;
          if (!wide.matches) { row.style.transform = ""; return; }
          const h = pin.offsetHeight, run = track.offsetHeight - h;
          const start = (innerHeight - h) / 2; // the sticky top: the pin starts when the window is centred
          const p = run > 0 ? Math.min(1, Math.max(0, (start - track.getBoundingClientRect().top) / run)) : 0;
          const dist = Math.max(0, row.offsetWidth - document.documentElement.clientWidth);
          row.style.transform = `translate3d(${(-p * dist).toFixed(2)}px,0,0)`;
        };
        const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
        addEventListener("scroll", ask, { passive: true });
        addEventListener("resize", ask);
        wide.addEventListener("change", ask);
        ask();
      });
    }
  }
})();
