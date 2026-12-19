/* ==========================================================================
   Каталог: рисует ряды карточек в главах ([data-products="bags"] и т.д.),
   проставляет счётчики в категориях и главах,
   кнопка «Хочу себе» переносит название товара в форму заявки.
   ========================================================================== */
(function (KU) {
  const formatPrice = (n) => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';


  const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Минималистичная карточка: фото на подложке, метки, название, цена, кнопка во всю ширину
  const card = (p) => {
    const sold = p.stock[0] === 0;
    const [kind] = p.type.split(' · ');
    const name = `${kind} «${p.title}»`;
    const badges = sold
      ? ['Тираж закончился']
      : [p.isNew ? 'Новинка' : ''].filter(Boolean);

    return `
      <article class="product${sold ? ' is-sold' : ''}">
        <div class="product__media">
          ${badges.length ? `<div class="product__badges">${badges.map((b) => `<span class="product__badge">${b}</span>`).join('')}</div>` : ''}
          <img src="${p.image}" alt="${escape(name)}" width="900" height="1200" loading="lazy">
          <span class="swatches product__swatches">${p.colors.map((c) => `<i class="swatch" style="--sw:${c}"></i>`).join('')}</span>
        </div>
        <div class="product__info">
          <h3 class="product__title">${escape(name)}</h3>
          <p class="product__price">${p.oldPrice
            ? `<span class="product__price-sale">${formatPrice(p.price)}</span> <s class="product__price-old" aria-label="Старая цена">${formatPrice(p.oldPrice)}</s>`
            : formatPrice(p.price)}</p>
        </div>
        <button class="btn btn--block product__btn" type="button" data-want="${escape(name)}">
          ${sold ? 'Сошьём ещё — написать' : '+ Хочу себе'}
        </button>
      </article>`;
  };

  KU.products = {
    init() {
      const { products = [] } = KU.data || {};

      // Ряды товаров в главах
      document.querySelectorAll('[data-products]').forEach((track) => {
        const list = products.filter((p) => p.chapter === track.dataset.products);
        track.innerHTML = list.map(card).join('');
      });

      // «Хочу себе» → в форму. У закончившейся модели — просьба сшить ещё
      document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-want]');
        if (!b || !KU.form) return;
        const sold = b.closest('.product.is-sold');
        KU.form.prefill(`${b.dataset.want} — ${sold ? 'сошьёте ещё?' : 'хочу заказать'}`);
      });
    }
  };
})(window.KU = window.KU || {});
