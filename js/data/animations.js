/*
 * Данные: список анимаций персонажей.
 * Связь с играми — по полю gameId (совпадает с id игры в games.js).
 * Файлы анимаций находятся в папке img.
 */
export const animations = [
  {
    id: 1, gameId: 'HK',
    name: 'Навозный защитник', category: 'idle', categoryLabel: 'Стойка',
    description: 'Стойка / Пауза в бою',
    img: 'img/Dung_Defender_Idle.gif', fps: 24, frames: 8
  },
  {
    id: 2, gameId: 'HK',
    name: 'Навозный защитник', category: 'jump', categoryLabel: 'Прыжки',
    description: 'Прыжок в землю',
    img: 'img/Dung_Defender_Dive.gif', fps: 30, frames: 12
  },
  {
    id: 3, gameId: 'HK',
    name: 'Аспид', category: 'idle', categoryLabel: 'Стойка',
    description: 'Зависание в воздухе',
    img: 'img/Aspid_Hunter.gif', fps: 24, frames: 10
  },
  {
    id: 4, gameId: 'HK',
    name: 'Падший брат', category: 'magic', categoryLabel: 'Магия',
    description: 'Атака магией',
    img: 'img/hollow-knight-broken-vessel.gif', fps: 24, frames: 8
  },
  {
    id: 5, gameId: 'HK',
    name: 'Хорнет', category: 'idle', categoryLabel: 'Стойка',
    description: 'Сидит и отдыхает на скамейке',
    img: 'img/Hornet_Sitting.gif', fps: 22, frames: 14
  },
  {
    id: 6, gameId: 'HK',
    name: 'Хорнет', category: 'run', categoryLabel: 'Бег',
    description: 'Бежит на месте',
    img: 'img/hornet-hornet-hollow-knight.gif', fps: 24, frames: 16
  },
  {
    id: 7, gameId: 'HK',
    name: 'Хорнет', category: 'jump', categoryLabel: 'Прыжки',
    description: 'Прыгает и улетает на паутине',
    img: 'img/Hornet_leave.gif', fps: 30, frames: 18
  },
  {
    id: 8, gameId: 'HK',
    name: 'Квиррел', category: 'idle', categoryLabel: 'Стойка',
    description: 'Задумался',
    img: 'img/hollow-knight-quirrle.gif', fps: 28, frames: 10
  },
  {
    id: 9, gameId: 'HK',
    name: 'Последний рогач', category: 'idle', categoryLabel: 'Стойка',
    description: 'Задумался',
    img: 'img/hollow-knight_sleep.gif', fps: 26, frames: 14
  },
  {
    id: 10, gameId: 'HK',
    name: 'Мистер Гриб', category: 'idle', categoryLabel: 'Стойка',
    description: 'Стандартная поза',
    img: 'img/hollow-knight-mr-mushroom3.gif', fps: 24, frames: 8
  },
  {
    id: 11, gameId: 'HK',
    name: 'Мистер Гриб', category: 'idle', categoryLabel: 'Стойка',
    description: 'Реакция на взаимодействие',
    img: 'img/hollow-knight-mr-mushroom.gif', fps: 24, frames: 10
  },
  {
    id: 12, gameId: 'HK',
    name: 'Мистер Гриб', category: 'magic', categoryLabel: 'Магия',
    description: 'Исчезновение',
    img: 'img/hollow-knight-mr-mushroom2.gif', fps: 28, frames: 12
  },
  {
    id: 13, gameId: 'HK',
    name: 'Мистер Гриб', category: 'run', categoryLabel: 'Бег',
    description: 'Быстро улетает далеко вверх',
    img: 'img/hollow-knight-mr-mushroom4.gif', fps: 22, frames: 6
  },
  {
    id: 14, gameId: 'HK',
    name: 'Рыцарь', category: 'attack', categoryLabel: 'Атака',
    description: 'Призыв к поединку',
    img: 'img/hollow-knight-fight-me.gif', fps: 24, frames: 6
  },
  {
    id: 15, gameId: 'HK',
    name: 'Рыцарь', category: 'run', categoryLabel: 'Бег',
    description: 'Быстрый шаг',
    img: 'img/Knight_sprint.gif', fps: 26, frames: 8
  },
  {
    id: 16, gameId: 'HK',
    name: 'Рыцарь', category: 'run', categoryLabel: 'Бег',
    description: 'Быстрый шаг с фонариком',
    img: 'img/Knight_sprint_lantern.gif', fps: 26, frames: 8
  },
    {
    id: 17, gameId: 'HK',
    name: 'Рыцарь', category: 'idle', categoryLabel: 'Стойка',
    description: 'Подъём после поражения',
    img: 'img/Knight_stand-up.gif', fps: 30, frames: 16
  },
  {
    id: 18, gameId: 'HK',
    name: 'Воинственная оболочка', category: 'run', categoryLabel: 'Бег',
    description: 'Блуждание по коридорам',
    img: 'img/Husk_Warrior.gif', fps: 29, frames: 12
  },
  {
    id: 19, gameId: 'HK',
    name: 'Мариса', category: 'idle', categoryLabel: 'Стойка',
    description: 'Зависание в воздухе',
    img: 'img/Marissa_Idle.gif', fps: 26, frames: 8
  },
  {
    id: 20, gameId: 'HK',
    name: 'Детёныш колокольного зверя', category: 'jump', categoryLabel: 'Прыжки',
    description: 'Маленький прыжок',
    img: 'img/small_animal.gif', fps: 20, frames: 8
  },
  {
    id: 21, gameId: 'HK',
    name: 'Амулет', category: 'magic', categoryLabel: 'Магия',
    description: 'Восстановление амулета',
    img: 'img/Kingsoul_forming.gif', fps: 24, frames: 7
  },
  {
    id: 22, gameId: 'HK',
    name: 'Жрун', category: 'attack', categoryLabel: 'Атака',
    description: 'Резкое появление из земли',
    img: 'img/Goam.gif', fps: 22, frames: 15
  },


  {
    id: 23, gameId: 'Isaac',
    name: 'Уголёк', category: 'idle', categoryLabel: 'Стойка',
    description: 'Просто стоит и горит',
    img: 'img/coal_boy.gif', fps: 26, frames: 4
  },
  {
    id: 24, gameId: 'Isaac',
    name: 'Малютка сумашествие', category: 'idle', categoryLabel: 'Стойка',
    description: 'Завис в воздухе и крутится',
    img: 'img/Delirium_boss.gif', fps: 26, frames: 10
  },
  {
    id: 25, gameId: 'Isaac',
    name: 'Gameboy', category: 'attack', categoryLabel: 'Атака',
    description: 'Широко открывает рот и кусает',
    img: 'img/Gamekid.gif', fps: 30, frames: 12
  },
  {
    id: 26, gameId: 'Isaac',
    name: 'Eden', category: 'magic', categoryLabel: 'Магия',
    description: 'Возрождение',
    img: 'img/Edens_Hair.gif', fps: 26, frames: 8
  },
  {
    id: 27, gameId: 'Isaac',
    name: 'Злой близнец', category: 'idle', categoryLabel: 'Стойка',
    description: 'Полёт',
    img: 'img/Evil_Twin.gif', fps: 22, frames: 6
  },
  {
    id: 28, gameId: 'Isaac',
    name: 'Белая муха', category: 'idle', categoryLabel: 'Стойка',
    description: 'Полёт',
    img: 'img/Fly.gif', fps: 25, frames: 2
  },
  {
    id: 29, gameId: 'Isaac',
    name: 'Сердце', category: 'magic', categoryLabel: 'Магия',
    description: 'Восстановление здоровья',
    img: 'img/Heart.gif', fps: 26, frames: 6
  },
  {
    id: 30, gameId: 'Isaac',
    name: 'Грустный лук', category: 'attack', categoryLabel: 'Атака',
    description: 'Повышение скорострельности',
    img: 'img/sad_onion.gif', fps: 24, frames: 4
  },
  {
    id: 31, gameId: 'Isaac',
    name: 'Потерянная душа', category: 'magic', categoryLabel: 'Магия',
    description: 'Анимация смерти',
    img: 'img/Lost_Isaac.gif', fps: 21, frames: 5
  },
  {
    id: 32, gameId: 'Isaac',
    name: 'Синий светильник', category: 'magic', categoryLabel: 'Магия',
    description: 'Голубой огонь',
    img: 'img/Menorah.gif', fps: 25, frames: 8
  },




  {
    id: 33, gameId: 'DEL',
    name: 'Топ-шеф', category: 'jump', categoryLabel: 'Прыжки',
    description: 'Кручение/танец на месте',
    img: 'img/Top_Chef.gif', fps: 28, frames: 6
  },
  {
    id: 34, gameId: 'DEL',
    name: 'Король', category: 'idle', categoryLabel: 'Стойка',
    description: 'Боевая стойка',
    img: 'img/King.gif', fps: 29, frames: 5
  },
  {
    id: 35, gameId: 'DEL',
    name: 'Тенна', category: 'idle', categoryLabel: 'Стойка',
    description: 'Весёлый танец',
    img: 'img/Tenna.gif', fps: 30, frames: 32
  },
  {
    id: 36, gameId: 'DEL',
    name: 'Рокочущий рыцарь', category: 'attack', categoryLabel: 'Атака',
    description: 'Переход в новую фазу',
    img: 'img/Roaring_Knight.gif', fps: 30, frames: 16
  },
  {
    id: 37, gameId: 'DEL',
    name: 'Джевил', category: 'attack', categoryLabel: 'Атака',
    description: 'Сумашествие',
    img: 'img/Jevil.gif', fps: 30, frames: 10
  },
  {
    id: 38, gameId: 'DEL',
    name: 'Фоммт', category: 'idle', categoryLabel: 'Стойка',
    description: 'Балетный танец',
    img: 'img/DW_NPCs.gif', fps: 22, frames: 7
  },
  {
    id: 39, gameId: 'DEL',
    name: 'Хопшеф', category: 'jump', categoryLabel: 'Прыжки',
    description: 'Весёлые прыжки на месте',
    img: 'img/Hopschef.gif', fps: 30, frames: 14
  },
  {
    id: 40, gameId: 'DEL',
    name: 'Амбью-ланс', category: 'idle', categoryLabel: 'Стойка',
    description: 'Боевая стойка',
    img: 'img/Ambyu-Lance.gif', fps: 30, frames: 12
  },
  {
    id: 41, gameId: 'DEL',
    name: 'Старуокер', category: 'run', categoryLabel: 'Бег',
    description: 'Полёт',
    img: 'img/Starwalker.gif', fps: 28, frames: 14
  },
  {
    id: 42, gameId: 'DEL',
    name: 'Винглейд', category: 'magic', categoryLabel: 'Магия',
    description: 'Всевидящее око',
    img: 'img/Winglade.gif', fps: 27, frames: 12
  },
  {
    id: 43, gameId: 'DEL',
    name: 'Мисс Миззл', category: 'idle', categoryLabel: 'Стойка',
    description: 'Боевая стойка',
    img: 'img/Miss Mizzle.gif', fps: 22, frames: 7
  },
  {
    id: 44, gameId: 'DEL',
    name: 'Розовая и Призрак Розовой', category: 'idle', categoryLabel: 'Стойка',
    description: 'Боевая стойка',
    img: 'img/Pink and Ghost.gif', fps: 26, frames: 9
  },
  {
    id: 45, gameId: 'DEL',
    name: 'Заппер', category: 'jump', categoryLabel: 'Прыжки',
    description: 'Прыгает на месте и не даёт пройти',
    img: 'img/Zapper.gif', fps: 25, frames: 10
  },
  {
    id: 46, gameId: 'DEL',
    name: 'Лансер', category: 'run', categoryLabel: 'Бег',
    description: 'Быстрое передвижение по карте',
    img: 'img/Lancer.gif', fps: 30, frames: 8
  },
  {
    id: 47, gameId: 'DEL',
    name: 'Миззл', category: 'magic', categoryLabel: 'Магия',
    description: 'Божественное пение',
    img: 'img/Mizzle.gif', fps: 20, frames: 4
  },
  {
    id: 48, gameId: 'DEL',
    name: 'Веревайр', category: 'magic', categoryLabel: 'Магия',
    description: 'Гипнотизирующая атака',
    img: 'img/Werewire.gif', fps: 26, frames: 12
  },
  {
    id: 49, gameId: 'DEL',
    name: 'Собачка', category: 'run', categoryLabel: 'Бег',
    description: 'Едет на машинке',
    img: 'img/Dog in the car.gif', fps: 30, frames: 2
  }
];
