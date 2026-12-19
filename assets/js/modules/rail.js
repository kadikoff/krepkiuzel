/* ==========================================================================
   Горизонтальные ряды [data-rail]: категории, товары в главах, мастерская.
   Лента листается сама (свайп, тачпад, колесо с Shift), стрелки
   [data-rail-prev]/[data-rail-next] сдвигают на одну карточку
   и гаснут, когда дальше листать некуда.
   ========================================================================== */
(function (KU) {
  const setup = (rail) => {
    const track = rail.querySelector('[data-rail-track]');
    const prev = rail.querySelector('[data-rail-prev]');
    const next = rail.querySelector('[data-rail-next]');
    if (!track) return;

    const step = () => {
      const first = track.firstElementChild;
      if (!first) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    };

    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
      // Если всё помещается — стрелки не нужны
      rail.classList.toggle('is-static', max <= 0);
    };

    prev && prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next && next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    // Картинки подгружаются лениво — пересчитываем, когда ширина ленты меняется
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
    update();
  };

  KU.rail = {
    init() {
      document.querySelectorAll('[data-rail]').forEach(setup);
    }
  };
})(window.KU = window.KU || {});
