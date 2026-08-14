/**
 * ==========================================================================
 * CANVAS CONFETTI & AMBIENT BOKEH ENGINE
 * "The Chapters of Us" — PRD Sections 10, 14, 26
 * ==========================================================================
 */

class ConfettiEngine {
  constructor() {
    this.canvas = document.getElementById('confetti-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.animFrameId = null;
    this.isRunning = false;
    this.startTime = 0;
    this.duration = 3200; // ~3.2s one-shot burst

    this.colors = ['#FF2E93', '#FF9E00', '#00F5D4', '#9B5DE5', '#FF5E62', '#FFD166'];
    
    this.initCanvas();
    window.addEventListener('resize', () => this.resize());
  }

  initCanvas() {
    if (!this.canvas) return;
    this.resize();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
  }

  burst(originX = null, originY = null) {
    if (!this.canvas || !this.ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.resize();
    const isMobile = window.innerWidth < 480;
    const count = isMobile ? 55 : 85;

    const x = originX !== null ? originX : this.width / 2;
    const y = originY !== null ? originY : this.height * 0.45;

    this.particles = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 4 + Math.random() * 9;
      const color = this.colors[Math.floor(Math.random() * this.colors.length)];
      const size = 6 + Math.random() * 7;
      const shapeType = Math.random() > 0.3 ? 'rect' : (Math.random() > 0.5 ? 'circle' : 'diamond');

      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed * (0.8 + Math.random() * 0.6),
        vy: (Math.sin(angle) * speed - 6.5) * (0.8 + Math.random() * 0.6),
        gravity: 0.18 + Math.random() * 0.08,
        drag: 0.965,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        wobble: Math.random() * Math.PI,
        wobbleSpeed: 0.08 + Math.random() * 0.06,
        size: size,
        color: color,
        alpha: 1,
        shape: shapeType
      });
    }

    this.startTime = performance.now();
    if (!this.isRunning) {
      this.isRunning = true;
      this.loop();
    }
  }

  loop() {
    if (!this.isRunning) return;

    const now = performance.now();
    const elapsed = now - this.startTime;

    this.ctx.clearRect(0, 0, this.width, this.height);

    let activeCount = 0;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;

      p.rotation += p.rotationSpeed;
      p.wobble += p.wobbleSpeed;

      // Smooth fade out toward end of duration
      if (elapsed > this.duration - 1000) {
        p.alpha = Math.max(0, 1 - (elapsed - (this.duration - 1000)) / 1000);
      }

      if (p.alpha > 0.01 && p.y < this.height + 50) {
        activeCount++;
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.scale(Math.cos(p.wobble), 1);
        this.ctx.globalAlpha = p.alpha;
        this.ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          this.ctx.fill();
        } else if (p.shape === 'diamond') {
          this.ctx.beginPath();
          this.ctx.moveTo(0, -p.size);
          this.ctx.lineTo(p.size * 0.7, 0);
          this.ctx.lineTo(0, p.size);
          this.ctx.lineTo(-p.size * 0.7, 0);
          this.ctx.closePath();
          this.ctx.fill();
        } else {
          this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.3);
        }

        this.ctx.restore();
      }
    }

    if (activeCount > 0 && elapsed < this.duration) {
      this.animFrameId = requestAnimationFrame(() => this.loop());
    } else {
      this.isRunning = false;
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }
}

/**
 * Ambient Particles Canvas (Soft glowing bokeh dots)
 */
class AmbientParticles {
  constructor() {
    this.canvas = document.getElementById('ambient-particles-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.color = 'rgba(157, 123, 255, 0.4)';
    this.count = 14;

    if (this.canvas) {
      this.init();
      window.addEventListener('resize', () => this.resize());
    }
  }

  init() {
    this.resize();
    for (let i = 0; i < this.count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: 2 + Math.random() * 4,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.5,
        alpha: 0.1 + Math.random() * 0.35,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI
      });
    }
    this.loop();
  }

  setColor(newColor) {
    this.color = newColor;
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  loop() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.pulsePhase += p.pulseSpeed;

      if (p.y < -10) p.y = this.height + 10;
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;

      const currentAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulsePhase));

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = this.color;
      this.ctx.globalAlpha = currentAlpha;
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = this.color;
      this.ctx.fill();
    }

    requestAnimationFrame(() => this.loop());
  }
}

window.ConfettiEngine = ConfettiEngine;
window.AmbientParticles = AmbientParticles;
