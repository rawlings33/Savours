
// SAVOURS THEME SWITCHER

const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  localStorage.setItem("savours-theme", theme);

  if (themeButton) {
    themeButton.textContent =
      theme === "dark" ? "☀ Light Mode" : "☾ Dark Mode";
  }
}

// Load saved theme
const savedTheme = localStorage.getItem("savours-theme") || "light";

applyTheme(savedTheme);

// Switch themes
if (themeButton) {
  themeButton.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
  });
}
