/**
 * ==========================================================================
 * CHAPTER 6: THE LETTER PROGRESSIVE REVEAL CONTROLLER
 * "The Chapters of Us" — Intimate Reading & Soft Reveal
 * ==========================================================================
 */

class LetterController {
  constructor() {
    this.initObserver();
  }

  initObserver() {
    const paragraphs = document.querySelectorAll('.letter-paragraph');
    const signoff = document.querySelector('.letter-signoff');
    if (!paragraphs.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          
          paragraphs.forEach(p => {
            if (p !== entry.target && p.classList.contains('active')) {
              p.classList.add('past');
            }
          });
        }
      });
    }, {
      threshold: 0.35,
      rootMargin: "0px 0px -10% 0px"
    });

    paragraphs.forEach(p => observer.observe(p));

    if (signoff) {
      const signoffObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, { threshold: 0.5 });

      signoffObserver.observe(signoff);
    }
  }
}

window.LetterController = LetterController;
