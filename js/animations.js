/**
 * ==========================================================================
 * GENERAL ANIMATION & ELEMENT ENTRANCE CONTROLLER
 * "The Chapters of Us" — PRD Section 14
 * ==========================================================================
 */

class AnimationController {
  constructor() {
    this.initScrollReveals();
  }

  initScrollReveals() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll, .mask-reveal');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
  }

  /**
   * Cold open sequenced entrance choreography
   */
  playColdOpen(callback) {
    const lines = document.querySelectorAll('.cold-open-line');
    const prompt = document.querySelector('.cold-open-prompt');

    lines.forEach((line, idx) => {
      setTimeout(() => {
        line.classList.add('visible');
      }, 400 + idx * 300);
    });

    setTimeout(() => {
      if (prompt) prompt.classList.add('visible');
      if (callback) callback();
    }, 400 + lines.length * 300 + 400);
  }
}

window.AnimationController = AnimationController;
