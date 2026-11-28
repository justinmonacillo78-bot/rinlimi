/* =========================================================
   Birthday Book — page transitions (no scroll)
   Letters = Pack B (Romantic & Intimate)
   ========================================================= */

// ============ MUSIC ============
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let playing = false;

musicBtn.addEventListener('click', () => {
  if (playing) {
    music.pause();
    musicBtn.classList.remove('playing');
  } else {
    music.play().catch(() => {});
    musicBtn.classList.add('playing');
  }
  playing = !playing;
});

document.body.addEventListener('click', () => {
  if (!playing) {
    music.play().then(() => {
      playing = true;
      musicBtn.classList.add('playing');
    }).catch(() => {});
  }
}, { once: true });

// =========================================================
// PAGE NAVIGATION
// =========================================================
const pages = document.querySelectorAll('.page');
let currentPage = 1;
let isTransitioning = false;

function goToPage(target, direction) {
  if (isTransitioning) return;
  const t = parseInt(target, 10);
  if (t === currentPage || !t) return;
  if (t < 1 || t > pages.length) return;

  isTransitioning = true;
  const currentEl = document.querySelector(`.page[data-page="${currentPage}"]`);
  const nextEl    = document.querySelector(`.page[data-page="${t}"]`);
  const goingBack = t < currentPage;

  nextEl.classList.remove('flip-back');
  if (goingBack) nextEl.classList.add('flip-back');

  requestAnimationFrame(() => {
    currentEl.classList.remove('is-active');
    nextEl.classList.add('is-active');
    currentPage = t;
  });

  setTimeout(() => {
    isTransitioning = false;
  }, 950);

  document.querySelectorAll('video').forEach(v => {
    if (!nextEl.contains(v)) v.pause();
  });
}

document.querySelectorAll('[data-goto]').forEach(btn => {
  btn.addEventListener('click', () => {
    goToPage(btn.dataset.goto);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    if (document.activeElement.tagName === 'INPUT') return;
    if (currentPage < pages.length) goToPage(currentPage + 1);
  }
  if (e.key === 'ArrowLeft') {
    if (currentPage > 1) goToPage(currentPage - 1);
  }
  if (e.key === 'Escape') {
    closeLetter();
    closeLightbox();
  }
});

// swipe support (mobile)
let touchStartX = 0;
let touchEndX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) < 60) return;
  if (document.querySelector('.letter-modal.open')) return;
  if (document.querySelector('.lightbox.open')) return;
  if (diff > 0) {
    if (currentPage < pages.length) goToPage(currentPage + 1);
  } else {
    if (currentPage > 1) goToPage(currentPage - 1);
  }
}, { passive: true });

// =========================================================
// CAKE
// =========================================================
function blowCandles() {
  const candles = document.getElementById('candles');
  const hint = document.getElementById('cakeHint');
  if (candles.classList.contains('blown')) return;
  candles.classList.add('blown');
  hint.textContent = "wish granted, love ♡";
  burstHeartsAt(window.innerWidth / 2, window.innerHeight / 2);
}

// =========================================================
// LETTERS — PACK B (Romantic & Intimate)
// =========================================================
const letters = [
  {
    eyebrow: "Letter No. 01",
    heading: "If you only knew",
    body: `
      <p>If you only knew how often I think about you — not in a dramatic way, just in the small, ordinary moments. When I'm making coffee. When I'm driving. When something funny happens and my first thought is <em>I can't wait to tell her</em>.</p>
      <p>You're threaded through my whole day. Quietly. Constantly. Sweetly.</p>
      <p>If you only knew — but I hope, a little, you already do.</p>
    `,
    sig: "— you're everywhere in my day."
  },
  {
    eyebrow: "Letter No. 02",
    heading: "What you do to my heart",
    body: `
      <p>You make it bigger. That's the simplest way to say it.</p>
      <p>Before you, I thought I knew what love felt like. You showed me it's softer than that. Quieter. More patient. More fun. More <em>mine</em>.</p>
      <p>You didn't change my heart. You just taught it a new rhythm — and now it only knows how to beat in time with yours.</p>
    `,
    sig: "— you taught my heart a new song."
  },
  {
    eyebrow: "Letter No. 03",
    heading: "The version of me with you",
    body: `
      <p>I'm better with you. Not in the way songs are written — in a smaller, realer way.</p>
      <p>I'm more patient. I laugh more. I notice things I used to walk past — the light in a room, the way a good cup of coffee tastes when someone is sitting across from me.</p>
      <p>You didn't fix me. You just reminded me of the version of myself I actually like.</p>
    `,
    sig: "— thank you for that."
  },
  {
    eyebrow: "Letter No. 04",
    heading: "What forever means to me",
    body: `
      <p>Forever is a big word. I want to be careful with it.</p>
      <p>So let me be specific: I want to be there for the boring days. The sick days. The days where we can't agree on dinner, and the days where we don't even have to talk, because we know.</p>
      <p>If that's what forever is — then yes. I want it with you. Every ordinary, perfect day of it.</p>
    `,
    sig: "— always, always yours."
  }
];

const letterModal = document.getElementById('letterModal');
const letterEyebrow = document.getElementById('letterEyebrow');
const letterHeading = document.getElementById('letterHeading');
const letterBody = document.getElementById('letterBody');
const letterSig = document.getElementById('letterSig');

function openLetter(i) {
  const l = letters[i];
  letterEyebrow.textContent = l.eyebrow;
  letterHeading.textContent = l.heading;
  letterBody.innerHTML = l.body;
  letterSig.textContent = l.sig;
  letterModal.classList.add('open');
}
function closeLetter() {
  letterModal.classList.remove('open');
}

// =========================================================
// FLOWERS
// =========================================================
const flowerNotes = [
  "A rose, because you're the softest thing that's ever happened to me — and also the most unforgettable.",
  "A peony, because they only bloom for a little while, and I think the whole point is to notice them while they're here. I noticed you. I never stopped.",
  "A blossom, because it's the flower that comes back every spring. Like how I feel about you, again and again, in every season."
];

function revealFlower(i) {
  const placeholder = document.querySelector('.flower-note-placeholder');
  const textEl = document.getElementById('flowerNoteText');
  placeholder.classList.add('hide');
  textEl.classList.remove('show');
  void textEl.offsetWidth;
  textEl.textContent = flowerNotes[i];
  textEl.classList.add('show');
}

// =========================================================
// LIGHTBOX
// =========================================================
function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// =========================================================
// HEART BURST
// =========================================================
function burstHeartsAt(x, y, count = 26) {
  const glyphs = ['♡', '♡', '♥', '♡'];
  for (let i = 0; i < count; i++) {
    const h = document.createElement('span');
    h.className = 'heart-particle';
    h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 180;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    h.style.setProperty('--dx', dx + 'px');
    h.style.setProperty('--dy', dy + 'px');
    h.style.fontSize = (14 + Math.random() * 18) + 'px';
    h.style.color = Math.random() < 0.5 ? '#b8647e' : '#c9a961';
    h.style.animationDelay = (Math.random() * 0.3) + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2800);
  }
}

function burstHearts(el) {
  const rect = el.getBoundingClientRect();
  burstHeartsAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
}