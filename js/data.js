/* BWR008 — каталог. Пропорція кольорів: 50% чорний (10), 30% білий (6), 20% червоний (4). */
window.BWR = window.BWR || {};

BWR.colors = {
  black: { name: 'Чорний', hex: '#111111' },
  white: { name: 'Білий', hex: '#f6f6f3' },
  red:   { name: 'Червоний', hex: '#d7141a' }
};

BWR.categories = {
  tee: 'Футболки',
  longsleeve: 'Лонгсліви',
  hoodie: 'Худі',
  bomber: 'Верхній одяг',
  pants: 'Штани',
  cap: 'Кепки',
  tote: 'Сумки'
};

BWR.capsules = [
  {
    id: 'midnight',
    code: '01',
    name: 'MIDNIGHT',
    title: 'Щоденна база',
    theme: 'black',
    text: 'Базовий гардероб, з якого все починається. Щільна бавовна, чисті силуети, жодного зайвого шва. Речі, які носиш щодня й не думаєш про них.',
    season: 'Всесезонна'
  },
  {
    id: 'concrete',
    code: '02',
    name: 'CONCRETE',
    title: 'Місто',
    theme: 'white',
    text: 'Капсула для міського ритму. Оверсайз-худі, бомбер і карго, натхненні бетоном, графікою вулиць та нічними маршрутами.',
    season: 'Осінь / Зима'
  },
  {
    id: 'signal',
    code: '03',
    name: 'SIGNAL',
    title: 'Лімітована серія',
    theme: 'red',
    text: 'Червоний як сигнал. Обмежений тираж, нумеровані бирки й акцентні речі для тих, хто не губиться в натовпі.',
    season: 'Limited'
  }
];

BWR.products = [
  // ── 01 MIDNIGHT ─────────────────────────────
  { id: 'm-01', capsule: 'midnight', type: 'tee',        color: 'black', name: 'Base Tee',          price: 1290, badge: 'Bestseller' },
  { id: 'm-02', capsule: 'midnight', type: 'hoodie',     color: 'black', name: 'Night Hoodie',      price: 2790, badge: 'Bestseller' },
  { id: 'm-03', capsule: 'midnight', type: 'pants',      color: 'black', name: 'Cargo 008',         price: 2490 },
  { id: 'm-04', capsule: 'midnight', type: 'longsleeve', color: 'black', name: 'Core Longsleeve',   price: 1590 },
  { id: 'm-05', capsule: 'midnight', type: 'tee',        color: 'white', name: 'Base Tee',          price: 1290, badge: 'Bestseller' },
  { id: 'm-06', capsule: 'midnight', type: 'longsleeve', color: 'white', name: 'Core Longsleeve',   price: 1590 },
  { id: 'm-07', capsule: 'midnight', type: 'cap',        color: 'red',   name: 'Signal Cap',        price: 890 },

  // ── 02 CONCRETE ─────────────────────────────
  { id: 'c-01', capsule: 'concrete', type: 'bomber',     color: 'black', name: 'Concrete Bomber',   price: 4290, badge: 'Новинка' },
  { id: 'c-02', capsule: 'concrete', type: 'hoodie',     color: 'black', name: 'Oversize Hoodie',   price: 2990 },
  { id: 'c-03', capsule: 'concrete', type: 'tote',       color: 'black', name: 'City Tote',         price: 790 },
  { id: 'c-04', capsule: 'concrete', type: 'hoodie',     color: 'white', name: 'Oversize Hoodie',   price: 2990, badge: 'Новинка' },
  { id: 'c-05', capsule: 'concrete', type: 'pants',      color: 'white', name: 'Wide Pants',        price: 2490 },
  { id: 'c-06', capsule: 'concrete', type: 'tee',        color: 'red',   name: 'Heavy Tee',         price: 1390 },

  // ── 03 SIGNAL ───────────────────────────────
  { id: 's-01', capsule: 'signal',   type: 'bomber',     color: 'red',   name: 'Signal Bomber',     price: 4590, badge: 'Limited' },
  { id: 's-02', capsule: 'signal',   type: 'hoodie',     color: 'red',   name: 'Signal Hoodie',     price: 3190, badge: 'Limited' },
  { id: 's-03', capsule: 'signal',   type: 'tee',        color: 'black', name: 'Graphic Tee 008',   price: 1490 },
  { id: 's-04', capsule: 'signal',   type: 'cap',        color: 'black', name: 'Logo Cap',          price: 890 },
  { id: 's-05', capsule: 'signal',   type: 'tote',       color: 'white', name: 'Signal Tote',       price: 790 },
  { id: 's-06', capsule: 'signal',   type: 'bomber',     color: 'white', name: 'Ghost Bomber',      price: 4590, badge: 'Limited' },
  { id: 's-07', capsule: 'signal',   type: 'pants',      color: 'black', name: 'Track Pants',       price: 2590 }
];

BWR.typeInfo = {
  tee:        { sizes: ['XS','S','M','L','XL','XXL'], fabric: '100% бавовна, 240 г/м²', fit: 'Прямий крій, злегка подовжений' },
  longsleeve: { sizes: ['XS','S','M','L','XL','XXL'], fabric: '100% бавовна, 220 г/м²', fit: 'Регулярний крій' },
  hoodie:     { sizes: ['XS','S','M','L','XL','XXL'], fabric: '80% бавовна, 20% поліестер, футер з начосом 420 г/м²', fit: 'Оверсайз, занижена лінія плеча' },
  bomber:     { sizes: ['S','M','L','XL','XXL'],      fabric: 'Нейлон з водовідштовхувальним покриттям, утеплювач 120 г/м²', fit: 'Вільний крій, трикотажні манжети' },
  pants:      { sizes: ['XS','S','M','L','XL','XXL'], fabric: '98% бавовна, 2% еластан, твіл', fit: 'Вільний крій, регульований пояс' },
  cap:        { sizes: ['ONE SIZE'],                   fabric: '100% бавовна, твіл', fit: 'Регульований ремінець' },
  tote:       { sizes: ['ONE SIZE'],                   fabric: 'Щільний канвас 340 г/м²', fit: '40 × 42 см, внутрішня кишеня' }
};

BWR.descriptions = {
  tee: 'Щільна футболка, яка тримає форму після десятків прань. Мінімальна вишивка логотипа на грудях і фірмова бирка 008.',
  longsleeve: 'Лонгслів із довгим рукавом і рубчастими манжетами. Окремий шар або основа під худі чи бомбер.',
  hoodie: 'Худі з глибоким капюшоном на подвійній тканині та кишенею-кенгуру. Тепло, вільно, без зайвих деталей.',
  bomber: 'Бомбер на блискавці YKK з утепленням. Трикотажні комір, манжети й низ, внутрішня кишеня для телефону.',
  pants: 'Штани вільного крою з об’ємними кишенями й регульованим поясом. Підходять і для міста, і для подорожей.',
  cap: 'Шестиклинкова кепка з вишитим логотипом BWR008 та металевою пряжкою на ремінці.',
  tote: 'Шопер зі щільного канвасу, що вміщує ноутбук до 15″. Посилені ручки й внутрішня кишеня на блискавці.'
};
