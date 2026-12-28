export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "fangga-theme";

/**
 * Pre-hydration script injected into `<head>` so the saved or system theme
 * applies before first paint without a flash of the wrong theme (FOUC).
 */
export function getThemeInitScript(): string {
  return `(function(){try{var k="${THEME_STORAGE_KEY}";var s=window.localStorage.getItem(k);var m=(s==="light"||s==="dark"||s==="system")?s:"system";var d=m==="dark"||(m==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;
}
