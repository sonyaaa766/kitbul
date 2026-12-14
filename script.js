/* ============================================================
   КИТБУЛЬ — скрипты сайта
   Прелоадер • меню • анимации • счётчики • лайтбокс • видео
   ============================================================ */

// ---------- 1. ПРЕЛОАДЕР ----------
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  setTimeout(() => pre.classList.add('hide'), 600);
});

// ---------- 2. ШАПКА: ТЕНЬ ПРИ СКРОЛЛЕ ----------
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ---------- 3. БУРГЕР-МЕНЮ ----------
const burger = document.getElementById('burger');
burger.addEventListener('click', () => header.classList.toggle('nav-open'));
document.querySelectorAll('.nav-links a').forEach(link =>
  link.addEventListener('click', () => header.classList.remove('nav-open'))
);

// ---------- 4. ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ ПРИ ПРОКРУТКЕ ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = (e.target.dataset.delay || (i % 4) * 0.1) + 's';
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---------- 5. АНИМИРОВАННЫЕ СЧЁТЧИКИ ----------
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.target, dur = 1600, start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
counters.forEach(c => counterObserver.observe(c));

// ---------- 6. ЛАЙТБОКС ГАЛЕРЕИ ----------
const galleryImgs = [...document.querySelectorAll('.g-item img')];
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let lbIndex = 0;

function openLightbox(i) {
  lbIndex = i;
  lbImg.src = galleryImgs[i].src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function navLightbox(dir) {
  lbIndex = (lbIndex + dir + galleryImgs.length) % galleryImgs.length;
  lbImg.src = galleryImgs[lbIndex].src;
}
galleryImgs.forEach((img, i) => img.parentElement.addEventListener('click', () => openLightbox(i)));
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => navLightbox(-1));
document.getElementById('lbNext').addEventListener('click', () => navLightbox(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navLightbox(-1);
  if (e.key === 'ArrowRight') navLightbox(1);
});

// ---------- 7. ВИДЕО: ЗАГРУЗКА ПО КЛИКУ (facade) ----------
const facade = document.getElementById('videoFacade');
function playVideo() {
  facade.innerHTML = '<iframe src="https://www.youtube.com/embed/w3asloAm?autoplay=1&rel=0" ' +
    'title="Kitbull — Pixar SparkShorts" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
}
facade.addEventListener('click', playVideo);
facade.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') playVideo(); });

// ---------- 8. АККОРДЕОН ФАКТОВ ----------
document.querySelectorAll('.acc-item').forEach(item => {
  item.querySelector('.acc-head').addEventListener('click', () => {
    const body = item.querySelector('.acc-body');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.acc-body').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ---------- 9. КНОПКА «НАВЕРХ» ----------
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600));
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---------- 10. ПАРАЛЛАКС ЭМОДЗИ В HERO ----------
document.querySelector('.hero').addEventListener('mousemove', e => {
  const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
  document.querySelectorAll('.float-item').forEach(item => {
    const s = +item.dataset.speed;
    item.style.translate = `${x * s * 10}px ${y * s * 10}px`;
  });
});

// ---------- 11. 🐾 СЛЕД ИЗ ЛАПОК ЗА КУРСОРОМ ----------
let lastPaw = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastPaw < 160 || e.pointerType === 'touch') return; // не чаще раза в 160 мс
  lastPaw = now;
  const paw = document.createElement('span');
  paw.className = 'paw-trail';
  paw.textContent = '🐾';
  paw.style.left = e.clientX + 'px';
  paw.style.top = e.clientY + 'px';
  paw.style.setProperty('--r', (Math.random() * 60 - 30) + 'deg');
  document.body.appendChild(paw);
  setTimeout(() => paw.remove(), 1000);
});

// ---------- 12. СМЕНА «НАСТРОЕНИЯ» В ПОДВАЛЕ ----------
const moods = ['🐱 + 🐶 = 💛', '😿 → 😻', '🧶 + 🐾 = 🎉', '🏡 = ❤️', '💪 + 🥺 = 🤝'];
let moodIdx = 0;
setInterval(() => {
  moodIdx = (moodIdx + 1) % moods.length;
  document.getElementById('moodEmoji').textContent = moods[moodIdx];
}, 2500);

console.log('%c🐾 Китбуль: дружба там, где её не ждут 💛',
  'font-size:16px;font-weight:bold;background:linear-gradient(90deg,#f107a3,#7b2ff7);color:#fff;padding:8px 16px;border-radius:8px');