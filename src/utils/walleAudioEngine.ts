// Web Audio API synthesizer inspired by WALL-E's expressive robotic vocalizations & servo mechanics.
// Runs 100% locally in the browser with zero external audio dependencies.

export type WalleSoundKind = 'chirp' | 'motif' | 'servo' | 'trill' | 'chime';

class WalleAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.18, this.ctx.currentTime);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === 'running';
  }

  public isRunning(): boolean {
    return this.ctx?.state === 'running';
  }

  private createPanner(ctx: AudioContext, normalizedX: number): AudioNode {
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      const pan = Math.max(-0.75, Math.min(0.75, (normalizedX - 0.5) * 1.4));
      panner.pan.setValueAtTime(pan, ctx.currentTime);
      panner.connect(this.masterGain!);
      return panner;
    }
    return this.masterGain!;
  }

  /**
   * Formant-filtered robotic voice box helper (gives WALL-E's warm metallic vocal timbre)
   */
  private triggerFormantVoice(
    ctx: AudioContext,
    dest: AudioNode,
    options: {
      startTime: number;
      duration: number;
      fStart: number;
      fMid: number;
      fEnd: number;
      vibratoHz: number;
      vibratoDepth: number;
      formant1: number;
      formant2: number;
      peakGain: number;
    }
  ): void {
    const {
      startTime,
      duration,
      fStart,
      fMid,
      fEnd,
      vibratoHz,
      vibratoDepth,
      formant1,
      formant2,
      peakGain,
    } = options;

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscB.type = 'triangle';

    const midTime = startTime + duration * 0.48;
    const endTime = startTime + duration;

    oscA.frequency.setValueAtTime(fStart, startTime);
    oscA.frequency.exponentialRampToValueAtTime(fMid, midTime);
    oscA.frequency.exponentialRampToValueAtTime(fEnd, endTime);

    oscB.frequency.setValueAtTime(fStart * 1.006, startTime);
    oscB.frequency.exponentialRampToValueAtTime(fMid * 1.006, midTime);
    oscB.frequency.exponentialRampToValueAtTime(fEnd * 1.006, endTime);

    // Subtle mechanical vocal flutter (LFO)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(vibratoHz, startTime);
    lfoGain.gain.setValueAtTime(vibratoDepth, startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(oscA.frequency);
    lfoGain.connect(oscB.frequency);

    // Dual parallel vocal formant filters
    const filter1 = ctx.createBiquadFilter();
    filter1.type = 'bandpass';
    filter1.frequency.setValueAtTime(formant1, startTime);
    filter1.frequency.exponentialRampToValueAtTime(formant1 * 1.35, endTime);
    filter1.Q.setValueAtTime(4.2, startTime);

    const filter2 = ctx.createBiquadFilter();
    filter2.type = 'bandpass';
    filter2.frequency.setValueAtTime(formant2, startTime);
    filter2.frequency.exponentialRampToValueAtTime(formant2 * 1.22, endTime);
    filter2.Q.setValueAtTime(5.4, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.03, duration * 0.2));
    env.gain.setValueAtTime(peakGain * 0.88, startTime + duration * 0.7);
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscA.connect(filter1);
    oscA.connect(filter2);
    oscB.connect(filter1);
    oscB.connect(filter2);

    filter1.connect(env);
    filter2.connect(env);
    env.connect(dest);

    oscA.start(startTime);
    oscB.start(startTime);
    lfo.start(startTime);

    oscA.stop(endTime + 0.02);
    oscB.stop(endTime + 0.02);
    lfo.stop(endTime + 0.02);
  }

  /**
   * 1. Curious upward robotic chirp ("Ooh?" / "Hmm?")
   */
  public playCuriosityChirp(normalizedX = 0.5, normalizedY = 0.5): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const dest = this.createPanner(ctx, normalizedX);
    const now = ctx.currentTime;
    const pitchScale = 0.88 + (1 - normalizedY) * 0.28;

    this.triggerFormantVoice(ctx, dest, {
      startTime: now,
      duration: 0.24,
      fStart: 245 * pitchScale,
      fMid: 330 * pitchScale,
      fEnd: 495 * pitchScale,
      vibratoHz: 32,
      vibratoDepth: 15,
      formant1: 760 * pitchScale,
      formant2: 1850 * pitchScale,
      peakGain: 0.65,
    });
  }

  /**
   * 2. Signature two-syllable expressive "Waall-E" harmonic motif
   */
  public playWalleMotif(normalizedX = 0.5, normalizedY = 0.5): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const dest = this.createPanner(ctx, normalizedX);
    const now = ctx.currentTime;
    const pitchScale = 0.92 + (1 - normalizedY) * 0.18;

    // First syllable ("Waaall-")
    this.triggerFormantVoice(ctx, dest, {
      startTime: now,
      duration: 0.22,
      fStart: 295 * pitchScale,
      fMid: 240 * pitchScale,
      fEnd: 315 * pitchScale,
      vibratoHz: 29,
      vibratoDepth: 14,
      formant1: 680 * pitchScale,
      formant2: 1550 * pitchScale,
      peakGain: 0.62,
    });

    // Second syllable ("-E!")
    this.triggerFormantVoice(ctx, dest, {
      startTime: now + 0.24,
      duration: 0.2,
      fStart: 420 * pitchScale,
      fMid: 580 * pitchScale,
      fEnd: 515 * pitchScale,
      vibratoHz: 36,
      vibratoDepth: 16,
      formant1: 980 * pitchScale,
      formant2: 2350 * pitchScale,
      peakGain: 0.68,
    });
  }

  /**
   * 3. Gentle mechanical binocular servo whir
   */
  public playServoWhir(normalizedX = 0.5, normalizedY = 0.5): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const dest = this.createPanner(ctx, normalizedX);
    const now = ctx.currentTime;
    const duration = 0.19;
    const pitchScale = 0.9 + (1 - normalizedY) * 0.25;

    // Soft motor tone
    const osc = ctx.createOscillator();
    const motorGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(175 * pitchScale, now);
    osc.frequency.exponentialRampToValueAtTime(340 * pitchScale, now + duration * 0.6);
    osc.frequency.exponentialRampToValueAtTime(220 * pitchScale, now + duration);

    motorGain.gain.setValueAtTime(0.0001, now);
    motorGain.gain.linearRampToValueAtTime(0.24, now + 0.03);
    motorGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(motorGain);
    motorGain.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.02);

    // Subtle servo mechanical air-whir
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1250 * pitchScale, now);
      bp.frequency.exponentialRampToValueAtTime(2400 * pitchScale, now + duration);
      bp.Q.setValueAtTime(6, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(0.14, now + 0.04);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(dest);
      noise.start(now);
      noise.stop(now + duration + 0.02);
    }
  }

  /**
   * 4. Playful excited double-chirp for brisk cursor movements
   */
  public playExcitedTrill(normalizedX = 0.5, normalizedY = 0.5): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const dest = this.createPanner(ctx, normalizedX);
    const now = ctx.currentTime;
    const pitchScale = 0.92 + (1 - normalizedY) * 0.24;

    this.triggerFormantVoice(ctx, dest, {
      startTime: now,
      duration: 0.11,
      fStart: 390 * pitchScale,
      fMid: 560 * pitchScale,
      fEnd: 680 * pitchScale,
      vibratoHz: 42,
      vibratoDepth: 22,
      formant1: 960 * pitchScale,
      formant2: 2250 * pitchScale,
      peakGain: 0.55,
    });

    this.triggerFormantVoice(ctx, dest, {
      startTime: now + 0.125,
      duration: 0.13,
      fStart: 500 * pitchScale,
      fMid: 720 * pitchScale,
      fEnd: 610 * pitchScale,
      vibratoHz: 44,
      vibratoDepth: 18,
      formant1: 1120 * pitchScale,
      formant2: 2550 * pitchScale,
      peakGain: 0.58,
    });
  }

  /**
   * 5. Warm harmonic boot/solar-charge chime played when enabling WALL-E sound
   */
  public playSolarChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const notes = [369.99, 466.16, 554.37, 739.99]; // Warm F# major bell triad

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      const t = now + idx * 0.035;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  public playDynamicCursorSound(
    normalizedX: number,
    normalizedY: number,
    speedPxPerSec: number,
    stepCounter: number
  ): WalleSoundKind {
    if (speedPxPerSec > 1350) {
      this.playExcitedTrill(normalizedX, normalizedY);
      return 'trill';
    }
    const mod = stepCounter % 5;
    if (mod === 0) {
      this.playWalleMotif(normalizedX, normalizedY);
      return 'motif';
    }
    if (mod === 2) {
      this.playServoWhir(normalizedX, normalizedY);
      return 'servo';
    }
    this.playCuriosityChirp(normalizedX, normalizedY);
    return 'chirp';
  }
}

export const walleAudio = new WalleAudioEngine();
