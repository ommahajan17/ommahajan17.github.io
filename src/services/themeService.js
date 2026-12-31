const STORAGE_KEY = 'om-portfolio-theme';
const VALID_THEMES = new Set(['light', 'warm']);

export const ThemeService = {
  getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // Only bright executive palettes are supported; legacy "dark" values upgrade cleanly to "light".
      if (VALID_THEMES.has(saved)) return saved;
    } catch {
      // Storage may be unavailable in strict browser contexts.
    }
    return 'light';
  },
  apply(theme) {
    const safeTheme = VALID_THEMES.has(theme) ? theme : 'light';
    document.documentElement.dataset.theme = safeTheme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', safeTheme === 'warm' ? '#faf7f2' : '#f8fafc');
    try {
      localStorage.setItem(STORAGE_KEY, safeTheme);
    } catch {
      // Theme still applies for the active session without persistent storage.
    }
    return safeTheme;
  }
};
