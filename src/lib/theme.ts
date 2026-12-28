// Light and dark mode. A choice is kept in local storage under `theme` as
// 'light', 'dark' or 'system'. The privacy policy lists that key, and
// next-themes used the same key and values, so earlier choices carry over.

export type Theme = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

export function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Storage blocked: follow the system.
  }
  return 'system';
}

// Without this, elements with a colour transition fade to the new theme
// while everything else switches at once.
function withoutTransitions(change: () => void) {
  const style = document.createElement('style');
  style.textContent = '*,*::before,*::after{transition:none!important}';
  document.head.append(style);
  change();
  // Reading a computed style makes the browser apply the change now, while
  // transitions are still off.
  void getComputedStyle(document.body).color;
  style.remove();
}

export function applyTheme(theme: Theme = readTheme()) {
  const dark =
    theme === 'dark' || (theme === 'system' && matchMedia(DARK_QUERY).matches);
  const root = document.documentElement;
  if (root.classList.contains('dark') === dark) return;
  withoutTransitions(() => root.classList.toggle('dark', dark));
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the choice still applies to this page.
  }
  applyTheme(theme);
}

/**
 * Keeps the page in step with the system setting and with a choice made in
 * another tab. Returns a function that stops watching.
 */
export function watchTheme() {
  const media = matchMedia(DARK_QUERY);
  const onSystemChange = () => applyTheme();
  const onStorage = (event: StorageEvent) => {
    // key is null when all storage was cleared.
    if (event.key === STORAGE_KEY || event.key === null) applyTheme();
  };
  media.addEventListener('change', onSystemChange);
  window.addEventListener('storage', onStorage);
  return () => {
    media.removeEventListener('change', onSystemChange);
    window.removeEventListener('storage', onStorage);
  };
}

/**
 * Runs in <head> before the first paint, so a dark page never flashes light.
 * It must make the same decision as applyTheme().
 */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t==="dark"||(t!=="light"&&matchMedia("${DARK_QUERY}").matches))document.documentElement.classList.add("dark")})()`;
