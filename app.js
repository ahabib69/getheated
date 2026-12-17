// ===== Particles =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [], width, height;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
  constructor() { this.reset(true); }
  reset(initial = false) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : -8;
    this.size = Math.random() * 2 + 0.5;
    this.speedY = Math.random() * 0.55 + 0.12;
    this.speedX = (Math.random() - 0.5) * 0.35;
    this.opacity = Math.random() * 0.45 + 0.12;
    this.hue = Math.random() > 0.65 ? 12 : 340;
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    if (this.y > height + 8) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 70%, 65%, ${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(80, Math.floor(width * height / 14000));
  particles = Array.from({ length: count }, () => new Particle());
}
function animate() {
  ctx.clearRect(0, 0, width, height);
  const g = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height)*0.55);
  g.addColorStop(0, 'rgba(40,15,30,0.12)');
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
initParticles();
animate();
window.addEventListener('resize', initParticles);

// ===== Tabs =====
document.querySelectorAll('[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
    const navBtn = document.querySelector(`.nav-links button[data-tab="${target}"]`);
    if (navBtn) navBtn.classList.add('active');
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    const section = document.getElementById(target);
    if (section) section.classList.add('active');
  });
});

// ===== Background music =====
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

if (bgMusic && musicToggle) {
  bgMusic.volume = 0.35;
  musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
      musicPlaying = false;
    } else {
      bgMusic.play().then(() => {
        musicToggle.classList.add('playing');
        musicPlaying = true;
      }).catch(() => {});
    }
  });
}

// ===== Whisper =====
const replies = [
  "The void smiles. It already knows the shape of that craving. Come closer.",
  "Your words land soft and heavy at the same time. The heat is listening.",
  "Mmm. That desire has a pulse. Let it pull you under a little more.",
  "The darkness likes honesty. Keep talking. It’s getting warmer in here.",
  "Something about the way you want it… slow, certain, and completely mutual. Yes.",
  "The blackhole doesn’t judge. It only pulls. And right now it’s pulling you deeper.",
  "Silk. Breath. Skin. The rest will write itself. Stay a little longer.",
  "You just fed the void something delicious. It will remember the taste."
];

const input = document.getElementById('whisperInput');
const sendBtn = document.getElementById('sendWhisper');
const replyEl = document.getElementById('whisperReply');

function sendWhisper() {
  const text = input.value.trim();
  if (!text) return;
  replyEl.textContent = replies[Math.floor(Math.random() * replies.length)];
  replyEl.classList.add('show');
  input.value = '';
}
if (sendBtn) sendBtn.addEventListener('click', sendWhisper);
if (input) input.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendWhisper(); }
});

// ===== asad habib click =====
function playMoan() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.exponentialRampToValueAtTime(90, now + 0.6);
  osc.frequency.exponentialRampToValueAtTime(140, now + 1.1);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.32, now + 0.15);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.5);
  gain.gain.linearRampToValueAtTime(0.38, now + 0.8);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 1.4);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 1.5);
}

const nameEl = document.getElementById('asadName');
const overlay = document.getElementById('amazeOverlay');
if (nameEl && overlay) {
  nameEl.addEventListener('click', () => {
    playMoan();
    overlay.classList.add('show');
    setTimeout(() => overlay.classList.remove('show'), 1400);
  });
}

// ===== Gallery =====
const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&q=80', alt: 'Soft romantic light' },
  { src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&q=80', alt: 'Intimate candles' },
  { src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&q=80', alt: 'Quiet allure' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80', alt: 'Soft gaze' },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80', alt: 'Warm shadow' },
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80', alt: 'Magnetic presence' },
  { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80', alt: 'Velvet mood' },
  { src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&q=80', alt: 'Quiet heat' }
];

const galleryGrid = document.getElementById('galleryGrid');
if (galleryGrid) {
  galleryImages.forEach(img => {
    const el = document.createElement('img');
    el.src = img.src;
    el.alt = img.alt;
    el.loading = 'lazy';
    galleryGrid.appendChild(el);
  });
}

// ===== Characters =====
const characters = [
  {
    name: 'Aarohi',
    role: 'The Quiet Flame',
    traits: 'Soft voice • Sharp eyes • Slow smile',
    bio: 'She never raises her voice. She doesn’t need to. One look across a crowded room and the temperature changes. She collects unspoken promises.'
  },
  {
    name: 'Reyansh',
    role: 'The Patient Hunter',
    traits: 'Low laugh • Careful hands • Endless patience',
    bio: 'He waits. He notices everything. When he finally moves closer it feels inevitable, like gravity itself decided.'
  },
  {
    name: 'Meher',
    role: 'The Midnight Poet',
    traits: 'Ink-stained fingers • Dangerous honesty • Soft lips',
    bio: 'She writes the things people are afraid to say out loud. Then she reads them to you in the dark and watches your breath change.'
  },
  {
    name: 'Kabir',
    role: 'The Storm Under Silk',
    traits: 'Controlled intensity • Warm skin • Quiet intensity',
    bio: 'On the surface he is calm. Underneath, every touch is deliberate. He makes stillness feel like the most dangerous thing in the room.'
  }
];

const charGrid = document.getElementById('charGrid');
if (charGrid) {
  characters.forEach(c => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.innerHTML = `
      <h3>${c.name}</h3>
      <p class="traits">${c.role} · ${c.traits}</p>
      <p>${c.bio}</p>
    `;
    charGrid.appendChild(card);
  });
}

// ===== Bangla Stories =====
const banglaStories = [
  `রাতটা গভীর ছিল। ছাদের উপর শুধু দুজন। নিচে শহরের আলোগুলো জ্বলছিল, কিন্তু ওখানে শুধু অন্ধকার আর নরম বাতাস।

সে কাছাকাছি এসে বসল। কোনো কথা বলল না। শুধু তার কাঁধটা হালকা করে ছুঁয়ে দিল। সেই স্পর্শটা যেন বিদ্যুৎ।

“কিছু বলবে?” সে জিজ্ঞেস করল।

মেয়েটা মাথা নাড়ল। তার চোখে একটা নরম হাসি। “বলার দরকার নেই। তুমি তো বুঝতেই পারছ।”

হাত দুটো আস্তে আস্তে জড়িয়ে গেল। ঠোঁটের কাছে নিঃশ্বাস। সময় যেন থেমে গেল। শুধু দুজনের শরীরের উষ্ণতা আর হৃদস্পন্দনের শব্দ।

সে রাতে কেউ আর কিছু চায়নি। শুধু কাছে থাকা। শুধু অনুভব করা। শুধু হারিয়ে যাওয়া একে অপরের মধ্যে।`,

  `বৃষ্টি পড়ছিল জানালায়। ঘরটা অন্ধকার। শুধু একটা মোমবাতির আলো।

সে এসে দাঁড়াল কাছে। চুল ভিজে। চোখ জ্বলজ্বল করছে।

“ভিতরে আসবে?” 

সে হাসল। “আমি তো ইতিমধ্যেই ভিতরে।”

কথাগুলো শেষ হতে না হতেই হাত গেল কোমরে। ঠোঁট ছুঁয়ে গেল ঠোঁটে। আস্তে। খুব আস্তে। যেন সময়কেও সম্মান করছে।

কাপড়গুলো একটু একটু করে সরে গেল। শরীরের উষ্ণতা মিশে গেল। বাইরে বৃষ্টির শব্দ, ভিতরে শুধু নিঃশ্বাস আর মৃদু আর্তনাদ।

সে রাতে তারা একে অপরকে খুঁজে পেল। সম্পূর্ণভাবে।`,

  `ট্রেনের কামরাটা প্রায় খালি। রাত দুটো। বাইরে অন্ধকার।

তার হাঁটু তার হাঁটুর সাথে লেগে আছে। কেউ সরছে না।

কথা শুরু হল সাধারণ বিষয় নিয়ে। তারপর ধীরে ধীরে গভীর হল। চোখের দৃষ্টি আর সরে না। হাত দুটো কাছাকাছি। আঙুল ছুঁয়ে গেল আঙুল।

স্টেশন এসে গেল। কেউ নামল না।

“আর একটু?” সে ফিসফিস করে বলল।

মেয়েটা শুধু মাথা নাড়ল। ট্রেন আবার নড়ল। আর তারা হারিয়ে গেল সেই রাতের ভিতরে।`,

  `বিদ্যুৎ চলে গেছে। ফ্যান বন্ধ। ঘর গরম।

মোমবাতি জ্বালানো। আলো নাচছে দেয়ালে।

সে হাসল। সেই হাসিটা ধীরে ধীরে অন্য কিছুতে বদলে গেল। চোখের দৃষ্টি গভীর হল।

কাপড় খুলতে শুরু করল। কোনো তাড়া নেই। প্রতিটা স্তর আলাদা করে। চোখের যোগাযোগ রাখতে রাখতে।

স্পর্শ এল আস্তে আস্তে। প্রথমে আঙুল, তারপর ঠোঁট, তারপর পুরো শরীর। 

অন্ধকারটা আর অন্ধকার লাগল না। সেটা হয়ে উঠল তাদের ব্যক্তিগত আকাশ।`
];

const banglaEl = document.getElementById('banglaStory');
const randomBtn = document.getElementById('randomBangla');

function showRandomBangla() {
  if (!banglaEl) return;
  const story = banglaStories[Math.floor(Math.random() * banglaStories.length)];
  banglaEl.textContent = story;
}
if (randomBtn) randomBtn.addEventListener('click', showRandomBangla);
showRandomBangla();

// ===== Speech / Audiobooks =====
let currentUtterance = null;

document.querySelectorAll('.speak-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!window.speechSynthesis) {
      alert('Speech synthesis not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const text = btn.dataset.text;
    const u = new SpeechSynthesisUtterance(text);
    const rate = parseFloat(document.getElementById('speechRate')?.value || 0.9);
    u.rate = rate;
    u.pitch = 0.95;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female')) ||
                      voices.find(v => v.lang.startsWith('en'));
    if (preferred) u.voice = preferred;
    currentUtterance = u;
    window.speechSynthesis.speak(u);
  });
});

const stopBtn = document.getElementById('stopSpeech');
if (stopBtn) {
  stopBtn.addEventListener('click', () => {
    window.speechSynthesis.cancel();
  });
}

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {};
}
