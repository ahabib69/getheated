// Particle system — soft glowing particles drifting into the void
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let width, height;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : -10;
    this.size = Math.random() * 2.2 + 0.6;
    this.speedY = Math.random() * 0.6 + 0.15;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.15;
    this.hue = Math.random() > 0.7 ? 12 : 340; // warm red / deep magenta
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    if (this.y > height + 10) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 70%, 65%, ${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(90, Math.floor(width * height / 12000));
  particles = Array.from({ length: count }, () => new Particle());
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  // subtle radial glow in center
  const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) * 0.6);
  gradient.addColorStop(0, 'rgba(40, 15, 30, 0.15)');
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

initParticles();
animate();
window.addEventListener('resize', initParticles);

// Tab switching
const buttons = document.querySelectorAll('[data-tab]');
const tabs = document.querySelectorAll('.tab');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    // update nav
    document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
    const navBtn = document.querySelector(`.nav-links button[data-tab="${target}"]`);
    if (navBtn) navBtn.classList.add('active');

    // show tab
    tabs.forEach(t => t.classList.remove('active'));
    const section = document.getElementById(target);
    if (section) section.classList.add('active');
  });
});

// Whisper replies — seductive, non-humiliating, desi-flavored
const replies = [
  "The void smiles. It already knows the shape of that craving. Come closer.",
  "Your words land soft and heavy at the same time. The heat is listening.",
  "Mmm. That desire has a pulse. Let it pull you under a little more.",
  "The darkness likes honesty. Keep talking. It’s getting warmer in here.",
  "Something about the way you want it… slow, certain, and completely mutual. Yes.",
  "The blackhole doesn’t judge. It only pulls. And right now it’s pulling you deeper.",
  "That hunger you just named? It’s already being answered somewhere in the dark.",
  "Silk. Breath. Skin. The rest will write itself. Stay a little longer.",
  "You just fed the void something delicious. It will remember the taste.",
  "No rush. The best heat builds in the spaces between words. We’re already there."
];

const input = document.getElementById('whisperInput');
const sendBtn = document.getElementById('sendWhisper');
const replyEl = document.getElementById('whisperReply');

function sendWhisper() {
  const text = input.value.trim();
  if (!text) return;

  const reply = replies[Math.floor(Math.random() * replies.length)];
  replyEl.textContent = reply;
  replyEl.classList.add('show');
  input.value = '';
}

sendBtn.addEventListener('click', sendWhisper);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendWhisper();
  }
});

// ===== asad habib click: moan sound + amaze =====
function playMoan() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const now = ctx.currentTime;

  // soft breathy moan using oscillator + filtered noise-like envelope
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.exponentialRampToValueAtTime(90, now + 0.6);
  osc.frequency.exponentialRampToValueAtTime(140, now + 1.1);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.exponentialRampToValueAtTime(300, now + 1.2);

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.35, now + 0.15);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.5);
  gain.gain.linearRampToValueAtTime(0.4, now + 0.8);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 1.4);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 1.5);

  // second harmonic for more body
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(90, now);
  osc2.frequency.exponentialRampToValueAtTime(70, now + 1.2);
  gain2.gain.setValueAtTime(0, now);
  gain2.gain.linearRampToValueAtTime(0.15, now + 0.2);
  gain2.gain.exponentialRampToValueAtTime(0.01, now + 1.3);
  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(now);
  osc2.stop(now + 1.4);
}

const nameEl = document.getElementById('asadName');
const overlay = document.getElementById('amazeOverlay');

if (nameEl && overlay) {
  nameEl.addEventListener('click', () => {
    playMoan();
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => {
      overlay.classList.remove('show');
      overlay.setAttribute('aria-hidden', 'true');
    }, 1400);
  });
}
