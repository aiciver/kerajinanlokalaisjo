// Durasi splash (ms)
const SPLASH_DURATION = 5000; // ubah sesuai kebutuhan

document.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash');
  const skipBtn = document.getElementById('skip-btn');
  if (!splash) return;

  // Jika user memilih reduced-motion, lewati animasi cepat
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reduced ? 0 : SPLASH_DURATION;

  let timer = setTimeout(() => finishSplash(), duration);

  skipBtn?.addEventListener('click', () => {
    clearTimeout(timer);
    finishSplash();
  });

  function finishSplash() {
    // fade out
    splash.classList.add('splash-hide');
    // tunggu transisi lalu redirect ke beranda
setTimeout(() => {
    window.location.href = "beranda.html";
}, 5000); // 5000ms = 5 detik
  }
});
// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.carousel-track-wrapper');
  const track = wrapper ? wrapper.querySelector('.carousel-track') : null;
  if (!wrapper || !track) return;

  const slides = Array.from(track.children).filter(el => el.classList.contains('carousel-slide'));
  if (!slides.length) return;

  const delay = 3000; // waktu tiap slide (ms)
  let idx = 0;
  let timer = null;

  function scrollToIndex(i) {
    idx = (i + slides.length) % slides.length;
    const slide = slides[idx];
    // scrollLeft ke posisi slide
    wrapper.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
  }

  function next() { scrollToIndex(idx + 1); }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, delay);
  }
  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  // pause on hover / focus
  wrapper.addEventListener('mouseenter', stopAuto);
  wrapper.addEventListener('mouseleave', startAuto);
  wrapper.addEventListener('focusin', stopAuto);
  wrapper.addEventListener('focusout', startAuto);

  // jaga posisi saat resize
  window.addEventListener('resize', () => scrollToIndex(idx));

  // inisiasi
  startAuto();
});

