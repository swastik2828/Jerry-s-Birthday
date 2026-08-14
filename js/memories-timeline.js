/**
 * ==========================================================================
 * CHAPTER 4: MEMORIES HORIZONTAL TIMELINE & INTERACTIVE LIGHTBOX
 * "The Chapters of Us" — PRD Section 7, 15
 * ==========================================================================
 */

class MemoriesTimelineController {
  constructor() {
    this.viewport = document.querySelector('.memories-horizontal-viewport');
    this.lightbox = document.getElementById('memory-lightbox');
    this.lightboxImg = document.getElementById('lightbox-img');
    this.lightboxCaption = document.getElementById('lightbox-caption');
    this.lightboxDate = document.getElementById('lightbox-date');
    this.lightboxCloseBtn = document.getElementById('lightbox-close-btn');

    this.initLightbox();
    this.initTiltParallax();
  }

  initLightbox() {
    if (!this.lightbox) return;

    if (this.lightboxCloseBtn) {
      this.lightboxCloseBtn.addEventListener('click', () => this.closeLightbox());
    }

    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.lightbox.classList.contains('active')) {
        this.closeLightbox();
      }
    });
  }

  openLightbox(photoSrc, captionText, dateText = 'Memory') {
    if (!this.lightbox || !this.lightboxImg) return;
    this.lightboxImg.src = photoSrc;
    if (this.lightboxCaption) {
      this.lightboxCaption.textContent = captionText || '';
    }
    if (this.lightboxDate) {
      this.lightboxDate.textContent = dateText || '';
    }
    this.lightbox.classList.add('active');

    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
  }

  closeLightbox() {
    if (!this.lightbox) return;
    this.lightbox.classList.remove('active');
  }

  /**
   * Device Orientation Subtle Tilt Parallax (PRD Section 15)
   */
  initTiltParallax() {
    if (!window.DeviceOrientationEvent) return;

    const handleOrientation = (e) => {
      const gamma = e.gamma || 0; // Left-to-right tilt in degrees [-90, 90]
      const tiltX = Math.max(-10, Math.min(10, gamma * 0.35));

      const photos = document.querySelectorAll('.memory-img');
      photos.forEach(img => {
        img.style.transform = `translateX(${tiltX}px) scale(1.04)`;
      });
    };

    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      window.addEventListener('click', () => {
        DeviceOrientationEvent.requestPermission()
          .then(state => {
            if (state === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation);
            }
          })
          .catch(() => {});
      }, { once: true });
    } else {
      window.addEventListener('deviceorientation', handleOrientation);
    }
  }
}

window.MemoriesTimelineController = MemoriesTimelineController;
