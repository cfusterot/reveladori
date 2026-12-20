// Load each catalog before initializing the editor. English is the fallback.
const i18n = (() => {
  const catalogs = new Map();
  const preference = 'reveladori:language';
  let language = 'en';

  function register(code, name, messages) {
    catalogs.set(code, { name, messages });
  }

  function translate(key, values = {}) {
    const messages = catalogs.get(language).messages;
    let message = messages[key] ?? catalogs.get('en').messages[key];
    if (typeof message === 'object') {
      const form = new Intl.PluralRules(language).select(values.count);
      message = message[form] ?? message.other;
    }
    return (message ?? key).replace(/\{(\w+)\}/g, (_, field) => values[field]);
  }

  function number(value, digits) {
    return value.toLocaleString(language, {
      minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false
    });
  }

  function apply(code) {
    language = catalogs.has(code) ? code : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = translate(el.dataset.i18n);
    });
    for (const attr of ['title', 'aria-label', 'alt', 'content']) {
      const key = 'data-i18n-' + attr;
      document.querySelectorAll('[' + key + ']').forEach(el => {
        el.setAttribute(attr, translate(el.getAttribute(key)));
      });
    }
  }

  function init(select, refresh) {
    for (const [code, { name }] of catalogs) {
      const option = new Option(name, code);
      option.lang = code;
      select.add(option);
    }
    let saved;
    try { saved = localStorage.getItem(preference); } catch {}
    apply(saved);
    select.value = language;
    select.addEventListener('change', () => {
      apply(select.value);
      try { localStorage.setItem(preference, language); } catch {}
      refresh();
    });
  }

  return { register, init, translate, number };
})();
