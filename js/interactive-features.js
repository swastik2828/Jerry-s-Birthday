/**
 * ==========================================================================
 * INTERACTIVE FEATURES & EMOTIONAL TOUCHPOINTS ENGINE
 * "The Chapters of Us" — A Magical Interactive Experience for Jerry
 * ==========================================================================
 */

class InteractiveExperienceEngine {
  constructor() {
    this.initTouchSparkleEngine();
    this.initChapter1Aura();
    this.initChapter2PolaroidFlip();
    this.initChapter3SiblingDynamics();
    this.initChapter4ScrapbookStickers();
    this.initChapter5BlessingJar();
    this.initChapter6WaxSealAndHug();
    this.initChapter7BucketList();
    this.initChapter8InteractiveCakeAndBalloons();
  }

  /**
   * 1. Global Fairy-dust / Sparkle & Heart Trail on Touch & Move
   */
  initTouchSparkleEngine() {
    let lastSpawn = 0;
    const icons = ['✨', '💖', '🌸', '⭐', '💫', '💕'];

    const spawnSparkle = (x, y, isBurst = false) => {
      const count = isBurst ? 6 : 1;
      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'touch-sparkle-particle';
        el.textContent = icons[Math.floor(Math.random() * icons.length)];
        
        const offsetX = isBurst ? (Math.random() - 0.5) * 60 : (Math.random() - 0.5) * 20;
        const offsetY = isBurst ? (Math.random() - 0.5) * 60 : (Math.random() - 0.5) * 20;
        const size = isBurst ? 18 + Math.random() * 10 : 14 + Math.random() * 8;

        el.style.left = `${x + offsetX}px`;
        el.style.top = `${y + offsetY}px`;
        el.style.fontSize = `${size}px`;

        document.body.appendChild(el);

        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 900);
      }
    };

    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastSpawn > 60) {
        lastSpawn = now;
        spawnSparkle(e.clientX, e.clientY, false);
      }
    }, { passive: true });

    window.addEventListener('click', (e) => {
      // Avoid spawning right on buttons to prevent lag
      spawnSparkle(e.clientX, e.clientY, true);
    }, { passive: true });
  }

  /**
   * 2. Chapter 1: Jerry's Aura & Compliment Generator
   */
  initChapter1Aura() {
    const auraBtn = document.getElementById('ch1-aura-btn');
    const auraResult = document.getElementById('ch1-aura-result');
    if (!auraBtn || !auraResult) return;

    const compliments = (window.birthdayConfig && window.birthdayConfig.chapters.reveal.compliments) || [
      "Radiant energy ✨", "Mastermind sister 👑", "Unstoppable heart 💖", "Always 1 of 1 🌸"
    ];
    let compIdx = 0;

    auraBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const comp = compliments[compIdx % compliments.length];
      compIdx++;

      auraResult.textContent = comp;
      auraResult.classList.remove('active');
      void auraResult.offsetWidth; // trigger reflow
      auraResult.classList.add('active');

      if (window.audioController) window.audioController.playStarTwinkle();
      if (navigator.vibrate) navigator.vibrate(15);
    });
  }

  /**
   * 3. Chapter 2: Flippable 3D Polaroids & Heart Reactions
   */
  initChapter2PolaroidFlip() {
    document.addEventListener('click', (e) => {
      const flipBtn = e.target.closest('.polaroid-flip-btn');
      const heartBtn = e.target.closest('.polaroid-heart-btn');
      const card = e.target.closest('.her-polaroid-card');

      if (heartBtn) {
        e.stopPropagation();
        const countSpan = heartBtn.querySelector('.heart-count');
        if (countSpan) {
          let current = parseInt(countSpan.textContent, 10) || 0;
          countSpan.textContent = current + 1;
        }

        heartBtn.classList.add('pulse');
        setTimeout(() => heartBtn.classList.remove('pulse'), 300);

        if (window.audioController) window.audioController.playHeartPop();
        if (navigator.vibrate) navigator.vibrate(20);

        // Spawn flying heart
        const rect = heartBtn.getBoundingClientRect();
        const floatHeart = document.createElement('div');
        floatHeart.className = 'floating-heart-burst';
        floatHeart.textContent = '💖';
        floatHeart.style.left = `${rect.left + 10}px`;
        floatHeart.style.top = `${rect.top - 10}px`;
        document.body.appendChild(floatHeart);
        setTimeout(() => floatHeart.remove(), 1000);
        return;
      }

      if (flipBtn || (card && !e.target.closest('button'))) {
        if (card) {
          card.classList.toggle('flipped');
          if (window.audioController) window.audioController.playCardFlip();
          if (navigator.vibrate) navigator.vibrate(15);
        }
      }
    });
  }

  /**
   * 4. Chapter 3: Sibling Dynamics & Banter Dial
   */
  initChapter3SiblingDynamics() {
    const tabs = document.querySelectorAll('.dynamic-tab-btn');
    const dynamicCard = document.getElementById('dynamic-active-card');
    const slider = document.getElementById('sibling-drama-slider');
    const dramaDesc = document.getElementById('sibling-drama-desc');

    const dynamics = (window.birthdayConfig && window.birthdayConfig.chapters.us.dynamics && window.birthdayConfig.chapters.us.dynamics[0].options) || [];

    if (tabs.length && dynamicCard) {
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');

          if (dynamics[idx]) {
            dynamicCard.innerHTML = `
              <h4 style="font-family:var(--font-serif); font-size:var(--text-base); color:var(--text-primary); margin-bottom:4px;">${dynamics[idx].label}</h4>
              <p style="font-size:var(--text-sm); color:var(--text-secondary); line-height:1.5;">${dynamics[idx].desc}</p>
            `;
          }

          if (window.audioController) window.audioController.playStickerDrop();
        });
      });
    }

    if (slider && dramaDesc) {
      const quotes = [
        "100% Jerry's Fault 😇 (Tom was innocent as always)",
        "75% Jerry / 25% Tom (Jerry picked the playlist)",
        "50/50 Perfect Chaos (Both refused to apologize for 10 mins)",
        "75% Tom / 25% Jerry (Tom forgot the snacks)",
        "100% Tom's Fault 🤡 (Jerry wins the argument forever)"
      ];

      slider.addEventListener('input', () => {
        const val = parseInt(slider.value, 10) || 2;
        dramaDesc.textContent = quotes[val] || quotes[2];
        if (navigator.vibrate) navigator.vibrate(8);
      });
    }
  }

  /**
   * 5. Chapter 4: Scrapbook Sticker Studio & Photo Lightbox Reaction Rain
   */
  initChapter4ScrapbookStickers() {
    const stickerDrawer = document.getElementById('scrapbook-sticker-drawer');
    let activeSticker = null;

    if (stickerDrawer) {
      stickerDrawer.addEventListener('click', (e) => {
        const chip = e.target.closest('.sticker-chip');
        if (!chip) return;

        stickerDrawer.querySelectorAll('.sticker-chip').forEach(c => c.classList.remove('selected'));
        chip.classList.add('selected');
        activeSticker = chip.getAttribute('data-sticker');

        if (window.audioController) window.audioController.playStickerDrop();

        const toast = document.getElementById('sticker-instruction-toast');
        if (toast) {
          toast.textContent = `Tap any memory card to place ${activeSticker}! ✨`;
          toast.classList.add('visible');
          setTimeout(() => toast.classList.remove('visible'), 2800);
        }
      });
    }

    // Tap photo card to place sticker
    const viewport = document.getElementById('memories-horizontal-viewport');
    if (viewport) {
      viewport.addEventListener('click', (e) => {
        if (!activeSticker) return;
        const filmCard = e.target.closest('.memory-film-card');
        if (!filmCard) return;

        const rect = filmCard.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        const stickerEl = document.createElement('div');
        stickerEl.className = 'dropped-scrapbook-sticker';
        stickerEl.textContent = activeSticker;
        stickerEl.style.left = `${clickX - 15}px`;
        stickerEl.style.top = `${clickY - 15}px`;
        stickerEl.style.transform = `rotate(${(Math.random() - 0.5) * 35}deg)`;

        filmCard.appendChild(stickerEl);
        if (window.audioController) window.audioController.playStickerDrop();
        if (navigator.vibrate) navigator.vibrate(15);
      });
    }

    // Lightbox Emoji Reaction Rain
    const lightbox = document.getElementById('memory-lightbox');
    if (lightbox) {
      const emojiBtns = lightbox.querySelectorAll('.lightbox-reaction-btn');
      emojiBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const emoji = btn.getAttribute('data-emoji') || '💖';
          this.triggerEmojiRain(emoji);
          if (window.audioController) window.audioController.playHeartPop();
        });
      });
    }
  }

  triggerEmojiRain(emoji) {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const drop = document.createElement('div');
        drop.className = 'emoji-rain-drop';
        drop.textContent = emoji;
        drop.style.left = `${Math.random() * 92 + 4}%`;
        drop.style.top = `-40px`;
        drop.style.fontSize = `${20 + Math.random() * 16}px`;
        document.body.appendChild(drop);

        setTimeout(() => drop.remove(), 2500);
      }, i * 65);
    }
  }

  /**
   * 6. Chapter 5: Starlight Blessing Jar for Jerry & Leo
   */
  initChapter5BlessingJar() {
    const stars = document.querySelectorAll('.blessing-star-chip');
    const jarCounter = document.getElementById('jar-star-count');
    const jarMessage = document.getElementById('jar-active-blessing');
    let collected = 0;

    const blessings = (window.birthdayConfig && window.birthdayConfig.chapters.newChapter.blessings) || [];

    stars.forEach((star, idx) => {
      star.addEventListener('click', () => {
        if (star.classList.contains('collected')) {
          // Re-display blessing
          if (blessings[idx] && jarMessage) {
            jarMessage.innerHTML = `<strong>${blessings[idx].title}:</strong> ${blessings[idx].text}`;
          }
          return;
        }

        star.classList.add('collected');
        collected++;
        if (jarCounter) jarCounter.textContent = `${collected}/4 Starlight Blessings Collected`;

        if (blessings[idx] && jarMessage) {
          jarMessage.innerHTML = `<strong>${blessings[idx].title}:</strong> ${blessings[idx].text}`;
          jarMessage.classList.remove('active');
          void jarMessage.offsetWidth;
          jarMessage.classList.add('active');
        }

        if (window.audioController) window.audioController.playStarTwinkle();
        if (navigator.vibrate) navigator.vibrate([15, 30, 15]);

        // Spawn mini star into jar
        const jar = document.querySelector('.starlight-jar-graphic');
        if (jar) {
          jar.classList.add('glow-pulse');
          setTimeout(() => jar.classList.remove('glow-pulse'), 600);
        }
      });
    });
  }

  /**
   * 7. Chapter 6: Wax Seal Envelope & "Send Hug" Button
   */
  initChapter6WaxSealAndHug() {
    const envelopeBtn = document.getElementById('letter-wax-envelope');
    const letterContent = document.getElementById('letter-paragraphs-container');
    const hugBtn = document.getElementById('letter-hug-btn');
    const hugStatus = document.getElementById('letter-hug-status');

    if (envelopeBtn) {
      envelopeBtn.addEventListener('click', () => {
        envelopeBtn.classList.add('opened');
        if (letterContent) letterContent.classList.add('unsealed');

        if (window.audioController) window.audioController.playEnvelopeOpen();
        if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
      });
    }

    if (hugBtn && hugStatus) {
      hugBtn.addEventListener('click', () => {
        hugBtn.innerHTML = `<span>💖</span><span>Hug Sent to Tom!</span>`;
        hugBtn.style.background = 'linear-gradient(135deg, #FF3366 0%, #FF9E00 100%)';
        hugBtn.style.color = '#FFFFFF';
        hugStatus.style.display = 'block';

        if (window.audioController) window.audioController.playChime();
        if (navigator.vibrate) navigator.vibrate([30, 50, 30, 50]);

        this.triggerEmojiRain('🤗');
      });
    }
  }

  /**
   * 8. Chapter 7: Interactive Sister Bucket List & Suggest Adventure Form
   */
  initChapter7BucketList() {
    const addBtn = document.getElementById('future-submit-adventure-btn');
    const inputField = document.getElementById('future-adventure-input');
    const listContainer = document.getElementById('future-items-list');
    const wheelBtn = document.getElementById('future-wheel-btn');

    if (addBtn && inputField && listContainer) {
      const handleAdd = () => {
        const text = inputField.value.trim();
        if (!text) return;

        const newRow = document.createElement('div');
        newRow.className = 'future-item-row is-revealed custom-added';
        newRow.innerHTML = `
          <input type="checkbox" class="bucket-checkbox" checked>
          <div class="bucket-content">
            <span class="bucket-category">Jerry's Idea ✨</span>
            <span class="bucket-text">${escapeHtml(text)}</span>
          </div>
        `;

        listContainer.appendChild(newRow);
        inputField.value = '';

        if (window.audioController) window.audioController.playStarTwinkle();
        if (window.confettiEngine) window.confettiEngine.burst();
        if (navigator.vibrate) navigator.vibrate(20);
      };

      addBtn.addEventListener('click', handleAdd);
      inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAdd();
      });
    }

    // Bucket list checkbox toggles
    if (listContainer) {
      listContainer.addEventListener('change', (e) => {
        if (e.target.classList.contains('bucket-checkbox')) {
          const row = e.target.closest('.future-item-row');
          if (row) {
            row.classList.toggle('checked', e.target.checked);
            if (e.target.checked) {
              if (window.audioController) window.audioController.playHeartPop();
              if (navigator.vibrate) navigator.vibrate(10);
            }
          }
        }
      });
    }

    // Adventure Fortune Randomizer Wheel
    if (wheelBtn && inputField) {
      const ideas = (window.birthdayConfig && window.birthdayConfig.chapters.future.wheelIdeas) || [
        "Late-night boba tea run 🧋", "Spontaneous road trip 🚗", "Movie marathon with unlimited popcorn 🍿"
      ];
      wheelBtn.addEventListener('click', () => {
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
        inputField.value = randomIdea;
        inputField.focus();
        if (window.audioController) window.audioController.playStickerDrop();
      });
    }
  }

  /**
   * 9. Chapter 8: Interactive Birthday Cake with Blowable Candles & Balloon Popping
   */
  initChapter8InteractiveCakeAndBalloons() {
    const candles = document.querySelectorAll('.cake-candle');
    const blowBtn = document.getElementById('blow-candles-btn');
    const cakePrompt = document.getElementById('cake-prompt-text');
    let blownCount = 0;

    const blowCandle = (candle) => {
      if (candle.classList.contains('extinguished')) return;
      candle.classList.add('extinguished');
      blownCount++;

      // Create smoke puff
      const flame = candle.querySelector('.candle-flame');
      if (flame) {
        const smoke = document.createElement('div');
        smoke.className = 'candle-smoke-puff';
        candle.appendChild(smoke);
        setTimeout(() => smoke.remove(), 1200);
      }

      if (window.audioController) window.audioController.playCandleBlow();
      if (navigator.vibrate) navigator.vibrate(25);

      if (blownCount >= candles.length) {
        if (cakePrompt) cakePrompt.innerHTML = "✨ YOUR WISH IS GRANTED! HAPPY BIRTHDAY! ✨";
        if (blowBtn) blowBtn.style.display = 'none';

        setTimeout(() => {
          if (window.confettiEngine) window.confettiEngine.burst();
          if (window.audioController) window.audioController.playChime();
        }, 300);
      }
    };

    candles.forEach(candle => {
      candle.addEventListener('click', () => blowCandle(candle));
    });

    if (blowBtn) {
      blowBtn.addEventListener('click', () => {
        candles.forEach(c => blowCandle(c));
      });
    }

    // Balloon Popping Mini-Game
    const balloons = document.querySelectorAll('.birthday-floating-balloon');
    const popDisplay = document.getElementById('balloon-compliment-display');

    balloons.forEach(balloon => {
      balloon.addEventListener('click', () => {
        if (balloon.classList.contains('popped')) return;
        balloon.classList.add('popped');

        const compliment = balloon.getAttribute('data-compliment') || 'You are the best sister! 👑';
        if (popDisplay) {
          popDisplay.textContent = compliment;
          popDisplay.classList.remove('active');
          void popDisplay.offsetWidth;
          popDisplay.classList.add('active');
        }

        if (window.audioController) window.audioController.playBalloonPop();
        if (navigator.vibrate) navigator.vibrate([15, 30]);

        // Sparkle pop particles
        const rect = balloon.getBoundingClientRect();
        for (let i = 0; i < 8; i++) {
          const spark = document.createElement('div');
          spark.className = 'balloon-pop-particle';
          spark.textContent = '✨';
          spark.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 40}px`;
          spark.style.top = `${rect.top + rect.height / 2 + (Math.random() - 0.5) * 40}px`;
          document.body.appendChild(spark);
          setTimeout(() => spark.remove(), 700);
        }
      });
    });
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

window.InteractiveExperienceEngine = InteractiveExperienceEngine;
