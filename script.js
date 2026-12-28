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

// 7. Penghitung total kunjungan website (page views)
const visitorCount = document.getElementById('visitor-count');

if (visitorCount) {
  const workspace = 'total-visitors67';
  const counterName = 'first-counter-6650';

  fetch(`https://api.counterapi.dev/v2/${workspace}/${counterName}/up`, { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error('Counter service unavailable');
      return response.json();
    })
    .then((result) => {
      const count = result?.data?.up_count ?? result?.value;
      if (typeof count === 'number' || typeof count === 'string') {
        visitorCount.textContent = Number(count).toLocaleString('id-ID');
      } else {
        throw new Error('Invalid counter response');
      }
    })
    .catch(() => {
      visitorCount.textContent = 'belum tersedia';
    });
}


// 8. 3D Travel Carousel: alur maju Graffiti -> Modding -> Computing
(() => {
  const carousel = document.getElementById('journeyCarousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.journey-slide'));
  const dots = Array.from(carousel.querySelectorAll('.journey-dot'));
  const previousButton = carousel.querySelector('[data-journey-prev]');
  const nextButton = carousel.querySelector('[data-journey-next]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersNoMotion = reduceMotion.matches;

  if (slides.length < 2) return;

  let currentIndex = 0;
  let autoSlideTimer = null;
  let carouselIsVisible = true;

  function renderCarousel() {
    slides.forEach((slide, index) => {
      slide.classList.remove('is-left', 'is-center', 'is-right');
      slide.removeAttribute('aria-current');

      if (index === currentIndex) {
        slide.classList.add('is-center');
        slide.setAttribute('aria-current', 'true');
      } else if (index === (currentIndex + 1) % slides.length) {
        // Slide selanjutnya berada di kiri; saat maju, susunan bergerak ke kanan.
        slide.classList.add('is-left');
      } else if (index === (currentIndex - 1 + slides.length) % slides.length) {
        slide.classList.add('is-right');
      }
    });

    dots.forEach((dot, index) => {
      const active = index === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
  }

  function stopAutoSlide() {
    if (autoSlideTimer !== null) {
      window.clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (prefersNoMotion || document.hidden || !carouselIsVisible) return;
    if (carousel.matches(':hover') || carousel.contains(document.activeElement)) return;

    autoSlideTimer = window.setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      renderCarousel();
    }, 3000);
  }

  function goTo(index) {
    currentIndex = (index + slides.length) % slides.length;
    renderCarousel();
    startAutoSlide();
  }

  previousButton?.addEventListener('click', () => goTo(currentIndex - 1));
  nextButton?.addEventListener('click', () => goTo(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.journeyTo));
    });
  });

  carousel.addEventListener('mouseenter', stopAutoSlide);
  carousel.addEventListener('mouseleave', startAutoSlide);
  carousel.addEventListener('focusin', stopAutoSlide);
  carousel.addEventListener('focusout', () => {
    window.setTimeout(startAutoSlide, 0);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoSlide();
    else startAutoSlide();
  });

  if ('IntersectionObserver' in window) {
    const carouselObserver = new IntersectionObserver((entries) => {
      carouselIsVisible = entries.some((entry) => entry.isIntersecting);
      if (carouselIsVisible) startAutoSlide();
      else stopAutoSlide();
    }, { threshold: 0.15 });
    carouselObserver.observe(carousel);
  }

  renderCarousel();
  startAutoSlide();
})();
