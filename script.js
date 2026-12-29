/* ============================================================
   BALA KARTHICK B — ULTRA ANIMATIONS
   ============================================================ */

/* ===== PRELOADER ===== */
let progress = 0;
const preBarFill = document.getElementById('preBarFill');
const preText = document.getElementById('preText');
const preloader = document.getElementById('preloader');

const fakeLoad = setInterval(() => {
  progress += Math.random() * 15;
  if (progress >= 100) {
    progress = 100;
    clearInterval(fakeLoad);
    preBarFill.style.width = '100%';
    preText.textContent = 'Welcome!';
    setTimeout(() => {
      preloader.classList.add('done');
      startAnimations();
    }, 500);
  }
  preBarFill.style.width = progress + '%';
  preText.textContent = Math.floor(progress) + '%';
}, 80);

function startAnimations() {
  animateSplitText();
  startHeroCounters();
  revealTag();
}

/* ===== PARTICLE CANVAS ===== */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let mouse = { x: null, y: null };

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', () => { resize(); initParticles(); });

let themeRGB1 = '255,46,76';
let themeRGB2 = '255,183,3';
const bgSpotlight = document.getElementById('bgSpotlight');

class Particle {
  constructor() { this.init(); }
  init() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.65;
    this.vy = (Math.random() - 0.5) * 0.65;
    this.r = Math.random() * 2.2 + 0.6;
    this.baseAlpha = Math.random() * 0.5 + 0.18;
    this.phase = Math.random() * Math.PI * 2;
    this.isAlt = Math.random() > 0.6;
  }
  update() {
    this.phase += 0.03;
    this.alpha = this.baseAlpha + Math.sin(this.phase) * 0.14;
    if (mouse.x !== null) {
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 120) {
        const f = (120 - d) / 120;
        this.vx += (dx / d) * f * 0.5;
        this.vy += (dy / d) * f * 0.5;
      }
    }
    this.vx *= 0.985; this.vy *= 0.985;
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    const rgb = this.isAlt ? themeRGB2 : themeRGB1;
    const a = Math.max(0.05, Math.min(0.9, this.alpha));
    // Soft outer glow halo
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r * 2.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgb},${a * 0.18})`;
    ctx.fill();
    // Core dot
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgb},${a})`;
    ctx.fill();
  }
}

class Meteor {
  constructor() { this.reset(true); }
  reset(initial = false) {
    this.x = Math.random() * canvas.width * 1.1;
    this.y = initial ? Math.random() * canvas.height * 0.5 : -60;
    this.len = Math.random() * 110 + 70;
    this.speed = Math.random() * 6 + 6;
    this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.15;
    this.alpha = Math.random() * 0.5 + 0.35;
    this.isAlt = Math.random() > 0.5;
    this.delay = initial ? Math.random() * 180 : Math.random() * 160 + 80;
  }
  update() {
    if (this.delay > 0) { this.delay--; return; }
    this.x -= Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    if (this.x < -150 || this.y > canvas.height + 150) this.reset(false);
  }
  draw() {
    if (this.delay > 0) return;
    const rgb = this.isAlt ? themeRGB2 : themeRGB1;
    const tailX = this.x + Math.cos(this.angle) * this.len;
    const tailY = this.y - Math.sin(this.angle) * this.len;
    const grad = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
    grad.addColorStop(0, `rgba(255,255,255,${this.alpha})`);
    grad.addColorStop(0.25, `rgba(${rgb},${this.alpha * 0.85})`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    ctx.beginPath();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
  }
}

let ripples = [];
document.addEventListener('click', e => {
  ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.45 });
});

let particles = [];
let meteors = [];
function initParticles() {
  particles = [];
  const n = Math.min(Math.floor(canvas.width * canvas.height / 8500), 150);
  for (let i = 0; i < n; i++) particles.push(new Particle());
  meteors = Array.from({ length: 4 }, () => new Meteor());
}
initParticles();

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${themeRGB1},${0.16 * (1 - d / 120)})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
    if (mouse.x !== null) {
      const mdx = particles[i].x - mouse.x;
      const mdy = particles[i].y - mouse.y;
      const md = Math.sqrt(mdx * mdx + mdy * mdy);
      if (md < 165) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${themeRGB2},${0.28 * (1 - md / 165)})`;
        ctx.lineWidth = 0.85;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
}

function drawRipples() {
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += 3.2;
    rp.alpha *= 0.94;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${themeRGB1},${rp.alpha})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    if (rp.alpha < 0.02) ripples.splice(i, 1);
  }
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  meteors.forEach(m => { m.update(); m.draw(); });
  drawRipples();
  requestAnimationFrame(loop);
}
loop();

document.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  if (bgSpotlight) {
    bgSpotlight.style.left = e.clientX + 'px';
    bgSpotlight.style.top = e.clientY + 'px';
  }
});

/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('follower');
let fx = 0, fy = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; });

function followCursor() {
  fx += (cx - fx) * 0.1; fy += (cy - fy) * 0.1;
  follower.style.left = fx + 'px'; follower.style.top = fy + 'px';
  requestAnimationFrame(followCursor);
}
followCursor();

document.querySelectorAll('a,button,.cert-card,.sk-block,.soft-pill,.btn-mag,.social-link,.proj-link-btn,.edu-campus-card,.school-thumb,.exp-cert-vault,.sw-thumb,.sw-screen-viewport,.iot-mode-btn,.iot-tactile-btn,.gh-filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => follower.classList.add('big'));
  el.addEventListener('mouseleave', () => follower.classList.remove('big'));
});
document.addEventListener('mouseover', e => {
  if (e.target.closest && e.target.closest('.gh-repo-card')) follower.classList.add('big');
});
document.addEventListener('mouseout', e => {
  if (e.target.closest && e.target.closest('.gh-repo-card')) follower.classList.remove('big');
});

/* ===== SPLIT TEXT ANIMATION ===== */
function splitAndAnimate(el) {
  // Handle elements with child tags like <em>
  const nodes = Array.from(el.childNodes);
  el.innerHTML = '';
  nodes.forEach(node => {
    if (node.nodeType === 3) {
      // Text node — split chars
      node.textContent.split('').forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.style.transitionDelay = `${i * 0.04}s`;
        span.innerHTML = ch === ' ' ? '&nbsp;' : ch;
        el.appendChild(span);
      });
    } else {
      // Element node (e.g. <em>) — wrap its text in chars
      const tag = node.cloneNode(false);
      node.textContent.split('').forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.style.transitionDelay = `${i * 0.04}s`;
        span.textContent = ch === ' ' ? '\u00a0' : ch;
        tag.appendChild(span);
      });
      el.appendChild(tag);
    }
  });
}

function animateSplitText() {
  document.querySelectorAll('.split-text, .split-heading').forEach(el => {
    splitAndAnimate(el);
    setTimeout(() => el.querySelectorAll('.char').forEach(c => c.classList.add('in')), 100);
  });
}

/* ===== TYPEWRITER ===== */
const roles = ['Full Stack Developer', 'React Developer', 'Java Enthusiast', 'CS & Business Student', 'Problem Solver'];
let ri = 0, ci = 0, del = false;
const tw = document.getElementById('typewriter');

function type() {
  const r = roles[ri];
  tw.textContent = del ? r.substring(0, ci - 1) : r.substring(0, ci + 1);
  del ? ci-- : ci++;
  if (!del && ci === r.length) { del = true; setTimeout(type, 1800); return; }
  if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, del ? 50 : 80);
}

/* ===== HERO COUNTER ===== */
function startHeroCounters() {
  document.querySelectorAll('.h-num').forEach(el => {
    const raw = el.dataset.count;
    const target = parseFloat(raw);
    const decimals = (raw.split('.')[1] || '').length;
    let start = null;
    const dur = 1800;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = decimals > 0 ? (eased * target).toFixed(decimals) : Math.floor(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ===== SECTION COUNTER (About stats) ===== */
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.count-num').forEach(el => {
      const raw = el.dataset.count;
      const target = parseFloat(raw);
      const decimals = (raw.split('.')[1] || '').length;
      let start = null;
      function step(ts) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 1500, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = decimals > 0 ? (eased * target).toFixed(decimals) : Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    countObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.about-card-3d').forEach(el => countObserver.observe(el));

/* ===== REVEAL TAG ===== */
function revealTag() {
  document.querySelectorAll('.reveal-tag').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 400);
  });
  tw && setTimeout(type, 800);
}

/* ===== SCROLL REVEAL ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('visible');
    // Split headings in sections
    if (el.classList.contains('split-heading')) {
      el.querySelectorAll('.char').forEach((c, i) => {
        setTimeout(() => c.classList.add('in'), i * 40);
      });
    }
    io.unobserve(el);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-side, .section-label').forEach(el => {
  if (el.classList.contains('split-heading')) splitAndAnimate(el);
  io.observe(el);
});

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ===== ACTIVE NAV ===== */
const secs = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 140) cur = s.id; });
  navAs.forEach(a => { a.style.color = a.getAttribute('href') === `#${cur}` ? 'white' : ''; });
});

/* ===== PARALLAX HERO & TILTED 3D PORTRAIT ===== */
const heroSection = document.getElementById('hero');
const heroContent = document.querySelector('.hero-content');
const heroBgText = document.querySelector('.hero-bg-text');
const hero3dCard = document.getElementById('hero3dCard');

// Stylish resting 3D tilt angle + smooth mouse tracking
const baseRotX = 4;
const baseRotY = -12;
const baseRotZ = 3;
let hTargetX = baseRotX, hTargetY = baseRotY;
let hCurX = baseRotX, hCurY = baseRotY;

if (heroSection && hero3dCard) {
  heroSection.addEventListener('mousemove', e => {
    const r = heroSection.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    hTargetY = baseRotY + nx * 13;
    hTargetX = baseRotX - ny * 10;
  });
  heroSection.addEventListener('mouseleave', () => {
    hTargetX = baseRotX;
    hTargetY = baseRotY;
  });
  (function animateHero3D() {
    hCurX += (hTargetX - hCurX) * 0.08;
    hCurY += (hTargetY - hCurY) * 0.08;
    hero3dCard.style.transform = `rotateX(${hCurX.toFixed(2)}deg) rotateY(${hCurY.toFixed(2)}deg) rotateZ(${baseRotZ}deg)`;
    requestAnimationFrame(animateHero3D);
  })();
}

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    if (heroContent) { heroContent.style.transform = `translateY(${y * 0.2}px)`; heroContent.style.opacity = 1 - y / 700; }
    if (heroBgText) heroBgText.style.transform = `translateY(${y * 0.08}px)`;
  }
});

/* ===== 3D TILT ON CARDS ===== */
function tilt(selector, str = 8) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = ((y - r.height / 2) / r.height) * -str;
      const ry = ((x - r.width / 2) / r.width) * str;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}
tilt('.cert-card', 6);
tilt('.exp-card', 4);
tilt('.about-card-3d', 5);
tilt('.sk-block', 10);
tilt('.edu-card', 5);

/* ===== EDUCATION TIMELINE LASER SPINE ===== */
const eduTimeline = document.getElementById('eduTimeline');
const eduSpineFill = document.getElementById('eduSpineFill');
const eduItems = document.querySelectorAll('.edu-item');

function updateEduTimeline() {
  if (!eduTimeline || !eduSpineFill) return;
  const rect = eduTimeline.getBoundingClientRect();
  const triggerY = window.innerHeight * 0.65;
  const scrolledInto = triggerY - rect.top;
  const pct = Math.max(0, Math.min(100, (scrolledInto / rect.height) * 100));
  eduSpineFill.style.height = pct + '%';

  eduItems.forEach(item => {
    const itemRect = item.getBoundingClientRect();
    if (itemRect.top <= window.innerHeight * 0.72) {
      item.classList.add('in-view');
    } else {
      item.classList.remove('in-view');
    }
  });
}
window.addEventListener('scroll', updateEduTimeline, { passive: true });
window.addEventListener('resize', updateEduTimeline);
updateEduTimeline();

/* ===== MAGNETIC BUTTONS ===== */
document.querySelectorAll('[data-magnetic]').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* ===== PROJECT ITEM HOVER LINE ===== */
document.querySelectorAll('.proj-item').forEach(item => {
  item.addEventListener('mouseenter', () => item.style.paddingLeft = '20px');
  item.addEventListener('mouseleave', () => item.style.paddingLeft = '');
});

/* ===== CONTACT FORM ===== */
const form = document.getElementById('contactForm');
form && form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('.submit-btn');
  btn.querySelector('span').textContent = 'Sent! ✓';
  btn.style.background = '#11998e';
  btn.disabled = true;
  setTimeout(() => {
    btn.querySelector('span').textContent = 'Send Message';
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
  }, 3000);
});

/* ===== CERT / GALLERY MODAL ===== */
function openCert(src, title, org, date) {
  const nav = document.getElementById('swModalNav');
  if (nav) nav.classList.remove('active');
  document.getElementById('certModalImg').src = src;
  document.getElementById('certModalTitle').textContent = title;
  document.getElementById('certModalOrg').textContent = org;
  document.getElementById('certModalDate').textContent = date;
  document.getElementById('certModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCert(e) { if (e.target.id === 'certModal') closeCertBtn(); }
function closeCertBtn() { document.getElementById('certModal').classList.remove('active'); document.body.style.overflow = ''; }

/* ===== SMARTWALLET 3D SHOWCASE ENGINE ===== */
const SW_SCREENS = [
  { src: 'projects/smartwallet/01-onboarding.png', label: '01/15 • Onboarding', title: 'SmartWallet (AppMark) — Onboarding', desc: 'Your World, In Your Pocket • Mobile Launch Welcome Screen' },
  { src: 'projects/smartwallet/02-login.png', label: '02/15 • Login', title: 'SmartWallet — Authentication', desc: 'Secure Email Login & One-Click College Demo Account' },
  { src: 'projects/smartwallet/03-dashboard.jpg', label: '03/15 • Dashboard', title: 'SmartWallet — Dark Mode Financial Hub', desc: 'Balance (₹36,780), AI Assistant, Savings Goals, Payments & AES-256 Encryption' },
  { src: 'projects/smartwallet/04-transactions.png', label: '04/15 • History', title: 'SmartWallet — Transaction History', desc: 'Searchable Ledger with Expense/Income & Category Filter Chips' },
  { src: 'projects/smartwallet/05-budget.jpg', label: '05/15 • Budgets', title: 'SmartWallet — Budget Management', desc: 'Monthly Expense Thresholds (₹26,500) & 8 Category Breakdown Bars' },
  { src: 'projects/smartwallet/06-analytics.png', label: '06/15 • Analytics', title: 'SmartWallet — Financial Analytics', desc: 'Smart Insights, Daily Burn Rate (₹111/day), Category Pie & Cash Flow Charts' },
  { src: 'projects/smartwallet/07-marketing-admin.jpg', label: '07/15 • Marketing', title: 'AppMark Marketing Suite — Admin Dashboard', desc: 'Visitors (12,458), Downloads (8,732) & 68% Campaign Conversion' },
  { src: 'projects/smartwallet/08-recent-activity.png', label: '08/15 • Activity', title: 'AppMark — Recent Activity & Quick Actions', desc: 'Real-Time Registrations, Downloads & Campaign Launch Shortcuts' },
  { src: 'projects/smartwallet/09-campaigns.jpg', label: '09/15 • Campaigns', title: 'AppMark — Campaign Manager', desc: 'Instagram Reels, Google Ads, Email Drip, SEO & ASO Tracking' },
  { src: 'projects/smartwallet/10-user-analytics.jpg', label: '10/15 • Growth', title: 'AppMark — User Analytics', desc: '12,458 Total Users, 72% Retention Rate & 4m 32s Avg Session' },
  { src: 'projects/smartwallet/11-geo-engagement.png', label: '11/15 • Regions', title: 'AppMark — Top Countries & Engagement', desc: 'Global Reach (India 66%, USA 10%, UK 7%, Canada 5%) & DAU Chart' },
  { src: 'projects/smartwallet/12-sostac.jpg', label: '12/15 • SOSTAC®', title: 'PR Smith SOSTAC® Planning Framework', desc: 'Situation, Objectives, Strategy, Tactics, Action & Control Blueprint' },
  { src: 'projects/smartwallet/13-landing.jpg', label: '13/15 • Landing', title: 'SmartWallet — Promotional Landing Page', desc: 'Mobile Showcase Highlighting Ease, AES-256-GCM Security & Offline Speed' },
  { src: 'projects/smartwallet/14-security-lab.jpg', label: '14/15 • Security', title: 'Active Security Architecture Lab', desc: 'AES-256-GCM, Salted SHA-256, 12-Byte Random Nonce & Interactive Encryption Demo' },
  { src: 'projects/smartwallet/15-project-spec.png', label: '15/15 • Spec', title: 'SmartWallet v1.0.0 — Project Specification', desc: 'Flutter & Dart Material 3, Provider Architecture, Cryptography & Analytics Stack' }
];

let swIndex = 2;
let swModalIdx = 2;
let swAuto = true;
let swHover = false;

const swStage = document.getElementById('swStage');
const swDevice3d = document.getElementById('swDevice3d');
const swMainImg = document.getElementById('swMainImg');
const swViewport = document.getElementById('swViewport');
const swScreenLabel = document.getElementById('swScreenLabel');
const swCaptionTitle = document.getElementById('swCaptionTitle');
const swCaptionDesc = document.getElementById('swCaptionDesc');
const swProgressFill = document.getElementById('swProgressFill');
const swThumbs = document.querySelectorAll('.sw-thumb');
const swFilterPills = document.querySelectorAll('.sw-fpill');
const swPrevBtn = document.getElementById('swPrevBtn');
const swNextBtn = document.getElementById('swNextBtn');
const swPlayBtn = document.getElementById('swPlayBtn');

function restartSwProgress() {
  if (!swProgressFill) return;
  swProgressFill.classList.remove('running');
  void swProgressFill.offsetWidth;
  if (swAuto && !swHover) swProgressFill.classList.add('running');
}

function setSwScreen(idx, scrollStrip = false) {
  swIndex = (idx + SW_SCREENS.length) % SW_SCREENS.length;
  const item = SW_SCREENS[swIndex];
  if (swViewport) swViewport.classList.add('sw-animating');
  setTimeout(() => {
    if (swMainImg) swMainImg.src = item.src;
    if (swScreenLabel) swScreenLabel.textContent = item.label;
    if (swCaptionTitle) swCaptionTitle.textContent = item.title;
    if (swCaptionDesc) swCaptionDesc.textContent = item.desc;
    if (swViewport) swViewport.classList.remove('sw-animating');
  }, 160);
  swThumbs.forEach(t => {
    const active = parseInt(t.dataset.sw, 10) === swIndex;
    t.classList.toggle('active', active);
    if (active && scrollStrip && t.scrollIntoView) {
      t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
  restartSwProgress();
}

swThumbs.forEach(t => {
  t.addEventListener('click', () => setSwScreen(parseInt(t.dataset.sw, 10), true));
});
swFilterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    const cat = pill.dataset.swcat;
    swFilterPills.forEach(p => p.classList.toggle('active', p === pill));
    let firstVisible = null;
    swThumbs.forEach(t => {
      const show = cat === 'all' || t.dataset.swcat === cat;
      t.classList.toggle('hidden', !show);
      if (show && firstVisible === null) firstVisible = parseInt(t.dataset.sw, 10);
    });
    if (firstVisible !== null && cat !== 'all') setSwScreen(firstVisible, true);
  });
});
restartSwProgress();
if (swPrevBtn) swPrevBtn.addEventListener('click', e => { e.stopPropagation(); setSwScreen(swIndex - 1); });
if (swNextBtn) swNextBtn.addEventListener('click', e => { e.stopPropagation(); setSwScreen(swIndex + 1); });
if (swPlayBtn) {
  swPlayBtn.addEventListener('click', e => {
    e.stopPropagation();
    swAuto = !swAuto;
    swPlayBtn.innerHTML = swAuto ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  });
}

if (swStage && swDevice3d) {
  swStage.addEventListener('mouseenter', () => { swHover = true; });
  swStage.addEventListener('mouseleave', () => {
    swHover = false;
    swDevice3d.style.transform = 'rotateY(-9deg) rotateX(4deg)';
  });
  swStage.addEventListener('mousemove', e => {
    const r = swStage.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    swDevice3d.style.transform = `rotateY(${(-6 + nx * 12).toFixed(2)}deg) rotateX(${(2 - ny * 10).toFixed(2)}deg) scale(1.02)`;
  });
  setInterval(() => {
    if (swAuto && !swHover) setSwScreen(swIndex + 1);
  }, 3200);
}

let activeGalleryMode = 'sw';

function openSwGallery(idx) {
  activeGalleryMode = 'sw';
  swModalIdx = (idx + SW_SCREENS.length) % SW_SCREENS.length;
  const item = SW_SCREENS[swModalIdx];
  const nav = document.getElementById('swModalNav');
  if (nav) nav.classList.add('active');
  document.getElementById('certModalImg').src = item.src;
  document.getElementById('certModalTitle').textContent = item.title;
  document.getElementById('certModalOrg').textContent = item.desc;
  document.getElementById('certModalDate').textContent = `SmartWallet Screen ${swModalIdx + 1} of ${SW_SCREENS.length}`;
  document.getElementById('certModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function openSwCurrent() { openSwGallery(swIndex); }

/* ===== SMART PARKING 3D WEB APP SHOWCASE (PARKMATE) ===== */
const SP_SCREENS = [
  { src: 'projects/smartparking/01-parking-lot.jpg', url: 'parkmate.app/facility', title: 'Smart Parking Facility Overview', desc: 'Smart City Parking Lot & Automated Vehicle Bay Infrastructure' },
  { src: 'projects/smartparking/02-hero-iot.jpg', url: 'parkmate.app/home', title: 'ParkMate — Live IoT Parking Network', desc: 'Park Faster. Zero Guesswork. Pre-book with Real-Time Ultrasonic Telemetry' },
  { src: 'projects/smartparking/03-driver-console.jpg', url: 'parkmate.app/driver/console', title: 'ParkMate — Driver Console', desc: 'Active Stall Hold (G-05), Pass Code (RES-2026-11851) & Trip Metrics' },
  { src: 'projects/smartparking/04-live-bays.jpg', url: 'parkmate.app/bays', title: 'ParkMate — Featured Available Bays', desc: 'Real-Time Ultrasonic Sensor Status with Instant Reserve Actions (F1-01 to F2-01)' },
  { src: 'projects/smartparking/05-telemetry.jpg', url: 'parkmate.app/telemetry', title: 'Unified Multi-Floor Bay Monitoring', desc: 'Color-Coded Bay Indicators across Ground, 1st, 2nd & VIP Floors' },
  { src: 'projects/smartparking/06-reservations.jpg', url: 'parksmart.admin/bookings', title: 'ParkSmart Admin — Recent Reservations', desc: 'Live Reservation Table with Pass Codes, Vehicle Plates & Check-In Actions' },
  { src: 'projects/smartparking/07-admin-login.jpg', url: 'parksmart.admin/login', title: 'ParkSmart Admin Console — Auth', desc: 'Privileged Operator Login & Multi-Bay Facility Command Preview' },
  { src: 'projects/smartparking/08-admin-command.jpg', url: 'parksmart.admin/overview', title: 'Facility Operations Command', desc: '22 Monitored Bays, Real-Time Utilization Donut & Quick Dispatch' },
  { src: 'projects/smartparking/09-manage-bays.jpg', url: 'parksmart.admin/bays', title: 'Manage Facility Parking Bays', desc: 'Filter by Floor, Vehicle Type & Bay Status with Live Telemetry Overrides' },
  { src: 'projects/smartparking/10-add-bay.jpg', url: 'parksmart.admin/bays/new', title: 'Register New Parking Bay', desc: 'Add Stalls by Wing, Floor Level, Vehicle Class & Sensor Specs' },
  { src: 'projects/smartparking/11-drivers.png', url: 'parksmart.admin/drivers', title: 'Registered Facility Drivers Directory', desc: 'Enrolled Drivers, Vehicle Plates (Car, EV, Bike) & Contact Info' }
];

let spIndex = 1;
let spModalIdx = 1;
let spAuto = true;
let spHover = false;

const spStage = document.getElementById('spStage');
const spDevice3d = document.getElementById('spDevice3d');
const spMainImg = document.getElementById('spMainImg');
const spViewport = document.getElementById('spViewport');
const spScreenLabel = document.getElementById('spScreenLabel');
const spThumbs = document.querySelectorAll('.sp-t');
const spPrevBtn = document.getElementById('spPrevBtn');
const spNextBtn = document.getElementById('spNextBtn');
const spPlayBtn = document.getElementById('spPlayBtn');

function setSpScreen(idx) {
  spIndex = (idx + SP_SCREENS.length) % SP_SCREENS.length;
  const item = SP_SCREENS[spIndex];
  if (spViewport) spViewport.classList.add('sw-animating');
  setTimeout(() => {
    if (spMainImg) spMainImg.src = item.src;
    if (spScreenLabel) spScreenLabel.textContent = item.url;
    if (spViewport) spViewport.classList.remove('sw-animating');
  }, 160);
  spThumbs.forEach(t => t.classList.toggle('active', parseInt(t.dataset.sp, 10) === spIndex));
}

spThumbs.forEach(t => t.addEventListener('click', () => setSpScreen(parseInt(t.dataset.sp, 10))));
if (spPrevBtn) spPrevBtn.addEventListener('click', e => { e.stopPropagation(); setSpScreen(spIndex - 1); });
if (spNextBtn) spNextBtn.addEventListener('click', e => { e.stopPropagation(); setSpScreen(spIndex + 1); });
if (spPlayBtn) {
  spPlayBtn.addEventListener('click', e => {
    e.stopPropagation();
    spAuto = !spAuto;
    spPlayBtn.innerHTML = spAuto ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  });
}

if (spStage && spDevice3d) {
  spStage.addEventListener('mouseenter', () => { spHover = true; });
  spStage.addEventListener('mouseleave', () => {
    spHover = false;
    spDevice3d.style.transform = 'rotateY(9deg) rotateX(4deg)';
  });
  spStage.addEventListener('mousemove', e => {
    const r = spStage.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    spDevice3d.style.transform = `rotateY(${(6 + nx * 12).toFixed(2)}deg) rotateX(${(2 - ny * 10).toFixed(2)}deg) scale(1.02)`;
  });
  setInterval(() => {
    if (spAuto && !spHover) setSpScreen(spIndex + 1);
  }, 3400);
}

function openSpGallery(idx) {
  activeGalleryMode = 'sp';
  spModalIdx = (idx + SP_SCREENS.length) % SP_SCREENS.length;
  const item = SP_SCREENS[spModalIdx];
  const nav = document.getElementById('swModalNav');
  if (nav) nav.classList.add('active');
  document.getElementById('certModalImg').src = item.src;
  document.getElementById('certModalTitle').textContent = item.title;
  document.getElementById('certModalOrg').textContent = item.desc;
  document.getElementById('certModalDate').textContent = `ParkMate Web App Screen ${spModalIdx + 1} of ${SP_SCREENS.length}`;
  document.getElementById('certModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function openSpCurrent() { openSpGallery(spIndex); }
function stepSwModal(dir) {
  if (activeGalleryMode === 'sp') openSpGallery(spModalIdx + dir);
  else openSwGallery(swModalIdx + dir);
}

/* ===== IOT & EMBEDDED HARDWARE LAB (GITHUB: Balakarthi16/Blink) ===== */
const IOT_SKETCHES = [
  {
    name: 'Button LED Toggle',
    pins: 'GPIO 4 -> GPIO 2',
    code:
`const int buttonPin = 4, ledPin = 2;
int ledState = LOW;
void loop() {
  int reading = digitalRead(buttonPin);
  if ((millis() - lastDebounceTime) > 50) {
    if (reading == LOW) digitalWrite(ledPin, !ledState);
  }
}`
  },
  {
    name: 'Experiment 3: Analog Read (ADC)',
    pins: 'POT A0 -> 10-BIT ADC',
    code:
`const uint8_t ANALOG_PIN = A0;
void setup() { Serial.begin(9600); }
void loop() {
  int raw = analogRead(ANALOG_PIN);
  float volts = raw * (5.0 / 1023.0);
  Serial.println(volts);
}`
  },
  {
    name: 'Experiment 4: PWM Fade',
    pins: 'PWM PIN 9 (~0-255)',
    code:
`const uint8_t LED_PIN = 9;
int brightness = 0, fadeAmount = 5;
void loop() {
  analogWrite(LED_PIN, brightness);
  brightness += fadeAmount;
  if (brightness <= 0 || brightness >= 255)
    fadeAmount = -fadeAmount;
  delay(30);
}`
  }
];

const iotStage = document.getElementById('iotStage');
const iotDevice3d = document.getElementById('iotDevice3d');
const iotTabs = document.querySelectorAll('.iot-mode-btn');
const iotPinBadge = document.getElementById('iotPinBadge');
const iotLedOrb = document.getElementById('iotLedOrb');
const iotHwControl = document.getElementById('iotHwControl');
const iotTelemetry = document.getElementById('iotTelemetry');
const iotFileTitle = document.getElementById('iotFileTitle');
const iotCodeBox = document.getElementById('iotCodeBox');
const iotSerialOut = document.getElementById('iotSerialOut');

let iotMode = 0;
let iotLedOn = true;
let iotAdcRaw = 640;
let iotPwmVal = 120;
let iotPwmDir = 8;
let iotPwmTimer = null;

function updateIotLedGlow(brightness) {
  if (!iotLedOrb) return;
  const pct = Math.max(0, Math.min(1, brightness));
  const core = iotLedOrb.querySelector('.iot-led-core');
  if (pct <= 0.03) {
    iotLedOrb.classList.remove('on');
    iotLedOrb.style.boxShadow = 'none';
    if (core) core.style.background = '#3b311d';
  } else {
    iotLedOrb.classList.add('on');
    iotLedOrb.style.boxShadow = `0 0 ${Math.round(28 * pct)}px rgba(255,183,3,${(0.7 * pct).toFixed(2)}), 0 0 ${Math.round(55 * pct)}px rgba(255,107,53,${(0.4 * pct).toFixed(2)})`;
    if (core) {
      core.style.background = `radial-gradient(circle, rgba(255,248,214,${pct}) 0%, rgba(255,183,3,${pct}) 60%, rgba(255,107,53,${pct}) 100%)`;
    }
  }
}

function setIotMode(idx) {
  iotMode = idx;
  if (iotPwmTimer) { clearInterval(iotPwmTimer); iotPwmTimer = null; }
  iotTabs.forEach(b => b.classList.toggle('active', parseInt(b.dataset.iot, 10) === idx));
  const sk = IOT_SKETCHES[idx];
  if (iotPinBadge) iotPinBadge.textContent = sk.pins;
  if (iotFileTitle) iotFileTitle.innerHTML = `<i class="fas fa-code"></i> ${sk.name}`;
  if (iotCodeBox) iotCodeBox.textContent = sk.code;

  if (idx === 0) {
    iotHwControl.innerHTML = '<button type="button" class="iot-tactile-btn" id="iotPushBtn"><span class="iot-cap"></span><span>PRESS GPIO 4</span></button>';
    const btn = document.getElementById('iotPushBtn');
    const renderBtn = () => {
      updateIotLedGlow(iotLedOn ? 1 : 0);
      iotTelemetry.textContent = `STATE: ${iotLedOn ? 'HIGH (LED ON)' : 'LOW (LED OFF)'} • 50ms DEBOUNCE`;
      iotSerialOut.textContent = `digitalWrite(2, ${iotLedOn ? 'HIGH' : 'LOW'})`;
    };
    renderBtn();
    btn.addEventListener('click', () => { iotLedOn = !iotLedOn; renderBtn(); });
  } else if (idx === 1) {
    iotHwControl.innerHTML = `<span class="iot-slider-label" id="iotAdcLbl">POT A0: ${iotAdcRaw} / 1023</span><input type="range" class="iot-slider" id="iotAdcSlider" min="0" max="1023" value="${iotAdcRaw}" />`;
    const slider = document.getElementById('iotAdcSlider');
    const lbl = document.getElementById('iotAdcLbl');
    const renderAdc = () => {
      const v = (iotAdcRaw * 5 / 1023).toFixed(2);
      lbl.textContent = `POT A0: ${iotAdcRaw} / 1023`;
      updateIotLedGlow(iotAdcRaw / 1023);
      iotTelemetry.textContent = `VOLTAGE: ${v}V • ADC CHANNEL A0`;
      iotSerialOut.textContent = `ADC=${iotAdcRaw} | Volt=${v}V`;
    };
    renderAdc();
    slider.addEventListener('input', e => { iotAdcRaw = parseInt(e.target.value, 10); renderAdc(); });
  } else {
    iotHwControl.innerHTML = `<span class="iot-slider-label" id="iotPwmLbl">DUTY: ${Math.round(iotPwmVal * 100 / 255)}%</span><input type="range" class="iot-slider" id="iotPwmSlider" min="0" max="255" value="${iotPwmVal}" />`;
    const slider = document.getElementById('iotPwmSlider');
    const lbl = document.getElementById('iotPwmLbl');
    const renderPwm = () => {
      const pct = Math.round(iotPwmVal * 100 / 255);
      lbl.textContent = `DUTY: ${pct}% (${iotPwmVal}/255)`;
      slider.value = iotPwmVal;
      updateIotLedGlow(iotPwmVal / 255);
      iotTelemetry.textContent = `analogWrite(9, ${iotPwmVal}) • FADE LOOP`;
      iotSerialOut.textContent = `PWM Pin 9 duty=${iotPwmVal}/255 (${pct}%)`;
    };
    renderPwm();
    slider.addEventListener('input', e => { iotPwmVal = parseInt(e.target.value, 10); renderPwm(); });
    iotPwmTimer = setInterval(() => {
      iotPwmVal += iotPwmDir;
      if (iotPwmVal >= 255) { iotPwmVal = 255; iotPwmDir = -10; }
      else if (iotPwmVal <= 15) { iotPwmVal = 15; iotPwmDir = 10; }
      renderPwm();
    }, 90);
  }
}

iotTabs.forEach(btn => btn.addEventListener('click', () => setIotMode(parseInt(btn.dataset.iot, 10))));
if (iotCodeBox) setIotMode(0);

if (iotStage && iotDevice3d) {
  iotStage.addEventListener('mouseleave', () => {
    iotDevice3d.style.transform = 'rotateY(-8deg) rotateX(3deg)';
  });
  iotStage.addEventListener('mousemove', e => {
    const r = iotStage.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    iotDevice3d.style.transform = `rotateY(${(-6 + nx * 10).toFixed(2)}deg) rotateX(${(2 - ny * 8).toFixed(2)}deg) scale(1.015)`;
  });
}

/* ===== GITHUB OPEN-SOURCE VAULT (LIVE SYNC) ===== */
const GH_LANG_COLORS = {
  Dart: '#00B4AB',
  Java: '#f89820',
  'C++': '#f34b7d',
  CSS: '#663399',
  HTML: '#e34c26',
  JavaScript: '#f7df1e'
};

const GH_FALLBACK_REPOS = [
  { name: 'Smartwallet', language: 'Dart', cat: 'apps', tag: 'Mobile App', desc: 'Production Flutter personal finance app with Firebase real-time sync, FastAPI + MySQL backend, AI Finance Assistant, Razorpay Sandbox & AES-256-GCM vault.', url: 'https://github.com/Balakarthi16/Smartwallet', stars: 0, forks: 0 },
  { name: 'SmartParkingSystem', language: 'Java', cat: 'apps', tag: 'Full Stack IoT', desc: 'Enterprise smart parking reservation web platform (JSP, Servlet, JDBC, MySQL) with live bay telemetry & admin console.', url: 'https://github.com/Balakarthi16/SmartParkingSystem', stars: 0, forks: 0 },
  { name: 'Blink', language: 'C++', cat: 'iot', tag: 'IoT Hardware', desc: 'Arduino & ESP32 firmware suite covering debounced GPIO button control, 10-bit ADC analog sensing & PWM LED dimming.', url: 'https://github.com/Balakarthi16/Blink', stars: 0, forks: 0 },
  { name: 'PORTFOLIO-', language: 'CSS', cat: 'web', tag: '3D Web UI', desc: 'Personal developer portfolio featuring 3D interactive project showcases, certificate reel, live theme switcher & GitHub sync.', url: 'https://github.com/Balakarthi16/PORTFOLIO-', stars: 0, forks: 0 },
  { name: 'ButtoncontrolLed', language: 'C++', cat: 'iot', tag: 'GPIO Control', desc: 'Microcontroller digital input pull-up experiment for hardware switch-driven LED toggling on Arduino/ESP boards.', url: 'https://github.com/Balakarthi16/ButtoncontrolLed', stars: 0, forks: 0 },
  { name: 'PWM', language: 'C++', cat: 'iot', tag: 'Signal Modulation', desc: 'Pulse Width Modulation hardware control workspace demonstrating analogWrite() brightness duty-cycle stepping.', url: 'https://github.com/Balakarthi16/PWM', stars: 0, forks: 0 },
  { name: 'analog-', language: 'C++', cat: 'iot', tag: 'ADC Lab', desc: 'Analog-to-Digital Converter sensor interfacing experiment reading variable voltage over microcontroller analog pins.', url: 'https://github.com/Balakarthi16/analog-', stars: 0, forks: 0 },
  { name: 'bala_29', language: 'HTML', cat: 'web', tag: 'Web Starter', desc: 'Foundational semantic HTML & DOM event starter project published during early web development practice.', url: 'https://github.com/Balakarthi16/bala_29', stars: 0, forks: 0 }
];

let ghRepos = [...GH_FALLBACK_REPOS];
let ghFilter = 'all';

function renderGhDna(list) {
  const dna = document.getElementById('ghDnaBar');
  if (!dna || !list.length) return;
  const counts = {};
  list.forEach(r => {
    const lang = r.language || 'Code';
    counts[lang] = (counts[lang] || 0) + 1;
  });
  dna.innerHTML = Object.entries(counts)
    .map(([lang, n]) => {
      const pct = ((n / list.length) * 100).toFixed(1);
      const color = GH_LANG_COLORS[lang] || '#94a3b8';
      return `<span class="gh-dna-seg" style="width:${pct}%;--seg-c:${color}" title="${lang}: ${n}"></span>`;
    })
    .join('');
}

function bindGhCard3d() {
  document.querySelectorAll('.gh-repo-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = ((y / r.height) - 0.5) * -14;
      const ry = ((x / r.width) - 0.5) * 14;
      card.style.setProperty('--mx', `${x.toFixed(0)}px`);
      card.style.setProperty('--my', `${y.toFixed(0)}px`);
      card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px) translateZ(12px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function renderGhRepos() {
  const grid = document.getElementById('ghRepoGrid');
  if (!grid) return;
  const list = ghFilter === 'all' ? ghRepos : ghRepos.filter(r => r.cat === ghFilter);
  const useWidePair = ghFilter === 'apps' || ghFilter === 'web' || ghFilter === 'iot';
  grid.innerHTML = list.map((r, i) => {
    const color = GH_LANG_COLORS[r.language] || '#94a3b8';
    const icon = r.cat === 'iot' ? 'fa-microchip' : (r.cat === 'apps' ? 'fa-layer-group' : 'fa-code');
    const isWide = (ghFilter === 'all' && i < 2) || useWidePair;
    return `
      <a href="${r.url}" target="_blank" class="gh-repo-card${isWide ? ' gh-wide' : ''}" style="--lang-color:${color};--enter-d:${(i * 0.06).toFixed(2)}s">
        <div class="gh-repo-sheen"></div>
        <div>
          <div class="gh-repo-top">
            <div class="gh-repo-name"><span class="gh-icon-3d"><i class="fas ${icon}"></i></span><span>${r.name}</span></div>
            <span class="gh-cat-tag">${r.tag}</span>
          </div>
          <p class="gh-repo-desc">${r.desc}</p>
        </div>
        <div class="gh-repo-foot">
          <span class="gh-lang"><span class="gh-lang-dot"></span>${r.language || 'Code'}</span>
          <div class="gh-meta">
            <span><i class="far fa-star"></i> ${r.stars}</span>
            <span><i class="fas fa-code-branch"></i> ${r.forks}</span>
            <span class="gh-open-arrow">Repo <i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
      </a>`;
  }).join('');
  renderGhDna(list);
  bindGhCard3d();
}

document.querySelectorAll('.gh-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    ghFilter = btn.dataset.filter;
    document.querySelectorAll('.gh-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderGhRepos();
  });
});

renderGhRepos();

fetch('https://api.github.com/users/Balakarthi16/repos?per_page=100&sort=updated')
  .then(res => (res.ok ? res.json() : null))
  .then(live => {
    if (!Array.isArray(live) || !live.length) return;
    const countEl = document.getElementById('ghRepoCount');
    if (countEl) countEl.textContent = live.length;
    const syncEl = document.getElementById('ghSyncStatus');
    if (syncEl) syncEl.innerHTML = '<span class="gh-live-dot"></span> Live Synced • GitHub API';
    const liveMap = new Map(live.map(item => [item.name.toLowerCase(), item]));
    const updated = GH_FALLBACK_REPOS.map(base => {
      const m = liveMap.get(base.name.toLowerCase());
      if (!m) return base;
      return {
        ...base,
        language: m.language || base.language,
        stars: m.stargazers_count || 0,
        forks: m.forks_count || 0,
        url: m.html_url || base.url
      };
    });
    const known = new Set([...GH_FALLBACK_REPOS.map(b => b.name.toLowerCase()), 'portfolio', 'portfolio-1']);
    live.forEach(item => {
      if (!known.has(item.name.toLowerCase())) {
        updated.push({
          name: item.name,
          language: item.language || 'Code',
          cat: item.language === 'C++' ? 'iot' : (item.language === 'HTML' || item.language === 'CSS' ? 'web' : 'apps'),
          tag: 'GitHub Repo',
          desc: item.description || `Open-source ${item.language || 'software'} repository hosted on @Balakarthi16.`,
          url: item.html_url,
          stars: item.stargazers_count || 0,
          forks: item.forks_count || 0
        });
      }
    });
    ghRepos = updated;
    renderGhRepos();
  })
  .catch(() => {});

/* ===== CV PREVIEW MODAL ===== */
function openCvModal() {
  const modal = document.getElementById('cvModal');
  const frame = document.getElementById('cvFrame');
  if (frame && !frame.getAttribute('src')) {
    frame.setAttribute('src', 'Bala_Karthick_B_CV.pdf#view=FitH');
  }
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCvModal(e) { if (e.target.id === 'cvModal') closeCvModalBtn(); }
function closeCvModalBtn() {
  document.getElementById('cvModal').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeCertBtn();
    closeCvModalBtn();
  }
  const modalActive = document.getElementById('certModal').classList.contains('active');
  const navActive = document.getElementById('swModalNav')?.classList.contains('active');
  if (modalActive && navActive) {
    if (e.key === 'ArrowRight') stepSwModal(1);
    if (e.key === 'ArrowLeft') stepSwModal(-1);
  }
});

/* ===== CINEMATIC 3D CERTIFICATE REEL ENGINE ===== */
const stage = document.getElementById('cert3DStage');
const cylinder = document.getElementById('certCylinder');
const items = document.querySelectorAll('.cylinder-item');
const playBtn = document.getElementById('certSpinPlay');
const prevBtn = document.getElementById('certSpinPrev');
const nextBtn = document.getElementById('certSpinNext');

if (stage && cylinder && items.length > 0) {
  const total = items.length;
  const anglePerItem = 360 / total;
  let currentAngle = 0;
  let targetAngle = 0;
  let isDragging = false;
  let startX = 0;
  let lastX = 0;
  let dragVelocity = 0;
  let isAutoSpinning = true;
  let isHovered = false;

  function getRadius() {
    if (window.innerWidth < 480) return 275;
    if (window.innerWidth < 768) return 340;
    if (window.innerWidth < 1200) return 420;
    return 470;
  }

  function arrangeItems() {
    const r = getRadius();
    items.forEach((item, i) => {
      const itemAngle = i * anglePerItem;
      item.style.transform = `rotateY(${itemAngle}deg) translateZ(${r}px)`;
    });
  }

  arrangeItems();
  window.addEventListener('resize', arrangeItems);

  function updateCardsDepth(angle) {
    items.forEach((item, i) => {
      const itemBaseAngle = i * anglePerItem;
      const rel = ((itemBaseAngle + angle) % 360 + 360) % 360;
      const rad = (rel * Math.PI) / 180;
      const cosVal = Math.cos(rad); // 1 = front, -1 = back

      if (cosVal > -0.25) {
        const factor = (cosVal + 0.25) / 1.25;
        item.style.opacity = (0.42 + 0.58 * factor).toFixed(2);
        item.style.filter = `brightness(${(0.58 + 0.47 * factor).toFixed(2)}) blur(${((1 - factor) * 1.8).toFixed(1)}px)`;
        item.style.pointerEvents = 'auto';
        item.style.zIndex = Math.round(cosVal * 100);
      } else {
        item.style.opacity = '0.28';
        item.style.filter = 'brightness(0.42) blur(2px)';
        item.style.pointerEvents = 'none';
        item.style.zIndex = Math.round(cosVal * 100);
      }

      if (cosVal > 0.92) {
        item.querySelector('.cyl-card-inner').style.borderColor = 'var(--red)';
        item.querySelector('.cyl-card-inner').style.boxShadow = '0 0 40px var(--red-glow), 0 20px 50px rgba(0,0,0,0.85)';
      } else {
        item.querySelector('.cyl-card-inner').style.borderColor = 'var(--border-r)';
        item.querySelector('.cyl-card-inner').style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
      }
    });
  }

  // Cinematic 60FPS loop
  function tick() {
    if (!isDragging) {
      if (isAutoSpinning && !isHovered) {
        targetAngle += 0.28;
      }
      if (Math.abs(dragVelocity) > 0.05) {
        targetAngle += dragVelocity;
        dragVelocity *= 0.92;
      }
      currentAngle += (targetAngle - currentAngle) * 0.08;
    } else {
      currentAngle = targetAngle;
    }

    cylinder.style.transform = `rotateX(-12deg) rotateY(${-currentAngle}deg)`;
    updateCardsDepth(-currentAngle);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Drag interaction
  let hasMoved = false;

  function onStart(e) {
    isDragging = true;
    hasMoved = false;
    dragVelocity = 0;
    startX = e.pageX || (e.touches && e.touches[0].pageX);
    lastX = startX;
  }

  function onMove(e) {
    if (!isDragging) return;
    const x = e.pageX || (e.touches && e.touches[0].pageX);
    const delta = x - lastX;
    if (Math.abs(x - startX) > 6) hasMoved = true;
    lastX = x;
    dragVelocity = delta * 0.35;
    targetAngle -= delta * 0.32;
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;
  }

  // Prevent drag from triggering modal
  items.forEach(item => {
    item.addEventListener('click', (e) => {
      if (hasMoved) {
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);
  });

  stage.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);

  stage.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onEnd);

  // Hover to pause auto-spin
  stage.addEventListener('mouseenter', () => { isHovered = true; });
  stage.addEventListener('mouseleave', () => { isHovered = false; });

  // Navigation Buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      targetAngle -= anglePerItem;
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      targetAngle += anglePerItem;
    });
  }

  if (playBtn) {
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      isAutoSpinning = !isAutoSpinning;
      playBtn.innerHTML = isAutoSpinning ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
      playBtn.title = isAutoSpinning ? 'Pause Rotation' : 'Auto Rotate';
    });
  }
}

/* ===== SMOOTH SCROLL OBSERVER FOR HEADINGS ===== */
document.querySelectorAll('.section-heading:not(.split-heading)').forEach(el => {
  splitAndAnimate(el);
  io.observe(el);
});

/* ===== LIVE COLOR THEME SWITCHER ===== */
const THEMES = {
  crimson: {
    '--red': '#ff2e4c',
    '--red-bright': '#ff6b6b',
    '--red-dim': '#c1121f',
    '--red-glow': 'rgba(255,46,76,0.38)',
    '--accent2': '#ffb703',
    '--accent3': '#ff2e88',
    '--accent4': '#00e5ff',
    '--bg': '#070709',
    '--bg2': '#0c0308',
    '--card-h': 'rgba(255,46,76,0.08)',
    '--border-r': 'rgba(255,46,76,0.45)',
    rgb1: '255,46,76',
    rgb2: '255,183,3'
  },
  cyber: {
    '--red': '#00f5d4',
    '--red-bright': '#48bfe3',
    '--red-dim': '#00bbf9',
    '--red-glow': 'rgba(0,245,212,0.35)',
    '--accent2': '#9d4edd',
    '--accent3': '#ff2e93',
    '--accent4': '#4cc9f0',
    '--bg': '#05060b',
    '--bg2': '#070914',
    '--card-h': 'rgba(0,245,212,0.07)',
    '--border-r': 'rgba(0,245,212,0.45)',
    rgb1: '0,245,212',
    rgb2: '157,78,221'
  },
  emerald: {
    '--red': '#10b981',
    '--red-bright': '#34d399',
    '--red-dim': '#059669',
    '--red-glow': 'rgba(16,185,129,0.35)',
    '--accent2': '#f59e0b',
    '--accent3': '#06b6d4',
    '--accent4': '#a7f3d0',
    '--bg': '#050807',
    '--bg2': '#060f0b',
    '--card-h': 'rgba(16,185,129,0.07)',
    '--border-r': 'rgba(16,185,129,0.45)',
    rgb1: '16,185,129',
    rgb2: '245,158,11'
  },
  solar: {
    '--red': '#ff5400',
    '--red-bright': '#ff8500',
    '--red-dim': '#ff0054',
    '--red-glow': 'rgba(255,84,0,0.38)',
    '--accent2': '#ffbd00',
    '--accent3': '#ff0054',
    '--accent4': '#ffd166',
    '--bg': '#080504',
    '--bg2': '#110603',
    '--card-h': 'rgba(255,84,0,0.08)',
    '--border-r': 'rgba(255,84,0,0.45)',
    rgb1: '255,84,0',
    rgb2: '255,189,0'
  }
};

function applyTheme(name) {
  const t = THEMES[name] || THEMES.crimson;
  const root = document.documentElement;
  Object.keys(t).forEach(k => {
    if (k.startsWith('--')) root.style.setProperty(k, t[k]);
  });
  themeRGB1 = t.rgb1;
  themeRGB2 = t.rgb2;
  document.querySelectorAll('.theme-swatch').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === name);
  });
  try { localStorage.setItem('bk_theme', name); } catch (_) {}
}

document.querySelectorAll('.theme-swatch').forEach(btn => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});

try {
  const saved = localStorage.getItem('bk_theme');
  if (saved && THEMES[saved]) applyTheme(saved);
} catch (_) {}

/* ===== HERO 3D RUNNING TEXT WAVE ===== */
(function initHeroRunning3d() {
  const apply = () => {
    const nameEl = document.getElementById('heroName');
    if (!nameEl) return false;
    const chars = nameEl.querySelectorAll('.char');
    if (!chars.length) return false;
    chars.forEach((ch, idx) => {
      ch.style.setProperty('--char-d', `${(idx * 0.09).toFixed(2)}s`);
    });
    nameEl.classList.add('running');
    return true;
  };
  let tries = 0;
  const timer = setInterval(() => {
    if (apply() || ++tries > 30) clearInterval(timer);
  }, 250);
})();

/* ===== COMMUNICATION CHANNEL CARDS 3D TILT ===== */
document.querySelectorAll('.ch-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== CONSOLE ===== */
console.clear();
console.log('%c🔥 BALA KARTHICK B', 'color:#e63946;font-size:22px;font-weight:900;font-family:monospace');
console.log('%cPortfolio | Full Stack Developer', 'color:#ff4d4d;font-size:12px');
