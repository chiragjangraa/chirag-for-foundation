/* Chirag Foundation - Site Scripts */

document.addEventListener('DOMContentLoaded', () => {

  // ---- AOS init ----
  if (window.AOS) {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  // ---- Navbar scroll ----
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (window.scrollY > 30) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');

    // Scroll progress
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    const bar = document.getElementById('scrollProgress');
    if (bar) bar.style.width = scrolled + '%';

    // Back to top
    const btt = document.getElementById('backToTop');
    if (btt) btt.classList.toggle('show', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // ---- Back to top ----
  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Theme toggle ----
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('chirag-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
  themeBtn?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    localStorage.setItem('chirag-theme', cur);
    updateThemeIcon(cur);
  });
  function updateThemeIcon(mode) {
    if (!themeBtn) return;
    themeBtn.innerHTML = mode === 'dark'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }

  // ---- Counter animation ----
  const counters = document.querySelectorAll('[data-counter]');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.counter, 10);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 80));
    const tick = () => {
      current += step;
      if (current >= target) { el.textContent = target.toLocaleString() + suffix; return; }
      el.textContent = current.toLocaleString() + suffix;
      requestAnimationFrame(tick);
    };
    tick();
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); io.unobserve(e.target); }
    });
  }, { threshold: .4 });
  counters.forEach(c => io.observe(c));

  // ---- Swipers ----
  if (window.Swiper) {
    if (document.querySelector('.stories-swiper')) {
      new Swiper('.stories-swiper', {
        slidesPerView: 1, spaceBetween: 24, loop: true,
        autoplay: { delay: 4500, disableOnInteraction: false },
        pagination: { el: '.stories-swiper .swiper-pagination', clickable: true },
        breakpoints: { 640: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }
      });
    }
    if (document.querySelector('.testimonials-swiper')) {
      new Swiper('.testimonials-swiper', {
        slidesPerView: 1, spaceBetween: 24, loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.testimonials-swiper .swiper-pagination', clickable: true },
        breakpoints: { 768: { slidesPerView: 2 } }
      });
    }
  }

  // ---- Countdown ----
  const cd = document.getElementById('countdown');
  if (cd) {
    const target = new Date(cd.dataset.target).getTime();
    const tick = () => {
      const now = Date.now();
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / 86400000); diff -= d * 86400000;
      const h = Math.floor(diff / 3600000); diff -= h * 3600000;
      const m = Math.floor(diff / 60000); diff -= m * 60000;
      const s = Math.floor(diff / 1000);
      cd.querySelector('[data-d]').textContent = String(d).padStart(2,'0');
      cd.querySelector('[data-h]').textContent = String(h).padStart(2,'0');
      cd.querySelector('[data-m]').textContent = String(m).padStart(2,'0');
      cd.querySelector('[data-s]').textContent = String(s).padStart(2,'0');
    };
    tick(); setInterval(tick, 1000);
  }

  // ---- Impact calculator ----
  const calcRange = document.getElementById('calcRange');
  if (calcRange) {
    const update = () => {
      const amt = parseInt(calcRange.value, 10);
      document.getElementById('calcAmount').textContent = '₹' + amt.toLocaleString();
      document.getElementById('calcStudents').textContent = Math.max(1, Math.floor(amt / 500));
      document.getElementById('calcWorkshops').textContent = Math.max(1, Math.floor(amt / 2500));
    };
    calcRange.addEventListener('input', update); update();
  }

  // ---- Newsletter + volunteer form (demo) ----
  document.querySelectorAll('[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const original = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-check"></i> Thank you!';
      form.reset();
      setTimeout(() => { btn.disabled = false; btn.innerHTML = original; }, 2500);
    });
  });

  // ---- Active nav link ----
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
});
