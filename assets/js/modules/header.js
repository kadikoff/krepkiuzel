/* ==========================================================================
   Шапка: фон при скролле, мобильное меню
   ========================================================================== */
(function (KU) {
  KU.header = {
    init() {
      const header = document.getElementById('header');
      const burger = document.getElementById('burger');
      const menu = document.getElementById('mobile-menu');
      if (!header) return;

      // Пока под шапкой фото первого экрана — шапка прозрачная и белая.
      // Фото прошло — шапка получает фон. Над белым каталогом фон белый
      const hero = document.querySelector('.hero');
      const catalog = document.querySelector('.catalog');
      const onScroll = () => {
        const line = header.offsetHeight;   // что находится прямо под шапкой
        const overHero = hero ? hero.getBoundingClientRect().bottom > line : false;
        header.classList.toggle('is-over-hero', overHero);
        header.classList.toggle('is-scrolled', !overHero && window.scrollY > 20);
        if (catalog) {
          const r = catalog.getBoundingClientRect();
          header.classList.toggle('is-on-white', r.top < line && r.bottom > line);
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      if (!burger || !menu) return;

      const setOpen = (open) => {
        document.body.classList.toggle('is-menu-open', open);
        document.body.classList.toggle('is-locked', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        menu.setAttribute('aria-hidden', String(!open));
      };

      burger.addEventListener('click', () => setOpen(!document.body.classList.contains('is-menu-open')));
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    }
  };
})(window.KU = window.KU || {});
