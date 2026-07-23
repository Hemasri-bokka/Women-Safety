export type Theme = "dark" | "light";

const THEME_STORAGE_KEY = "guardian-sphere-theme";

/** Applies the selected theme class and saves it for the next visit. */
export function setTheme(theme: Theme): void {
  if (typeof document === "undefined") return;

  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

/** Restores a saved preference, otherwise uses the system preference. */
export function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") return savedTheme;

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
