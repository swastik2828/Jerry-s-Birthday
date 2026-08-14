/**
 * ==========================================================================
 * MAIN BOOTSTRAPPER & CONFIG INJECTOR
 * "The Chapters of Us" — PRD & Interactive Experience Architecture
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.birthdayConfig || {};
  const meta = config.meta || {};
  const chapters = config.chapters || {};

  // 1. Injected Date-based text checks (PRD Section 29)
  applyDateBasedAdjustments(config);

  // 2. Inject config content into DOM slots
  injectContent(config);

  // 3. Initialize core sub-systems
  window.ambientParticles = new window.AmbientParticles();
  window.confettiEngine = new window.ConfettiEngine();
  window.audioController = new window.AudioController();
  window.animationController = new window.AnimationController();

  // 4. Play Cold Open Animation
  window.animationController.playColdOpen();

  // 5. Handle Cold Open Tap-to-Begin
  const coldSection = document.getElementById('chapter-cold');
  const scrollFlow = document.querySelector('.scroll-flow');
  let started = false;

  const startExperience = () => {
    if (started) return;
    started = true;

    // Unlock scroll
    scrollFlow.classList.remove('scroll-locked');

    // Show persistent UI chrome
    if (window.audioController) window.audioController.showToggle();
    if (window.scrollController) window.scrollController.showProgressDock();

    // Scroll seamlessly to Chapter 1: The Reveal
    const ch1 = document.getElementById('chapter-reveal');
    if (ch1) {
      ch1.scrollIntoView({ behavior: 'smooth' });
    }

    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
  };

  if (coldSection) {
    coldSection.addEventListener('click', startExperience);
    coldSection.addEventListener('touchend', startExperience, { passive: true });
  }

  // 6. Initialize interactive controllers after DOM is ready
  window.wowController = new window.WowMomentController();
  window.memoriesController = new window.MemoriesTimelineController();
  window.letterController = new window.LetterController();
  window.easterEggs = new window.EasterEggsController();
  window.scrollController = new window.ScrollController();
  window.interactiveEngine = new window.InteractiveExperienceEngine();
});

/**
 * Date-based content evaluation (PRD Section 29)
 */
function applyDateBasedAdjustments(config) {
  const meta = config.meta || {};
  const targetDateStr = meta.birthdayDate || "08-18";
  const [targetMonth, targetDay] = targetDateStr.split('-').map(Number);

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  const coldOpen = config.chapters.coldOpen;
  if (!coldOpen) return;

  if (currentMonth < targetMonth || (currentMonth === targetMonth && currentDay < targetDay)) {
    // Before birthday date
    if (coldOpen.earlyLine) {
      coldOpen.lines[2] = coldOpen.earlyLine;
    }
  } else if (currentMonth > targetMonth || (currentMonth === targetMonth && currentDay > targetDay)) {
    // After birthday date
    if (coldOpen.postLine) {
      coldOpen.lines[0] = coldOpen.postLine;
    }
  }
}

/**
 * Populate dynamic HTML slots from config with rich interactive elements
 */
function injectContent(config) {
  const meta = config.meta || {};
  const chapters = config.chapters || {};

  const replaceTags = (str) => {
    if (!str) return '';
    return str
      .replace(/\{\{recipientName\}\}/g, meta.recipientName || 'Jerry')
      .replace(/\{\{senderName\}\}/g, meta.senderName || 'Tom')
      .replace(/\{\{babyName\}\}/g, meta.babyName || 'Leo');
  };

  // --- Cold Open ---
  const coldLinesContainer = document.getElementById('cold-open-lines');
  const coldTapPrompt = document.querySelector('.cold-open-prompt');
  if (coldLinesContainer && chapters.coldOpen) {
    coldLinesContainer.innerHTML = chapters.coldOpen.lines
      .map(line => `<p class="cold-open-line">${replaceTags(line)}</p>`)
      .join('');
  }
  if (coldTapPrompt && chapters.coldOpen && chapters.coldOpen.tapPrompt) {
    coldTapPrompt.textContent = chapters.coldOpen.tapPrompt;
  }

  // --- Chapter 1: Reveal ---
  const ch1Headline = document.getElementById('reveal-headline');
  const ch1Subtext = document.getElementById('reveal-subtext');
  if (ch1Headline && chapters.reveal) ch1Headline.textContent = replaceTags(chapters.reveal.headline);
  if (ch1Subtext && chapters.reveal) ch1Subtext.textContent = replaceTags(chapters.reveal.subtext);

  // --- Chapter 2: Her (Flippable Polaroids & Heart Counters) ---
  const herContainer = document.getElementById('her-cards-container');
  if (herContainer && chapters.her && chapters.her.statements) {
    herContainer.innerHTML = chapters.her.statements.map((stmt, idx) => `
      <div class="her-polaroid-wrapper reveal-on-scroll">
        <div class="her-polaroid-card">
          <!-- FRONT SIDE -->
          <div class="polaroid-face polaroid-front">
            <div class="polaroid-photo-frame">
              <img src="${stmt.photo}" alt="${stmt.alt || 'Jerry'}" class="her-photo" loading="${idx === 0 ? 'eager' : 'lazy'}" onerror="this.style.display='none';">
              <span class="polaroid-quality-pill">${stmt.quality || ('Quality #' + (idx + 1))}</span>
            </div>
            <div class="polaroid-front-content">
              <p class="her-statement-text">${replaceTags(stmt.text)}</p>
              <div class="polaroid-action-bar">
                <button type="button" class="polaroid-heart-btn" aria-label="Send love">
                  <span class="heart-icon">💖</span>
                  <span class="heart-count">${stmt.hearts || 20}</span>
                </button>
                <button type="button" class="polaroid-flip-btn">
                  <span>💌 Flip for Tom's Secret Note</span>
                </button>
              </div>
            </div>
          </div>

          <!-- BACK SIDE (Secret Note from Tom) -->
          <div class="polaroid-face polaroid-back">
            <div class="polaroid-back-header">
              <span class="polaroid-back-sticker">${stmt.sticker || '💌✨'}</span>
              <h4 class="polaroid-back-title">A Brother's Perspective</h4>
            </div>
            <div class="polaroid-back-note">
              <p>${replaceTags(stmt.secretNote || '')}</p>
            </div>
            <div class="polaroid-back-footer">
              <span class="polaroid-signed">— Tom 🤍</span>
              <button type="button" class="polaroid-flip-btn small">
                <span>🔄 Flip Back</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // --- Chapter 3: Us (Dynamic machine + Inside Joke) ---
  const usFragments = document.getElementById('us-fragments-stack');
  const insideJokePrompt = document.getElementById('inside-joke-prompt-text');
  const insideJokeText = document.getElementById('inside-joke-revealed');
  if (usFragments && chapters.us && chapters.us.fragments) {
    usFragments.innerHTML = chapters.us.fragments.map((frag, idx) => `
      <p class="us-fragment-item reveal-on-scroll ${idx === 1 ? 'highlight' : ''}">${replaceTags(frag)}</p>
    `).join('');
  }
  if (insideJokePrompt && chapters.us) insideJokePrompt.textContent = chapters.us.insideJokePrompt;
  if (insideJokeText && chapters.us) insideJokeText.textContent = replaceTags(chapters.us.insideJokeText);

  // --- WOW Handoff Photo ---
  const wowHeroImg = document.getElementById('wow-hero-img');
  if (wowHeroImg && chapters.wowHandoff) {
    wowHeroImg.src = chapters.wowHandoff.photo;
  }

  // --- Chapter 4: The Memories (Scrapbook Stickers + Timeline) ---
  const memoriesContainer = document.getElementById('memories-horizontal-viewport');
  if (memoriesContainer && chapters.memories && chapters.memories.items) {
    memoriesContainer.innerHTML = chapters.memories.items.map((item, idx) => `
      <div class="memory-film-card" data-idx="${idx}">
        <div class="memory-img-wrapper" onclick="window.memoriesController && window.memoriesController.openLightbox('${item.photo}', '${escapeHtml(replaceTags(item.caption))}', '${escapeHtml(item.date || 'Memory')}')">
          <img src="${item.photo}" alt="${replaceTags(item.caption)}" class="memory-img" loading="lazy" onerror="this.style.display='none';">
        </div>
        <div class="memory-card-overlay" onclick="window.memoriesController && window.memoriesController.openLightbox('${item.photo}', '${escapeHtml(replaceTags(item.caption))}', '${escapeHtml(item.date || 'Memory')}')">
          <div class="memory-card-top-row">
            ${item.remember ? '<span class="memory-remember-badge">✨ Remember this?</span>' : `<span class="memory-remember-badge alt">${item.date || 'Memory'}</span>`}
            <span class="memory-badge-pill">${item.badge || 'Story'}</span>
          </div>
          <p class="memory-caption-text">${replaceTags(item.caption)}</p>
          <span class="memory-tap-expand-hint">🔍 Tap to inspect memory</span>
        </div>
      </div>
    `).join('');
  }

  // --- Chapter 5: Her New Chapter (Motherhood & Blessing Jar) ---
  const motherLines = document.getElementById('motherhood-lines');
  const motherBridge = document.getElementById('motherhood-bridge');
  const motherPhoto = document.getElementById('motherhood-photo');
  if (motherLines && chapters.newChapter && chapters.newChapter.lines) {
    motherLines.innerHTML = chapters.newChapter.lines.map(line => `
      <p class="motherhood-quote reveal-on-scroll">${replaceTags(line)}</p>
    `).join('');
  }
  if (motherBridge && chapters.newChapter) motherBridge.textContent = replaceTags(chapters.newChapter.bridge);
  if (motherPhoto && chapters.newChapter && chapters.newChapter.photos) {
    motherPhoto.src = chapters.newChapter.photos[0];
  }

  // --- Chapter 6: The Letter ---
  const letterSalutation = document.getElementById('letter-salutation');
  const letterBody = document.getElementById('letter-paragraphs-container');
  const letterSignoff = document.getElementById('letter-signoff');
  if (letterSalutation && chapters.letter) letterSalutation.textContent = replaceTags(chapters.letter.salutation);
  if (letterBody && chapters.letter && chapters.letter.paragraphs) {
    letterBody.innerHTML = chapters.letter.paragraphs.map(p => `
      <p class="letter-paragraph ${p.pauseAfter ? 'pause-after' : ''}">${replaceTags(p.text)}</p>
    `).join('');
  }
  if (letterSignoff && chapters.letter) letterSignoff.textContent = replaceTags(chapters.letter.signoff);

  // --- Chapter 7: Our Future (Bucket list items) ---
  const futureList = document.getElementById('future-items-list');
  const futureBridge = document.getElementById('future-bridge');
  if (futureList && chapters.future && chapters.future.items) {
    futureList.innerHTML = chapters.future.items.map(item => `
      <div class="future-item-row reveal-on-scroll">
        <input type="checkbox" class="bucket-checkbox" ${item.checked ? 'checked' : ''}>
        <div class="bucket-content">
          <span class="bucket-category">${item.category || 'Adventure ✦'}</span>
          <span class="bucket-text">${replaceTags(item.text)}</span>
        </div>
      </div>
    `).join('');
  }
  if (futureBridge && chapters.future) futureBridge.textContent = replaceTags(chapters.future.bridge);

  // --- Chapter 8: Birthday Reveal ---
  const bdayHeadline = document.getElementById('birthday-headline');
  const bdaySubline = document.getElementById('birthday-subline');
  const bdayHero = document.getElementById('birthday-hero-photo');
  if (bdayHeadline && chapters.birthdayReveal) bdayHeadline.textContent = replaceTags(chapters.birthdayReveal.headline);
  if (bdaySubline && chapters.birthdayReveal) bdaySubline.textContent = replaceTags(chapters.birthdayReveal.subtext);
  if (bdayHero && chapters.birthdayReveal) bdayHero.src = chapters.birthdayReveal.heroPhoto;

  // --- Closing Scene ---
  const closingLines = document.getElementById('closing-lines-container');
  const closingSig = document.getElementById('closing-signature');
  const closingSecret = document.getElementById('closing-secret-line');
  if (closingLines && chapters.closing && chapters.closing.lines) {
    closingLines.innerHTML = chapters.closing.lines.map(line => `
      <p class="closing-line">${replaceTags(line)}</p>
    `).join('');
  }
  if (closingSig && chapters.closing) closingSig.textContent = replaceTags(chapters.closing.signature);
  if (closingSecret && chapters.closing) closingSecret.textContent = replaceTags(chapters.closing.secretLine);
}
