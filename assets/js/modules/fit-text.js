/* ==========================================================================
   Подгоняет гигантские надписи [data-fit] ровно под ширину контейнера.
   Итоговый размер пишет в CSS-переменную --fit-size (на родителе),
   от неё считается обрезка надписи в подвале.
   ========================================================================== */
(function (KU) {
  const fit = (el) => {
    const box = el.parentElement;
    const style = getComputedStyle(el);
    const available = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);

    // Меряем текст при базовом размере 100px и масштабируем
    el.style.fontSize = '100px';
    const range = document.createRange();
    range.selectNodeContents(el);
    const textWidth = range.getBoundingClientRect().width;
    const size = Math.floor((available / textWidth) * 100 * 0.99);

    el.style.fontSize = size + 'px';
    box.style.setProperty('--fit-size', size + 'px');
    el.style.setProperty('--fit-size', size + 'px');
  };

  KU.fitText = {
    init() {
      const items = document.querySelectorAll('[data-fit]');
      if (!items.length) return;

      const run = () => items.forEach(fit);
      run();
      // Пересчёт после загрузки шрифта и при изменении ширины окна
      if (document.fonts) document.fonts.ready.then(run);
      let raf;
      window.addEventListener('resize', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(run);
      });
    }
  };
})(window.KU = window.KU || {});
