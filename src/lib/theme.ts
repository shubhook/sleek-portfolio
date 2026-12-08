// The theme the visitor picked with the toggle, kept in localStorage so the next visit opens in it.
// With nothing saved, the site follows the OS setting.

export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

// Storage throws in some private windows and when site data is blocked; the toggle still works,
// the choice just isn't remembered.
export function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

export function preferredTheme(): Theme {
  return savedTheme() ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

// The page background in each theme (globals.css), which the phone's status bar should match.
const THEME_COLOR: Record<Theme, string> = { light: "#fafafa", dark: "#0a0a0a" };

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  // The theme-color tags follow the OS setting. A theme picked with the toggle can differ from it,
  // so point both tags at the theme in use.
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute("content", THEME_COLOR[theme]);
  }
}

// Inlined in <head> so the page paints in the right theme before any script loads.
export const THEME_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;
