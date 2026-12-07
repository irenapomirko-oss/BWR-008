/* BWR008 — спільна логіка: шапка, підвал, кошик, оформлення, сторінки. */
(function () {
  const B = window.BWR;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const CART_KEY = 'bwr008-cart';

  const money = (n) => new Intl.NumberFormat('uk-UA').format(n) + ' грн';
  const byId = (id) => B.products.find((p) => p.id === id);
  const capsuleOf = (p) => B.capsules.find((c) => c.id === p.capsule);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const colorName = (p) => `${B.colors[p.color].ua}, ${B.colors[p.color].name}`;
  const art = (p) => B.garmentSVG(p.type, p.color, { label: `${p.name}, ${B.colors[p.color].ua.toLowerCase()}` });
  const siblingsOf = (p) => B.products.filter((x) => x.name === p.name && x.type === p.type);

  const icons = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 8h18M3 16h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 5l14 14M19 5 5 19"/></svg>'
  };

  /* ───────── кошик ───────── */
  const cart = {
    items: [],
    load() { try { this.items = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { this.items = []; } this.items = this.items.filter((i) => byId(i.id)); },
    save() { try { localStorage.setItem(CART_KEY, JSON.stringify(this.items)); } catch (e) {} renderCart(); },
    add(id, size, qty = 1) {
      const ex = this.items.find((i) => i.id === id && i.size === size);
      if (ex) ex.qty = Math.min(ex.qty + qty, 5); else this.items.push({ id, size, qty });
      this.save();
    },
    set(i, qty) { if (qty <= 0) this.items.splice(i, 1); else this.items[i].qty = Math.min(qty, 5); this.save(); },
    clear() { this.items = []; this.save(); },
    count() { return this.items.reduce((s, i) => s + i.qty, 0); },
    total() { return this.items.reduce((s, i) => s + byId(i.id).price * i.qty, 0); }
  };

  /* ───────── шапка, підвал, шари ───────── */
  const NAV = [
    ['shop.html', 'Колекція'],
    ['collections.html', 'Капсули'],
    ['about.html', 'Ательє'],
    ['info.html', 'Сервіс']
  ];

  function renderChrome() {
    const page = location.pathname.split('/').pop() || 'index.html';
    const links = NAV.map(([h, l]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ''}>${l}</a>`).join('');

    const top = document.createElement('div');
    top.innerHTML = `
      <div class="topbar">Безкоштовна доставка по Україні та примірка перед оплатою</div>
      <header class="header">
        <div class="container header__inner">
          <nav class="nav" aria-label="Головне меню">${links}</nav>
          <button class="burger" data-menu aria-label="Відкрити меню" aria-expanded="false">${icons.menu}</button>
          <a href="index.html" class="wordmark" aria-label="BWR008, на головну">BWR008</a>
          <div class="header__actions">
            <a href="contacts.html" class="hide-sm"${page === 'contacts.html' ? ' aria-current="page"' : ''}>Контакти</a>
            <button data-cart-open>Кошик <span data-cart-count></span></button>
          </div>
        </div>
      </header>
      <nav class="mobile-nav" aria-label="Мобільне меню">${links}<a href="contacts.html">Контакти</a></nav>`;
    document.body.prepend(...top.children);

    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer__grid">
          <div class="footer__about">
            <a href="index.html" class="wordmark">BWR008</a>
            <p>Український дім одягу. Три кольори, натуральні матеріали й невеликі тиражі, які шиють у Києві.</p>
          </div>
          <div><h4>Колекція</h4><ul>
            ${B.capsules.map((c) => `<li><a href="collections.html#${c.id}">${c.name}</a></li>`).join('')}
            <li><a href="shop.html">Усі речі</a></li></ul></div>
          <div><h4>Сервіс</h4><ul>
            <li><a href="info.html#delivery">Доставка</a></li>
            <li><a href="info.html#returns">Повернення</a></li>
            <li><a href="info.html#sizes">Розміри</a></li>
            <li><a href="info.html#care">Догляд і ремонт</a></li></ul></div>
          <div><h4>Дім</h4><ul>
            <li><a href="about.html">Ательє</a></li>
            <li><a href="contacts.html">Контакти</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Telegram</a></li></ul></div>
        </div>
        <div class="footer__mark" aria-hidden="true">BWR008</div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} BWR008</span>
          <ul><li><a href="info.html#faq">Питання</a></li><li><a href="#">Публічна оферта</a></li><li><a href="#">Конфіденційність</a></li></ul>
        </div>
      </div>`;
    document.body.append(footer);

    const layers = document.createElement('div');
    layers.innerHTML = `
      <div class="veil" data-veil></div>
      <aside class="drawer" aria-label="Кошик" aria-hidden="true">
        <div class="drawer__head"><h2>Кошик</h2><button class="close" data-close aria-label="Закрити кошик">${icons.close}</button></div>
        <div class="drawer__body" data-cart-body></div>
        <div class="drawer__foot" data-cart-foot></div>
      </aside>
      <div class="modal" data-checkout role="dialog" aria-modal="true" aria-labelledby="co-title">
        <div class="modal__box">
          <div class="modal__head"><h2 id="co-title">Оформлення</h2><button class="close" data-close aria-label="Закрити">${icons.close}</button></div>
          <div class="modal__body" data-checkout-body></div>
        </div>
      </div>
      <div class="toast" role="status" aria-live="polite"></div>`;
    document.body.append(...layers.children);

    $('[data-menu]').addEventListener('click', (e) => {
      const open = $('.mobile-nav').classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', open);
      e.currentTarget.innerHTML = open ? icons.close : icons.menu;
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $('[data-cart-open]').addEventListener('click', openCart);
    $$('[data-close], [data-veil]').forEach((b) => b.addEventListener('click', closeAll));
    $('[data-checkout]').addEventListener('click', (e) => { if (e.target.matches('[data-checkout]')) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
  }

  function openCart() {
    $('.drawer').classList.add('is-open');
    $('.drawer').setAttribute('aria-hidden', 'false');
    $('[data-veil]').classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.drawer .close').focus(), 50);
  }
  function closeAll() {
    $('.drawer').classList.remove('is-open');
    $('.drawer').setAttribute('aria-hidden', 'true');
    $('[data-veil]').classList.remove('is-open');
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
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2800);
  }

  function renderCart() {
    const n = cart.count();
    const c = $('[data-cart-count]');
    if (c) c.textContent = n ? `(${n})` : '';
    const body = $('[data-cart-body]');
    if (!body) return;

    if (!cart.items.length) {
      body.innerHTML = `<div class="drawer__empty"><h3>Кошик порожній</h3><p>Почніть із капсули Nocturne, вона поєднується з усім.</p><a class="btn btn--solid" href="shop.html">Переглянути колекцію</a></div>`;
      $('[data-cart-foot]').innerHTML = '';
      return;
    }
    body.innerHTML = cart.items.map((it, i) => {
      const p = byId(it.id);
      return `
        <div class="line">
          <a class="line__img" href="product.html?id=${p.id}">${art(p)}</a>
          <div>
            <a class="line__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
            <div class="line__meta">${B.colors[p.color].ua}, розмір ${it.size}</div>
            <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Зменшити кількість">−</button><span aria-label="Кількість">${it.qty}</span><button data-q="${i}" data-d="1" aria-label="Збільшити кількість">+</button></div>
          </div>
          <div class="line__side"><span>${money(p.price * it.qty)}</span><button class="line__remove" data-rm="${i}">Видалити</button></div>
        </div>`;
    }).join('');

    $('[data-cart-foot]').innerHTML = `
      <div class="drawer__total"><span>Разом</span><span>${money(cart.total())}</span></div>
      <p class="small muted">Доставка та примірка безкоштовні. Оплата після примірки або онлайн.</p>
      <button class="btn btn--solid btn--block" data-go-checkout>Оформити замовлення</button>`;

    $$('[data-q]', body).forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.q; cart.set(i, cart.items[i].qty + +b.dataset.d); }));
    $$('[data-rm]', body).forEach((b) => b.addEventListener('click', () => cart.set(+b.dataset.rm, 0)));
    $('[data-go-checkout]').addEventListener('click', openCheckout);
  }

  /* ───────── оформлення ───────── */
  function openCheckout() {
    const total = cart.total();
    $('[data-checkout-body]').innerHTML = `
      <div class="summary">
        ${cart.items.map((it) => { const p = byId(it.id); return `<div><span>${esc(p.name)}, ${B.colors[p.color].ua.toLowerCase()}, ${it.size}${it.qty > 1 ? ' × ' + it.qty : ''}</span><span>${money(p.price * it.qty)}</span></div>`; }).join('')}
        <div><span>Доставка і примірка</span><span>Безкоштовно</span></div>
        <div class="total"><span>До сплати</span><span>${money(total)}</span></div>
      </div>
      <form class="form" data-order novalidate>
        <div class="form__row">
          <div class="field"><label for="o-name">Ім’я та прізвище</label><input id="o-name" name="name" required autocomplete="name"></div>
          <div class="field"><label for="o-phone">Телефон</label><input id="o-phone" name="phone" type="tel" required autocomplete="tel" pattern="^\\+?[0-9\\s\\-()]{10,}$"></div>
        </div>
        <div class="field"><label for="o-email">Email</label><input id="o-email" name="email" type="email" required autocomplete="email"></div>
        <div class="form__row">
          <div class="field"><label for="o-city">Місто</label><input id="o-city" name="city" required autocomplete="address-level2"></div>
          <div class="field"><label for="o-ship">Спосіб доставки</label>
            <select id="o-ship" name="ship"><option>Кур’єр із примірою (Київ)</option><option>Нова Пошта, відділення</option><option>Нова Пошта, кур’єр</option><option>Самовивіз з ательє</option></select></div>
        </div>
        <div class="field"><label for="o-address">Адреса або номер відділення</label><input id="o-address" name="address" required></div>
        <div class="field"><label for="o-pay">Оплата</label>
          <select id="o-pay" name="pay"><option>Після примірки</option><option>Онлайн карткою, Apple Pay або Google Pay</option></select></div>
        <label class="check"><input type="checkbox" required> Я погоджуюся з умовами повернення та обробкою персональних даних</label>
        <button class="btn btn--solid btn--block" type="submit">Підтвердити замовлення</button>
      </form>`;
    $('.drawer').classList.remove('is-open');
    $('[data-checkout]').classList.add('is-open');
    $('[data-veil]').classList.add('is-open');

    $('[data-order]').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      if (!f.checkValidity()) { f.reportValidity(); return; }
      // TODO: передавати замовлення в CRM / платіжний сервіс
      const num = String(Date.now()).slice(-6);
      cart.clear();
      $('[data-checkout-body]').innerHTML = `
        <div class="done">
          <h3>Замовлення підтверджено</h3>
          <p>Номер замовлення ${num}. Консультант зателефонує вам протягом робочого дня, щоб узгодити час доставки й примірки.</p>
          <button class="btn btn--line" data-close>Повернутися до колекції</button>
        </div>`;
      $('[data-checkout-body] [data-close]').addEventListener('click', closeAll);
    });
  }

  /* ───────── картка товару ───────── */
  function productCard(p) {
    const sib = siblingsOf(p);
    return `
      <article class="card">
        <a class="card__media" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">
          ${p.limited ? '<span class="card__note">Обмежений тираж</span>' : ''}
          ${art(p)}
        </a>
        <div class="card__body">
          <a class="card__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
          <span class="card__sub">${esc(p.material)}, ${B.colors[p.color].ua.toLowerCase()}</span>
          <span class="card__price">${money(p.price)}</span>
          ${sib.length > 1 ? `<span class="card__colors" aria-label="Інші кольори">${sib.map((s) => `<i class="chip chip--${s.color}" title="${B.colors[s.color].ua}"></i>`).join('')}</span>` : ''}
        </div>
      </article>`;
  }

  /* ───────── сторінки ───────── */
  const pages = {
    home() {
      $('[data-hero-piece]').innerHTML = B.garmentSVG('coat', 'black');

      const pieceFor = { nocturne: ['coat', 'black', 'white'], atelier: ['knit', 'white', 'black'], bordeaux: ['coat', 'red', 'red'] };
      $('[data-capsules]').innerHTML = B.capsules.map((c) => {
        const items = B.products.filter((p) => p.capsule === c.id);
        const [t, col] = pieceFor[c.id];
        return `
          <article class="capsule-row capsule-row--${c.theme}">
            <a class="capsule-row__media" href="collections.html#${c.id}" tabindex="-1" aria-hidden="true">${B.garmentSVG(t, col)}</a>
            <div class="capsule-row__text">
              <span class="meta muted">${c.order}. ${c.season}</span>
              <h3>${c.name}</h3>
              <p>${c.text}</p>
              <div><a class="link" href="collections.html#${c.id}">Переглянути ${items.length} речей</a></div>
            </div>
          </article>`;
      }).join('');

      $('[data-selected]').innerHTML = ['n-01', 'a-04', 'b-01', 'a-03'].map(byId).map(productCard).join('');

      const nf = $('[data-letters]');
      nf.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!nf.checkValidity()) { nf.reportValidity(); return; }
        nf.reset(); toast('Дякуємо. Перший лист надійде перед наступною капсулою');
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
      const count = (k, v) => B.products.filter((p) => p[k] === v).length;
      const filters = $('[data-filters]');
      filters.innerHTML = `
        <button class="close filters__close" data-close aria-label="Закрити фільтри">${icons.close}</button>
        <div class="filters__group"><h3>Капсула</h3>
          ${B.capsules.map((c) => `<label class="opt"><input type="checkbox" name="capsule" value="${c.id}"><span class="mark"></span>${c.name}<span class="n">${count('capsule', c.id)}</span></label>`).join('')}</div>
        <div class="filters__group"><h3>Колір</h3>
          ${Object.entries(B.colors).map(([k, v]) => `<label class="opt"><input type="checkbox" name="color" value="${k}"><span class="mark"></span><i class="chip chip--${k}"></i>${v.ua}<span class="n">${count('color', k)}</span></label>`).join('')}</div>
        <div class="filters__group"><h3>Категорія</h3>
          ${Object.entries(B.categories).map(([k, v]) => `<label class="opt"><input type="checkbox" name="type" value="${k}"><span class="mark"></span>${v}<span class="n">${count('type', k)}</span></label>`).join('')}</div>
        <button class="link filters__reset" data-reset>Скинути фільтри</button>`;
      $('.filters__close', filters).addEventListener('click', closeAll);

      $$('input', filters).forEach((inp) => {
        inp.checked = state[inp.name].has(inp.value);
        inp.addEventListener('change', () => { inp.checked ? state[inp.name].add(inp.value) : state[inp.name].delete(inp.value); update(); });
      });
      $('[data-reset]').addEventListener('click', () => { ['capsule', 'color', 'type'].forEach((k) => state[k].clear()); $$('input', filters).forEach((i) => (i.checked = false)); update(); });
      const sort = $('[data-sort]');
      sort.value = state.sort;
      sort.addEventListener('change', () => { state.sort = sort.value; update(); });
      $('[data-filters-open]').addEventListener('click', () => { filters.classList.add('is-open'); $('[data-veil]').classList.add('is-open'); });

      function update() {
        let list = B.products.filter((p) =>
          (!state.capsule.size || state.capsule.has(p.capsule)) &&
          (!state.color.size || state.color.has(p.color)) &&
          (!state.type.size || state.type.has(p.type)));
        if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
        if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
        if (state.sort === 'color') { const o = { black: 0, white: 1, red: 2 }; list = [...list].sort((a, b) => o[a.color] - o[b.color]); }

        $('[data-grid]').innerHTML = list.length ? list.map(productCard).join('')
          : `<div class="empty"><h3>Таких речей немає</h3><p class="muted">Приберіть один із фільтрів або <button class="link" data-reset-2>скиньте всі</button>.</p></div>`;
        const r2 = $('[data-reset-2]'); if (r2) r2.addEventListener('click', () => $('[data-reset]').click());
        $('[data-count]').textContent = `${list.length} ${plural(list.length, ['річ', 'речі', 'речей'])}`;

        const q = new URLSearchParams();
        ['capsule', 'color', 'type'].forEach((k) => state[k].forEach((v) => q.append(k, v)));
        if (state.sort !== 'default') q.set('sort', state.sort);
        history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
      }
      update();
    },

    product() {
      const p = byId(new URLSearchParams(location.search).get('id')) || B.products[0];
      const c = capsuleOf(p);
      const info = B.typeInfo[p.type];
      const single = info.sizes.length === 1;
      let size = single ? info.sizes[0] : null;
      document.title = `${p.name}, ${B.colors[p.color].ua.toLowerCase()} | BWR008`;

      $('[data-product]').innerHTML = `
        <div class="product__gallery">
          <div class="product__view">${art(p)}</div>
          <div class="product__view product__view--detail" aria-hidden="true">${B.garmentSVG(p.type, p.color)}</div>
        </div>
        <div class="product__info">
          <div class="crumbs"><a href="shop.html">Колекція</a><span>/</span><a href="collections.html#${c.id}">${c.name}</a></div>
          <h1>${esc(p.name)}</h1>
          <div class="product__material">${esc(p.material)}${p.limited ? '. Обмежений тираж' : ''}</div>
          <div class="product__price">${money(p.price)}</div>

          <div class="product__block">
            <div class="product__label"><span>Колір</span><span>${colorName(p)}</span></div>
            <div class="swatches">${siblingsOf(p).map((s) => `<a href="product.html?id=${s.id}" class="chip--${s.color}"${s.id === p.id ? ' aria-current="true"' : ''} aria-label="${B.colors[s.color].ua}"></a>`).join('')}</div>
          </div>

          <div class="product__block">
            <div class="product__label"><span>Розмір</span>${single ? '' : '<a class="link" href="info.html#sizes">Таблиця розмірів</a>'}</div>
            <div class="sizes${single ? ' sizes--one' : ''}">${info.sizes.map((s) => `<button data-size="${s}" aria-pressed="${single}">${s}</button>`).join('')}</div>
            <div class="size-hint" data-size-hint aria-live="polite"></div>
            <div class="product__buy">
              <button class="btn btn--solid btn--block" data-add>Додати до кошика</button>
              <a class="btn btn--line btn--block" href="contacts.html">Записатися на примірку в ательє</a>
            </div>
            <ul class="product__services">
              <li>Безкоштовна доставка з примірою</li>
              <li>Повернення протягом 30 днів</li>
              <li>Безкоштовний ремонт протягом усього життя речі</li>
            </ul>
          </div>

          <details class="acc" open><summary>Опис</summary><div class="acc__body"><p>${B.descriptions[p.type]}</p></div></details>
          <details class="acc"><summary>Склад і посадка</summary><div class="acc__body"><ul><li>${info.fabric}</li><li>${info.fit}</li><li>Пошито в Києві</li></ul></div></details>
          <details class="acc"><summary>Догляд</summary><div class="acc__body"><ul><li>Делікатна хімчистка або ручне прання в холодній воді</li><li>Сушити горизонтально, подалі від сонця</li><li>Зберігати в бавовняному чохлі, що йде в комплекті</li></ul></div></details>
        </div>`;

      $$('[data-size]').forEach((b) => b.addEventListener('click', () => {
        size = b.dataset.size;
        $$('[data-size]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        $('[data-size-hint]').textContent = '';
      }));
      $('[data-add]').addEventListener('click', () => {
        if (!size) { $('[data-size-hint]').textContent = 'Оберіть розмір, щоб додати річ до кошика'; return; }
        cart.add(p.id, size);
        toast(`${p.name}, розмір ${size}, у кошику`);
        openCart();
      });

      const related = B.products.filter((x) => x.capsule === p.capsule && x.id !== p.id).slice(0, 4);
      $('[data-related-title]').textContent = `Капсула ${c.name}`;
      $('[data-related]').innerHTML = related.map(productCard).join('');
    },

    collections() {
      const surface = { black: 'on-dark', white: 'on-chalk', red: 'on-red' };
      $('[data-capsule-nav]').innerHTML = B.capsules.map((c) => `<a href="#${c.id}">${c.name}</a>`).join('');
      $('[data-collections]').innerHTML = B.capsules.map((c) => {
        const items = B.products.filter((p) => p.capsule === c.id);
        const n = (col) => items.filter((p) => p.color === col).length;
        return `
          <section class="section ${surface[c.theme]}" id="${c.id}" style="scroll-margin-top:calc(var(--header-h) + 54px)">
            <div class="container">
              <div class="capsule-head">
                <div>
                  <span class="muted small">${c.order}. ${c.season}</span>
                  <h2>${c.name}</h2>
                </div>
                <div>
                  <p>${c.text}</p>
                  <dl>
                    <div><dt class="muted">Речей</dt><dd>${items.length}</dd></div>
                    <div><dt class="muted">Чорних, білих, бордо</dt><dd>${n('black')}, ${n('white')}, ${n('red')}</dd></div>
                    <div><dt class="muted">Ціни</dt><dd>від ${money(Math.min(...items.map((p) => p.price)))}</dd></div>
                  </dl>
                </div>
              </div>
              <div class="grid">${items.map(productCard).join('')}</div>
            </div>
          </section>`;
      }).join('');
    },

    about() {
      const n = (col) => B.products.filter((p) => p.color === col).length;
      const el = $('[data-ratio]');
      if (el) el.textContent = `${n('black')} чорних, ${n('white')} білих і ${n('red')} бордових`;
    },

    contacts() {
      const f = $('[data-contact]');
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!f.checkValidity()) { f.reportValidity(); return; }
        // TODO: підключити відправку (Formspree, CRM або власний бекенд)
        f.reset(); toast('Повідомлення надіслано. Відповімо протягом робочого дня');
      });
    }
  };

  function plural(n, f) {
    const a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return f[0];
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1];
    return f[2];
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderChrome();
    cart.load();
    renderCart();
    const page = document.body.dataset.page;
    if (pages[page]) pages[page]();
  });
})();
