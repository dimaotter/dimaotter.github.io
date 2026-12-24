const root = document.documentElement;

function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    root.dataset.theme = theme;
  } else {
    delete root.dataset.theme;
  }
}

try {
  applyTheme(localStorage.getItem("otter-theme"));
} catch {
  // CSS follows the system theme if storage is blocked.
}

document.addEventListener("DOMContentLoaded", () => {
  const select = document.querySelector("#theme");
  select.value = root.dataset.theme || "system";
  select.hidden = false;
  select.addEventListener("change", () => {
    applyTheme(select.value);
    try {
      localStorage.setItem("otter-theme", select.value);
    } catch {
      // The selection still applies to this page.
    }
  });

  const grid = document.querySelector(".network-grid");
  const hover = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const clear = () => delete grid.dataset.pointerActive;
  window.addEventListener("pointermove", (event) => {
    if (!hover.matches || event.pointerType !== "mouse") return clear();
    grid.style.setProperty("--grid-pointer-x", event.clientX + "px");
    grid.style.setProperty("--grid-pointer-y", event.clientY + "px");
    grid.dataset.pointerActive = "";
  });
  document.addEventListener("pointerleave", clear);
  window.addEventListener("blur", clear);
});
