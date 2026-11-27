// js/timer.js - Gym Rest Interval Timer & Web Audio Sound Synthesizer

export class RestTimer {
  constructor() {
    this.totalSeconds = 90;
    this.remainingSeconds = 90;
    this.timerId = null;
    this.isRunning = false;
    this.audioCtx = null;
    this.onTickCallbacks = [];
    this.onCompleteCallbacks = [];
  }

  initAudio() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  /**
   * Synthesize clean audio beep using Web Audio API oscillator
   * @param {number} freq - Frequency in Hz
   * @param {number} duration - Seconds
   * @param {string} type - 'sine' | 'triangle'
   */
  playTone(freq = 660, duration = 0.15, type = 'sine') {
    try {
      this.initAudio();
      if (!this.audioCtx) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio playback not allowed or failed', e);
    }
  }

  playCompletionChime() {
    // 3-tone cheerful chime (C5 -> E5 -> G5)
    this.playTone(523.25, 0.15, 'triangle');
    setTimeout(() => this.playTone(659.25, 0.15, 'triangle'), 150);
    setTimeout(() => this.playTone(783.99, 0.35, 'triangle'), 300);
  }

  start(seconds = null) {
    if (seconds !== null) {
      this.totalSeconds = seconds;
      this.remainingSeconds = seconds;
    }

    if (this.isRunning) return;
    this.isRunning = true;
    this.initAudio();

    this.timerId = setInterval(() => {
      this.remainingSeconds--;

      // Sound countdown for final 3 seconds
      if (this.remainingSeconds <= 3 && this.remainingSeconds > 0) {
        this.playTone(440, 0.1, 'sine');
      }

      this.triggerTick();

      if (this.remainingSeconds <= 0) {
        this.stop();
        this.playCompletionChime();
        this.triggerComplete();
      }
    }, 1000);

    this.triggerTick();
  }

  pause() {
    if (!this.isRunning) return;
    clearInterval(this.timerId);
    this.isRunning = false;
    this.triggerTick();
  }

  resume() {
    if (this.remainingSeconds > 0 && !this.isRunning) {
      this.start();
    }
  }

  reset(seconds = null) {
    this.pause();
    if (seconds !== null) {
      this.totalSeconds = seconds;
    }
    this.remainingSeconds = this.totalSeconds;
    this.triggerTick();
  }

  addSeconds(extraSec = 30) {
    this.remainingSeconds += extraSec;
    this.totalSeconds += extraSec;
    this.triggerTick();
  }

  onTick(cb) {
    this.onTickCallbacks.push(cb);
  }

  onComplete(cb) {
    this.onCompleteCallbacks.push(cb);
  }

  triggerTick() {
    const data = {
      total: this.totalSeconds,
      remaining: this.remainingSeconds,
      formatted: this.formatTime(this.remainingSeconds),
      percent: Math.max(0, Math.min(100, (1 - this.remainingSeconds / this.totalSeconds) * 100)),
      isRunning: this.isRunning
    };
    this.onTickCallbacks.forEach(cb => cb(data));
  }

  triggerComplete() {
    this.onCompleteCallbacks.forEach(cb => cb());
  }

  formatTime(sec) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
