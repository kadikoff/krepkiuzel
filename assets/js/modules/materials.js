/* ==========================================================================
   Материалы: пилюли переключают фото материала, описание и факты
   ========================================================================== */
(function (KU) {
  KU.materials = {
    init() {
      const pills = document.getElementById('material-pills');
      const ph = document.getElementById('material-ph');
      const text = document.getElementById('material-text');
      const facts = document.getElementById('material-facts');
      const list = (KU.data && KU.data.materials) || [];
      if (!pills || !list.length) return;

      pills.innerHTML = list.map((m) =>
        `<button class="pill" type="button" role="tab" data-id="${m.id}">${m.title}</button>`
      ).join('');

      const show = (id) => {
        const m = list.find((x) => x.id === id);
        if (!m) return;
        pills.querySelectorAll('.pill').forEach((p) => {
          const on = p.dataset.id === id;
          p.classList.toggle('is-active', on);
          p.setAttribute('aria-selected', String(on));
        });
        const img = ph.querySelector('img');
        if (img && m.image) {
          // Плавная смена фото: гасим, меняем, показываем после загрузки
          img.style.opacity = '0';
          setTimeout(() => {
            img.onload = () => { img.style.opacity = '1'; };
            img.src = m.image;
            img.alt = m.title;
            if (img.complete) img.style.opacity = '1';
          }, 200);
        } else {
          ph.style.setProperty('--tone', m.tone);
          ph.dataset.label = `фото: ${m.title}`;
        }
        facts.querySelectorAll('[data-key]').forEach((dd) => { dd.textContent = m[dd.dataset.key]; });

        // Плавная смена текста
        text.classList.add('is-changing');
        setTimeout(() => { text.textContent = m.text; text.classList.remove('is-changing'); }, 200);
      };

      pills.addEventListener('click', (e) => {
        const p = e.target.closest('.pill');
        if (p) show(p.dataset.id);
      });
      show(list[0].id);
    }
  };
})(window.KU = window.KU || {});
