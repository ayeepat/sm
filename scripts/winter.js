// Presentation only. Checkout still owns pricing, state, form and payment flow.
(() => {
  const page = document.querySelector("main");
  if (!page) return;
  const summary = page.querySelector(".checkout-summary");
  if (summary && new URLSearchParams(location.search).get("plan") === "pro") {
    summary.classList.add("winter-pro");
  }

  function decoration(parent, name) {
    const node = document.createElement("span");
    node.className = name;
    node.setAttribute("aria-hidden", "true");
    parent.append(node);
    return node;
  }

  decoration(document.body, "winter-woods");
  const snow = decoration(document.body, "winter-snow");
  const intro = page.querySelector(".pricing-grid, .install-hero, .hiw-head, .hero, .checkout-heading");
  if (intro) {
    const ornaments = decoration(page, "winter-ornaments");
    for (const shape of ["cranberry", "spruce", "gold"]) decoration(ornaments, shape);
  }

  const theme = document.getElementById("themeBtn");
  if (!theme) return;
  const control = document.createElement("button");
  control.type = "button";
  control.className = "icon-btn winter-switch";
  control.setAttribute("aria-label", "Снег");
  control.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.3 7l17.4 10M3.3 17 20.7 7M3.6 10.6 7.7 9.5 6.6 5.4M17.4 18.6l-1.1-4.1 4.1-1.1M6.6 18.6l1.1-4.1-4.1-1.1M20.4 10.6l-4.1-1.1 1.1-4.1"/><path class="winter-off" d="m3 3 18 18"/></svg>';
  theme.before(control);
  const preference = "smesh-winter-snow";
  function setSnow(show) {
    snow.hidden = !show;
    control.setAttribute("aria-pressed", String(show));
    control.title = show ? "Выключить снег" : "Включить снег";
  }
  let show = true;
  try { show = localStorage.getItem(preference) !== "off"; } catch (_) {}
  setSnow(show);
  control.addEventListener("click", () => {
    setSnow(snow.hidden);
    try { localStorage.setItem(preference, snow.hidden ? "off" : "on"); } catch (_) {}
  });
})();
