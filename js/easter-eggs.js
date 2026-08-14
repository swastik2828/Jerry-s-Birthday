/**
 * ==========================================================================
 * EASTER EGGS & MICRO-INTERACTIONS CONTROLLER
 * "The Chapters of Us" — PRD Section 11, 15, 17
 * ==========================================================================
 */

class EasterEggsController {
  constructor() {
    this.keyBuffer = '';
    this.targetSecret = (window.birthdayConfig && window.birthdayConfig.meta.secretCode) || 'JERRY';
    
    this.initInsideJoke();
    this.initFutureAddSparkle();
    this.initLongPressSignature();
    this.initKeyboardTrigger();
    this.initConfettiReplayAndSwipe();
  }

  /**
   * Chapter 3: Inside joke tap reveal with haptics & micro-animation
   */
  initInsideJoke() {
    const chip = document.getElementById('inside-joke-chip');
    const revealedBox = document.getElementById('inside-joke-revealed');
    if (!chip || !revealedBox) return;

    chip.addEventListener('click', () => {
      chip.style.display = 'none';
      revealedBox.style.display = 'block';

      if (navigator.vibrate) {
        navigator.vibrate(20);
      }
    });
  }

  /**
   * Chapter 7: Interactive "+" unwritten adventure line with sparkle
   */
  initFutureAddSparkle() {
    const addRow = document.getElementById('future-add-row');
    if (!addRow) return;

    addRow.addEventListener('click', () => {
      if (navigator.vibrate) {
        navigator.vibrate([15, 30, 15]);
      }

      addRow.innerHTML = `<span>✨</span><span>To be continued... our next adventure starts tomorrow.</span>`;
      addRow.style.borderColor = '#4FD1C5';
      addRow.style.background = 'rgba(79, 209, 197, 0.15)';
    });
  }

  /**
   * Closing Scene: 3-second long-press on signature
   */
  initLongPressSignature() {
    const sigWrapper = document.getElementById('closing-signature-wrapper');
    const secretLine = document.getElementById('closing-secret-line');
    if (!sigWrapper || !secretLine) return;

    let pressTimer = null;

    const startPress = (e) => {
      sigWrapper.classList.add('holding');
      pressTimer = setTimeout(() => {
        sigWrapper.classList.remove('holding');
        secretLine.style.display = 'block';
        if (navigator.vibrate) {
          navigator.vibrate([30, 50, 30]);
        }
      }, 2500); // 2.5s hold
    };

    const endPress = () => {
      sigWrapper.classList.remove('holding');
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
    };

    sigWrapper.addEventListener('mousedown', startPress);
    sigWrapper.addEventListener('touchstart', startPress, { passive: true });
    sigWrapper.addEventListener('mouseup', endPress);
    sigWrapper.addEventListener('mouseleave', endPress);
    sigWrapper.addEventListener('touchend', endPress);
    sigWrapper.addEventListener('touchcancel', endPress);
  }

  /**
   * Keyboard Trigger (Desktop easter egg: type 'JERRY')
   */
  initKeyboardTrigger() {
    const modal = document.getElementById('easter-egg-modal');
    const modalTitle = document.getElementById('easter-egg-title');
    const modalMessage = document.getElementById('easter-egg-message');
    const modalClose = document.getElementById('easter-egg-close');

    if (modalClose && modal) {
      modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key.length === 1 && e.key.match(/[a-z0-9]/i)) {
        this.keyBuffer += e.key.toUpperCase();
        if (this.keyBuffer.length > 20) {
          this.keyBuffer = this.keyBuffer.slice(-20);
        }

        if (this.keyBuffer.includes(this.targetSecret)) {
          this.keyBuffer = '';
          const eggConfig = window.birthdayConfig && window.birthdayConfig.easterEggs.keyboardTrigger;
          if (modal && eggConfig) {
            modalTitle.textContent = eggConfig.title || 'Secret Unlocked!';
            modalMessage.textContent = eggConfig.message || '';
            modal.classList.add('active');
            if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
          }
        }
      }
    });
  }

  /**
   * Chapter 8: Replay Confetti Button and Swipe-anywhere gesture
   */
  initConfettiReplayAndSwipe() {
    const replayBtn = document.getElementById('confetti-replay-btn');
    const birthdaySection = document.getElementById('chapter-birthday');

    if (replayBtn) {
      replayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.confettiEngine) {
          window.confettiEngine.burst();
          if (navigator.vibrate) navigator.vibrate(15);
        }
      });
    }

    if (birthdaySection) {
      let touchStartY = 0;
      birthdaySection.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      birthdaySection.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        if (Math.abs(touchEndY - touchStartY) > 50) {
          if (window.confettiEngine) {
            window.confettiEngine.burst();
          }
        }
      }, { passive: true });
    }
  }
}

window.EasterEggsController = EasterEggsController;
