/* ==========================================================================
   Крепкий узел — точка входа.
   Каждый модуль лежит в js/modules и регистрирует себя в window.KU.
   Скрипты подключены обычными <script defer>, без сборщика,
   поэтому сайт открывается и двойным кликом по index.html.
   ========================================================================== */
(function (KU) {
  // rail — после products: ряды листают уже нарисованные карточки
  const modules = ['header', 'fitText', 'products', 'rail', 'materials', 'form', 'reveal', 'parallax'];

  const start = () => {
    modules.forEach((name) => {
      try {
        if (KU[name] && typeof KU[name].init === 'function') KU[name].init();
      } catch (err) {
        console.error(`[KU] модуль «${name}» не запустился:`, err);
      }
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})(window.KU = window.KU || {});
