/* Страница «Галерея игры»: отбор анимаций, фильтры по категориям и поиск. */
import { games } from '../data/games.js';
import { animations } from '../data/animations.js';
import { getParam } from '../utils/params.js';
import { renderAnimationCard } from '../components/cards.js';

const ACTIVE_CLASS = 'c-filters__btn--active';

const game = games.find(item => item.id === getParam('game')) || games[0];
const items = animations.filter(item => item.gameId === game.id);

const container = document.getElementById('gallery-container');
const empty = document.getElementById('empty-state');
const search = document.getElementById('search-input');
const filters = document.getElementById('filter-tags');

let category = 'all';

document.getElementById('game-title').textContent = game.name;
document.getElementById('game-description').textContent = game.description;

function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = items.filter(item =>
    (category === 'all' || item.category === category) &&
    item.name.toLowerCase().includes(query));
  container.innerHTML = filtered.map(item => renderAnimationCard(item, game)).join('');
  empty.hidden = filtered.length !== 0;
}

filters.addEventListener('click', event => {
  const button = event.target.closest('.c-filters__btn');
  if (!button) return;
  filters.querySelectorAll('.c-filters__btn').forEach(item => item.classList.remove(ACTIVE_CLASS));
  button.classList.add(ACTIVE_CLASS);
  category = button.dataset.filter;
  render();
});

search.addEventListener('input', render);
render();
