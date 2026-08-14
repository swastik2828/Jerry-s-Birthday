/**
 * ==========================================================================
 * THE WOW MOMENT CONTROLLER
 * PRD: "The memory pulling itself into frame"
 * 
 * At the end of Chapter 3 ("Us"), the final line:
 * "I don't think there's one word for what you are to me."
 * transforms on scroll — individual characters break apart, float outwards,
 * and reassemble along the perimeter of the upcoming photo frame,
 * which then un-clips to begin the Chapter 4 Memories timeline.
 * ==========================================================================
 */

class WowMomentController {
  constructor() {
    this.container = document.querySelector('.wow-handoff-container');
    this.sentenceBox = document.querySelector('.wow-sentence-box');
    this.photoFrame = document.querySelector('.wow-photo-canvas-frame');
    this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.charElements = [];
    this.targetCoords = [];

    if (this.container && this.sentenceBox && this.photoFrame) {
      this.init();
    }
  }

  init() {
    const rawText = (window.birthdayConfig && window.birthdayConfig.chapters.us.finalLine) || 
                    "I don't think there's one word for what you are to me.";

    this.sentenceBox.innerHTML = '';
    this.charElements = [];

    // Wrap each character in an individually-animatable span
    for (let i = 0; i < rawText.length; i++) {
      const char = rawText[i];
      const span = document.createElement('span');
      span.className = 'wow-char';
      span.textContent = char === ' ' ? '\u00A0' : char;
      this.sentenceBox.appendChild(span);
      this.charElements.push(span);
    }

    this.calculateTargets();
    window.addEventListener('resize', () => this.calculateTargets());
  }

  calculateTargets() {
    if (!this.photoFrame || !this.sentenceBox) return;

    const frameRect = this.photoFrame.getBoundingClientRect();
    const boxRect = this.sentenceBox.getBoundingClientRect();

    const w = frameRect.width || 280;
    const h = frameRect.height || 360;
    const perimeter = 2 * (w + h);
    const count = this.charElements.length;

    this.targetCoords = [];

    // Distribute characters evenly along the 4 borders of the rectangle
    for (let i = 0; i < count; i++) {
      let dist = (i / count) * perimeter;
      let tx = 0;
      let ty = 0;

      if (dist < w) {
        // Top edge: left to right
        tx = -w / 2 + dist;
        ty = -h / 2;
      } else if (dist < w + h) {
        // Right edge: top to bottom
        tx = w / 2;
        ty = -h / 2 + (dist - w);
      } else if (dist < 2 * w + h) {
        // Bottom edge: right to left
        tx = w / 2 - (dist - (w + h));
        ty = h / 2;
      } else {
        // Left edge: bottom to top
        tx = -w / 2;
        ty = h / 2 - (dist - (2 * w + h));
      }

      this.targetCoords.push({ x: tx, y: ty });
    }
  }

  /**
   * Called by the scroll controller with a progress normalized from 0.0 to 1.0
   */
  updateProgress(progress) {
    if (this.isReducedMotion) {
      if (progress > 0.4) {
        this.photoFrame.classList.add('unveiled');
      }
      return;
    }

    // Clamp progress
    const p = Math.max(0, Math.min(1, progress));

    // Phase 1: 0.0 -> 0.65 (Characters float out to frame border)
    const charProgress = Math.min(1, p / 0.65);
    const easedChar = this.easeOutCubic(charProgress);

    for (let i = 0; i < this.charElements.length; i++) {
      const charEl = this.charElements[i];
      const target = this.targetCoords[i] || { x: 0, y: 0 };

      // Stagger slight offsets
      const charLocalProgress = Math.max(0, Math.min(1, (charProgress - (i * 0.008)) / 0.8));
      const currentX = target.x * charLocalProgress;
      const currentY = target.y * charLocalProgress;
      const scale = 1 - 0.25 * charLocalProgress;
      const opacity = charLocalProgress < 0.9 ? 1 : 1 - (charLocalProgress - 0.9) * 4;

      charEl.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
      charEl.style.color = charLocalProgress > 0.4 ? '#FFB454' : '#F7F3FF';
      charEl.style.opacity = Math.max(0.2, opacity);
    }

    // Phase 2: 0.55 -> 1.0 (Photo un-clips and opens)
    if (p > 0.55) {
      const revealProgress = (p - 0.55) / 0.45;
      const insetVal = Math.max(0, Math.round((1 - revealProgress) * 50));
      this.photoFrame.style.clipPath = `inset(${insetVal}% ${insetVal}% ${insetVal}% ${insetVal}% round 22px)`;
      this.photoFrame.style.transform = `scale(${0.92 + 0.08 * revealProgress})`;
    } else {
      this.photoFrame.style.clipPath = `inset(50% 50% 50% 50% round 22px)`;
      this.photoFrame.style.transform = `scale(0.92)`;
    }
  }

  easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }
}

window.WowMomentController = WowMomentController;
