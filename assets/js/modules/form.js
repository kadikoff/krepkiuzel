/* ==========================================================================
   Форма заявки: маска телефона +7, выбор способа связи, проверка полей.
   Отправки на сервер нет (демо) — показываем сообщение об успехе.
   Подключить отправку: заменить KU.form.send() на fetch в Telegram-бот / CRM.
   ========================================================================== */
(function (KU) {
  // +7 (999) 123-45-67
  const maskPhone = (value) => {
    let p = value.replace(/\D/g, '');
    // «+7» уже стоит в поле — первая 7 не часть номера
    if (value.trim().startsWith('+7')) p = p.slice(1);
    // Набрали или вставили 8 916… / 7 916… — лишняя первая цифра
    if (p.length > 10 && /^[78]/.test(p)) p = p.slice(1);
    p = p.slice(0, 10);
    let out = '+7';
    if (p.length) out += ' (' + p.slice(0, 3);
    if (p.length >= 3) out += ')';
    if (p.length > 3) out += ' ' + p.slice(3, 6);
    if (p.length > 6) out += '-' + p.slice(6, 8);
    if (p.length > 8) out += '-' + p.slice(8, 10);
    return out;
  };

  const rules = {
    name: (v) => v.trim().length >= 2 || 'Напишите, как к вам обращаться',
    phone: (v) => v.replace(/\D/g, '').length === 11 || 'Нужен номер целиком: +7 и 10 цифр'
  };

  let form;

  const setError = (input, msg) => {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.toggle('is-invalid', Boolean(msg));
    const err = field.querySelector('.field__error');
    if (err) err.textContent = msg || '';
  };

  const validate = () => {
    let ok = true;
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      const res = rules[name](input.value);
      setError(input, res === true ? '' : res);
      if (res !== true) ok = false;
    });
    if (!form.elements.agree.checked) ok = false;
    return ok;
  };

  KU.form = {
    init() {
      form = document.getElementById('order-form');
      if (!form) return;

      const phone = form.elements.phone;
      phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+7 '; });
      phone.addEventListener('blur', () => { if (phone.value.replace(/\D/g, '').length <= 1) phone.value = ''; });
      phone.addEventListener('input', () => { phone.value = maskPhone(phone.value); });

      // Сбрасываем ошибку, как только человек начал исправлять
      Object.keys(rules).forEach((name) =>
        form.elements[name].addEventListener('input', (e) => setError(e.target, ''))
      );

      // Пилюли «Где удобнее ответить»
      const how = document.getElementById('contact-how');
      how.addEventListener('click', (e) => {
        const p = e.target.closest('.pill');
        if (!p) return;
        how.querySelectorAll('.pill').forEach((x) => x.classList.toggle('is-active', x === p));
        form.elements.how.value = p.dataset.value;
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validate()) {
          const bad = form.querySelector('.is-invalid .field__input');
          if (bad) bad.focus();
          return;
        }
        KU.form.send(Object.fromEntries(new FormData(form)));
      });
    },

    // Демо-отправка
    send(data) {
      console.info('[Крепкий узел] заявка:', data);
      form.classList.add('is-sent');
    },

    // Вызывается из каталога: «Хочу себе»
    prefill(text) {
      if (!form) return;
      form.elements.message.value = text;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => form.elements.name.focus({ preventScroll: true }), 700);
    }
  };
})(window.KU = window.KU || {});
