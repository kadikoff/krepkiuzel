/* ==========================================================================
   Плавное появление блоков [data-reveal] при прокрутке
   ========================================================================== */
(function (KU) {
  KU.reveal = {
    init() {
      const items = document.querySelectorAll('[data-reveal]');
      if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
      items.forEach((el) => io.observe(el));
    }
  };
})(window.KU = window.KU || {});
