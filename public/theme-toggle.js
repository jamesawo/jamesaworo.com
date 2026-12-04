const themeButton = document.querySelector('[data-theme-toggle]');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themes = ['system', 'light', 'dark'];

const applyTheme = (theme) => {
  const dark = theme === 'dark' || (theme === 'system' && systemTheme.matches);

  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.toggle('dark', dark);

  if (!themeButton) return;

  const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
  const label = theme[0].toUpperCase() + theme.slice(1);
  themeButton.setAttribute('aria-label', `Theme: ${label}. Switch to ${nextTheme} theme`);
  themeButton.setAttribute('title', `Theme: ${label}`);
};

themeButton?.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme || 'system';
  const nextTheme = themes[(themes.indexOf(currentTheme) + 1) % themes.length];

  if (nextTheme === 'system') {
    localStorage.removeItem('theme');
  } else {
    localStorage.setItem('theme', nextTheme);
  }

  applyTheme(nextTheme);
});

systemTheme.addEventListener('change', () => {
  if (document.documentElement.dataset.theme === 'system') {
    applyTheme('system');
  }
});

applyTheme(document.documentElement.dataset.theme || 'system');
