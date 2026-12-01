/* Компонент переключения светлой и тёмной темы. */
const STORAGE_KEY = 'animation-showcase-theme';

export function initTheme() {
  const button = document.querySelector('.c-theme-toggle');
  if (!button) return;

  const icon = button.querySelector('.c-theme-toggle__icon');
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const initialTheme = savedTheme === 'light' ? 'light' : 'dark';

  applyTheme(initialTheme);

  button.addEventListener('click', () => {
    const currentTheme = document.body.dataset.theme;
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

    applyTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
  });

  function applyTheme(theme) {
    document.body.dataset.theme = theme;

    const isDark = theme === 'dark';
    icon.textContent = isDark ? '☀️' : '🌙';

    const label = isDark
      ? 'Включить светлую тему'
      : 'Включить тёмную тему';

    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  }
}
