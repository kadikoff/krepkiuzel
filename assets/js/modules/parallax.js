/* ==========================================================================
   Лёгкий параллакс фона для [data-parallax] (тёмный баннер «Подарок»)
   ========================================================================== */
(function (KU) {
  KU.parallax = {
    init() {
      const items = [...document.querySelectorAll('[data-parallax]')];
      if (!items.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      let ticking = false;
      const update = () => {
        const vh = window.innerHeight;
        items.forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          // -1 … 1: положение блока относительно центра экрана
          const progress = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
          el.style.transform = `translate3d(0, ${progress * -8}%, 0)`;
        });
        ticking = false;
      };

      window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(update); ticking = true; }
      }, { passive: true });
      update();
    }
  };
})(window.KU = window.KU || {});
