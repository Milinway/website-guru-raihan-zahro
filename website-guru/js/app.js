/* ============================================================
   Website Hari Guru — logika halaman
   1) Background pattern: tile di-flip vertikal bergantian
   2) Pindah halaman (beranda <-> ucapan per orang) lewat hash
   3) Carousel melingkar 27 foto (template dari data.js)
   4) Musik latar + suara ucapan
   ============================================================ */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1) Background pattern ---------- */
  const bg = $('#bg');
  const app = $('#app');
  const TILE_RATIO = 1277.3 / 720;      // tinggi : lebar pattern sesuai desain

  function buildBackground() {
    const w = Math.min(app.clientWidth, document.body.clientWidth);
    const tileH = Math.round(w * TILE_RATIO);
    const total = Math.max(document.documentElement.scrollHeight, innerHeight);
    const count = Math.ceil(total / tileH);
    bg.textContent = '';
    for (let i = 0; i < count; i++) {
      const t = document.createElement('div');
      t.className = 'tile' + (i % 2 ? ' flip' : '');   // tile genap di-flip vertikal -> sambungan mulus
      t.style.top = i * tileH + 'px';
      t.style.height = tileH + 'px';
      bg.appendChild(t);
    }
  }
  new ResizeObserver(buildBackground).observe(app);
  addEventListener('load', buildBackground);

  /* ---------- 4) Audio ---------- */
  const bgm = $('#bgm'), voice = $('#voice');
  const soundBtn = $('#soundBtn'), voiceBtn = $('#voiceBtn');
  const BGM_VOL = 0.35, BGM_DUCK = 0.1;
  let musicWanted = true;             // user belum mematikan musik
  bgm.volume = BGM_VOL;

  function setSoundUI() {
    const playing = !bgm.paused;
    soundBtn.setAttribute('aria-pressed', playing);
    soundBtn.setAttribute('aria-label', playing ? 'Matikan musik latar' : 'Putar musik latar');
  }
  function playBgm() { return bgm.play().then(setSoundUI).catch(() => {}); }

  soundBtn.addEventListener('click', () => {
    if (bgm.paused) { musicWanted = true; playBgm(); }
    else { musicWanted = false; bgm.pause(); setSoundUI(); }
  });
  // Browser memblokir autoplay -> mulai musik saat interaksi pertama
  const firstTouch = () => { if (musicWanted && bgm.paused) playBgm(); };
  addEventListener('pointerdown', firstTouch, { once: true });
  addEventListener('keydown', firstTouch, { once: true });

  function setVoiceUI(on) {
    voiceBtn.setAttribute('aria-pressed', on);
    $('.ic', voiceBtn).textContent = on ? '❚❚' : '▶';
    $('.lbl', voiceBtn).textContent = on ? 'Jeda ucapan' : 'Dengarkan ucapan';
    bgm.volume = on ? BGM_DUCK : BGM_VOL;     // musik latar dipelankan saat ucapan diputar
  }
  voiceBtn.addEventListener('click', () => {
    if (voice.paused) { voice.play().then(() => setVoiceUI(true)).catch(() => {}); if (musicWanted && bgm.paused) playBgm(); }
    else { voice.pause(); setVoiceUI(false); }
  });
  voice.addEventListener('ended', () => setVoiceUI(false));
  voice.addEventListener('pause', () => setVoiceUI(false));

  /* ---------- 3) Carousel melingkar ---------- */
  const N = SISWA.length;                 // 27
  const STEP = 45;                        // 8 slot -> 45° per slot
  const MIN_OFF = -3, MAX_OFF = 4;        // posisi yang terlihat relatif terhadap foto terpilih
  const ring = $('#ring');
  const selImg = $('#selImg'), pesanText = $('#pesanText'), counter = $('#counter');
  const prevBtn = $('#prevBtn'), nextBtn = $('#nextBtn');
  let sel = 0;

  // Template: satu elemen bulat per siswa
  const items = SISWA.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'person';
    b.setAttribute('aria-label', `${i + 1}. ${s.nama}`);
    const im = document.createElement('img');
    im.src = `assets/head/${pad(i + 1)}.webp`;
    im.alt = '';
    im.decoding = 'async';
    b.appendChild(im);
    b.addEventListener('click', () => go(i));
    ring.appendChild(b);
    return b;
  });

  // Preload foto profil + gambar tombol "ditekan"
  ['kiri_true', 'kanan_true'].forEach((n) => { new Image().src = `assets/img/${n}.png`; });
  SISWA.forEach((_, i) => { new Image().src = `assets/profil/${pad(i + 1)}.webp`; });

  function render(animate = true) {
    items.forEach((el, i) => {
      const off = i - sel;
      const visible = off >= MIN_OFF && off <= MAX_OFF;
      // sudut dijepit supaya foto yang masuk/keluar bergerak di belakang kartu (bawah-tengah)
      const a = Math.max(MIN_OFF - 1, Math.min(MAX_OFF + 1, off)) * STEP;
      el.style.setProperty('--a', a + 'deg');
      el.classList.toggle('is-hidden', !visible);
      el.classList.toggle('is-selected', off === 0);
      el.tabIndex = visible ? 0 : -1;
      el.setAttribute('aria-current', off === 0 ? 'true' : 'false');
    });

    const swap = (el, fn) => {
      if (!animate || reduceMotion) return fn();
      el.classList.add('swap');
      setTimeout(() => { fn(); el.classList.remove('swap'); }, 160);
    };
    const s = SISWA[sel];
    swap(selImg, () => { selImg.src = `assets/profil/${pad(sel + 1)}.webp`; selImg.alt = s.nama; });
    swap(pesanText, () => { pesanText.textContent = `“${s.pesan}”`; });
    counter.textContent = `${sel + 1} / ${N}`;

    // tombol "sebelumnya" hilang di foto pertama, "berikutnya" hilang di foto terakhir
    prevBtn.classList.toggle('is-off', sel === 0);
    nextBtn.classList.toggle('is-off', sel === N - 1);
    prevBtn.disabled = sel === 0;
    nextBtn.disabled = sel === N - 1;
  }

  function go(i) {
    const n = Math.max(0, Math.min(N - 1, i));
    if (n === sel) return;
    sel = n;
    render();
  }
  prevBtn.addEventListener('click', () => go(sel - 1));
  nextBtn.addEventListener('click', () => go(sel + 1));

  // Efek "ditekan" juga untuk keyboard
  [[prevBtn, 'ArrowLeft'], [nextBtn, 'ArrowRight']].forEach(([btn, key]) => {
    addEventListener('keydown', (e) => { if (e.key === key && inCarousel()) btn.classList.add('is-pressed'); });
    addEventListener('keyup',   (e) => { if (e.key === key) btn.classList.remove('is-pressed'); });
  });
  addEventListener('keydown', (e) => {
    if (!inCarousel()) return;
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(sel - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(sel + 1); }
  });

  // Geser (swipe) di layar sentuh
  const stage = $('#stage');
  let x0 = null;
  stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 45 && inCarousel()) go(sel + (dx < 0 ? 1 : -1));
  });

  /* ---------- 2) Pindah halaman ---------- */
  const home = $('#view-home'), car = $('#view-carousel');
  const inCarousel = () => !car.hidden;

  function route() {
    const toCarousel = location.hash === '#ucapan-per-orang';
    home.hidden = toCarousel;
    car.hidden = !toCarousel;
    if (toCarousel) {
      if (!voice.paused) voice.pause();
      render(false);
    }
    scrollTo({ top: 0, behavior: 'auto' });
    requestAnimationFrame(buildBackground);
  }
  $('#backLink').addEventListener('click', (e) => {
    e.preventDefault();
    history.pushState(null, '', location.pathname + location.search);
    route();
  });
  addEventListener('hashchange', route);
  addEventListener('popstate', route);
  route();
})();
