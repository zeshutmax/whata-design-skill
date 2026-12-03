// whata.design base kit behaviour. Progressive: without this file the nav wraps and forms use native validation.
(() => {
  // header: fold the nav into a Menu button under 48em
  document.querySelectorAll(".k-header").forEach((header) => {
    const btn = header.querySelector(".k-menu-btn");
    const nav = header.querySelector(".k-nav");
    if (!btn || !nav) return;
    header.classList.add("k-js");
    btn.hidden = false;
    const set = (open) => { header.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    header.addEventListener("keydown", (e) => { if (e.key === "Escape" && header.classList.contains("is-open")) { set(false); btn.focus(); } });
    matchMedia("(min-width: 48em)").addEventListener("change", (m) => { if (m.matches) set(false); });
  });
  // forms: inline errors on submit, focus the first invalid field, success text in the status region (no backend: say so)
  document.querySelectorAll("form.k-form").forEach((form) => {
    form.noValidate = true;
    form.addEventListener("submit", (e) => {
      let first = null;
      form.querySelectorAll(".k-input").forEach((input) => {
        const err = document.getElementById(input.id + "-error");
        const ok = input.checkValidity();
        input.setAttribute("aria-invalid", String(!ok));
        if (err) err.textContent = ok ? "" : (input.dataset.error || input.validationMessage);
        if (!ok && !first) first = input;
      });
      if (first) { e.preventDefault(); first.focus(); return; }
      if (form.dataset.noBackend !== undefined) {
        e.preventDefault();
        const status = form.querySelector(".k-status");
        if (status) status.textContent = form.dataset.success || "Thank you. Nothing was sent: this form is a preview.";
      }
    });
  });
})();
