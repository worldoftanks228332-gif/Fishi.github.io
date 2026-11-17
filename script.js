/* =========================================================
   ОСНОВНОЙ СКРИПТ ПОРТФОЛИО FISHI
   1. Переключение тёмной / светлой темы с сохранением выбора
   2. Мобильное бургер-меню
   3. Плавное появление элементов при прокрутке (IntersectionObserver)
   4. Подсветка активного пункта меню при скролле
   5. Копирование никнейма Discord в буфер обмена
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const burgerBtn = document.getElementById('burgerBtn');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  /* ---------------------------------------------------------
     1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (DARK / LIGHT)
     --------------------------------------------------------- */
  const savedTheme = localStorage.getItem('fishi-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', nextTheme);
      localStorage.setItem('fishi-theme', nextTheme);
    });
  }

  /* ---------------------------------------------------------
     2. МОБИЛЬНОЕ МЕНЮ (БУРГЕР)
     --------------------------------------------------------- */
  if (burgerBtn && nav) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      burgerBtn.classList.toggle('open', isOpen);
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Закрываем меню при клике на любую ссылку
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        burgerBtn.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------------------
     3. АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ ПРИ ПРОКРУТКЕ
     --------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Запасной вариант для старых браузеров
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* ---------------------------------------------------------
     4. ПОДСВЕТКА АКТИВНОГО РАЗДЕЛА В ШАПКЕ
     --------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');

  const updateActiveNav = () => {
    const scrollY = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------------------------------------------------------
     5. КОПИРОВАНИЕ НИКНЕЙМА DISCORD ПО КЛИКУ
     --------------------------------------------------------- */
  const copyDiscordBtn = document.getElementById('copyDiscordBtn');
  const discordActionText = document.getElementById('discordActionText');
  const toast = document.getElementById('toast');
  let toastTimeout;

  if (copyDiscordBtn) {
    copyDiscordBtn.addEventListener('click', async () => {
      const username = copyDiscordBtn.getAttribute('data-discord') || 'iopossa';

      try {
        await navigator.clipboard.writeText(username);
      } catch (err) {
        // Резервный способ копирования
        const tempInput = document.createElement('input');
        tempInput.value = username;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      if (discordActionText) {
        discordActionText.textContent = 'Скопировано!';
        setTimeout(() => {
          discordActionText.textContent = 'Скопировать';
        }, 2200);
      }

      if (toast) {
        toast.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
          toast.classList.remove('show');
        }, 2800);
      }
    });
  }
});
