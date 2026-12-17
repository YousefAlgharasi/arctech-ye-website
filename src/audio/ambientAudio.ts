/**
 * Soft Procedural Ambient Audio Engine (Web Audio API)
 * Zero external audio files required — generates a warm, relaxing studio pad
 * and subtle spatial navigation chimes.
 */

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = true;
  private chordTimer: number | null = null;
  private activeOscillators: OscillatorNode[] = [];

  // Warm ambient chord voicings (Hz): Cm9 -> Abmaj7 -> Fm9 -> G7sus4
  private readonly chords: number[][] = [
    [130.81, 155.56, 196.0, 233.08, 293.66], // Cm9
    [103.83, 155.56, 196.0, 246.94, 261.63], // Abmaj7(#11)
    [87.31, 130.81, 155.56, 196.0, 261.63],  // Fm9
    [98.0, 146.83, 174.61, 233.08, 261.63],  // Gm7/11
  ];
  private chordIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);

      this.padGain = this.ctx.createGain();
      this.padGain.gain.value = 0.0;
      this.padGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.padGain || this.isPlaying) return;

    this.isPlaying = true;
    this.isMuted = false;

    const now = ctx.currentTime;
    this.padGain.gain.cancelScheduledValues(now);
    this.padGain.gain.setValueAtTime(0.001, now);
    this.padGain.gain.linearRampToValueAtTime(0.45, now + 2.5);

    this.playChordCycle();
    this.chordTimer = window.setInterval(() => {
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
      this.playChordCycle();
    }, 6500);
  }

  private playChordCycle(): void {
    if (!this.ctx || !this.padGain || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const freqs = this.chords[this.chordIndex];

    // Low-pass filter for soft, warm lo-fi studio texture
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.linearRampToValueAtTime(760, now + 3.2);
    filter.frequency.linearRampToValueAtTime(380, now + 6.4);
    filter.Q.value = 0.8;
    filter.connect(this.padGain);

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // Slight detune for lush chorus warmth
      osc.detune.setValueAtTime((i - 2) * 3.5, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.09 / freqs.length + 0.02, now + 1.8);
      noteGain.gain.setValueAtTime(0.09 / freqs.length + 0.02, now + 4.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.6);

      osc.connect(noteGain);
      noteGain.connect(filter);

      osc.start(now);
      osc.stop(now + 6.7);
      this.activeOscillators.push(osc);
      osc.onended = () => {
        this.activeOscillators = this.activeOscillators.filter((o) => o !== osc);
      };
    });
  }

  public playTransitionChime(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.14); // E5

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  public toggleMute(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return this.isMuted;

    if (!this.isPlaying) {
      this.start();
      return false;
    }

    this.isMuted = !this.isMuted;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0.0 : 0.22, now + 0.35);
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public dispose(): void {
    if (this.chordTimer !== null) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    this.activeOscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    });
    this.activeOscillators = [];
    this.isPlaying = false;
  }
}

export const ambientAudio = new AmbientAudioEngine();
