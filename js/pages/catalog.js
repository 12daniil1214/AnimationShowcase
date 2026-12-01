/* Страница «Каталог игр»: вывод карточек игр из массива games. */
import { games } from '../data/games.js';
import { renderGameCard } from '../components/cards.js';

const container = document.getElementById('game-container');
if (container) {
  container.innerHTML = games.map(renderGameCard).join('');
}
