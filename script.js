// 1. Tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

const isDesktop = window.matchMedia('(pointer: fine)').matches;

// 2. Kursor custom fade + jejak bintang "Amad" + ledakan bintang saat klik (desktop)
if (isDesktop) {
  const cursor = document.getElementById('customCursor');
  const starSymbols = ['Amad'];
  const starColors = ['#ffffff', '#646464', '#bae6fd', '#e4e4e7'];

  let fadeTimer = null;
  let lastTrailTime = 0;

  function createStar(x, y, options = {}) {
    const {
      className = 'cursor-star',
      minSize = 8,
      sizeRange = 12,
      driftX = `${(Math.random() - 0.5) * 40}px`,
      driftY = `${Math.random() * 35 + 10}px`,
      duration = 850
    } = options;

    const star = document.createElement('span');
    star.className = className;
    star.textContent = starSymbols[Math.floor(Math.random() * starSymbols.length)];
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.fontSize = `${Math.random() * sizeRange + minSize}px`;
    star.style.color = starColors[Math.floor(Math.random() * starColors.length)];

    if (className === 'click-star') {
      star.style.setProperty('--burst-x', driftX);
      star.style.setProperty('--burst-y', driftY);
    } else {
      star.style.setProperty('--drift-x', driftX);
      star.style.setProperty('--drift-y', driftY);
    }

    document.body.appendChild(star);

    setTimeout(() => {
      star.remove();
    }, duration);
  }

  // Gerakan kursor + fade saat diam + jejak bintang
  window.addEventListener('mousemove', (e) => {
    if (cursor) {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.classList.add('is-visible');
      cursor.classList.remove('is-faded');

      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => {
        cursor.classList.add('is-faded');
      }, 700);
    }

    const now = Date.now();
    if (now - lastTrailTime < 20) return;
    lastTrailTime = now;

    const offsetX = (Math.random() - 0.5) * 16;
    const offsetY = (Math.random() - 0.5) * 16;
    createStar(e.clientX + offsetX, e.clientY + offsetY);
  });

  // Kursor memudar saat keluar dari jendela browser
  document.addEventListener('mouseleave', () => {
    if (cursor) {
      cursor.classList.remove('is-visible', 'is-faded', 'is-hover');
    }
  });

  // Efek membesar saat hover elemen interaktif
  if (cursor) {
    document.querySelectorAll('a, button, .skill-tag, .project-card').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  }

  // Ledakan bintang saat klik
  window.addEventListener('click', (e) => {
    const starCount = 5;

    for (let i = 0; i < starCount; i++) {
      const angle = (Math.PI * 2 * i) / starCount + (Math.random() - 0.5) * 0.35;
      const distance = Math.random() * 55 + 25;
      const burstX = `${Math.cos(angle) * distance}px`;
      const burstY = `${Math.sin(angle) * distance}px`;

      createStar(e.clientX, e.clientY, {
        className: 'click-star',
        minSize: 10,
        sizeRange: 10,
        driftX: burstX,
        driftY: burstY,
        duration: 750
      });
    }
  });

  // 3. Animasi 3D tilt + spotlight halus pada kartu proyek
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

// 4. Klik username Discord untuk menyalin ke clipboard
const copyDiscordBtn = document.getElementById('copyDiscord');
const toast = document.getElementById('toast');
let toastTimer = null;

if (copyDiscordBtn && toast) {
  copyDiscordBtn.addEventListener('click', () => {
    const username = copyDiscordBtn.textContent.trim();
    navigator.clipboard.writeText(username).then(() => {
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 2200);
    });
  });
}

// 5. Animasi muncul (reveal) saat section masuk ke layar
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 6. Penanda menu navigasi aktif saat scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});