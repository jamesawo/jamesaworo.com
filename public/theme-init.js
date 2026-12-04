const savedTheme = localStorage.getItem('theme');
const theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'system';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

document.documentElement.dataset.theme = theme;
document.documentElement.classList.toggle(
  'dark',
  theme === 'dark' || (theme === 'system' && prefersDark)
);
