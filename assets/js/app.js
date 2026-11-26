const STORAGE_KEYS = {
  nickname: 'cyberhub_nickname',
};

/**
 * Draws subtle Matrix-style falling characters on the background canvas.
 */
function initMatrixBackground() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const chars = '01KALI_NMAP_WHOIS_>_$#';
  const fontSize = 14;
  let columns = 0;
  let drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  }

  resize();
  window.addEventListener('resize', resize);

  setInterval(() => {
    ctx.fillStyle = 'rgba(6, 9, 15, 0.09)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff9d';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i += 1) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 1;
    }
  }, 55);
}

/**
 * Initializes Page 1 (Nickname Entry).
 */
function initLoginPage() {
  const form = document.getElementById('login-form');
  const input = document.getElementById('nickname-input');
  const errorEl = document.getElementById('login-error');

  if (!form || !input) return;

  const saved = localStorage.getItem(STORAGE_KEYS.nickname);
  if (saved) {
    input.value = saved;
  }

  document.querySelectorAll('.nick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.nick || '';
      if (errorEl) errorEl.textContent = '';
      input.focus();
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nickname = input.value.trim().replace(/^@+/, '');

    if (nickname.length < 2) {
      if (errorEl) errorEl.textContent = 'Kamida 2 ta belgidan iborat nikneym kiriting.';
      input.focus();
      return;
    }

    localStorage.setItem(STORAGE_KEYS.nickname, nickname);
    window.location.href = `dashboard.html?nick=${encodeURIComponent(nickname)}`;
  });
}

/**
 * Resolves the active nickname from URL or localStorage.
 */
function resolveNickname() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('nick');

  if (fromQuery && fromQuery.trim().length >= 2) {
    const clean = fromQuery.trim().replace(/^@+/, '');
    localStorage.setItem(STORAGE_KEYS.nickname, clean);
    return clean;
  }

  const fromStorage = localStorage.getItem(STORAGE_KEYS.nickname);
  if (fromStorage && fromStorage.trim().length >= 2) {
    return fromStorage.trim();
  }

  return null;
}

/**
 * Initializes Page 2 (Dashboard: Tools & Gallery).
 */
function initDashboardPage() {
  const nickname = resolveNickname();
  if (!nickname) {
    window.location.replace('index.html');
    return;
  }

  const navNick = document.getElementById('display-nickname');
  const heroNick = document.getElementById('hero-nickname');
  if (navNick) navNick.textContent = `@${nickname}`;
  if (heroNick) heroNick.textContent = `@${nickname}`;

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.nickname);
      window.location.href = 'index.html';
    });
  }

  // Copy buttons for terminal commands
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cmd = btn.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(cmd);
        const original = btn.textContent;
        btn.textContent = 'Nusxalandi!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1400);
      } catch {
        btn.textContent = 'Xato';
      }
    });
  });

  // Category filter tabs for secondary tools
  const filterBtns = document.querySelectorAll('.filter-btn');
  const toolCards = document.querySelectorAll('.tool-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      toolCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Image Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (!img || !lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = el.dataset.lightbox || img.alt;
      lightbox.classList.add('open');
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMatrixBackground();
  const page = document.body.dataset.page;
  if (page === 'login') {
    initLoginPage();
  } else if (page === 'dashboard') {
    initDashboardPage();
  }
});
