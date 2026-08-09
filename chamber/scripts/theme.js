// theme.js — light and dark mode toggle (all pages)

const themeButton = document.querySelector("#theme-btn");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeButton.textContent = isDark ? "\u2600" : "\u25D1";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
});
