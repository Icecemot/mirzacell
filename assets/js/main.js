// ══════════════════════════════════════════════════════════
// KONFIGURASI NOMOR WHATSAPP
// GANTI NOMOR DI SINI: ubah 6281234567890 menjadi nomor toko
// (format: 62 + nomor HP tanpa angka 0 di depan)
// ══════════════════════════════════════════════════════════
const WA_NUMBER = '6281234567890';
const waLink = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Halo Mirzacell, saya mau bertanya 🙏');
document.getElementById('btn-wa-main').href = waLink;
document.getElementById('btn-wa-float').href = waLink;

// Tampilkan nomor WA (format 08xx) di kartu info
const waDisplay = '0' + WA_NUMBER.replace('62', '');
const waEl = document.getElementById('wa-number-text');
if (waDisplay.length >= 9) {
  waEl.textContent = waDisplay.slice(0, 4) + '-' + waDisplay.slice(4, 8) + '-' + waDisplay.slice(8);
}

// Tooltip tombol WA mengambang
const tooltip = document.getElementById('wa-tooltip');
setTimeout(() => tooltip.classList.add('show'), 1500);
setTimeout(() => tooltip.classList.remove('show'), 7000);

// ══════════════════════════════════════════════════════════
// STATUS BUKA (jam 07.00 - 21.00)
// Sesuaikan jam buka/tutup di sini jika berbeda
// ══════════════════════════════════════════════════════════
(function setOpenStatus() {
  const now = new Date();
  const h = now.getHours();
  const isOpen = h >= 7 && h < 21;
  const pill = document.getElementById('status-pill');
  const txt = document.getElementById('status-text');
  const hero = document.getElementById('hero-status');
  if (isOpen) {
    pill.className = 'status-pill status-open';
    pill.textContent = 'Buka';
    txt.textContent = 'Sekarang sedang buka — ayo mampir!';
    hero.textContent = 'Buka Sekarang · Sampai 21.00 WIB';
  } else {
    pill.className = 'status-pill status-closed';
    pill.textContent = 'Tutup';
    txt.textContent = 'Sedang tutup — buka jam 07.00 WIB';
    hero.textContent = 'Buka Setiap Hari · 07.00 – 21.00';
  }
})();

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
reveals.forEach(el => observer.observe(el));

// ── LIGHTBOX ──
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const catItems = Array.from(document.querySelectorAll('#catalog-grid .cat-item'));
let lbIndex = 0;

function openLightbox(i) {
  lbIndex = i;
  updateLightbox();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function updateLightbox() {
  const img = catItems[lbIndex].querySelector('img');
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = img.alt;
}
function closeLightbox() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
function lbStep(dir) {
  lbIndex = (lbIndex + dir + catItems.length) % catItems.length;
  updateLightbox();
}

catItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', (e) => { e.stopPropagation(); lbStep(-1); });
document.getElementById('lb-next').addEventListener('click', (e) => { e.stopPropagation(); lbStep(1); });
lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbStep(-1);
  if (e.key === 'ArrowRight') lbStep(1);
});

// ── TESTIMONI SLIDER ──
const track = document.getElementById('t-track');
const viewport = document.getElementById('t-viewport');
const slides = Array.from(track.children);
const dotsWrap = document.getElementById('t-dots');
let perView = 3;
let current = 0;
let maxIndex = 0;

function getPerView() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 992) return 2;
  return 3;
}
function layout() {
  perView = getPerView();
  maxIndex = Math.max(0, slides.length - perView);
  const width = viewport.clientWidth / perView;
  slides.forEach(s => { s.style.width = width + 'px'; });
  if (current > maxIndex) current = maxIndex;
  buildDots();
  go(current, false);
}
function buildDots() {
  dotsWrap.innerHTML = '';
  const pages = maxIndex + 1;
  for (let i = 0; i < pages; i++) {
    const d = document.createElement('button');
    d.className = 't-dot' + (i === current ? ' active' : '');
    d.setAttribute('aria-label', 'Halaman ' + (i + 1));
    d.addEventListener('click', () => go(i));
    dotsWrap.appendChild(d);
  }
}
function go(index, animate = true) {
  current = Math.max(0, Math.min(index, maxIndex));
  const w = slides[0].getBoundingClientRect().width;
  if (!animate) track.style.transition = 'none';
  track.style.transform = 'translateX(' + (-current * w) + 'px)';
  if (!animate) { void track.offsetWidth; track.style.transition = ''; }
  dotsWrap.querySelectorAll('.t-dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
}
document.getElementById('t-prev').addEventListener('click', () => go(current - 1));
document.getElementById('t-next').addEventListener('click', () => go(current + 1));
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(layout, 150);
});
layout();
