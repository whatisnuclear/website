// Loaded synchronously in <head> so the theme is applied before the first
// paint; waiting for DOMContentLoaded made dark mode flash white on every load.
(() => {
  const getPreferredTheme = () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  const getSavedTheme = () => {
    try {
      return localStorage.getItem('colorMode');
    } catch {
      return null;
    }
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    const colorModeSwitch = document.getElementById('colorModeSwitch');
    if (colorModeSwitch) {
      colorModeSwitch.checked = theme === 'dark';
    }
  };

  const setTheme = (theme) => {
    applyTheme(theme);
    try {
      localStorage.setItem('colorMode', theme);
    } catch {
      // storage unavailable; the theme still applies for this page
    }
  };

  // Apply right away, before the body renders.
  applyTheme(getSavedTheme() || getPreferredTheme());

  document.addEventListener('DOMContentLoaded', () => {
    // Sync the switch now that it exists.
    applyTheme(document.documentElement.getAttribute('data-bs-theme'));

    const colorModeSwitch = document.getElementById('colorModeSwitch');
    if (colorModeSwitch) {
      colorModeSwitch.addEventListener('change', (event) => {
        setTheme(event.target.checked ? 'dark' : 'light');
      });
    }
  });

  // Follow system changes for users who haven't picked a theme themselves.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!getSavedTheme()) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
})();
