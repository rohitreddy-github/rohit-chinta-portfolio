export type Theme = 'dark' | 'light';
export const THEME_STORAGE_KEY = 'rnrc-theme';
export const BOOT_STORAGE_KEY = 'rnrc-booted';

/**
 * Runs inline in <head> before first paint:
 *  - applies the stored theme (default dark), so there is no flash of the wrong theme
 *  - marks JS as available (enables reveal animations)
 *  - flags the boot sequence for the first visit of a session, unless reduced motion is requested
 */
export const themeInitScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');d.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){d.setAttribute('data-theme','dark')}d.classList.add('js');try{if(document.getElementById&&!sessionStorage.getItem('${BOOT_STORAGE_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&['/en','/de','/en/','/de/'].indexOf(location.pathname)>-1){d.setAttribute('data-boot','1')}}catch(e){}})();`;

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
