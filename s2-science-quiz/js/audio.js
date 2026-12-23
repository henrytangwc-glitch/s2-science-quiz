// iOS Safari-safe Web Audio API synthesizer for encouraging quiz sounds & celebration music

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.correctPatternIndex = 0;
    this.activeTimers = [];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (_) {
      // Ignore unlock errors on restricted browsers
    }
  }

  setEnabled(isEnabled) {
    this.enabled = Boolean(isEnabled);
    if (!this.enabled) {
      this.stopAll();
    }
  }

  stopAll() {
    this.activeTimers.forEach((id) => clearTimeout(id));
    this.activeTimers = [];
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  playTone(freq, startTime, duration, options = {}) {
    const ctx = this.ensureContext();
    if (!ctx || !this.enabled) return;

    const {
      type = 'triangle',
      volume = 0.16,
      attack = 0.012,
      release = 0.18,
      detune = 0
    } = options;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (detune) osc.detune.setValueAtTime(detune, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + release);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + release + 0.03);
  }

  // Sparkling bell note (fundamental + soft harmonic shimmer)
  playSparkleNote(freq, startTime, duration = 0.18, volume = 0.15) {
    this.playTone(freq, startTime, duration, {
      type: 'triangle',
      volume,
      attack: 0.008,
      release: 0.22
    });
    this.playTone(freq * 2, startTime, duration * 0.75, {
      type: 'sine',
      volume: volume * 0.35,
      attack: 0.006,
      release: 0.18
    });
  }

  playStart() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playSparkleNote(n, now + idx * 0.075, 0.16, 0.14);
    });
  }

  // Cheerful rotating melodies when the student picks a correct answer
  playCorrect(streak = 1) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const patterns = [
      [523.25, 659.25, 783.99, 1046.5], // C major sparkle
      [587.33, 739.99, 880.0, 1174.66], // D major bright
      [659.25, 783.99, 987.77, 1318.51], // E-G-B-E dreamy chime
      [523.25, 698.46, 880.0, 1046.5]   // F major sweet lift
    ];

    const notes = patterns[this.correctPatternIndex % patterns.length];
    this.correctPatternIndex += 1;

    const now = ctx.currentTime + 0.01;
    notes.forEach((freq, i) => {
      this.playSparkleNote(freq, now + i * 0.075, 0.16, 0.16);
    });

    // Extra celebratory sparkle twinkle for streaks of 3+
    if (streak >= 3) {
      this.playSparkleNote(1567.98, now + 0.34, 0.24, 0.12);
    }
  }

  // Soft neutral tap when answer is not correct (supportive, non-harsh)
  playSoftTap() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    this.playTone(392.0, now, 0.08, { type: 'sine', volume: 0.1, release: 0.1 });
    this.playTone(349.23, now + 0.08, 0.1, { type: 'sine', volume: 0.08, release: 0.12 });
  }

  // Warm encouraging finish chord for scores <= 90
  playEncouragingFinish() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.05;
    const melody = [
      { f: 523.25, t: 0.0, d: 0.16 },
      { f: 587.33, t: 0.16, d: 0.16 },
      { f: 659.25, t: 0.32, d: 0.18 },
      { f: 783.99, t: 0.52, d: 0.35 }
    ];
    melody.forEach((n) => this.playSparkleNote(n.f, now + n.t, n.d, 0.14));
  }

  // Cute ~7.2-second joyful cartoon music-box tune for >90 marks
  playCartoonMusic() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.08;

    // Bouncy, magical cartoon melody (C major / G major)
    const melody = [
      // Scene 1: curious & excited
      { f: 523.25, t: 0.0, d: 0.16 },
      { f: 659.25, t: 0.18, d: 0.16 },
      { f: 783.99, t: 0.36, d: 0.18 },
      { f: 880.0, t: 0.56, d: 0.22 },
      { f: 783.99, t: 0.84, d: 0.16 },
      { f: 659.25, t: 1.02, d: 0.16 },
      { f: 783.99, t: 1.22, d: 0.26 },
      { f: 1046.5, t: 1.54, d: 0.36 },
      // Scene 2: potion sparkle eruption
      { f: 659.25, t: 2.2, d: 0.14 },
      { f: 783.99, t: 2.36, d: 0.14 },
      { f: 987.77, t: 2.52, d: 0.14 },
      { f: 1046.5, t: 2.68, d: 0.16 },
      { f: 1174.66, t: 2.86, d: 0.16 },
      { f: 1318.51, t: 3.04, d: 0.28 },
      { f: 1046.5, t: 3.4, d: 0.16 },
      { f: 1174.66, t: 3.58, d: 0.16 },
      { f: 1318.51, t: 3.76, d: 0.38 },
      // Scene 3: proud victory dance
      { f: 1046.5, t: 4.5, d: 0.18 },
      { f: 987.77, t: 4.7, d: 0.16 },
      { f: 1046.5, t: 4.88, d: 0.2 },
      { f: 1318.51, t: 5.12, d: 0.22 },
      { f: 1567.98, t: 5.4, d: 0.28 },
      { f: 1318.51, t: 5.74, d: 0.18 },
      { f: 1567.98, t: 5.96, d: 0.55 }
    ];

    // Gentle pastel bass accompaniment
    const bass = [
      { f: 261.63, t: 0.0, d: 0.45 },
      { f: 329.63, t: 0.56, d: 0.45 },
      { f: 293.66, t: 1.12, d: 0.45 },
      { f: 261.63, t: 1.6, d: 0.45 },
      { f: 349.23, t: 2.2, d: 0.5 },
      { f: 392.0, t: 2.86, d: 0.5 },
      { f: 261.63, t: 3.4, d: 0.6 },
      { f: 349.23, t: 4.5, d: 0.45 },
      { f: 392.0, t: 5.05, d: 0.5 },
      { f: 261.63, t: 5.96, d: 0.7 }
    ];

    melody.forEach((n) => this.playSparkleNote(n.f, now + n.t, n.d, 0.14));
    bass.forEach((b) =>
      this.playTone(b.f, now + b.t, b.d, {
        type: 'sine',
        volume: 0.075,
        attack: 0.02,
        release: 0.25
      })
    );
  }

  // Exciting triumphant fanfare + sparkling glissando for 100 marks!
  playPerfectFanfare() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.05;

    // Rapid glittering harp glissando
    const gliss = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];
    gliss.forEach((f, idx) => {
      this.playSparkleNote(f, now + idx * 0.045, 0.18, 0.11);
    });

    // Joyful fanfare melody
    const fanfare = [
      { f: 523.25, t: 0.45, d: 0.14 },
      { f: 659.25, t: 0.61, d: 0.14 },
      { f: 783.99, t: 0.77, d: 0.16 },
      { f: 1046.5, t: 0.96, d: 0.36 },
      { f: 880.0, t: 1.38, d: 0.15 },
      { f: 987.77, t: 1.56, d: 0.15 },
      { f: 1046.5, t: 1.74, d: 0.2 },
      { f: 1318.51, t: 1.98, d: 0.36 },
      { f: 1174.66, t: 2.42, d: 0.16 },
      { f: 1318.51, t: 2.6, d: 0.16 },
      { f: 1567.98, t: 2.8, d: 0.55 },
      { f: 1318.51, t: 3.42, d: 0.16 },
      { f: 1567.98, t: 3.62, d: 0.22 },
      { f: 2093.0, t: 3.9, d: 0.85 }
    ];

    fanfare.forEach((n) => {
      this.playSparkleNote(n.f, now + n.t, n.d, 0.15);
      // Warm harmony fifth/octave underneath on key accents
      if (n.d >= 0.35) {
        this.playTone(n.f / 2, now + n.t, n.d, {
          type: 'triangle',
          volume: 0.09,
          release: 0.3
        });
      }
    });

    // Final lush celebratory chord
    [523.25, 659.25, 783.99, 1046.5].forEach((f) => {
      this.playTone(f, now + 3.9, 0.95, {
        type: 'triangle',
        volume: 0.075,
        attack: 0.02,
        release: 0.5
      });
    });
  }

  speakEncouragement(text) {
    if (!this.enabled) return;
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 1.02;
      utter.pitch = 1.15;
      utter.volume = 0.95;

      const voices = window.speechSynthesis.getVoices() || [];
      const preferred =
        voices.find((v) => /Samantha|Karen|Victoria|Moira|Tessa|Google US English/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) utter.voice = preferred;

      const timer = setTimeout(() => {
        try {
          window.speechSynthesis.speak(utter);
        } catch (_) {}
      }, 900);
      this.activeTimers.push(timer);
    } catch (_) {
      // Speech synthesis is optional enhancement
    }
  }
}

window.soundEngine = new SoundEngine();
