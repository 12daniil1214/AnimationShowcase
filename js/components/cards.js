/* Компоненты: шаблоны карточек игры и анимации (разметка по БЭМ). */
import { escapeHtml } from '../utils/escape.js';

export function renderGameCard(game) {
  const href = `game-gallery.html?game=${encodeURIComponent(game.id)}`;
  return `
    <a class="c-card c-card--game" href="${href}">
      <div class="c-card__visual"><img class="c-card__img" src="${escapeHtml(game.image)}" alt="${escapeHtml(game.name)}" loading="lazy"></div>
      <div class="c-card__body">
        <h2 class="c-card__title">${escapeHtml(game.name)}</h2>
        <p class="c-card__text">${escapeHtml(game.description)}</p>
        <span class="c-tag">Смотреть анимации →</span>
      </div>
    </a>`;
}

export function renderAnimationCard(animation, game) {
  const href = `animation-detail.html?id=${animation.id}&game=${encodeURIComponent(game.id)}`;
  return `
    <a class="c-card" href="${href}">
      <div class="c-card__visual"><img class="c-card__img" src="${escapeHtml(animation.img)}" alt="${escapeHtml(animation.name)}" loading="lazy"></div>
      <div class="c-card__body">
        <h2 class="c-card__title">${escapeHtml(animation.name)}</h2>
        <p class="c-card__text">${escapeHtml(animation.description)}</p>
        <span class="c-tag">${escapeHtml(animation.categoryLabel)}</span>
      </div>
    </a>`;
}
