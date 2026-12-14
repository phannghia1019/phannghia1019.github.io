const themeToggle = document.querySelector(".theme-toggle");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (themeToggle) {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  const syncThemeControl = () => {
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  };

  syncThemeControl();
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    syncThemeControl();
  });
}
