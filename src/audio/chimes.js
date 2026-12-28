// Procedural Web Audio API Synthesizer for Music-Box Melodies, Padlock Shakes & Ribbon Unwrapping

class ChimeEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('gifthub_muted') === '1';
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('gifthub_muted', this.muted ? '1' : '0');
    if (!this.muted) this.playSparkle();
    return this.muted;
  }

  playTone(freq, startOffset, duration, type = 'sine', gainPeak = 0.12) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playSparkle() {
    const notes = [587.33, 783.99, 987.77, 1174.66];
    notes.forEach((f, idx) => {
      this.playTone(f, idx * 0.055, 0.32, 'triangle', 0.08);
    });
  }

  playLockedRattle() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    // Metallic padlock double-clink
    this.playTone(210, 0, 0.09, 'square', 0.05);
    this.playTone(165, 0.09, 0.12, 'square', 0.055);
  }

  playGiftDrop() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(f, i * 0.075, 0.45, 'sine', 0.11);
    });
  }

  playMelody(melodyId = 'celestial_chime') {
    const melodies = {
      celestial_chime: [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5],
      festive_bells: [659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25],
      lantern_oud: [440.0, 466.16, 554.37, 587.33, 659.25, 587.33, 554.37],
      birthday_spark: [523.25, 523.25, 587.33, 523.25, 698.46, 659.25],
      sweet_waltz: [587.33, 739.99, 880.0, 1174.66, 987.77, 880.0]
    };
    const seq = melodies[melodyId] || melodies.celestial_chime;
    seq.forEach((freq, i) => {
      this.playTone(freq, i * 0.13, 0.55, 'triangle', 0.11);
      this.playTone(freq * 2, i * 0.13 + 0.015, 0.35, 'sine', 0.035);
    });
  }
}

export const chimes = new ChimeEngine();
