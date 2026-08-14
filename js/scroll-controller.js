/**
 * ==========================================================================
 * SCROLL CONTROLLER & CHAPTER THEME SYNCHRONIZER
 * "The Chapters of Us" — Bright Radiant Theme & Progressive Story Dock
 * ==========================================================================
 */

class ScrollController {
  constructor() {
    this.scrollContainer = document.querySelector('.scroll-flow');
    this.chapters = document.querySelectorAll('.chapter-section');
    this.progressDock = document.getElementById('progress-dock');
    this.dots = document.querySelectorAll('.progress-dot');
    this.currentChapterId = 'cold';

    this.chapterThemes = {
      'cold': { bg: '#FFF0F5', accent: '#FF386C', glow: 'rgba(255, 56, 108, 0.28)', dotIndex: 0 },
      'reveal': { bg: '#FFF5F2', accent: '#FF2E74', glow: 'rgba(255, 46, 116, 0.3)', dotIndex: 0 },
      'her': { bg: '#FFF0F6', accent: '#FF1E6A', glow: 'rgba(255, 30, 106, 0.32)', dotIndex: 1 },
      'us': { bg: '#F8F1FF', accent: '#8A3FFC', glow: 'rgba(138, 63, 252, 0.28)', dotIndex: 2 },
      'memories': { bg: '#FFF8F0', accent: '#FF7B00', glow: 'rgba(255, 123, 0, 0.25)', dotIndex: 3 },
      'motherhood': { bg: '#FAF0FF', accent: '#C71585', glow: 'rgba(199, 21, 133, 0.28)', dotIndex: 4 },
      'letter': { bg: '#FFFDF8', accent: '#C2185B', glow: 'rgba(194, 24, 91, 0.22)', dotIndex: 5 },
      'future': { bg: '#F0FFF9', accent: '#00BFA5', glow: 'rgba(0, 191, 165, 0.25)', dotIndex: 6 },
      'birthday': { bg: '#FFF0F6', accent: '#FF1493', glow: 'rgba(255, 20, 147, 0.35)', dotIndex: 7 },
      'closing': { bg: '#FFF4F8', accent: '#FF3366', glow: 'rgba(255, 51, 102, 0.28)', dotIndex: 7 }
    };

    this.initObservers();
    this.initScrollListener();
  }

  showProgressDock() {
    if (this.progressDock) {
      this.progressDock.classList.add('visible');
    }
  }

  initObservers() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const chapterId = entry.target.getAttribute('data-chapter-id');
          if (chapterId && chapterId !== this.currentChapterId) {
            this.setChapter(chapterId);
          }
        }
      });
    }, {
      threshold: 0.45,
      root: this.scrollContainer
    });

    this.chapters.forEach(ch => observer.observe(ch));
  }

  setChapter(chapterId) {
    this.currentChapterId = chapterId;
    const theme = this.chapterThemes[chapterId];
    if (!theme) return;

    // Update global CSS custom properties
    const root = document.documentElement;
    root.style.setProperty('--current-bg-base', theme.bg);
    root.style.setProperty('--current-accent', theme.accent);
    root.style.setProperty('--current-accent-glow', theme.glow);

    // Update ambient bokeh particle color if engine exists
    if (window.ambientParticles) {
      window.ambientParticles.setColor(theme.glow);
    }

    // Update progress dots
    this.dots.forEach((dot, idx) => {
      dot.classList.remove('active', 'completed');
      if (idx === theme.dotIndex) {
        dot.classList.add('active');
      } else if (idx < theme.dotIndex) {
        dot.classList.add('completed');
      }
    });

    // Special trigger for Chapter 8 Birthday Reveal
    if (chapterId === 'birthday') {
      const bloomBg = document.querySelector('.birthday-bloom-bg');
      const headline = document.querySelector('.birthday-headline');
      if (bloomBg) bloomBg.classList.add('bloomed');
      if (headline) headline.classList.add('revealed');

      if (window.confettiEngine) {
        setTimeout(() => window.confettiEngine.burst(), 400);
      }
    }

    // Dispatch custom event for audio and other subsystems
    document.dispatchEvent(new CustomEvent('chapter:enter', {
      detail: { id: chapterId }
    }));
  }

  /**
   * Continuous RAF-throttled scroll listener for WOW Moment & Scroll-scrubbing
   */
  initScrollListener() {
    if (!this.scrollContainer) return;

    let ticking = false;
    const wowSection = document.querySelector('.wow-handoff-container');

    this.scrollContainer.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (wowSection && window.wowController) {
            const rect = wowSection.getBoundingClientRect();
            const windowH = window.innerHeight;
            // Calculate progress through the wow section
            const totalDistance = rect.height - windowH;
            const currentScrolled = -rect.top;
            const progress = totalDistance > 0 ? currentScrolled / totalDistance : 0;
            window.wowController.updateProgress(progress);
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
}

window.ScrollController = ScrollController;
