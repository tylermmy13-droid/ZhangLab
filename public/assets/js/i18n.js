(function () {
  let currentLang = localStorage.getItem('lang') || 'zh';

  function applyLanguage(lang) {
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
      const text = el.getAttribute('data-' + lang);
      if (text) {
        if (text.includes('<') && text.includes('>')) {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    });
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  function updateSwitch() {
    const sw = document.getElementById('langSwitch');
    if (!sw) return;
    sw.querySelectorAll('.lang-option').forEach(opt => {
      const active = opt.dataset.lang === currentLang;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-checked', String(active));
    });
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    applyLanguage(lang);
    updateSwitch();
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    updateSwitch();
    const sw = document.getElementById('langSwitch');
    if (sw) {
      sw.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', () => {
          const lang = opt.dataset.lang;
          if (lang !== currentLang) setLanguage(lang);
        });
      });
    }
  });
})();
