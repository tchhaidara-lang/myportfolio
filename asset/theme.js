const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const storageKey = "portfolio-theme";

const applyTheme = (theme) => {
    const isDark = theme === "dark";

    root.dataset.theme = theme;
    toggle?.setAttribute("aria-pressed", String(isDark));
    toggle?.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");

    if (themeMeta) {
        themeMeta.setAttribute("content", isDark ? "#111917" : "#f5f4ef");
    }
};

const savedTheme = localStorage.getItem(storageKey);
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

applyTheme(savedTheme || preferredTheme);

toggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
});
