/**
 * ==========================================================================
 * AUDIO CONTROLLER & PROCEDURAL AMBIENT SOUNDSCAPE + INTERACTIVE SFX
 * "The Chapters of Us" — PRD Section 16 & Interactive Audio
 * 
 * Features:
 * - Silent by default (respects browser autoplay & privacy).
 * - Frosted glass toggle button in top-right corner.
 * - Built-in Web Audio API soothing ambient synthesizer (warm, joyful chords in F major / C major)
 *   so sound works instantly out-of-the-box without requiring large external audio downloads!
 * - Rich procedural sound effects (SFX):
 *   - playChime() — Magical celebration chime arpeggio
 *   - playHeartPop() — Soft bubbly pop for double tap heart
 *   - playCandleBlow() — Gentle swoosh & twinkle when blowing candles
 *   - playStarTwinkle() — High sparkling harp note for blessing jar
 *   - playCardFlip() — Smooth paper swoosh
 *   - playBalloonPop() — Cheerful balloon burst pop
 *   - playStickerDrop() — Playful tap bounce
 *   - playEnvelopeOpen() — Elegant parchment unfolding sound
 * ==========================================================================
 */

class AudioController {
  constructor() {
    this.isPlaying = false;
    this.isMuted = true;
    this.audioCtx = null;
    this.gainNode = null;
    this.masterVolume = 0.40;
    this.currentChapter = 'cold';
    this.synthTimer = null;
    this.audioElement = null;
    this.mediaSource = null;
    this.musicConfig = (typeof window !== 'undefined' && window.birthdayConfig && window.birthdayConfig.music) ? window.birthdayConfig.music : { enabled: false };

    this.toggleBtn = document.getElementById('audio-toggle-btn');
    this.initElements();
    this.setupEventListeners();
  }

  /**
   * Load external music file (HTMLAudioElement) and wire to WebAudio gain node
   */
  loadExternalMusic() {
    if (!this.musicConfig || !this.musicConfig.enabled) return;
    if (this.audioElement) return; // already loaded
    if (!this.audioCtx || !this.gainNode) return; // ensure audio context exists

    try {
      this.audioElement = new Audio(this.musicConfig.src || '');
      this.audioElement.loop = true;
      this.audioElement.preload = 'auto';
      this.audioElement.crossOrigin = 'anonymous';

      // Connect HTMLMediaElement into WebAudio so gainNode controls external track too
      try {
        this.mediaSource = this.audioCtx.createMediaElementSource(this.audioElement);
        this.mediaSource.connect(this.gainNode);
      } catch (err) {
        // createMediaElementSource can fail in some contexts; fallback to element volume
        this.audioElement.volume = this.masterVolume;
      }
    } catch (err) {
      console.warn('Failed to create audio element for external music:', err);
      this.audioElement = null;
    }
  }

  initElements() {
    if (!this.toggleBtn) return;
    this.toggleBtn.addEventListener('click', () => this.toggleAudio());
  }

  setupEventListeners() {
    // Listen for chapter changes to adjust volume dynamically
    document.addEventListener('chapter:enter', (e) => {
      const chapterId = e.detail && e.detail.id;
      if (chapterId) {
        this.handleChapterAudio(chapterId);
      }
    });
  }

  showToggle() {
    if (this.toggleBtn) {
      this.toggleBtn.classList.add('visible');
    }
  }

  toggleAudio() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  ensureContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(0.01, this.audioCtx.currentTime);
      this.gainNode.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  async play() {
    try {
      this.ensureContext();

      this.isPlaying = true;
      this.isMuted = false;

      if (this.toggleBtn) {
        this.toggleBtn.classList.remove('muted');
        this.toggleBtn.classList.add('playing');
      }

      // Smooth fade in
      if (this.gainNode) {
        this.gainNode.gain.linearRampToValueAtTime(this.masterVolume, this.audioCtx.currentTime + 1.2);
      }

      // If an external music track is configured, load and play it
      this.loadExternalMusic();
      if (this.audioElement) {
        try {
          await this.audioElement.play();
        } catch (err) {
          console.warn('External audio play prevented or failed:', err);
        }
      }

      // Always start procedural ambient synth as background fallback
      this.startAmbientSynth();
    } catch (err) {
      console.warn('Audio play prevented:', err);
    }
  }

  pause() {
    this.isPlaying = false;
    this.isMuted = true;

    if (this.toggleBtn) {
      this.toggleBtn.classList.add('muted');
      this.toggleBtn.classList.remove('playing');
    }

    if (this.gainNode && this.audioCtx) {
      this.gainNode.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.5);
    }

    if (this.synthTimer) {
      clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }

    // Pause external audio element if present
    try {
      if (this.audioElement && typeof this.audioElement.pause === 'function') {
        this.audioElement.pause();
      }
    } catch (err) {
      console.warn('Error pausing external audio element:', err);
    }
  }

  handleChapterAudio(chapterId) {
    this.currentChapter = chapterId;
    if (!this.isPlaying || !this.audioCtx || !this.gainNode) return;

    const now = this.audioCtx.currentTime;

    if (chapterId === 'letter') {
      // Chapter 6: Duck volume down to ~10% for intimate letter reading
      this.gainNode.gain.linearRampToValueAtTime(0.10, now + 1.2);
    } else if (chapterId === 'birthday') {
      // Chapter 8: Climax swell and celebrate
      this.gainNode.gain.linearRampToValueAtTime(0.60, now + 0.8);
      this.playChime();
    } else if (chapterId === 'closing') {
      // Closing: Gentle fade down
      this.gainNode.gain.linearRampToValueAtTime(0.18, now + 1.8);
    } else {
      // Default ambient volume
      this.gainNode.gain.linearRampToValueAtTime(this.masterVolume, now + 1.0);
    }
  }

  /**
   * Procedural Ambient Harmonizer
   * Creates gentle, bright, warm Rhodes/piano-like chords in F major / C major
   */
  startAmbientSynth() {
    if (!this.isPlaying || !this.audioCtx) return;

    const chordProgressions = [
      [261.63, 329.63, 392.00, 523.25], // C Major
      [220.00, 261.63, 349.23, 440.00], // F Major
      [220.00, 261.63, 329.63, 440.00], // A Minor
      [196.00, 246.94, 293.66, 392.00]  // G Major
    ];

    let chordIdx = 0;

    const playNextChord = () => {
      if (!this.isPlaying || !this.audioCtx) return;

      const chord = chordProgressions[chordIdx % chordProgressions.length];
      chordIdx++;

      chord.forEach((freq, i) => {
        const osc = this.audioCtx.createOscillator();
        const noteGain = this.audioCtx.createGain();
        const filter = this.audioCtx.createBiquadFilter();

        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(750, this.audioCtx.currentTime);

        const startTime = this.audioCtx.currentTime + (i * 0.10);
        const duration = 4.6;

        noteGain.gain.setValueAtTime(0.001, startTime);
        noteGain.gain.linearRampToValueAtTime(0.055 / chord.length, startTime + 0.7);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.gainNode);

        osc.start(startTime);
        osc.stop(startTime + duration);
      });

      this.synthTimer = setTimeout(playNextChord, 4000);
    };

    playNextChord();
  }

  // --- INTERACTIVE SFX PROCEDURAL SYNTHESIZERS ---

  /**
   * Warm celebratory chime for Birthday Reveal & Big Milestones
   */
  playChime() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    notes.forEach((freq, idx) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      const startTime = this.audioCtx.currentTime + (idx * 0.11);
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.12, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.0);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 2.0);
    });
  }

  /**
   * Soft bubbly pop when tapping heart reaction
   */
  playHeartPop() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    const now = this.audioCtx.currentTime;
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  /**
   * Whoosh & sparkle sound when blowing candles
   */
  playCandleBlow() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    
    // Whoosh air effect
    const osc1 = this.audioCtx.createOscillator();
    const gain1 = this.audioCtx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(220, now);
    osc1.frequency.linearRampToValueAtTime(110, now + 0.35);

    gain1.gain.setValueAtTime(0.12, now);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    osc1.connect(gain1);
    gain1.connect(this.audioCtx.destination);
    osc1.start(now);
    osc1.stop(now + 0.45);

    // Magical chime sparkle
    const notes = [659.25, 783.99, 1046.50, 1318.51, 1567.98];
    notes.forEach((freq, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.15 + (i * 0.08));

      const st = now + 0.15 + (i * 0.08);
      gain.gain.setValueAtTime(0.001, st);
      gain.gain.linearRampToValueAtTime(0.10, st + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.9);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(st);
      osc.stop(st + 0.95);
    });
  }

  /**
   * Star twinkle for Starlight Blessing Jar
   */
  playStarTwinkle() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const notes = [783.99, 1046.50, 1318.51];
    notes.forEach((freq, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);

      const st = now + i * 0.07;
      gain.gain.setValueAtTime(0.001, st);
      gain.gain.linearRampToValueAtTime(0.12, st + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.7);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(st);
      osc.stop(st + 0.75);
    });
  }

  /**
   * Card flip swoosh
   */
  playCardFlip() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  /**
   * Balloon pop sound
   */
  playBalloonPop() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.08);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  /**
   * Sticker drop tap
   */
  playStickerDrop() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.05);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  /**
   * Envelope unseal sound
   */
  playEnvelopeOpen() {
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);

      const st = now + i * 0.09;
      gain.gain.setValueAtTime(0.001, st);
      gain.gain.linearRampToValueAtTime(0.10, st + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.8);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(st);
      osc.stop(st + 0.85);
    });
  }
}

window.AudioController = AudioController;
