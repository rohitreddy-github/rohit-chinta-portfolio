export type Theme = 'dark' | 'light';
export const THEME_STORAGE_KEY = 'rnrc-theme';

/** Runs inline in <head> before paint: applies the stored theme (default dark) and marks JS as available. */
export const themeInitScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');d.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){d.setAttribute('data-theme','dark')}d.classList.add('js')})();`;

export function getTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage unavailable: theme still applies for this page view */
  }
  window.dispatchEvent(new CustomEvent('rnrc:theme', { detail: theme }));
}
