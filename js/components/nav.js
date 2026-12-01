/* Компонент: мобильное меню (кнопка-«бургер»). */
export function initNav() {
  const burger = document.querySelector('.c-burger');
  const nav = document.querySelector('.c-nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const opened = nav.classList.toggle('c-nav--open');
    burger.classList.toggle('c-burger--open', opened);
    burger.setAttribute('aria-expanded', String(opened));
  });
}
