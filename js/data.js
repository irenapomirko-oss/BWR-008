/* BWR008 — каталог. Пропорція кольорів: 50% чорний (10), 30% білий (6), 20% червоний (4). */
window.BWR = window.BWR || {};

BWR.colors = {
  black: { name: 'Onyx', ua: 'Чорний' },
  white: { name: 'Chalk', ua: 'Крейдяний' },
  red:   { name: 'Bordeaux', ua: 'Бордо' }
};

BWR.categories = {
  coat: 'Пальта',
  knit: 'Трикотаж',
  shirt: 'Сорочки',
  tee: 'Футболки',
  hoodie: 'Худі',
  trousers: 'Штани',
  bag: 'Сумки'
};

BWR.capsules = [
  {
    id: 'nocturne',
    order: 'Перша капсула',
    name: 'Nocturne',
    theme: 'black',
    text: 'Гардероб, з якого все починається. Чорна вовна, кашемір і поплін у силуетах, що не залежать від сезону.',
    season: 'Постійна колекція'
  },
  {
    id: 'atelier',
    order: 'Друга капсула',
    name: 'Atelier',
    theme: 'white',
    text: 'Речі, які ми шиємо поштучно. Шовк, кашемір і шкіра, відібрані в майстерні, і жодної деталі, яку можна прибрати.',
    season: 'Осінь–зима 2026'
  },
  {
    id: 'bordeaux',
    order: 'Третя капсула',
    name: 'Bordeaux',
    theme: 'red',
    text: 'Колір витриманого вина. Обмежений тираж із номером на внутрішній бирці, без повторного пошиття.',
    season: 'Обмежений тираж'
  }
];

BWR.products = [
  // ── Nocturne ───────────────────────────────
  { id: 'n-01', capsule: 'nocturne', type: 'coat',     color: 'black', name: 'Пальто Nocturne',        material: 'Вовна й кашемір', price: 38900 },
  { id: 'n-02', capsule: 'nocturne', type: 'knit',     color: 'black', name: 'Светр Nocturne',         material: 'Кашемір у дві нитки', price: 16400 },
  { id: 'n-03', capsule: 'nocturne', type: 'trousers', color: 'black', name: 'Штани зі складками',     material: 'Вовняний габардин', price: 12800 },
  { id: 'n-04', capsule: 'nocturne', type: 'tee',      color: 'black', name: 'Футболка Nocturne',      material: 'Мерсеризована бавовна', price: 4900 },
  { id: 'n-05', capsule: 'nocturne', type: 'shirt',    color: 'white', name: 'Сорочка з попліну',     material: 'Бавовняний поплін', price: 8900 },
  { id: 'n-06', capsule: 'nocturne', type: 'tee',      color: 'white', name: 'Футболка Nocturne',      material: 'Мерсеризована бавовна', price: 4900 },
  { id: 'n-07', capsule: 'nocturne', type: 'knit',     color: 'red',   name: 'Светр Nocturne',         material: 'Кашемір у дві нитки', price: 16400 },

  // ── Atelier ────────────────────────────────
  { id: 'a-01', capsule: 'atelier',  type: 'shirt',    color: 'black', name: 'Шовкова сорочка',        material: 'Шовк-шармез', price: 13600 },
  { id: 'a-02', capsule: 'atelier',  type: 'hoodie',   color: 'black', name: 'Худі Atelier',           material: 'Кашемір', price: 18900 },
  { id: 'a-03', capsule: 'atelier',  type: 'bag',      color: 'black', name: 'Тоут Atelier',           material: 'Теляча шкіра', price: 24500 },
  { id: 'a-04', capsule: 'atelier',  type: 'knit',     color: 'white', name: 'Светр Atelier',          material: 'Кашемір у дві нитки', price: 16400 },
  { id: 'a-05', capsule: 'atelier',  type: 'trousers', color: 'white', name: 'Штани з вовни',          material: 'Тропікал-вовна', price: 12800 },
  { id: 'a-06', capsule: 'atelier',  type: 'shirt',    color: 'red',   name: 'Шовкова сорочка',        material: 'Шовк-шармез', price: 13600 },

  // ── Bordeaux ───────────────────────────────
  { id: 'b-01', capsule: 'bordeaux', type: 'coat',     color: 'red',   name: 'Пальто Bordeaux',        material: 'Подвійний кашемір', price: 41500, limited: true },
  { id: 'b-02', capsule: 'bordeaux', type: 'bag',      color: 'red',   name: 'Тоут Bordeaux',          material: 'Теляча шкіра', price: 24500, limited: true },
  { id: 'b-03', capsule: 'bordeaux', type: 'knit',     color: 'black', name: 'Гольф Bordeaux',         material: 'Кашемір і шовк', price: 17200 },
  { id: 'b-04', capsule: 'bordeaux', type: 'trousers', color: 'black', name: 'Штани прямого крою',     material: 'Вовняний креп', price: 13400 },
  { id: 'b-05', capsule: 'bordeaux', type: 'tee',      color: 'black', name: 'Футболка Bordeaux',      material: 'Шовковий джерсі', price: 5200 },
  { id: 'b-06', capsule: 'bordeaux', type: 'shirt',    color: 'white', name: 'Сорочка Bordeaux',       material: 'Бавовна й шовк', price: 9400 },
  { id: 'b-07', capsule: 'bordeaux', type: 'coat',     color: 'white', name: 'Пальто Bordeaux',        material: 'Подвійний кашемір', price: 39900, limited: true }
];

BWR.typeInfo = {
  coat:     { sizes: ['XS','S','M','L','XL'],     fabric: '90% вовна, 10% кашемір. Підкладка з купро', fit: 'Подовжений силует нижче коліна, приховані ґудзики' },
  knit:     { sizes: ['XS','S','M','L','XL'],     fabric: '100% кашемір у дві нитки, 12-й клас в’язання', fit: 'Вільна посадка, рубчасті манжети' },
  shirt:    { sizes: ['XS','S','M','L','XL'],     fabric: 'Натуральне волокно, перламутрові ґудзики', fit: 'Прямий крій, м’який комір' },
  tee:      { sizes: ['XS','S','M','L','XL'],     fabric: 'Бавовна з довгим волокном, 210 г/м²', fit: 'Прямий крій, щільний комір' },
  hoodie:   { sizes: ['XS','S','M','L','XL'],     fabric: '100% кашемір, подвійний капюшон', fit: 'Вільна посадка' },
  trousers: { sizes: ['XS','S','M','L','XL'],     fabric: 'Вовна, бічні кишені, підкладка до коліна', fit: 'Висока посадка, дві складки' },
  bag:      { sizes: ['Один розмір'],              fabric: 'Теляча шкіра рослинного дублення, латунна фурнітура', fit: '38 × 32 × 14 см, вміщує ноутбук 14″' }
};

BWR.descriptions = {
  coat: 'Пальто, яке шиють за сорок годин. Ручне підшиття бортів, приховані ґудзики й підкладка, що дихає. Річ, яка служитиме десятиліттями.',
  knit: 'Кашемір у дві нитки, щільний і легкий водночас. Шви з’єднані вручну, тому светр зберігає форму після багатьох років носіння.',
  shirt: 'Сорочка з м’яким коміром без проклейки й перламутровими ґудзиками. Носиться під пальто або сама по собі.',
  tee: 'Футболка з бавовни з довгим волокном із легким природним блиском. Щільний комір не розтягується після прання.',
  hoodie: 'Худі з чистого кашеміру з подвійним капюшоном. Спортивний силует у матеріалі, який зазвичай бережуть для светрів.',
  trousers: 'Штани з високою посадкою й двома складками, які тримають стрілку. Внутрішній пояс із бавовняного саржа.',
  bag: 'Тоут без логотипа з однієї цілої шкури. Краї пофарбовані вручну, а латунна фурнітура з часом береться патиною.'
};
