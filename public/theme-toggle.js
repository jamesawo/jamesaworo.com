const themeButton = document.querySelector('[data-theme-toggle]');

const updateThemeLabel = () => {
  if (!themeButton) return;

  const dark = document.documentElement.classList.contains('dark');
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
};

themeButton?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  updateThemeLabel();
});

updateThemeLabel();
