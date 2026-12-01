/* Страница «Анимация»: заполнение описания и таблицы характеристик. */
import { games } from '../data/games.js';
import { animations } from '../data/animations.js';
import { getParam } from '../utils/params.js';

const id = Number(getParam('id')) || 1;
const animation = animations.find(item => item.id === id) || animations[0];
const game = games.find(item => item.id === animation.gameId);

const image = document.getElementById('detail-img');
image.src = animation.img;
image.alt = animation.name;

document.getElementById('detail-title').textContent = animation.name;
document.getElementById('detail-desc').textContent = animation.description;
document.getElementById('spec-game').textContent = game ? game.name : '—';
document.getElementById('spec-category').textContent = animation.categoryLabel;
document.getElementById('spec-fps').textContent = animation.fps;
document.getElementById('spec-frames').textContent = animation.frames;

const back = document.getElementById('detail-back');
back.href = `game-gallery.html?game=${encodeURIComponent(animation.gameId)}`;
back.textContent = '← Назад к анимациям игры';
