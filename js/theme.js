// ===============================
// GLOBAL THEME HANDLER (FINAL)
// ===============================

// Apply saved theme on EVERY page load
(function () {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
})();

// Optional theme toggle (ONLY if button exists)
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  // Set correct icon on load
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙";
    }
  });
}
