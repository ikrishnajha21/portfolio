/**
 * KRISHNA JHA — EDITORIAL MOTION & INTERACTION ENGINE
 * Portox × Re-Birth Inspired Choreographed Architecture (Post-Hero Only)
 */

const PAGE_LOAD_START = performance.now();
const LOADER_DURATION_MS = 4000;
const isTouchDevice = () => window.matchMedia('(hover: none), (pointer: coarse)').matches;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   1. LENIS SMOOTH SCROLL & HERO IFRAME FIX
   ============================================================ */
let lenis = null;

function initSmoothScroll() {
  if (prefersReducedMotion() || isTouchDevice() || typeof Lenis === 'undefined') return;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.0,
    infinite: false
  });
  window.lenis = lenis;

  if (document.getElementById('page-loader')) {
    lenis.stop();
  }

  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
  }

  // Unify Lenis onto GSAP's ticker to eliminate dual RAF contention behind Hero WebGL
  if (typeof gsap !== 'undefined') {
    gsap.ticker.add((time) => {
      if (lenis) lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      if (lenis) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
    }
    requestAnimationFrame(raf);
  }
}

function initHeroIframeScrollFix() {
  const heroSection = document.getElementById('hero-section');
  const iframe = document.getElementById('hero');
  if (!iframe || !heroSection) return;

  let pointerInsideHero = false;

  const syncHeroState = (scrollY) => {
    const scrolledPast = scrollY > 15;
    iframe.style.pointerEvents = scrolledPast ? 'none' : 'auto';
    document.body.classList.toggle('in-hero', !scrolledPast && pointerInsideHero);
  };

  heroSection.addEventListener('mouseenter', () => {
    pointerInsideHero = true;
    syncHeroState(window.scrollY);
  }, { passive: true });

  heroSection.addEventListener('mouseleave', () => {
    pointerInsideHero = false;
    syncHeroState(window.scrollY);
  }, { passive: true });

  if (lenis) {
    lenis.on('scroll', (e) => syncHeroState(e.scroll));
  } else {
    window.addEventListener('scroll', () => syncHeroState(window.scrollY), { passive: true });
  }
  syncHeroState(window.scrollY);
}

/* ============================================================
   2. REAL-TIME MUMBAI (IST) STUDIO CLOCK (Re-Birth Inspired)
   ============================================================ */
function initLiveClock() {
  const headerClock = document.getElementById('header-ist-clock');
  const aboutClock = document.getElementById('about-ist-clock');
  const footerClock = document.getElementById('footer-ist-clock');

  function updateClock() {
    try {
      const now = new Date();
      const shortFormatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const fullFormatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const shortTime = shortFormatter.format(now);
      const fullTime = fullFormatter.format(now);

      if (headerClock) headerClock.textContent = `MUMBAI · ${shortTime} IST`;
      if (aboutClock) aboutClock.textContent = fullTime;
      if (footerClock) footerClock.textContent = `${fullTime} IST`;
    } catch (e) {}
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ============================================================
   3. CUSTOM CURSOR & CLICK RIPPLE (Idle-Gated for Zero Hero Lag)
   ============================================================ */
class Cursor {
  constructor() {
    if (isTouchDevice()) return;
    this.el = document.createElement('div');
    this.el.className = 'custom-cursor';
    this.el.id = 'premium-cursor';
    this.tagEl = document.createElement('span');
    this.tagEl.className = 'cursor-tag';
    this.el.appendChild(this.tagEl);
    document.body.appendChild(this.el);

    this.pos = { x: -200, y: -200 };
    this.mouse = { x: -200, y: -200 };
    this.lerp = 0.28;
    this.hasMoved = false;
    this.rafId = null;

    this.bindEvents();
  }

  scheduleLoop() {
    if (!this.rafId && this.el) {
      this.rafId = requestAnimationFrame(() => this.loop());
    }
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      if (!this.hasMoved) {
        this.pos.x = e.clientX;
        this.pos.y = e.clientY;
        this.hasMoved = true;
      }
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.scheduleLoop();
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      this.hasMoved = false;
      if (this.el) this.el.style.opacity = '0';
    });

    window.addEventListener('click', (e) => {
      if (prefersReducedMotion() || typeof gsap === 'undefined') return;
      if (document.body.classList.contains('in-hero')) return;
      const hero = document.getElementById('hero-section');
      if (hero) {
        const rect = hero.getBoundingClientRect();
        if (e.clientY >= rect.top && e.clientY <= rect.bottom) return;
      }

      const ripple = document.createElement('div');
      ripple.className = 'cursor-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);

      gsap.fromTo(ripple,
        { scale: 0, opacity: 0.9, xPercent: -50, yPercent: -50 },
        { scale: 3.2, opacity: 0, duration: 0.5, ease: 'power2.out', onComplete: () => ripple.remove() }
      );
    });
  }

  setState(state, tagLabel = '') {
    if (!this.el) return;
    this.el.className = 'custom-cursor';
    if (state === 'magnetic') this.el.classList.add('magnetic-active');
    else if (state === 'rotate') this.el.classList.add('rotate-active');
    if (tagLabel && this.tagEl) {
      this.tagEl.textContent = tagLabel;
      this.el.classList.add('has-tag');
    } else if (this.tagEl) {
      this.tagEl.textContent = '';
    }
  }

  reset() {
    if (!this.el) return;
    this.el.className = 'custom-cursor';
    if (this.tagEl) this.tagEl.textContent = '';
  }

  loop() {
    this.rafId = null;
    if (!this.el || !this.hasMoved) return;

    const dx = this.mouse.x - this.pos.x;
    const dy = this.mouse.y - this.pos.y;
    this.pos.x += dx * this.lerp;
    this.pos.y += dy * this.lerp;

    const hero = document.getElementById('hero-section');
    const heroRect = hero ? hero.getBoundingClientRect() : null;
    const insideHero = heroRect
      ? (this.mouse.x >= heroRect.left && this.mouse.x <= heroRect.right &&
         this.mouse.y >= heroRect.top && this.mouse.y <= heroRect.bottom)
      : false;

    if (insideHero) {
      document.body.classList.add('in-hero');
      this.el.style.opacity = '0';
      return;
    }

    document.body.classList.remove('in-hero');
    this.el.style.opacity = '1';
    this.el.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0) translate(-50%, -50%)`;

    if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
      this.scheduleLoop();
    }
  }
}

let globalCursor = null;

/* ============================================================
   4. GLOBAL TOAST NOTIFICATION ENGINE (Top-Level)
   ============================================================ */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.style.cssText = 'position: fixed; bottom: 24px; right: 24px; z-index: 10000; display: flex; flex-direction: column; gap: 12px; pointer-events: none;';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const msgEl = document.createElement('div');
  msgEl.className = 'toast-message';
  msgEl.textContent = message;
  const progEl = document.createElement('div');
  progEl.className = 'toast-progress';
  toast.appendChild(msgEl);
  toast.appendChild(progEl);
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  const bar = toast.querySelector('.toast-progress');
  if (bar && typeof gsap !== 'undefined') {
    gsap.fromTo(bar, { scaleX: 1 }, { scaleX: 0, duration: 3.8, ease: 'none' });
  }

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3800);
}

/* ============================================================
   5. INTERACTIVE 3D WIREFRAME GLOBE
   ============================================================ */
class WireframeGlobe {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('class', 'globe-svg');
    this.svg.setAttribute('viewBox', '-170 -170 340 340');
    this.container.appendChild(this.svg);

    this.readoutEl = document.getElementById('globe-coords-readout');
    this.latCount = 9;
    this.lonCount = 14;
    this.points = [];
    this.radius = 142;
    this.rotation = { yaw: 0.45, pitch: 0.32 };
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.dragRot = { yaw: 0, pitch: 0 };
    this.velocity = { yaw: 0.004, pitch: 0 };
    this.isVisible = false;
    this.rafId = null;

    // Mumbai coordinates (19.0760° N, 72.8777° E) on sphere
    const mLat = -19.076 * (Math.PI / 180);
    const mLon = 72.8777 * (Math.PI / 180);
    this.mumbaiPoint = {
      x: this.radius * Math.cos(mLat) * Math.cos(mLon),
      y: this.radius * Math.sin(mLat),
      z: this.radius * Math.cos(mLat) * Math.sin(mLon)
    };

    this.generateSphere();
    this.createPaths();
    this.bindInteraction();
    this.observeVisibility();
  }

  generateSphere() {
    for (let i = 0; i <= this.latCount; i++) {
      const theta = (i * Math.PI) / this.latCount - Math.PI / 2;
      for (let j = 0; j < this.lonCount; j++) {
        const phi = (j * 2 * Math.PI) / this.lonCount;
        this.points.push({
          x: this.radius * Math.cos(theta) * Math.cos(phi),
          y: this.radius * Math.sin(theta),
          z: this.radius * Math.cos(theta) * Math.sin(phi),
          latIndex: i,
          lonIndex: j
        });
      }
    }
  }

  createPaths() {
    const rim = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    rim.setAttribute('class', 'globe-rim');
    rim.setAttribute('cx', '0');
    rim.setAttribute('cy', '0');
    rim.setAttribute('r', String(this.radius));
    this.svg.appendChild(rim);

    this.latPaths = [];
    for (let i = 0; i <= this.latCount; i++) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (i === 4 || i === 5) p.setAttribute('class', 'globe-major');
      this.svg.appendChild(p);
      this.latPaths.push(p);
    }
    this.lonPaths = [];
    for (let j = 0; j < this.lonCount; j++) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (j === 0 || j === 7) p.setAttribute('class', 'globe-major');
      this.svg.appendChild(p);
      this.lonPaths.push(p);
    }

    this.mumbaiRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    this.mumbaiRing.setAttribute('class', 'globe-mumbai-ring');
    this.mumbaiRing.setAttribute('r', '10');
    this.svg.appendChild(this.mumbaiRing);

    this.mumbaiPin = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    this.mumbaiPin.setAttribute('class', 'globe-mumbai-pin');
    this.mumbaiPin.setAttribute('r', '4.5');
    this.svg.appendChild(this.mumbaiPin);
  }

  observeVisibility() {
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && !this.rafId) this.animate();
        });
      }, { threshold: 0.05 });
      obs.observe(this.container);
    } else {
      this.isVisible = true;
      this.animate();
    }
  }

  bindInteraction() {
    if (!isTouchDevice()) {
      this.container.addEventListener('mouseenter', () => globalCursor && globalCursor.setState('rotate', 'DRAG ↻'));
      this.container.addEventListener('mouseleave', () => globalCursor && globalCursor.reset());
    }

    const recenter = () => {
      this.velocity = { yaw: 0, pitch: 0 };
      if (typeof gsap !== 'undefined') {
        gsap.to(this.rotation, { yaw: 0.45, pitch: 0.32, duration: 0.9, ease: 'power3.out' });
      } else {
        this.rotation = { yaw: 0.45, pitch: 0.32 };
      }
    };

    const recenterBtn = document.getElementById('globe-recenter-btn');
    if (recenterBtn) {
      recenterBtn.addEventListener('click', recenter);
    }
    this.container.addEventListener('dblclick', recenter);

    const start = (x, y) => {
      this.isDragging = true;
      this.dragStart = { x, y };
      this.dragRot = { ...this.rotation };
      this.velocity = { yaw: 0, pitch: 0 };
    };
    const move = (x, y) => {
      if (!this.isDragging) return;
      const targetYaw = this.dragRot.yaw + (x - this.dragStart.x) * 0.008;
      const targetPitch = this.dragRot.pitch - (y - this.dragStart.y) * 0.008;
      this.velocity.yaw = (targetYaw - this.rotation.yaw) * 0.25;
      this.velocity.pitch = (targetPitch - this.rotation.pitch) * 0.25;
      this.rotation.yaw = targetYaw;
      this.rotation.pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, targetPitch));
    };
    const end = () => { this.isDragging = false; };

    this.container.addEventListener('mousedown', (e) => {
      start(e.clientX, e.clientY);
      const onMove = (ev) => move(ev.clientX, ev.clientY);
      const onUp = () => {
        end();
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    this.container.addEventListener('touchstart', (e) => {
      if (e.touches[0]) start(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    this.container.addEventListener('touchmove', (e) => {
      if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    this.container.addEventListener('touchend', end);

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.create({
        trigger: this.container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (!this.isDragging) this.rotation.yaw += self.getVelocity() * 0.00008;
        }
      });
    }
  }

  animate() {
    if (!this.isVisible) {
      this.rafId = null;
      return;
    }
    if (!this.isDragging) {
      this.rotation.yaw += this.velocity.yaw + 0.002;
      this.rotation.pitch += this.velocity.pitch;
      this.velocity.yaw *= 0.94;
      this.velocity.pitch *= 0.94;
    }
    this.render();
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  render() {
    const cy = Math.cos(this.rotation.yaw), sy = Math.sin(this.rotation.yaw);
    const cp = Math.cos(this.rotation.pitch), sp = Math.sin(this.rotation.pitch);

    const proj = this.points.map(p => {
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;
      return { x: x1, y: y2, z: z2, orig: p };
    });

    for (let i = 0; i <= this.latCount; i++) {
      const ring = proj.filter(p => p.orig.latIndex === i);
      let d = '', avgZ = 0;
      ring.forEach((p, idx) => {
        avgZ += p.z;
        d += (idx === 0 ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      });
      d += ' Z';
      if (this.latPaths[i]) {
        this.latPaths[i].setAttribute('d', d);
        const front = avgZ / ring.length > 0;
        this.latPaths[i].setAttribute('stroke-opacity', (i === 4 || i === 5) ? (front ? '0.68' : '0.16') : (front ? '0.34' : '0.08'));
      }
    }

    for (let j = 0; j < this.lonCount; j++) {
      const rib = proj.filter(p => p.orig.lonIndex === j).sort((a, b) => a.orig.latIndex - b.orig.latIndex);
      let d = '', avgZ = 0;
      rib.forEach((p, idx) => {
        avgZ += p.z;
        d += (idx === 0 ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      });
      if (this.lonPaths[j]) {
        this.lonPaths[j].setAttribute('d', d);
        const front = avgZ / rib.length > 0;
        this.lonPaths[j].setAttribute('stroke-opacity', (j === 0 || j === 7) ? (front ? '0.54' : '0.12') : (front ? '0.28' : '0.08'));
      }
    }

    if (this.mumbaiPoint && this.mumbaiPin && this.mumbaiRing) {
      const mx1 = this.mumbaiPoint.x * cy - this.mumbaiPoint.z * sy;
      const mz1 = this.mumbaiPoint.x * sy + this.mumbaiPoint.z * cy;
      const my2 = this.mumbaiPoint.y * cp - mz1 * sp;
      const mz2 = this.mumbaiPoint.y * sp + mz1 * cp;
      const vis = mz2 > -15;
      const op = vis ? Math.min(1, Math.max(0.25, (mz2 + 40) / 140)) : 0.1;
      this.mumbaiPin.setAttribute('cx', mx1.toFixed(1));
      this.mumbaiPin.setAttribute('cy', my2.toFixed(1));
      this.mumbaiPin.setAttribute('opacity', op.toFixed(2));
      this.mumbaiRing.setAttribute('cx', mx1.toFixed(1));
      this.mumbaiRing.setAttribute('cy', my2.toFixed(1));
      this.mumbaiRing.setAttribute('opacity', (op * 0.65).toFixed(2));
    }

    if (this.readoutEl) {
      const degYaw = Math.round(((this.rotation.yaw * 180) / Math.PI) % 360);
      const normYaw = String((degYaw + 360) % 360).padStart(3, '0');
      const degPitch = Math.round((this.rotation.pitch * 180) / Math.PI);
      const sign = degPitch >= 0 ? '+' : '-';
      const absPitch = String(Math.abs(degPitch)).padStart(3, '0');
      this.readoutEl.textContent = `AZIMUTH ${normYaw}° · TILT ${sign}${absPitch}°`;
    }
  }
}

/* ============================================================
   6. HEADER, SIDE PROGRESS RAIL & BACK TO TOP
   ============================================================ */
function initNavigationChrome() {
  const header = document.querySelector('.site-header');
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  document.body.appendChild(progressBar);

  let lastY = window.scrollY;

  const bandPrecedence = [
    { id: 'site-foot', dark: true },
    { id: 'contact', dark: false },
    { id: 'blog-section', dark: true },
    { id: 'expertise-section', dark: false },
    { id: 'projects', dark: true },
    { id: 'philosophy-highlight-section', dark: false },
    { id: 'about', dark: true },
    { id: 'hero-section', dark: false }
  ];

  const isPointInDarkBand = (viewportY) => {
    for (const band of bandPrecedence) {
      const el = document.getElementById(band.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (viewportY >= rect.top && viewportY <= rect.bottom) {
        return band.dark;
      }
    }
    return false;
  };

  const sideNav = document.getElementById('side-progress-nav');
  const telemetryRail = document.getElementById('side-telemetry-rail');
  const spineFill = document.getElementById('telemetry-spine-fill');
  const spineNeedle = document.getElementById('telemetry-spine-needle');
  const pctReadout = document.getElementById('telemetry-pct-readout');
  const chapterLabelEl = document.getElementById('telemetry-chapter-label');

  const updateChrome = (y) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.max(0, Math.min(1, y / maxScroll)) : 0;

    if (maxScroll > 0) {
      progressBar.style.width = `${(pct * 100).toFixed(2)}%`;
    }

    const heroHeight = (document.getElementById('hero-section')?.offsetHeight || 600) * 0.72;
    const pastHero = y > heroHeight;
    progressBar.style.opacity = pastHero ? '1' : '0';

    if (sideNav) sideNav.classList.toggle('rail-visible', pastHero);
    if (telemetryRail) telemetryRail.classList.toggle('rail-visible', pastHero);
    if (spineFill) spineFill.style.transform = `scaleY(${pct.toFixed(4)})`;
    if (spineNeedle) spineNeedle.style.top = `${(pct * 100).toFixed(2)}%`;
    if (pctReadout) pctReadout.textContent = `${String(Math.round(pct * 100)).padStart(3, '0')}%`;

    if (header) {
      if (y < heroHeight) {
        header.classList.add('nav-hidden');
      } else if (y < heroHeight + 250 || y < lastY) {
        header.classList.remove('nav-hidden');
      } else if (y - lastY > 12) {
        header.classList.add('nav-hidden');
      }
      header.classList.toggle('header-dark', isPointInDarkBand(34));
    }

    document.body.classList.toggle('on-dark-band', isPointInDarkBand(window.innerHeight * 0.5));
    lastY = y;
  };

  if (lenis) {
    lenis.on('scroll', (e) => updateChrome(e.scroll));
  } else {
    window.addEventListener('scroll', () => updateChrome(window.scrollY), { passive: true });
  }
  updateChrome(window.scrollY);

  // Active nav underline
  const nav = document.querySelector('.header-nav');
  if (nav) {
    const underline = document.createElement('div');
    underline.className = 'nav-underline';
    nav.appendChild(underline);

    const moveUnderline = (target) => {
      if (!target) {
        underline.style.width = '0px';
        return;
      }
      underline.style.width = `${target.offsetWidth}px`;
      underline.style.left = `${target.offsetLeft}px`;
    };

    nav.querySelectorAll('.header-nav-link').forEach(link => {
      link.addEventListener('mouseenter', () => moveUnderline(link));
      link.addEventListener('mouseleave', () => moveUnderline(nav.querySelector('.header-nav-link.active')));
    });

    if (typeof ScrollTrigger !== 'undefined') {
      const map = [
        { id: '#about', link: '#h-about', sideIdx: 1, label: '01 / PROFILE' },
        { id: '#projects > .section', link: '#h-projects', sideIdx: 2, label: '02 / BUILDS' },
        { id: '#expertise-section', link: '#h-achievements', sideIdx: 3, label: '03 / HONORS' },
        { id: '#blog-section', link: '#h-blog', sideIdx: 4, label: '04 / WRITING' },
        { id: '#contact', link: '#h-contact', sideIdx: 5, label: '05 / CONTACT' }
      ];
      const sideLinks = document.querySelectorAll('#side-progress-nav .side-nav-dot-wrap');

      const heroEl = document.getElementById('hero-section');
      if (heroEl && sideLinks[0]) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => {
            if (self.isActive) {
              sideLinks.forEach(s => s.classList.remove('active'));
              sideLinks[0].classList.add('active');
              nav.querySelectorAll('.header-nav-link').forEach(l => l.classList.remove('active'));
              moveUnderline(null);
              if (chapterLabelEl) chapterLabelEl.textContent = '01 / PROFILE';
            }
          }
        });
      }

      map.forEach(({ id, link, sideIdx, label }) => {
        const secEl = document.querySelector(id);
        const linkEl = document.querySelector(link);
        if (!secEl) return;

        ScrollTrigger.create({
          trigger: secEl,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => {
            if (self.isActive) {
              if (linkEl) {
                nav.querySelectorAll('.header-nav-link').forEach(l => l.classList.remove('active'));
                linkEl.classList.add('active');
                moveUnderline(linkEl);
              }
              sideLinks.forEach(s => s.classList.remove('active'));
              if (sideLinks[sideIdx]) sideLinks[sideIdx].classList.add('active');
              if (chapterLabelEl) chapterLabelEl.textContent = label;
            }
          }
        });
      });
    }
  }

  // Smooth anchor scrolling for all hash links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId) return;
      e.preventDefault();

      if (targetId === '#' || targetId === '#hero-section') {
        if (lenis) lenis.scrollTo(0, { duration: 1.05 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        if (lenis) lenis.scrollTo(targetEl, { duration: 1.05 });
        else targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Back to Top floating button
  const topBtn = document.createElement('button');
  topBtn.id = 'back-to-top-btn';
  topBtn.className = 'back-to-top-btn';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    const show = window.scrollY > window.innerHeight * 0.9;
    topBtn.style.opacity = show ? '1' : '0';
    topBtn.style.pointerEvents = show ? 'auto' : 'none';
    topBtn.style.transform = show ? 'translateY(0)' : 'translateY(16px)';
  }, { passive: true });
}

/* ============================================================
   7. SECTION ANIMATIONS & CHOREOGRAPHY (Post-Hero Only)
   ============================================================ */
function initAboutChoreography() {
  // Interactive Wireframe Globe
  new WireframeGlobe('interactive-globe');

  if (prefersReducedMotion() || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Scrub-illuminated bio paragraphs (Portox / Made in Evolve effect)
  document.querySelectorAll('.scrub-manifesto').forEach(para => {
    const nodes = Array.from(para.childNodes);
    const wrappedHTML = nodes.map(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent.split(/(\s+)/).map(tok => {
          if (!tok.trim()) return tok;
          return `<span class="scrub-word">${tok}</span>`;
        }).join('');
      }
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toLowerCase();
        const cls = node.className ? ` class="${node.className}"` : '';
        const words = node.textContent.split(/(\s+)/).map(tok => {
          if (!tok.trim()) return tok;
          return `<span class="scrub-word">${tok}</span>`;
        }).join('');
        return `<${tag}${cls}>${words}</${tag}>`;
      }
      return '';
    }).join('');
    para.innerHTML = wrappedHTML;

    const words = para.querySelectorAll('.scrub-word');
    if (words.length > 0) {
      gsap.fromTo(words,
        { opacity: 0.48 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: para,
            start: 'top 90%',
            end: 'bottom 58%',
            scrub: true
          }
        }
      );
    }
  });

  // Metric Marvels Count-Up
  document.querySelectorAll('.count-up').forEach(el => {
    const targetVal = parseInt(el.getAttribute('data-target') || el.textContent, 10) || 0;
    const state = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: targetVal,
          duration: 1.4,
          ease: 'power3.out',
          onUpdate: () => {
            const currentTarget = parseInt(el.getAttribute('data-target') || targetVal, 10);
            el.textContent = Math.round(state.val * (currentTarget / Math.max(1, targetVal)));
          },
          onComplete: () => {
            el.textContent = el.getAttribute('data-target') || targetVal;
          }
        });
      }
    });
  });

  // Staggered Core Stack & Metric Marvels Springs
  const arsenalGroups = gsap.utils.toArray('.arsenal-group');
  if (arsenalGroups.length > 0) {
    gsap.fromTo(arsenalGroups,
      { y: 20, opacity: 0.15 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.arsenal-grid', start: 'top 95%', once: true }
      }
    );
  }

  const metricCells = gsap.utils.toArray('.metric-cell');
  if (metricCells.length > 0) {
    gsap.fromTo(metricCells,
      { y: 20, opacity: 0.15 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.metrics-marvels-grid', start: 'top 95%', once: true }
      }
    );
  }

  // Timeline Laser Rail & Radar Pulses
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const laserTrack = document.createElement('div');
    laserTrack.className = 'timeline-laser-track';
    const laserHead = document.createElement('div');
    laserHead.className = 'timeline-laser-head';
    laserTrack.appendChild(laserHead);
    timeline.appendChild(laserTrack);

    ScrollTrigger.create({
      trigger: timeline,
      start: 'top 78%',
      end: 'bottom 62%',
      scrub: 0.2,
      onUpdate: (self) => gsap.set(laserTrack, { scaleY: self.progress })
    });

    timeline.querySelectorAll('.timeline-item').forEach(item => {
      const pulse = document.createElement('div');
      pulse.className = 'timeline-radar-pulse';
      item.appendChild(pulse);

      ScrollTrigger.create({
        trigger: item,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          gsap.fromTo(pulse,
            { scale: 0.6, opacity: 0.9 },
            { scale: 2.8, opacity: 0, duration: 0.9, ease: 'power2.out' }
          );
        }
      });
    });
  }
}

function initPhilosophyAndMarquees() {
  if (prefersReducedMotion() || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    document.querySelectorAll('.headline-word').forEach(w => { w.style.opacity = '1'; });
    return;
  }

  const words = gsap.utils.toArray('.headline-word');
  if (words.length > 0) {
    gsap.fromTo(words,
      { opacity: 0.14, y: 18 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#philosophy-highlight-section',
          start: 'top 76%',
          end: 'center 42%',
          scrub: true
        }
      }
    );
  }

  const containers = document.querySelectorAll('.scroll-motif-container, .footer-marquee-band');
  if (containers.length > 0) {
    const skewSetters = Array.from(containers).map(el => gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3.out' }));
    ScrollTrigger.create({
      onUpdate: (self) => {
        const skew = Math.max(-10, Math.min(10, self.getVelocity() * 0.003));
        skewSetters.forEach(fn => fn(skew));
      }
    });
  }
}

/* ============================================================
   8. PROJECTS: BENTO REVEAL, FILTER BAR, FLOATING PREVIEW, EXPERTISE
   ============================================================ */
class FilterPillMorph {
  constructor() {
    this.row = document.querySelector('.filter-row');
    if (!this.row) return;

    this.bg = document.createElement('div');
    this.bg.className = 'filter-morph-bg';
    this.row.appendChild(this.bg);
    this.buttons = this.row.querySelectorAll('.filter-btn');
    this.init();
  }

  init() {
    const activeBtn = this.row.querySelector('.filter-btn.active') || this.buttons[0];
    this.morphTo(activeBtn);
    window.addEventListener('resize', () => this.morphTo(this.row.querySelector('.filter-btn.active')));

    this.buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.morphTo(btn);
        this.filterCategory(btn.getAttribute('data-filter'));
      });
    });
  }

  morphTo(target) {
    if (!target) return;
    const rowRect = this.row.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    this.bg.style.left = `${tRect.left - rowRect.left}px`;
    this.bg.style.top = `${tRect.top - rowRect.top}px`;
    this.bg.style.width = `${tRect.width}px`;
    this.bg.style.height = `${tRect.height}px`;
  }

  filterCategory(category) {
    const items = document.querySelectorAll('.project-item');
    items.forEach(item => {
      const cats = (item.getAttribute('data-cat') || '').split(' ');
      const show = category === 'all' || cats.includes(category);
      if (typeof gsap !== 'undefined') {
        if (show) {
          gsap.to(item, {
            opacity: 1, height: 'auto', paddingTop: 32, paddingBottom: 32, duration: 0.35, ease: 'power3.out',
            onStart: () => { item.style.display = 'grid'; }
          });
        } else {
          gsap.to(item, {
            opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0, duration: 0.3, ease: 'power3.inOut',
            onComplete: () => { item.style.display = 'none'; }
          });
        }
      } else {
        item.style.display = show ? 'grid' : 'none';
      }
    });

    setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    }, 380);
  }
}

function attachSpotlightSheen(el) {
  if (!el || isTouchDevice() || prefersReducedMotion()) return;
  if (!el.querySelector('.specular-sheen')) {
    const sheen = document.createElement('div');
    sheen.className = 'specular-sheen';
    el.appendChild(sheen);
  }
  if (el.dataset.sheenBound === '1') return;
  el.dataset.sheenBound = '1';
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  });
}

function splitHeadingChars(el) {
  if (!el || el.dataset.charsSplit === '1') return [];
  el.dataset.charsSplit = '1';

  const escapeHtml = (ch) => ch
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const wrapText = (text) => text.split(/(\s+)/).map(token => {
    if (!token) return '';
    if (/^\s+$/.test(token)) return token;
    const chars = Array.from(token).map(ch =>
      `<span class="char-mask"><span class="char-glyph">${escapeHtml(ch)}</span></span>`
    ).join('');
    return `<span class="char-word" style="display:inline-block;white-space:nowrap;">${chars}</span>`;
  }).join('');

  const transformNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return wrapText(node.textContent || '');
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();
      if (tag === 'br') return '<br>';
      const cls = node.className ? ` class="${node.className}"` : '';
      const inner = Array.from(node.childNodes).map(transformNode).join('');
      return `<${tag}${cls}>${inner}</${tag}>`;
    }
    return '';
  };

  el.innerHTML = Array.from(el.childNodes).map(transformNode).join('');
  return Array.from(el.querySelectorAll('.char-glyph'));
}

function initPostHeroTypographyAndScroll() {
  if (prefersReducedMotion() || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // 1. Per-character Kinetic Reveal & Interactive Desktop Hover Letter-Wave
  const kineticHeadings = document.querySelectorAll('.editorial-hero .display-headline, .expertise-headline, .section-title');
  kineticHeadings.forEach(heading => {
    const glyphs = splitHeadingChars(heading);
    if (glyphs.length > 0) {
      gsap.fromTo(glyphs,
        { yPercent: 112, rotateZ: 3, opacity: 0 },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.018,
          ease: 'power3.out',
          scrollTrigger: { trigger: heading, start: 'top 94%', once: true }
        }
      );

      if (!isTouchDevice()) {
        heading.addEventListener('mousemove', (e) => {
          glyphs.forEach(g => {
            const rect = g.getBoundingClientRect();
            const dist = Math.hypot(e.clientX - (rect.left + rect.width / 2), e.clientY - (rect.top + rect.height / 2));
            if (dist < 88) {
              const factor = 1 - dist / 88;
              g.classList.toggle('glyph-crimson', factor > 0.42);
              g.dataset.raised = '1';
              gsap.to(g, {
                y: -factor * 7,
                scale: 1 + factor * 0.08,
                duration: 0.18,
                ease: 'power2.out',
                overwrite: 'auto'
              });
            } else if (g.classList.contains('glyph-crimson') || g.dataset.raised === '1') {
              g.classList.remove('glyph-crimson');
              delete g.dataset.raised;
              gsap.to(g, { y: 0, scale: 1, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
            }
          });
        });

        heading.addEventListener('mouseleave', () => {
          glyphs.forEach(g => {
            g.classList.remove('glyph-crimson');
            delete g.dataset.raised;
            gsap.to(g, { y: 0, scale: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
          });
        });
      }
    }
  });

  // 2. Philosophy Kinetic Underline Rule Scrub
  const ruleFill = document.querySelector('.manifesto-rule-fill');
  if (ruleFill) {
    gsap.fromTo(ruleFill,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#philosophy-highlight-section',
          start: 'top 72%',
          end: 'center 42%',
          scrub: 0.35
        }
      }
    );
  }

  // 3. Timeline Role Letter-Spacing Settle & Editorial Slide
  document.querySelectorAll('.timeline-item').forEach((item, idx) => {
    const role = item.querySelector('.timeline-role');
    gsap.fromTo(item,
      { y: 20, opacity: 0.25 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        delay: idx * 0.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 92%', once: true }
      }
    );
    if (role) {
      gsap.fromTo(role,
        { letterSpacing: '0.07em' },
        {
          letterSpacing: '-0.02em',
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 90%', once: true }
        }
      );
    }
  });
}

function initOffscreenAnimationPause() {
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.scroll-motif-container, .footer-marquee-band, #foot-logo-container, .footer-bottom-bar');
  if (!targets.length) return;

  targets.forEach(el => el.classList.add('anim-paused'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('anim-paused', !entry.isIntersecting);
    });
  }, { rootMargin: '140px 0px' });

  targets.forEach(el => obs.observe(el));
}

function initProjectsAndExpertise() {
  new FilterPillMorph();

  initPostHeroTypographyAndScroll();

  // 3D Perspective Curtain Reveals & Scroll Choreography
  const featCards = document.querySelectorAll('.featured-card');
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion()) {
    featCards.forEach((card, i) => {
      gsap.fromTo(card,
        { clipPath: 'inset(10% 0% 10% 0% round 12px)', opacity: 0.6, y: 22 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 12px)',
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay: (i % 2) * 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 92%', once: true }
        }
      );

      const img = card.querySelector('img');
      if (img) {
        gsap.fromTo(img,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }

      const content = card.querySelector('.featured-card-content');
      if (content && window.innerWidth > 960) {
        const yOffset = i % 2 === 0 ? 12 : -12;
        gsap.fromTo(content,
          { y: yOffset },
          {
            y: -yOffset,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }
    });

    const achievementCards = gsap.utils.toArray('.achievement-card');
    if (achievementCards.length > 0) {
      gsap.fromTo(achievementCards,
        { y: 24, rotateX: -8, opacity: 0.2, transformOrigin: '50% 100%' },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.achievements-grid', start: 'top 94%', once: true }
        }
      );
    }

    const blogCards = gsap.utils.toArray('.blog-card');
    if (blogCards.length > 0) {
      gsap.fromTo(blogCards,
        { y: 26, rotateX: -8, opacity: 0.2, transformOrigin: '50% 100%' },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.blog-grid', start: 'top 94%', once: true }
        }
      );
    }
  }

  // Add crisp architectural corner reticles + contextual cursor tags
  document.querySelectorAll('.featured-card').forEach(card => {
    if (!card.querySelector('.card-reticle')) {
      ['tl', 'tr', 'bl', 'br'].forEach(pos => {
        const mark = document.createElement('span');
        mark.className = `card-reticle ${pos}`;
        mark.setAttribute('aria-hidden', 'true');
        card.appendChild(mark);
      });
    }
  });

  // Hover 3D tilt + crimson specular sheen on featured, blog & globe cards
  if (!isTouchDevice() && !prefersReducedMotion() && typeof gsap !== 'undefined') {
    document.querySelectorAll('.featured-card, .blog-card').forEach(card => {
      attachSpotlightSheen(card);

      const rotX = gsap.quickTo(card, 'rotateX', { duration: 0.35, ease: 'power2.out' });
      const rotY = gsap.quickTo(card, 'rotateY', { duration: 0.35, ease: 'power2.out' });

      card.addEventListener('mouseenter', () => {
        if (globalCursor) globalCursor.setState('magnetic', 'OPEN ↗');
      });

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rotY(nx * 8);
        rotX(-ny * 8);
      });

      card.addEventListener('mouseleave', () => {
        if (globalCursor) globalCursor.reset();
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
      });
    });

    document.querySelectorAll('.globe-panel, .achievement-card, .arsenal-group').forEach(card => {
      attachSpotlightSheen(card);
    });
  }

  // Project Row Floating Image Preview, Velocity Tilt & Odometer Flip (All 7 Local Assets)
  const projectImages = {
    'proj-1': 'assets/images/arogya-flow-featured.jpg',
    'proj-2': 'assets/images/project-darkyn-featured.jpg',
    'proj-3': 'assets/images/safeyatra-featured.jpg',
    'proj-4': 'assets/images/dsaly-featured.jpg',
    'proj-5': 'assets/images/house-price-featured.jpg',
    'proj-6': 'assets/images/krishna-ar-featured.jpg',
    'proj-7': 'assets/images/india-climate-featured.jpg'
  };

  let preview = document.querySelector('.project-preview-container');
  if (!preview) {
    preview = document.createElement('div');
    preview.className = 'project-preview-container';
    const img = document.createElement('img');
    img.alt = 'Project preview';
    preview.appendChild(img);
    document.body.appendChild(preview);
  }
  const previewImg = preview.querySelector('img');
  let lastPreviewX = 0;

  document.querySelectorAll('.project-item').forEach(item => {
    if (!item.querySelector('.project-item-bg')) {
      const bg = document.createElement('div');
      bg.className = 'project-item-bg';
      item.appendChild(bg);
    }

    const numEl = item.querySelector('.proj-num');
    if (numEl && !numEl.querySelector('.proj-num-inner')) {
      const val = numEl.textContent.trim();
      numEl.innerHTML = `<span class="proj-num-inner"><span>${val}</span><span class="proj-num-dup">${val}</span></span>`;
    }

    if (!isTouchDevice() && typeof gsap !== 'undefined') {
      const xTo = gsap.quickTo(preview, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(preview, 'y', { duration: 0.35, ease: 'power3.out' });
      const rotTo = gsap.quickTo(preview, 'rotation', { duration: 0.35, ease: 'power2.out' });

      item.addEventListener('mouseenter', (e) => {
        lastPreviewX = e.clientX;
        if (globalCursor) globalCursor.setState('magnetic', 'OPEN ↗');
        const src = projectImages[item.id];
        if (src) {
          previewImg.src = src;
          gsap.to(preview, { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
        }
      });

      item.addEventListener('mousemove', (e) => {
        const vx = Math.max(-7, Math.min(7, (e.clientX - lastPreviewX) * 0.45));
        lastPreviewX = e.clientX;
        xTo(e.clientX + 24);
        yTo(e.clientY - 105);
        rotTo(vx);
      });

      item.addEventListener('mouseleave', () => {
        if (globalCursor) globalCursor.reset();
        rotTo(0);
        gsap.to(preview, { opacity: 0, scale: 0.7, duration: 0.25, ease: 'power2.in', overwrite: 'auto' });
      });
    }
  });

  // Re-Birth Inspired Expertise Accordion
  const accordion = document.getElementById('expertise-accordion');
  if (accordion) {
    const rows = accordion.querySelectorAll('.expertise-row');
    rows.forEach(row => {
      const trigger = row.querySelector('.expertise-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isAlreadyActive = row.classList.contains('active');
        rows.forEach(r => {
          r.classList.remove('active');
          const t = r.querySelector('.expertise-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (!isAlreadyActive) {
          row.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
}

/* ============================================================
   9. CONTACT FORM, COPY EMAIL CONFETTI, & FOOTER LOGOTYPE
   ============================================================ */
function initContactAndFooter() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText('ikrishnajha21@gmail.com').then(() => {
        copyBtn.classList.add('copied');
        const label = copyBtn.querySelector('span');
        if (label) label.textContent = 'COPIED';
        showToast('✓ Email copied: ikrishnajha21@gmail.com');
        fireCopyConfetti(copyBtn);

        setTimeout(() => {
          copyBtn.classList.remove('copied');
          if (label) label.textContent = 'COPY ADDRESS';
        }, 2200);
      });
    });
  }

  // Scope Topic Presets
  const subjectInput = document.getElementById('field-subject');
  const scopeBtns = document.querySelectorAll('.scope-btn');
  scopeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scopeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const topic = btn.getAttribute('data-topic');
      if (subjectInput && topic) {
        subjectInput.value = topic;
      }
    });
  });

  // Live message character count
  const messageEl = document.getElementById('field-message');
  const charCountEl = document.getElementById('message-char-count');
  if (messageEl && charCountEl) {
    messageEl.addEventListener('input', () => {
      charCountEl.textContent = `${messageEl.value.length} / 1000`;
    });
  }

  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const sentPanel = document.getElementById('composer-sent-panel');
  const sendAnotherBtn = document.getElementById('send-another-btn');

  if (sendAnotherBtn && form && sentPanel) {
    sendAnotherBtn.addEventListener('click', () => {
      sentPanel.hidden = true;
      form.hidden = false;
      if (charCountEl) charCountEl.textContent = '0 / 1000';
    });
  }

  const formStatus = document.getElementById('form-status');
  const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
  const WEB3FORMS_ACCESS_KEY = '7ddc3958-956c-4ad4-8d4b-b6e4ad87b16b';
  let isSubmitting = false;

  if (form && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const nameInput = document.getElementById('field-name');
      const emailInput = document.getElementById('field-email');
      const name = nameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const topic = subjectInput?.value.trim() || 'Portfolio Collaboration Enquiry';
      const message = messageEl?.value.trim() || '';

      if (formStatus) formStatus.textContent = '';

      if (!name) {
        const msg = 'Please enter your name.';
        if (formStatus) formStatus.textContent = msg;
        showToast(msg, 'error');
        nameInput?.focus();
        return;
      }

      if (!email) {
        const msg = 'Please enter your email address.';
        if (formStatus) formStatus.textContent = msg;
        showToast(msg, 'error');
        emailInput?.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        const msg = 'Please enter a valid email address.';
        if (formStatus) formStatus.textContent = msg;
        showToast(msg, 'error');
        emailInput?.focus();
        return;
      }

      if (!message) {
        const msg = 'Please enter a message before sending.';
        if (formStatus) formStatus.textContent = msg;
        showToast(msg, 'error');
        messageEl?.focus();
        return;
      }

      const btnSpan = submitBtn.querySelector('span');
      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      if (btnSpan) btnSpan.textContent = 'Sending...';

      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('replyto', email);
      formData.append('from_name', `${name} · Portfolio Contact`);
      formData.append('subject', `New Portfolio Contact Message — ${topic}`);
      formData.append('topic', topic);
      formData.append('message', message);

      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });

        let data = null;
        try {
          data = await response.json();
        } catch (parseErr) {
          data = null;
        }

        if (!response.ok || !data || data.success !== true) {
          throw new Error((data && data.message) || `Unable to send message (${response.status}). Please try again.`);
        }

        const successMsg = "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.";
        showToast(successMsg);
        form.reset();
        if (charCountEl) charCountEl.textContent = '0 / 1000';
        scopeBtns.forEach((b, idx) => b.classList.toggle('active', idx === 0));
        if (formStatus) formStatus.textContent = successMsg;
        if (sentPanel) {
          const sentDesc = sentPanel.querySelector('.sent-desc');
          if (sentDesc) sentDesc.textContent = successMsg;
          form.hidden = true;
          sentPanel.hidden = false;
        }
      } catch (err) {
        const errorMsg = (err && err.message) || 'Network error while sending your message. Please try again or email ikrishnajha21@gmail.com directly.';
        if (formStatus) formStatus.textContent = errorMsg;
        showToast(errorMsg, 'error');
      } finally {
        isSubmitting = false;
        if (btnSpan) btnSpan.textContent = 'SEND MESSAGE';
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
      }
    });
  }

  // Footer Interactive Piano Wave & Crimson Spotlight Logotype
  const logoWrapper = document.getElementById('footer-interactive-logo');
  if (logoWrapper) {
    const letters = logoWrapper.querySelectorAll('.logo-letter');
    const coords = [285, 425, 565, 705, 845, 985, 1125];

    if (!prefersReducedMotion() && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.fromTo(letters,
        { y: 44, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: logoWrapper,
            start: 'top 90%',
            once: true
          }
        }
      );
    }

    if (!isTouchDevice() && !prefersReducedMotion() && typeof gsap !== 'undefined') {
      logoWrapper.addEventListener('mousemove', (e) => {
        const rect = logoWrapper.getBoundingClientRect();
        const relX = ((e.clientX - rect.left) / rect.width) * 100;
        const relY = ((e.clientY - rect.top) / rect.height) * 100;
        logoWrapper.style.setProperty('--foot-mx', `${relX}%`);
        logoWrapper.style.setProperty('--foot-my', `${relY}%`);

        const mouseSvgX = ((e.clientX - rect.left) / rect.width) * 1410;
        letters.forEach((letter, idx) => {
          const dist = Math.abs(mouseSvgX - coords[idx]);
          if (dist < 220) {
            const factor = 1 - dist / 220;
            letter.classList.toggle('is-crimson', factor > 0.38);
            gsap.to(letter, {
              y: -Math.sin(factor * (Math.PI / 2)) * 42,
              scale: 1 + factor * 0.16,
              duration: 0.2,
              ease: 'power2.out',
              transformOrigin: '50% 100%',
              overwrite: 'auto'
            });
          } else {
            letter.classList.remove('is-crimson');
            gsap.to(letter, { y: 0, scale: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
          }
        });
      });

      logoWrapper.addEventListener('mouseleave', () => {
        letters.forEach(letter => {
          letter.classList.remove('is-crimson');
          gsap.to(letter, { y: 0, scale: 1, duration: 0.45, ease: 'power2.out' });
        });
      });
    }

    // Click any letter (or stage) for a radiating crimson wave + burst
    letters.forEach((letter, originIdx) => {
      letter.addEventListener('click', (e) => {
        if (prefersReducedMotion() || typeof gsap === 'undefined') return;
        fireCopyConfetti(letter);
        letters.forEach((ltr, idx) => {
          const delay = Math.abs(idx - originIdx) * 0.055;
          ltr.classList.add('is-crimson');
          gsap.timeline({ delay })
            .to(ltr, { y: -48, scale: 1.18, duration: 0.22, ease: 'power2.out', transformOrigin: '50% 100%' })
            .to(ltr, {
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: 'elastic.out(1, 0.5)',
              onComplete: () => ltr.classList.remove('is-crimson')
            });
        });
        e.stopPropagation();
      });
    });
  }
}

function fireCopyConfetti(targetEl) {
  if (prefersReducedMotion()) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'particle-burst-canvas';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const rect = targetEl.getBoundingClientRect();
  const ox = rect.left + rect.width / 2;
  const oy = rect.top + rect.height / 2;
  const colors = ['#ef353c', '#cf2229', '#ffffff', '#0a0b0a'];

  const particles = Array.from({ length: 32 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.4;
    const speed = Math.random() * 7 + 3;
    return {
      x: ox, y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: Math.random() * 5 + 3,
      color: colors[i % colors.length]
    };
  });

  const start = performance.now();
  function frame(now) {
    const progress = (now - start) / 850;
    if (progress >= 1) {
      canvas.remove();
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25;
      ctx.globalAlpha = 1 - progress;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ============================================================
   10. MAGNETIC INTERACTIONS & STUDIO MICRO-DETAILS
   ============================================================ */
function initMagneticElements() {
  if (prefersReducedMotion() || isTouchDevice() || typeof gsap === 'undefined') return;
  const targets = document.querySelectorAll('.cta-btn, .copy-btn, .submit-btn, .header-action-cta, .editorial-btn-outline');
  targets.forEach(el => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power2.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power2.out' });

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      xTo((e.clientX - (rect.left + rect.width / 2)) * 0.2);
      yTo((e.clientY - (rect.top + rect.height / 2)) * 0.2);
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    });
  });
}

function initStudioVibeDetails() {
  if (prefersReducedMotion()) return;

  // Contextual cursor tags for Copy button & Footer stage
  if (!isTouchDevice()) {
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('mouseenter', () => globalCursor && globalCursor.setState('magnetic', 'COPY'));
      copyBtn.addEventListener('mouseleave', () => globalCursor && globalCursor.reset());
    }
    const logoStage = document.getElementById('footer-interactive-logo');
    if (logoStage) {
      logoStage.addEventListener('mouseenter', () => globalCursor && globalCursor.setState('magnetic', 'CLICK'));
      logoStage.addEventListener('mouseleave', () => globalCursor && globalCursor.reset());
    }
  }

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Monospace cipher scramble on section index labels
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';
  document.querySelectorAll('.page-label').forEach(label => {
    const target = label.textContent;
    ScrollTrigger.create({
      trigger: label,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        let frame = 0;
        const total = 12;
        const timer = setInterval(() => {
          frame++;
          const progress = frame / total;
          label.textContent = target.split('').map((ch, idx) => {
            if (ch === ' ' || ch === '·') return ch;
            if (idx / target.length < progress) return ch;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          }).join('');
          if (frame >= total) {
            clearInterval(timer);
            label.textContent = target;
          }
        }, 22);
      }
    });
  });
}

/* ============================================================
   12. BOOTSTRAP
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Strict 4-Second Page Loader with Live Progress Percentage
  const loader = document.getElementById('page-loader');
  const loaderPctEl = document.getElementById('loader-progress-pct');
  if (loader) {
    document.body.classList.add('no-scroll');
    let dismissed = false;
    let pctRafId = null;

    const tickLoaderPct = () => {
      if (dismissed) return;
      const elapsed = performance.now() - PAGE_LOAD_START;
      const pct = Math.min(100, Math.max(0, Math.round((elapsed / LOADER_DURATION_MS) * 100)));
      if (loaderPctEl) {
        loaderPctEl.textContent = `${String(pct).padStart(2, '0')}%`;
      }
      if (elapsed < LOADER_DURATION_MS) {
        pctRafId = requestAnimationFrame(tickLoaderPct);
      }
    };
    pctRafId = requestAnimationFrame(tickLoaderPct);

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (pctRafId) cancelAnimationFrame(pctRafId);
      if (loaderPctEl) loaderPctEl.textContent = '100%';
      const done = () => {
        if (loader.parentNode) loader.remove();
        document.body.classList.remove('no-scroll');
        if (lenis) lenis.start();
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
        if (window.location.hash) {
          const target = document.querySelector(window.location.hash);
          if (target) {
            setTimeout(() => {
              if (lenis) lenis.scrollTo(target, { immediate: true });
              else target.scrollIntoView();
            }, 40);
          }
        }
      };
      if (typeof gsap !== 'undefined') {
        gsap.to(loader, { opacity: 0, duration: 0.3, ease: 'power2.out', onComplete: done });
      } else {
        done();
      }
    };

    const remaining = Math.max(0, LOADER_DURATION_MS - (performance.now() - PAGE_LOAD_START));
    setTimeout(dismiss, remaining);
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  try { if (!isTouchDevice()) globalCursor = new Cursor(); } catch (e) {}
  try { initSmoothScroll(); initHeroIframeScrollFix(); } catch (e) {}
  try { initLiveClock(); } catch (e) {}
  try { initNavigationChrome(); } catch (e) {}
  try { initAboutChoreography(); } catch (e) {}
  try { initPhilosophyAndMarquees(); } catch (e) {}
  try { initProjectsAndExpertise(); } catch (e) {}
  try { initContactAndFooter(); } catch (e) {}
  try { initMagneticElements(); } catch (e) {}
  try { initStudioVibeDetails(); } catch (e) {}
  try { initOffscreenAnimationPause(); } catch (e) {}
});
