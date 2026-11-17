(function (global) {
  const SoundFX = {
    ctx: null,
    muted: false,

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    tone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },

    playKeyBeep() {
      this.tone(1046.5, 0.07, "sine", 0.06);
    },

    playErrorBeep() {
      this.tone(220, 0.12, "triangle", 0.08, 0);
      this.tone(185, 0.18, "triangle", 0.08, 0.13);
    },

    // 经典便利店进门叮咚声 (FamilyMart/Lawson 治愈风双音)
    playDoorChime() {
      this.tone(659.25, 0.28, "sine", 0.09, 0);     // E5
      this.tone(523.25, 0.45, "sine", 0.09, 0.22);  // C5
    },

    playSelectTone() {
      this.tone(587.33, 0.08, "sine", 0.055, 0);
      this.tone(880, 0.1, "sine", 0.045, 0.05);
    },

    playPrintSound() {
      if (this.muted) return;
      for (let i = 0; i < 6; i++) {
        this.tone(360 + (i % 2) * 80, 0.04, "square", 0.02, i * 0.14);
      }
    }
  };

  global.SoundFX = SoundFX;
})(window);
