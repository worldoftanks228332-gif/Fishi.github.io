document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const burgerBtn = document.getElementById('burgerBtn');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  const storedTheme = localStorage.getItem('fishi-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    root.setAttribute('data-theme', storedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('fishi-theme', next);
    });
  }

  if (burgerBtn && nav) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      burgerBtn.classList.toggle('open', isOpen);
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        burgerBtn.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  const sections = document.querySelectorAll('section[id]');
  const syncNav = () => {
    const pos = window.scrollY + 130;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  const copyBtn = document.getElementById('copyDiscordBtn');
  const copyLabel = document.getElementById('discordCopyLabel');
  const toast = document.getElementById('toast');
  let timer;

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const tag = copyBtn.getAttribute('data-discord') || 'iopossa';
      try {
        await navigator.clipboard.writeText(tag);
      } catch {
        const input = document.createElement('input');
        input.value = tag;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }

      if (copyLabel) {
        copyLabel.textContent = 'Скопировано';
        setTimeout(() => {
          copyLabel.textContent = 'Копировать';
        }, 2000);
      }

      if (toast) {
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove('show'), 2500);
      }
    });
  }
});
