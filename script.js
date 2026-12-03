/* ==========================================================
   Birthday Surprise — script.js
   EDIT EVERYTHING IN THE "CONTENT" BLOCK BELOW.
   ========================================================== */
'use strict';

/* ---------------------- CONTENT (edit me) ---------------------- */
const CONTENT = {
  boyfriendName: 'THANGAMEYYY',
  yourName: 'PAITHIYAKARIII',

  // Timeline: date, title, description
  timeline: [
    { icon: '📅', date: '21 November 2022', title: 'The Day We Met', text: 'Namma first tu clg la meet pannom aana rendu perukum namma yaaru nu theriyathu, Cls la intro kudukum bothu knjm knjm therinchi kittom, Aprm pesum bothu namma nammala pathi naraya therinchikitom. ' },
    { icon: '💬', date: '27 April 2025', title: 'Our First Conversation', text: 'Nyt randam txt la pesa aarambichom, Txt call ah convert aachi, Nammaloda first call nu solla mudiyathu antha alavu comfort ah naraya share pannom ' },
    { icon: '❤️', date: '27 April 2025', title: 'When You Became Special', text: 'Namma pesarathukah munnadiyea nan unna unnaku theriyama pathu iruken clg la, Na enga ponalum nee en kannu la maatiduvah, Antha crowd layum nee mattum tan ennaku therivah, Unna patha ennaku oru feel varum oru happiness face la irukum, Un txt eaduthu paathutey irupen, Ana entha txt um vanthu irukathu, Apovey nee ennaku spl ah therincha.  ' },
    { icon: '✨', date: '22 May 2025', title: 'Our First Special Memory', text: 'May 22 Namma first ah seanthu travel pannom, Aathuvum bus travel, Happy, Nervous ella seantha oru emotions la rendu perum irunthom, Apo nee yen kai yah hold panna first time yen kai ya puducha, Romba happy ah irunthu, Ennoda romba spl aana day.' },
    { icon: '😂', date: '06 June 2025', title: 'Our Funniest Memory', text: 'Nammaku sem exam nadathutu iruntha apo nee yen hall ticket vagi yen DOB paaka vaguna apo enna puduchi lock pannita apo un kai romba sever aachi apo nan ketta apo ennakey theriyala nu sonna namma call pesum bothu avalo happy ah fun ah pesitu irunthom. ' },
    { icon: '🌙', date: '03 August 2025', title: 'A Memory I\'ll Always Keep', text: 'Namma first bike travel & namma first beach ku ponom, Life la maaraka mudiyatha memory, Ethu mattum ila 27 Apr la irunthu ipo vara nammaku naraya memories iruku atha ella marakavey mudiyathu. ' }
  ],

  // Photos: put files in the images/ folder
  photos: [
    { src: 'images/smily.png', caption: 'My Everything' },
    { src: 'images/Always & Forever Hand-Hold Doodle.png', caption: 'Always & Forever' },
    { src: 'images/Better Together Beach Walk.png', caption: 'Better Together' },
    { src: 'images/Interlocked Hands with Heart Doodles.png', caption: 'Holding Hands Forever' },
    { src: 'images/Together Always Hand in Hand.png', caption: 'Be Mine' },
    { src: 'images/You & Me_ Intertwined Hearts.png', caption: 'You & Me' }
  ],

  // Reason cards: front title + hidden message
  reasons: [
    { title: 'Your Smile 😊', message: 'Nee siricha romba alaga irupa, Ennaku nee siricha romba pudikum.' },
    { title: 'The Way You Care 🫶', message: 'Enna un ponnu maari pathukura way romba precious, Nee soluvala nan tah un first kolantha nu.' },
    { title: 'You Make Me Laugh 😂', message: 'Na aaluthu call panna enna sirika vachitu call cut pannuvah enna antha sadness la irunthu veliya kondu varuvah. ' },
    { title: 'Your Kind Heart ❤️', message: 'Intha ulagathulayea unna maari oru thangama nah paiyanah yaaralum kandu pudika mudiyathu, Aana ennaku kadachi iruku, Na eppavum miss panna maaten. ' },
    { title: 'The Way You Understand Me', message: 'Unna vida enna yaaralum understand panna mudiyathu, unna pola yaaralum enna pathukavum mudiyathu.' },
    { title: 'Simply... You.', message: 'Just you. Exactly as you are. That\'s enough for me.' }
  ],

  // Letter: each string is one paragraph
letter: {
  greeting: 'En Thangameyyy',
  paragraphs: [
    'En life-la enakku romba special-ah irukkura orutharukku Happy Birthday! ❤️',
    'En life-la nee irukkuradhukku romba thanks. Namma share pannina chinna chinna moments, sirippu, conversations, and azhagana memories ellathukkum romba thanks.',
    'Sila nerangal-la yosikkama pesi, en words and actions nala unna hurt pannirukken. Naan pannina mistakes nala nee neraya kashtapattirukka. Adhellathukkum I am truly sorry. Naan edhaiyum venumne pannala. Inime en words and actions-la romba careful-ah iruppen. Unna marubadiyum andha maadhiri hurt aaga vida maatten.',
    'En feelings-ah eppovume correct-ah express panna enakku theriyama irukkalaam. Aana nee enakku evlo special, en life-la unakku evlo importance irukkunu eppovume marandhudadha.',
    'Unakku endless happiness, success, peace and nee aasapadura ellame kidaikkanum. Un dreams ellame nijamaaganum.',
    'Un happiness-layum, kashtathulayum, ovvoru situation-layum naan un kooda iruppen. Un achievements-ah celebrate pannuven, nee down-ah irukkumbodhu support-ah iruppen. No matter what happens, I will always be there for you.',
    'Namma rendu perum oruthara oruthar purinjukittu, eppovume serndhu irundhu, innum neraya beautiful memories create pannanum. Life-la evlo ups and downs vandhaalum, namma oruthar kaiya oruthar vidaama irukkanum.',
    'Happy Birthday En Thangameyy, Innum neraya birthdays-ah un kooda serndhu celebrate pannanumnu aasapaduren.'
  ],
  closing: 'Always be mine, and let me always be yours. ❤️'
}
};
/* ---------------------- END CONTENT ---------------------- */

const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Fill in names ---------- */
document.querySelectorAll('[data-name="boyfriend"]').forEach((el) => { el.textContent = CONTENT.boyfriendName; });

/* ---------- Helper to build elements ---------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- Build: timeline ---------- */
CONTENT.timeline.forEach((item) => {
  const li = el('li', 't-item reveal');
  const card = el('div', 't-card');
  card.append(
    el('div', 't-date', item.date),
    el('h3', 't-title', item.icon + ' ' + item.title),
    el('p', 't-desc', item.text)
  );
  li.append(card);
  $('timeline').append(li);
});

/* ---------- Build: gallery + lightbox ---------- */
CONTENT.photos.forEach((p) => {
  const fig = el('figure', 'photo reveal');
  const frame = el('div', 'photo-frame');
  const img = new Image();
  img.src = p.src;
  img.alt = p.caption;
  img.loading = 'lazy';
  img.addEventListener('error', () => { // Missing photo: show a soft placeholder instead
    img.remove();
    frame.textContent = '📷';
    fig.dataset.missing = 'true';
  });
  frame.append(img);
  fig.append(frame, el('figcaption', '', p.caption));
  fig.tabIndex = 0;
  fig.setAttribute('role', 'button');
  const open = () => { if (!fig.dataset.missing) openLightbox(p); };
  fig.addEventListener('click', open);
  fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  $('gallery').append(fig);
});

function openLightbox(p) {
  $('lbImg').src = p.src;
  $('lbImg').alt = p.caption;
  $('lbCap').textContent = p.caption;
  $('lightbox').hidden = false;
  $('lbClose').focus();
}
function closeLightbox() { $('lightbox').hidden = true; }
$('lbClose').addEventListener('click', closeLightbox);
$('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

/* ---------- Build: reason cards ---------- */
CONTENT.reasons.forEach((r) => {
  const card = el('button', 'card reveal');
  card.type = 'button';
  const inner = el('div', 'card-inner');
  inner.append(el('div', 'face front', r.title), el('div', 'face back', r.message));
  card.append(inner);
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    if (card.classList.contains('flipped')) {
      const b = card.getBoundingClientRect();
      sparkleBurst(b.left + b.width / 2, b.top + b.height / 2, 14);
    }
  });
  $('cards').append(card);
});

/* ---------- Build: letter ---------- */
(function buildLetter() {
  const paper = $('letterPaper');
  paper.append(el('p', 'greeting', CONTENT.letter.greeting));
  CONTENT.letter.paragraphs.forEach((t) => paper.append(el('p', '', t)));
  const sign = el('p', 'sign');
  sign.append(CONTENT.letter.closing, document.createElement('br'), CONTENT.yourName);
  paper.append(sign);
})();

/* ==========================================================
   Particle effects (confetti, sparkles, fireworks) on a canvas
   ========================================================== */
const canvas = $('fx');
const ctx = canvas.getContext('2d');
const COLORS = ['#b8923f', '#e3c785', '#d98a96', '#f4cfd0', '#6e1f33', '#fbf5ec'];
let particles = [];
let running = false;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function addParticle(p) {
  particles.push(p);
  if (!running) { running = true; requestAnimationFrame(tick); }
}

function tick() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= p.drag; p.rot += p.vr; p.life -= 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 40));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === 'heart') {
      ctx.font = p.size * 2 + 'px serif';
      ctx.textAlign = 'center';
      ctx.fillText('❤', 0, 0);
    } else if (p.shape === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 4; i++) { // four-point sparkle
        ctx.lineTo(Math.cos(i * Math.PI / 2) * p.size, Math.sin(i * Math.PI / 2) * p.size);
        ctx.lineTo(Math.cos(i * Math.PI / 2 + Math.PI / 4) * p.size * .3, Math.sin(i * Math.PI / 2 + Math.PI / 4) * p.size * .3);
      }
      ctx.fill();
    } else if (p.shape === 'dot') {
      ctx.beginPath(); ctx.arc(0, 0, p.size, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  });
  if (particles.length) requestAnimationFrame(tick);
  else { running = false; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function confettiBurst(count) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    addParticle({
      x: rand(0, window.innerWidth), y: -20, vx: rand(-1.5, 1.5), vy: rand(1, 4), g: .05, drag: .99,
      rot: rand(0, 6), vr: rand(-.15, .15), size: rand(7, 13), life: rand(140, 260),
      color: pick(COLORS), shape: pick(['rect', 'rect', 'heart', 'dot'])
    });
  }
}

function sparkleBurst(x, y, count) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2), s = rand(.8, 3.2);
    addParticle({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .02, drag: .97,
      rot: 0, vr: rand(-.1, .1), size: rand(4, 9), life: rand(40, 80),
      color: pick(['#e3c785', '#b8923f', '#fbf5ec']), shape: 'star'
    });
  }
}

function firework(x, y) {
  if (reduceMotion) return;
  const color = pick(COLORS.slice(0, 4));
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2, s = rand(2, 5.5);
    addParticle({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .06, drag: .96,
      rot: 0, vr: 0, size: rand(2, 3.5), life: rand(55, 90), color, shape: 'dot'
    });
  }
}

/* ---------- Floating hearts (DOM) ---------- */
let heartTimer = null;
function spawnHeart() {
  const h = el('span', 'float-heart', pick(['❤', '♥', '💗']));
  h.style.left = rand(0, 100) + 'vw';
  h.style.fontSize = rand(14, 34) + 'px';
  h.style.animationDuration = rand(9, 17) + 's';
  h.style.setProperty('--drift', rand(-80, 80) + 'px');
  h.addEventListener('animationend', () => h.remove());
  $('hearts').append(h);
}
function startHearts(interval) {
  if (reduceMotion) return;
  clearInterval(heartTimer);
  heartTimer = setInterval(spawnHeart, interval);
}

/* ==========================================================
   Flow
   ========================================================== */

/* Loader */
window.addEventListener('load', () => {
  setTimeout(() => $('loader').classList.add('done'), 900);
});

/* 1. Open the surprise */
$('openBtn').addEventListener('click', () => {
  $('intro').classList.add('leaving');
  $('main').classList.remove('hidden');
  document.body.classList.remove('locked');
  window.scrollTo(0, 0);
  startHearts(900);
  confettiBurst(160);
  setTimeout(() => confettiBurst(100), 900);
  setTimeout(() => $('intro').remove(), 1100);
  observeReveals();
});

/* Scroll reveal */
let observer = null;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('in'));
    return;
  }
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((n, i) => {
    n.style.transitionDelay = (i % 3) * 0.08 + 's'; // gentle stagger
    observer.observe(n);
  });
}

/* 6. Love letter */
$('letterBtn').addEventListener('click', () => {
  $('envelope').classList.add('open');
  $('letterBtn').disabled = true;
  sparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 24);
  setTimeout(() => {
    document.querySelector('.envelope-stage').classList.add('gone');
    $('letterWrap').classList.add('show');
  }, 1000);
});

/* 7. Secret surprise */
$('secretBtn').addEventListener('click', () => {
  const btn = $('secretBtn');
  btn.disabled = true;
  btn.style.opacity = '0';
  btn.style.pointerEvents = 'none';
  document.body.classList.add('dimmed');
  startHearts(350);
  // sparkles + fireworks over a few seconds
  for (let i = 0; i < 14; i++) {
    setTimeout(() => sparkleBurst(rand(0, window.innerWidth), rand(0, window.innerHeight), 12), i * 220);
  }
  for (let i = 0; i < 6; i++) {
    setTimeout(() => firework(rand(window.innerWidth * .15, window.innerWidth * .85), rand(window.innerHeight * .15, window.innerHeight * .5)), 500 + i * 650);
  }
  setTimeout(() => confettiBurst(140), 1200);
  setTimeout(() => $('secretMsg').classList.add('show'), 700);
  setTimeout(() => { // calm things down again
    document.body.classList.remove('dimmed');
    startHearts(900);
  }, 9000);
});

/* 8. Replay */
$('replayBtn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => confettiBurst(80), 700);
});

/* Music (never autoplays) */
const music = $('music');
const musicBtn = $('musicBtn');
musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play().then(() => {
      musicBtn.textContent = '⏸ Pause Music';
      musicBtn.setAttribute('aria-pressed', 'true');
    }).catch(() => {
      musicBtn.textContent = '🎵 Music file not found';
    });
  } else {
    music.pause();
    musicBtn.textContent = '🎵 Play Music';
    musicBtn.setAttribute('aria-pressed', 'false');
  }
});

/* ---------- Birthday countdown ---------- */
const birthdayTime = new Date('2026-12-06T00:00:00+05:30').getTime(); // 6 Dec, 12:00 AM IST

function updateCountdown() {
  const left = Math.max(0, birthdayTime - Date.now());
  const pad = (n) => String(n).padStart(2, '0');
  $('cdDays').textContent = pad(Math.floor(left / 86400000));
  $('cdHours').textContent = pad(Math.floor(left / 3600000) % 24);
  $('cdMins').textContent = pad(Math.floor(left / 60000) % 60);
  $('cdSecs').textContent = pad(Math.floor(left / 1000) % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- Cake: tap to blow out the candle ---------- */
$('cake').addEventListener('click', () => {
  if ($('cake').classList.contains('out')) return;
  $('cake').classList.add('out');
  $('cakeHint').textContent = 'Happy Birthday En Thangameyyy 🎉';
  confettiBurst(140);
});