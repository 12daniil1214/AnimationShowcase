AnimationShowcase — структура проекта

Страницы:
1. index.html            — главная;
2. catalog.html          — каталог игр;
3. game-gallery.html     — галерея выбранной игры;
4. animation-detail.html — просмотр анимации и её характеристик;
5. about.html            — информация о проекте.

Стили (ITCSS), точка входа css/main.css:
  css/1-settings/    переменные (:root)
  css/2-generic/     сброс стилей
  css/3-elements/    стили HTML-элементов без классов
  css/4-objects/     структурные шаблоны (префикс o-)
  css/5-components/  компоненты интерфейса (префикс c-), имена по БЭМ:
                     блок c-card, элемент c-card__title, модификатор c-card--game
  css/6-utilities/   вспомогательные классы (префикс u-)

Скрипты (ES-модули, <script type="module">):
  js/main.js              общая точка входа (мобильное меню)
  js/pages/*.js           скрипты страниц (каталог, галерея, анимация)
  js/components/*.js      повторно используемые компоненты (меню, карточки)
  js/data/*.js            данные: games.js, animations.js
  js/utils/*.js           утилиты (чтение параметров URL, экранирование)