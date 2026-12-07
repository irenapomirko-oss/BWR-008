/* BWR008 — спільна логіка сайту: шапка, підвал, кошик, оформлення, сторінки. */
(function () {
  const B = window.BWR;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const FREE_SHIPPING = 3000;
  const CART_KEY = 'bwr008-cart';

  /* ───────── утиліти ───────── */
  const money = (n) => new Intl.NumberFormat('uk-UA').format(n) + ' ₴';
  const byId = (id) => B.products.find((p) => p.id === id);
  const capsuleOf = (p) => B.capsules.find((c) => c.id === p.capsule);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (p) => B.garmentSVG(p.type, p.color, { label: `${p.name}, ${B.colors[p.color].name.toLowerCase()}` });

  const icons = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 4.2 2.9 11.4c-1.2.5-1.2 1.2 0 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.2-15c.3-1.3-.5-1.9-1.6-1.4ZM9.6 14l8.6-7.7-6.9 8.6-.3 3.4L9.6 14Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2a7.5 7.5 0 0 1-4-1.2v6.3c0 3.5-2.5 5.8-5.7 5.8A5.6 5.6 0 0 1 5.3 15c0-3.4 2.8-6 6.4-5.6v3.3c-1.6-.4-3.1.7-3.1 2.3 0 1.4 1.1 2.4 2.4 2.4 1.5 0 2.4-1 2.4-2.8V3h3.2Z"/></svg>'
  };

  /* ───────── кошик (localStorage) ───────── */
  const cart = {
    items: [],
    load() { try { this.items = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { this.items = []; } this.items = this.items.filter((i) => byId(i.id)); },
    save() { localStorage.setItem(CART_KEY, JSON.stringify(this.items)); renderCart(); },
    add(id, size, qty = 1) {
      const ex = this.items.find((i) => i.id === id && i.size === size);
      if (ex) ex.qty = Math.min(ex.qty + qty, 10); else this.items.push({ id, size, qty });
      this.save();
    },
    set(idx, qty) { if (qty <= 0) this.items.splice(idx, 1); else this.items[idx].qty = Math.min(qty, 10); this.save(); },
    clear() { this.items = []; this.save(); },
    count() { return this.items.reduce((s, i) => s + i.qty, 0); },
    total() { return this.items.reduce((s, i) => s + byId(i.id).price * i.qty, 0); }
  };

  /* ───────── шапка / підвал / оверлеї ───────── */
  const NAV = [
    ['index.html', 'Головна'],
    ['shop.html', 'Магазин'],
    ['collections.html', 'Капсули'],
    ['about.html', 'Про бренд'],
    ['info.html', 'Доставка'],
    ['contacts.html', 'Контакти']
  ];

  function renderChrome() {
    const page = location.pathname.split('/').pop() || 'index.html';
    const navLinks = NAV.map(([href, label]) => `<a href="${href}"${href === page ? ' class="is-active" aria-current="page"' : ''}>${label}</a>`).join('');

    const header = document.createElement('div');
    header.innerHTML = `
      <div class="topbar">Безкоштовна доставка від ${money(FREE_SHIPPING)} · Обмін та повернення 14 днів</div>
      <header class="header">
        <div class="container header__inner">
          <a href="index.html" class="logo" aria-label="BWR008 — на головну">
            <span class="logo__mark" aria-hidden="true"><i></i><i></i><i></i></span>BWR<span class="red">008</span>
          </a>
          <nav class="nav" aria-label="Головне меню">${navLinks}</nav>
          <div class="header__actions">
            <a class="icon-btn" href="shop.html" aria-label="Каталог">${icons.search}</a>
            <button class="icon-btn" data-cart-open aria-label="Кошик">${icons.bag}<span class="cart-count" hidden>0</span></button>
            <button class="icon-btn burger" data-menu aria-label="Меню" aria-expanded="false">${icons.menu}</button>
          </div>
        </div>
      </header>
      <nav class="mobile-nav" aria-label="Мобільне меню">${navLinks}</nav>`;
    document.body.prepend(...header.children);

    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer__grid">
          <div class="footer__about">
            <a href="index.html" class="logo"><span class="logo__mark" aria-hidden="true"><i></i><i></i><i></i></span>BWR<span class="red">008</span></a>
            <p>Black. White. Red. Український бренд одягу капсульними колекціями: три кольори, жодних компромісів.</p>
            <div class="socials">
              <a href="#" aria-label="Instagram">${icons.ig}</a>
              <a href="#" aria-label="Telegram">${icons.tg}</a>
              <a href="#" aria-label="TikTok">${icons.tt}</a>
            </div>
          </div>
          <div>
            <h5>Магазин</h5>
            <ul>
              <li><a href="shop.html">Весь каталог</a></li>
              <li><a href="shop.html?color=black">Чорне</a></li>
              <li><a href="shop.html?color=white">Біле</a></li>
              <li><a href="shop.html?color=red">Червоне</a></li>
            </ul>
          </div>
          <div>
            <h5>Капсули</h5>
            <ul>${B.capsules.map((c) => `<li><a href="collections.html#${c.id}">${c.code} · ${c.name}</a></li>`).join('')}</ul>
          </div>
          <div>
            <h5>Допомога</h5>
            <ul>
              <li><a href="info.html#delivery">Доставка</a></li>
              <li><a href="info.html#payment">Оплата</a></li>
              <li><a href="info.html#returns">Обмін і повернення</a></li>
              <li><a href="info.html#sizes">Таблиця розмірів</a></li>
              <li><a href="info.html#faq">Питання і відповіді</a></li>
              <li><a href="contacts.html">Контакти</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__giant" aria-hidden="true">BWR<span>008</span></div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} BWR008. Усі права захищені.</span>
          <div class="pay-icons" aria-label="Способи оплати"><span>VISA</span><span>MASTERCARD</span><span>APPLE PAY</span><span>GOOGLE PAY</span></div>
        </div>
      </div>`;
    document.body.append(footer);

    const layers = document.createElement('div');
    layers.innerHTML = `
      <div class="overlay" data-overlay></div>
      <aside class="drawer" aria-label="Кошик" aria-hidden="true">
        <div class="drawer__head"><h3>Кошик <span data-cart-n></span></h3><button class="icon-btn" data-close aria-label="Закрити">${icons.close}</button></div>
        <div class="drawer__body" data-cart-body></div>
        <div class="drawer__foot" data-cart-foot></div>
      </aside>
      <div class="modal" data-checkout role="dialog" aria-modal="true" aria-labelledby="co-title">
        <div class="modal__box">
          <div class="modal__head"><h3 id="co-title">Оформлення</h3><button class="icon-btn" data-close aria-label="Закрити">${icons.close}</button></div>
          <div class="modal__body" data-checkout-body></div>
        </div>
      </div>
      <div class="toast" role="status" aria-live="polite"></div>`;
    document.body.append(...layers.children);

    // події
    $('[data-menu]').addEventListener('click', (e) => {
      const nav = $('.mobile-nav');
      const open = nav.classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', open);
      e.currentTarget.innerHTML = open ? icons.close : icons.menu;
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('[data-cart-open]').forEach((b) => b.addEventListener('click', openCart));
    $$('[data-close], [data-overlay]').forEach((b) => b.addEventListener('click', closeAll));
    $('[data-checkout]').addEventListener('click', (e) => { if (e.target.matches('[data-checkout]')) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
  }

  function openCart() {
    $('.drawer').classList.add('is-open');
    $('.drawer').setAttribute('aria-hidden', 'false');
    $('[data-overlay]').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeAll() {
    $('.drawer').classList.remove('is-open');
    $('.drawer').setAttribute('aria-hidden', 'true');
    $('[data-overlay]').classList.remove('is-open');
    $('[data-checkout]').classList.remove('is-open');
    const f = $('.filters'); if (f) f.classList.remove('is-open');
    document.body.style.overflow = $('.mobile-nav').classList.contains('is-open') ? 'hidden' : '';
  }

  let toastTimer;
  function toast(msg) {
    const t = $('.toast');
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2600);
  }

  function renderCart() {
    const n = cart.count();
    const badge = $('.cart-count');
    if (badge) { badge.textContent = n; badge.hidden = n === 0; }
    const body = $('[data-cart-body]');
    if (!body) return;
    $('[data-cart-n]').textContent = n ? `(${n})` : '';

    if (!cart.items.length) {
      body.innerHTML = `<div class="drawer__empty"><h4>Кошик порожній</h4><p>Почніть із бази: чорне, біле, червоне.</p><a class="btn btn--black" href="shop.html">До магазину</a></div>`;
      $('[data-cart-foot]').innerHTML = '';
      return;
    }
    body.innerHTML = cart.items.map((it, i) => {
      const p = byId(it.id);
      return `
        <div class="line">
          <a class="line__img" href="product.html?id=${p.id}">${svg(p)}</a>
          <div>
            <a class="line__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
            <div class="line__meta">${B.colors[p.color].name} · ${it.size}</div>
            <div class="qty" aria-label="Кількість"><button data-q="${i}" data-d="-1" aria-label="Менше">−</button><span>${it.qty}</span><button data-q="${i}" data-d="1" aria-label="Більше">+</button></div>
          </div>
          <div class="line__right"><span class="line__price">${money(p.price * it.qty)}</span><button class="line__remove" data-rm="${i}">Видалити</button></div>
        </div>`;
    }).join('');

    const total = cart.total();
    const left = Math.max(FREE_SHIPPING - total, 0);
    $('[data-cart-foot]').innerHTML = `
      <div class="free-ship">${left ? `До безкоштовної доставки: <b>${money(left)}</b>` : '<b>Доставка безкоштовна ✓</b>'}
        <div class="track"><i style="width:${Math.min(total / FREE_SHIPPING * 100, 100)}%"></i></div></div>
      <div class="drawer__total"><span>Разом</span><span>${money(total)}</span></div>
      <button class="btn btn--red btn--block" data-go-checkout>Оформити замовлення</button>`;

    $$('[data-q]', body).forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.q; cart.set(i, cart.items[i].qty + +b.dataset.d); }));
    $$('[data-rm]', body).forEach((b) => b.addEventListener('click', () => cart.set(+b.dataset.rm, 0)));
    $('[data-go-checkout]').addEventListener('click', openCheckout);
  }

  /* ───────── оформлення замовлення ───────── */
  function openCheckout() {
    const total = cart.total();
    const ship = total >= FREE_SHIPPING ? 0 : 90;
    $('[data-checkout-body]').innerHTML = `
      <div class="summary">
        ${cart.items.map((it) => { const p = byId(it.id); return `<div><span>${esc(p.name)} · ${B.colors[p.color].name.toLowerCase()} · ${it.size} × ${it.qty}</span><span>${money(p.price * it.qty)}</span></div>`; }).join('')}
        <div><span>Доставка</span><span>${ship ? 'від ' + money(ship) : 'безкоштовно'}</span></div>
        <div class="total"><span>До сплати</span><span>${money(total + ship)}</span></div>
      </div>
      <form class="form" data-order novalidate>
        <div class="form__row">
          <div class="field"><label for="o-name">Ім'я та прізвище</label><input id="o-name" name="name" required autocomplete="name"></div>
          <div class="field"><label for="o-phone">Телефон</label><input id="o-phone" name="phone" type="tel" required placeholder="+380" autocomplete="tel" pattern="^\\+?[0-9\\s\\-()]{10,}$"></div>
        </div>
        <div class="field"><label for="o-email">Email</label><input id="o-email" name="email" type="email" required autocomplete="email"></div>
        <div class="form__row">
          <div class="field"><label for="o-city">Місто</label><input id="o-city" name="city" required autocomplete="address-level2"></div>
          <div class="field"><label for="o-ship">Доставка</label>
            <select id="o-ship" name="ship"><option>Нова Пошта: відділення</option><option>Нова Пошта: поштомат</option><option>Нова Пошта: кур'єр</option><option>Укрпошта</option></select></div>
        </div>
        <div class="field"><label for="o-branch">Відділення / адреса</label><input id="o-branch" name="branch" required></div>
        <div class="field"><label for="o-pay">Оплата</label>
          <select id="o-pay" name="pay"><option>Онлайн карткою / Apple Pay / Google Pay</option><option>Накладений платіж</option></select></div>
        <label class="check"><input type="checkbox" required> Погоджуюсь з умовами обміну, повернення та обробки персональних даних</label>
        <button class="btn btn--red btn--block" type="submit">Підтвердити замовлення · ${money(total + ship)}</button>
      </form>`;
    $('.drawer').classList.remove('is-open');
    $('[data-checkout]').classList.add('is-open');
    $('[data-overlay]').classList.add('is-open');

    $('[data-order]').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      if (!f.checkValidity()) { f.reportValidity(); return; }
      // TODO: підключити реальний бекенд / CRM / платіжний сервіс
      const num = 'BWR-' + String(Date.now()).slice(-6);
      cart.clear();
      $('[data-checkout-body]').innerHTML = `
        <div class="success">
          <div class="success__mark">✓</div>
          <h3>Дякуємо!</h3>
          <p>Замовлення <b>${num}</b> прийнято. Менеджер зв'яжеться з вами найближчим часом для підтвердження.</p>
          <button class="btn btn--black" data-close>Продовжити покупки</button>
        </div>`;
      $('[data-checkout-body] [data-close]').addEventListener('click', closeAll);
    });
  }

  /* ───────── картка товару ───────── */
  function productCard(p) {
    const c = capsuleOf(p);
    return `
      <article class="card reveal">
        <a class="card__media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}, ${B.colors[p.color].name.toLowerCase()}">
          ${p.badge ? `<span class="card__badge card__badge--${p.badge}">${p.badge}</span>` : ''}
          ${svg(p)}
        </a>
        <button class="card__quick" data-quick="${p.id}">${B.typeInfo[p.type].sizes.length === 1 ? 'Додати в кошик' : 'Швидкий вибір розміру'}</button>
        <div class="card__body">
          <a class="card__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
          <span class="card__price">${money(p.price)}</span>
          <span class="card__meta"><i class="dot dot--${p.color}"></i>${B.colors[p.color].name} · ${c.code} ${c.name}</span>
        </div>
      </article>`;
  }

  function bindQuick(root = document) {
    $$('[data-quick]', root).forEach((b) => b.addEventListener('click', () => {
      const p = byId(b.dataset.quick);
      const sizes = B.typeInfo[p.type].sizes;
      if (sizes.length === 1) { cart.add(p.id, sizes[0]); toast(`${p.name} додано в кошик`); return; }
      // швидкий вибір: показуємо розміри прямо на кнопці
      b.outerHTML = `<div class="card__quick" style="opacity:1;transform:none;display:grid;grid-template-columns:repeat(${sizes.length},1fr);padding:0">${sizes.map((s) => `<button data-qs="${p.id}|${s}" style="color:inherit;font-weight:700">${s}</button>`).join('')}</div>`;
      $$(`[data-qs^="${p.id}|"]`, root).forEach((sb) => sb.addEventListener('click', () => {
        const [id, size] = sb.dataset.qs.split('|');
        cart.add(id, size); toast(`${p.name} · ${size} додано в кошик`);
      }));
    }));
  }

  function reveal() {
    const els = $$('.reveal:not(.is-in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
  }

  /* ───────── сторінки ───────── */
  const pages = {
    home() {
      // hero-візуал
      const h = $('[data-hero-visual]');
      if (h) h.innerHTML = `<span class="hero__number" aria-hidden="true">008</span>
        <div class="g g--1">${B.garmentSVG('hoodie', 'black')}</div>
        <div class="g g--2">${B.garmentSVG('tee', 'white')}</div>
        <div class="g g--3">${B.garmentSVG('cap', 'red')}</div>`;

      // капсули
      const icon = { midnight: ['hoodie', 'black'], concrete: ['bomber', 'white'], signal: ['bomber', 'red'] };
      const iconOnCard = { midnight: ['hoodie', 'white'], concrete: ['bomber', 'black'], signal: ['hoodie', 'black'] };
      $('[data-capsules]').innerHTML = B.capsules.map((c) => {
        const items = B.products.filter((p) => p.capsule === c.id).length;
        const [t, col] = iconOnCard[c.id] || icon[c.id];
        return `
          <a class="capsule-card capsule-card--${c.theme} reveal" href="collections.html#${c.id}">
            <span class="capsule-card__code" aria-hidden="true">${c.code}</span>
            <span class="eyebrow">Капсула ${c.code} · ${c.season}</span>
            <div class="capsule-card__visual">${B.garmentSVG(t, col)}</div>
            <h3>${c.name}</h3>
            <p>${c.text}</p>
            <div class="meta"><span>${items} речей</span><span class="link-arrow">Дивитись</span></div>
          </a>`;
      }).join('');

      // бестселери / новинки
      const best = ['m-02', 'c-01', 's-01', 'm-05', 'c-04', 'm-01', 's-02', 'm-03'].map(byId);
      $('[data-best]').innerHTML = best.map(productCard).join('');
      bindQuick($('[data-best]'));

      // лукбук
      $('[data-lookbook]').innerHTML = `
        <a class="look look--big look--b reveal" href="product.html?id=c-01">${B.garmentSVG('bomber', 'black')}<span class="look__tag">Concrete Bomber · 02</span></a>
        <a class="look look--w reveal" href="product.html?id=m-05">${B.garmentSVG('tee', 'white')}<span class="look__tag">Base Tee</span></a>
        <a class="look look--r reveal" href="product.html?id=s-02">${B.garmentSVG('hoodie', 'black')}<span class="look__tag">Signal · 03</span></a>
        <a class="look look--r reveal" href="product.html?id=m-07">${B.garmentSVG('cap', 'white')}<span class="look__tag">Signal Cap</span></a>
        <a class="look look--b reveal" href="product.html?id=m-03">${B.garmentSVG('pants', 'black')}<span class="look__tag">Cargo 008</span></a>`;

      const nf = $('[data-newsletter]');
      if (nf) nf.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!nf.checkValidity()) { nf.reportValidity(); return; }
        nf.reset(); toast('Дякуємо! Ви підписані на розсилку BWR008');
      });
    },

    shop() {
      const params = new URLSearchParams(location.search);
      const state = {
        capsule: new Set(params.getAll('capsule')),
        color: new Set(params.getAll('color')),
        type: new Set(params.getAll('type')),
        sort: params.get('sort') || 'default'
      };
      const filters = $('[data-filters]');

      const count = (key, val) => B.products.filter((p) => p[key] === val).length;
      filters.innerHTML = `
        <button class="icon-btn filters__close" data-close style="display:none;margin-left:auto" aria-label="Закрити фільтри">${icons.close}</button>
        <div class="filters__group"><h4>Капсула</h4>
          ${B.capsules.map((c) => `<label class="filter-opt"><input type="checkbox" name="capsule" value="${c.id}"><span class="box"></span>${c.code} · ${c.name}<span class="count">${count('capsule', c.id)}</span></label>`).join('')}
        </div>
        <div class="filters__group"><h4>Колір</h4>
          <div class="swatches">${Object.entries(B.colors).map(([k, v]) => `<label class="swatch swatch--${k}" title="${v.name}"><input type="checkbox" name="color" value="${k}" aria-label="${v.name}"></label>`).join('')}</div>
        </div>
        <div class="filters__group"><h4>Категорія</h4>
          ${Object.entries(B.categories).map(([k, v]) => `<label class="filter-opt"><input type="checkbox" name="type" value="${k}"><span class="box"></span>${v}<span class="count">${count('type', k)}</span></label>`).join('')}
        </div>
        <button class="filters__reset" data-reset>Скинути фільтри</button>`;
      $('.filters__close', filters).addEventListener('click', closeAll);

      $$('input', filters).forEach((inp) => {
        inp.checked = state[inp.name].has(inp.value);
        inp.addEventListener('change', () => { inp.checked ? state[inp.name].add(inp.value) : state[inp.name].delete(inp.value); update(); });
      });
      $('[data-reset]').addEventListener('click', () => { ['capsule', 'color', 'type'].forEach((k) => state[k].clear()); $$('input', filters).forEach((i) => (i.checked = false)); update(); });
      const sort = $('[data-sort]');
      sort.value = state.sort;
      sort.addEventListener('change', () => { state.sort = sort.value; update(); });
      $('[data-filters-open]').addEventListener('click', () => { filters.classList.add('is-open'); $('[data-overlay]').classList.add('is-open'); });

      function update() {
        let list = B.products.filter((p) =>
          (!state.capsule.size || state.capsule.has(p.capsule)) &&
          (!state.color.size || state.color.has(p.color)) &&
          (!state.type.size || state.type.has(p.type)));
        if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
        if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
        if (state.sort === 'color') { const o = { black: 0, white: 1, red: 2 }; list = [...list].sort((a, b) => o[a.color] - o[b.color]); }

        const grid = $('[data-grid]');
        grid.innerHTML = list.length ? list.map(productCard).join('')
          : `<div class="empty" style="grid-column:1/-1"><h3>Нічого не знайдено</h3><p>Спробуйте змінити або скинути фільтри.</p></div>`;
        $('[data-count]').textContent = `${list.length} ${plural(list.length, ['річ', 'речі', 'речей'])}`;
        bindQuick(grid); reveal();

        const q = new URLSearchParams();
        ['capsule', 'color', 'type'].forEach((k) => state[k].forEach((v) => q.append(k, v)));
        if (state.sort !== 'default') q.set('sort', state.sort);
        history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
      }
      update();
    },

    product() {
      const id = new URLSearchParams(location.search).get('id');
      const p = byId(id) || B.products[0];
      const c = capsuleOf(p);
      const info = B.typeInfo[p.type];
      document.title = `${p.name} · ${B.colors[p.color].name} | BWR008`;
      const siblings = B.products.filter((x) => x.name === p.name && x.type === p.type);
      const single = info.sizes.length === 1;
      let size = single ? info.sizes[0] : null;

      $('[data-product]').innerHTML = `
        <div class="product__gallery">
          <div class="product__thumbs">
            <button class="is-active" data-view="full" aria-label="Загальний вигляд">${svg(p)}</button>
            <button data-view="zoom" aria-label="Деталі">${svg(p)}</button>
          </div>
          <div class="product__main" data-main>${p.badge ? `<span class="card__badge card__badge--${p.badge}">${p.badge}</span>` : ''}${svg(p)}</div>
        </div>
        <div class="product__info">
          <div class="breadcrumbs"><a href="shop.html">Магазин</a><span>/</span><a href="collections.html#${c.id}">${c.code} ${c.name}</a><span>/</span>${B.categories[p.type]}</div>
          <h1>${esc(p.name)}</h1>
          <div class="product__price">${money(p.price)}</div>

          <div class="product__row">
            <div class="product__label"><span>Колір: ${B.colors[p.color].name}</span></div>
            <div class="colors">${siblings.map((s) => `<a href="product.html?id=${s.id}" class="swatch--${s.color}${s.id === p.id ? ' is-active' : ''}" title="${B.colors[s.color].name}" aria-label="${B.colors[s.color].name}"></a>`).join('')}</div>
          </div>

          <div class="product__row">
            <div class="product__label"><span data-size-label>Розмір</span>${single ? '' : '<a href="info.html#sizes">Таблиця розмірів</a>'}</div>
            <div class="sizes${single ? ' sizes--one' : ''}">${info.sizes.map((s) => `<button data-size="${s}"${single ? ' class="is-active"' : ''}>${s}</button>`).join('')}</div>
            <div class="size-error" data-size-err>Оберіть розмір</div>
            <div class="buy">
              <div class="qty"><button data-qd="-1" aria-label="Менше">−</button><input type="number" value="1" min="1" max="10" aria-label="Кількість" data-qty><button data-qd="1" aria-label="Більше">+</button></div>
              <button class="btn btn--red" data-add>Додати в кошик</button>
            </div>
            <ul class="perks">
              <li>Безкоштовна доставка від ${money(FREE_SHIPPING)}</li>
              <li>Обмін і повернення протягом 14 днів</li>
              <li>Відправка протягом 1–2 робочих днів</li>
            </ul>
          </div>

          <details class="acc" open><summary>Опис</summary><div class="acc__body"><p>${B.descriptions[p.type]}</p></div></details>
          <details class="acc"><summary>Склад і посадка</summary><div class="acc__body"><ul><li>${info.fabric}</li><li>${info.fit}</li><li>Виготовлено в Україні</li></ul></div></details>
          <details class="acc"><summary>Догляд</summary><div class="acc__body"><ul><li>Делікатне прання при 30 °C, навиворіт</li><li>Не відбілювати, не сушити в барабані</li><li>Прасувати з виворітного боку, оминаючи принт</li></ul></div></details>
          <details class="acc"><summary>Доставка і повернення</summary><div class="acc__body"><p>Нова Пошта по Україні за 1–3 дні, міжнародна доставка за 5–14 днів. Повернення протягом 14 днів, якщо річ не була у використанні. <a href="info.html#delivery" class="red">Детальніше</a></p></div></details>
        </div>`;

      const main = $('[data-main]');
      $$('[data-view]').forEach((b) => b.addEventListener('click', () => {
        $$('[data-view]').forEach((x) => x.classList.toggle('is-active', x === b));
        main.classList.toggle('zoom', b.dataset.view === 'zoom');
      }));
      $$('[data-size]').forEach((b) => b.addEventListener('click', () => {
        size = b.dataset.size;
        $$('[data-size]').forEach((x) => x.classList.toggle('is-active', x === b));
        $('[data-size-err]').classList.remove('show');
        $('[data-size-label]').textContent = `Розмір: ${size}`;
      }));
      const qty = $('[data-qty]');
      $$('[data-qd]').forEach((b) => b.addEventListener('click', () => { qty.value = Math.min(10, Math.max(1, (+qty.value || 1) + +b.dataset.qd)); }));
      $('[data-add]').addEventListener('click', () => {
        if (!size) { $('[data-size-err]').classList.add('show'); return; }
        cart.add(p.id, size, Math.min(10, Math.max(1, +qty.value || 1)));
        toast(`${p.name} · ${size} додано в кошик`);
        openCart();
      });

      const related = B.products.filter((x) => x.capsule === p.capsule && x.id !== p.id).slice(0, 4);
      $('[data-related-title]').innerHTML = `<small class="eyebrow">Капсула ${c.code}</small>Ще з ${c.name}`;
      $('[data-related]').innerHTML = related.map(productCard).join('');
      bindQuick($('[data-related]'));
    },

    collections() {
      const themeClass = { black: 'section--black', white: 'section--white', red: 'section--red' };
      $('[data-capsule-nav]').innerHTML = B.capsules.map((c) => `<a href="#${c.id}">${c.code} · ${c.name}</a>`).join('');
      $('[data-collections]').innerHTML = B.capsules.map((c) => {
        const items = B.products.filter((p) => p.capsule === c.id);
        const cnt = (col) => items.filter((p) => p.color === col).length;
        const min = Math.min(...items.map((p) => p.price));
        return `
          <section class="section ${themeClass[c.theme]}" id="${c.id}" style="scroll-margin-top:calc(var(--header-h) + 60px)">
            <div class="container">
              <div class="capsule-hero reveal">
                <div>
                  <span class="eyebrow">Капсула · ${c.season}</span>
                  <h2>${c.name}<br><span style="opacity:.55">${c.title}</span></h2>
                  <p>${c.text}</p>
                  <div class="capsule-hero__stats">
                    <div><b>${items.length}</b><span>речей</span></div>
                    <div><b>${cnt('black')}/${cnt('white')}/${cnt('red')}</b><span>чорн. / біл. / черв.</span></div>
                    <div><b>від ${money(min)}</b><span>ціна</span></div>
                  </div>
                </div>
                <div class="capsule-hero__code" aria-hidden="true" style="text-align:right">${c.code}</div>
              </div>
              <div class="grid">${items.map(productCard).join('')}</div>
            </div>
          </section>`;
      }).join('');
      bindQuick($('[data-collections]'));
    },

    about() {
      const n = (col) => B.products.filter((p) => p.color === col).length;
      const el = $('[data-ratio-count]');
      if (el) el.textContent = `${n('black')} / ${n('white')} / ${n('red')}`;
    },

    contacts() {
      const f = $('[data-contact]');
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!f.checkValidity()) { f.reportValidity(); return; }
        // TODO: підключити відправку (наприклад, Formspree або власний бекенд)
        f.reset(); toast('Повідомлення надіслано. Відповімо протягом доби');
      });
    },

    info() {}
  };

  function plural(n, f) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return f[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return f[1];
    return f[2];
  }

  /* ───────── старт ───────── */
  document.addEventListener('DOMContentLoaded', () => {
    renderChrome();
    cart.load();
    renderCart();
    const page = document.body.dataset.page;
    if (pages[page]) pages[page]();
    reveal();
  });

  B.cart = cart;
  B.money = money;
})();
