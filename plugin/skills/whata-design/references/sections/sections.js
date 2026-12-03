// Library sections engine: one rAF clock drives the halo; IntersectionObserver and scroll drive
// the statement unblur and the card reveal. Values are the pinned ones in each spec.md.
(() => {
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // ── mckp-faq: heading and rows rise in ──
  const rio = new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting) { en.target.querySelectorAll("[data-rise]").forEach((el, k) => setTimeout(() => el.classList.add("on"), reduce ? 0 : k * 60)); rio.unobserve(en.target); } }, { threshold: 0.15 });
  document.querySelectorAll(".mf").forEach((s) => rio.observe(s));

  // ── danielsun-frame-hero: under 761 px the tabs fold into a Menu button (a disclosure, like the base kit's) ──
  for (const head of document.querySelectorAll(".df-head")) {
    const btn = head.querySelector(".df-menu-btn"), nav = head.querySelector(".df-tabs");
    if (!btn || !nav) continue;
    head.classList.add("df-js"); btn.hidden = false;
    const set = (open) => { head.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    head.addEventListener("keydown", (e) => { if (e.key === "Escape" && head.classList.contains("is-open")) { set(false); btn.focus(); } });
    matchMedia("(min-width: 761px)").addEventListener("change", (m) => { if (m.matches) set(false); });
  }

  // ── butter-hero-type: up to 1100 px the links fold into a Menu button that opens them as a sheet under the bars ──
  for (const head of document.querySelectorAll(".bh-header")) {
    const btn = head.querySelector(".bh-menu-btn"), nav = head.querySelector(".bh-nav");
    if (!btn || !nav) continue;
    head.classList.add("bh-js"); btn.hidden = false;
    const set = (open) => { head.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    head.addEventListener("keydown", (e) => { if (e.key === "Escape" && head.classList.contains("is-open")) { set(false); btn.focus(); } });
    document.addEventListener("click", (e) => { if (head.classList.contains("is-open") && !head.contains(e.target)) set(false); });
    matchMedia("(min-width: 1101px)").addEventListener("change", (m) => { if (m.matches) set(false); });
  }
})();
