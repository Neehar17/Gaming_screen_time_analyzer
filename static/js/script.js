// Gaming Habit & Screen-Time Analyzer - Client Script
document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const currentTheme = localStorage.getItem("g_theme") || "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const active = document.documentElement.getAttribute("data-theme");
      const next = active === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("g_theme", next);
    });
  }

  // Range inputs live display
  document.querySelectorAll("input[type='range']").forEach(input => {
    const display = document.getElementById(`${input.id}_val`);
    if (display) {
      input.addEventListener("input", (e) => {
        display.textContent = e.target.value;
      });
    }
  });
});
