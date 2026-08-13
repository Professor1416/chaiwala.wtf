// Web Audio API Procedural Sound Engine for 90s Chaiwala Experience

class SoundEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioNode | null = null;
  private teaBoilNode: AudioNode | null = null;
  private isMasterMuted: boolean = false;

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Glass clink / tap sound
  playGlassClink() {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      console.warn('Audio playback error', e);
    }
  }

  // Sip / slurp sound
  playSipSound() {
    try {
      const ctx = this.getContext();
      const bufferSize = ctx.sampleRate * 0.35;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.35);
      filter.Q.value = 4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();

      // Additional gulp tone
      const gulpOsc = ctx.createOscillator();
      const gulpGain = ctx.createGain();
      gulpOsc.frequency.setValueAtTime(180, ctx.currentTime + 0.1);
      gulpOsc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.3);

      gulpGain.gain.setValueAtTime(0.15, ctx.currentTime + 0.1);
      gulpGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);

      gulpOsc.connect(gulpGain);
      gulpGain.connect(ctx.destination);

      gulpOsc.start(ctx.currentTime + 0.1);
      gulpOsc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.warn('Audio error', e);
    }
  }

  // Biscuit crunch sound
  playBiscuitCrunch() {
    try {
      const ctx = this.getContext();
      const bufferSize = ctx.sampleRate * 0.25;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 1500;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
    } catch (e) {
      console.warn('Crunch error', e);
    }
  }

  // Radio static crackle & frequency tuning sweep
  playRadioStatic() {
    try {
      const ctx = this.getContext();
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(500, ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(2500, ctx.currentTime + 0.2);
      filter.frequency.linearRampToValueAtTime(900, ctx.currentTime + 0.4);
      filter.Q.value = 8;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
    } catch (e) {
      console.warn('Radio static error', e);
    }
  }

  // Cassette button mechanical click
  playCassetteClick() {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      console.warn('Cassette click error', e);
    }
  }

  // Kettle whistle / boil burst
  playKettleWhistle() {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(1400, ctx.currentTime + 0.4);
      osc.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.8);

      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.85);
    } catch (e) {
      console.warn('Kettle whistle error', e);
    }
  }
  // Wooden bench sitting down sound (creak + soft thud)
  playBenchSatSound() {
    try {
      const ctx = this.getContext();
      
      // Creak oscillator
      const creakOsc = ctx.createOscillator();
      const creakGain = ctx.createGain();
      
      creakOsc.type = 'sawtooth';
      creakOsc.frequency.setValueAtTime(140, ctx.currentTime);
      creakOsc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.25);
      creakOsc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.4);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, ctx.currentTime);

      creakGain.gain.setValueAtTime(0.2, ctx.currentTime);
      creakGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

      creakOsc.connect(filter);
      filter.connect(creakGain);
      creakGain.connect(ctx.destination);

      creakOsc.start();
      creakOsc.stop(ctx.currentTime + 0.45);

      // Soft bench thud / weight contact
      const thudOsc = ctx.createOscillator();
      const thudGain = ctx.createGain();

      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(85, ctx.currentTime + 0.05);
      thudOsc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.3);

      thudGain.gain.setValueAtTime(0.3, ctx.currentTime + 0.05);
      thudGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      thudOsc.connect(thudGain);
      thudGain.connect(ctx.destination);

      thudOsc.start(ctx.currentTime + 0.05);
      thudOsc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.warn('Bench sound error', e);
    }
  }
}

export const audioEngine = new SoundEngine();

