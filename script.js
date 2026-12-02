import { getMonoPresetState } from './mono-presets.js';

const init = () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const demoThemeBtn = document.getElementById('demoThemeBtn');
  const burgerBtn = document.getElementById('burgerBtn');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollLine = document.getElementById('scrollLine');

  const storedTheme = localStorage.getItem('fishi-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    root.setAttribute('data-theme', storedTheme);
  }

  let scheduleFieldDraw = () => {};
  const toggleTheme = () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('fishi-theme', next);
    scheduleFieldDraw();
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  if (demoThemeBtn) {
    demoThemeBtn.addEventListener('click', toggleTheme);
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
  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollLine && docHeight > 0) {
      scrollLine.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / docHeight))})`;
    }

    const pos = scrollTop + 140;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  const botFeed = document.getElementById('botFeed');
  const botReplies = {
    '/start': 'Сессия запущена. Бот готов к работе.',
    '/help': 'Команды: автоматизация, API, базы данных.',
    '/status': 'Online · Пинг 14 мс · Все модули в норме.'
  };

  document.querySelectorAll('.bot-cmd').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!botFeed) return;
      const cmd = btn.getAttribute('data-cmd') || '/start';
      const uMsg = document.createElement('div');
      uMsg.className = 'b-msg b-user';
      uMsg.textContent = cmd;
      botFeed.appendChild(uMsg);

      const bMsg = document.createElement('div');
      bMsg.className = 'b-msg b-bot';
      bMsg.textContent = botReplies[cmd] || 'Команда выполнена.';
      botFeed.appendChild(bMsg);

      while (botFeed.children.length > 4) {
        botFeed.removeChild(botFeed.firstChild);
      }
      botFeed.scrollTop = botFeed.scrollHeight;
    });
  });

  const tmaStatus = document.getElementById('tmaStatus');
  document.querySelectorAll('.tma-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.tma-opt').forEach((el) => el.classList.remove('ok', 'bad'));
      const isOk = opt.getAttribute('data-correct') === 'true';
      opt.classList.add(isOk ? 'ok' : 'bad');
      if (tmaStatus) {
        tmaStatus.textContent = isOk
          ? 'Верно! 2¹⁰ = 1024, 1024 mod 7 = 2.'
          : 'Неверно. Подсказка: 2³ ≡ 1 (mod 7).';
      }
    });
  });

  const monoEqBars = document.getElementById('monoEqBars');
  const monoReadout = document.getElementById('monoDspReadout');
  const monoPlayBtn = document.getElementById('monoPlayBtn');
  const monoPlayIcon = document.getElementById('monoPlayIcon');
  const monoFxBtns = document.querySelectorAll('.mono-fx-btn');
  let activeMonoPreset = 'flat';
  let isMonoPlaying = true;

  const renderMonoPreview = () => {
    const state = getMonoPresetState(activeMonoPreset, isMonoPlaying);
    if (monoReadout) {
      monoReadout.textContent = state.statusText;
    }
    if (monoPlayIcon) {
      monoPlayIcon.textContent = state.isPlaying ? '⏸' : '▶';
    }
    if (monoPlayBtn) {
      monoPlayBtn.setAttribute('aria-pressed', String(state.isPlaying));
    }
    if (monoEqBars) {
      monoEqBars.classList.toggle('playing', state.isPlaying);
      const bars = monoEqBars.querySelectorAll('span');
      bars.forEach((bar, index) => {
        const height = state.bars[index % state.bars.length];
        bar.style.height = `${height}%`;
      });
    }
  };

  if (monoFxBtns.length > 0) {
    monoFxBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        monoFxBtns.forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        activeMonoPreset = btn.getAttribute('data-mono-preset') || 'flat';
        renderMonoPreview();
      });
    });
    renderMonoPreview();
  }

  if (monoPlayBtn) {
    monoPlayBtn.addEventListener('click', () => {
      isMonoPlaying = !isMonoPlaying;
      renderMonoPreview();
    });
  }

  const monoModal = document.getElementById('monoModal');
  const openMonoModalBtn = document.getElementById('openMonoModalBtn');
  const openMonoShotBtn = document.getElementById('openMonoShotBtn');
  const closeMonoModalBtn = document.getElementById('closeMonoModalBtn');

  const openMonoModal = () => {
    if (monoModal && typeof monoModal.showModal === 'function') {
      monoModal.showModal();
      const body = monoModal.querySelector('.mono-modal-body');
      if (body) {
        body.scrollTop = 0;
      }
    }
  };

  if (openMonoModalBtn) {
    openMonoModalBtn.addEventListener('click', openMonoModal);
  }
  if (openMonoShotBtn) {
    openMonoShotBtn.addEventListener('click', openMonoModal);
  }
  if (closeMonoModalBtn && monoModal) {
    closeMonoModalBtn.addEventListener('click', () => monoModal.close());
  }
  if (monoModal) {
    monoModal.addEventListener('click', (e) => {
      if (e.target === monoModal) {
        monoModal.close();
      }
    });
  }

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

  const canvas = document.getElementById('fieldCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let rafId = 0;
    const spacing = 44;
    const draw = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute('data-theme') === 'light';
      ctx.fillStyle = isLight ? 'rgba(17, 17, 20, 0.14)' : 'rgba(255, 255, 255, 0.11)';

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          let ox = 0;
          let oy = 0;
          let r = 1.1;

          if (dist < 150 && dist > 0.1) {
            const force = (1 - dist / 150) * 9;
            ox = -(dx / dist) * force;
            oy = -(dy / dist) * force;
            r = 1.1 + (1 - dist / 150) * 1.1;
          }

          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    scheduleFieldDraw = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', () => {
      resize();
      scheduleFieldDraw();
    }, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      scheduleFieldDraw();
    }, { passive: true });

    resize();
    scheduleFieldDraw();
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
