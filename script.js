document.getElementById("year").textContent = new Date().getFullYear();

const themeButton = document.querySelector(".theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (_) { /* Storage may be unavailable. */ }

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const nextLabel = theme === "dark" ? "Modo claro" : "Modo oscuro";
  themeButton.textContent = nextLabel;
  themeButton.setAttribute("aria-label", `Cambiar a ${nextLabel.toLowerCase()}`);
}

applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemTheme.matches ? "dark" : "light");
themeButton.addEventListener("click", () => {
  savedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(savedTheme);
  try { localStorage.setItem("theme", savedTheme); } catch (_) { /* Keep the choice for this visit. */ }
});
systemTheme.addEventListener("change", (event) => {
  if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
});
