/* =========================================================
   Birthday Book — page transitions (button only)
   Letters rewritten naturally (keeps Bisaya/Tagalog voice)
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
// PAGE NAVIGATION (Buttons only)
// =========================================================
const pages = document.querySelectorAll('.page');
let currentPage = 1;
let isTransitioning = false;

function goToPage(target) {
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

// Close modals on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLetter();
    closeLightbox();
  }
});

// =========================================================
// ENVELOPE (Page 3)
// =========================================================
function openEnvelope() {
  const wrap = document.getElementById('envelopeWrap');
  if (!wrap) return;
  if (wrap.classList.contains('opened')) return;
  wrap.classList.add('opened');
}

// =========================================================
// LETTERS
// =========================================================
const letters = [
  {
    eyebrow: "Letter No. 01",
    heading: "I miss you",
    body: `
      <p>Hi, kumusta?</p>
      <p>Long time no communication. Haha.</p>
      <p>You know what is so weird? I've reached the point where something funny happens and I go to tell you and then I remember I'm not telling you. And it just kind of sits there.</p>
      <p>The worst part is I want to message you. I've opened our chat so many times. I just look at it. I type something out, then delete it. I don't know why. I just feel like I can't like it's not my place right now, or I'll say the wrong thing, or it won't come out the way I mean it. So I don't send anything. And then I miss you even more.</p>
      <p>I don't really have a point here. I just wanted you to know. That's all. I wanted you to know that you're on my mind, even when I'm quiet about it.</p>
      <p>I miss you so much langg. I hope you're doing okay.</p>
    `,
    sig: "— I really do miss you."
  },
  {
    eyebrow: "Letter No. 02",
    heading: "What you do to my heart",
    body: `
      <p>I don't really know how to explain this HAHAHA. But I'll try.</p>
      <p>You make my heart bigger. That's the simplest way I can say it. You teach me a lot of things, dili nalang nako usa-usahon kay taas na kaayo HAHAHA.</p>
      <p>Before you, I thought I knew what love felt like. I thought it was supposed to be loud and serious and complicated. You showed me it's softer than that. Bisag usahay grabe kaykag kasuko samot nag gutom HAHAHA, but I know when you get like that and say things that sting a little, it's okay. I know you didn't mean it. Usahay lang gyud madala kas emotions nimo.</p>
      <p>I hope you're smiling right now. Even a little. Because that's the whole point of this letter. I just wanted to make you smile again. That's it.</p>
    `,
    sig: "— you make me smile too. all the time."
  },
  {
    eyebrow: "Letter No. 03",
    heading: "The version of me with you",
    body: `
      <p>I'm so much better with you.</p>
      <p>I'm more patient. I laugh more. I feel like I can do everything if I have you.</p>
      <p>You didn't fix me. You just reminded me of the version of myself I actually like.</p>
    `,
    sig: "— thank you for that."
  },
  {
    eyebrow: "Letter No. 04",
    heading: "What forever means to me",
    body: `
      <p>Forever is a big word, samot na sa situation nato na walay kasiguruhan. But I'm willing to wait.</p>
      <p>I want to be there for the boring days. The sick days. The days where we can't agree on dinner, and the days where we don't even have to talk, because we know.</p>
      <p>If that's what forever is, then yes. I want it with you langg.</p>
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
  "A rose, because you're the softest thing that's ever happened to me and also the most unforgettable.",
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