// Bộ tổng hợp âm thanh Giáng sinh bằng Web Audio API (không phụ thuộc file MP3 bên ngoài)
// Tự chuyển giai điệu theo chương:
// - Chương 1, 4, 5: Du dương (Music Box êm dịu)
// - Chương 2, 3, 7, 9: Vui tươi (Nhịp Giáng sinh rộn ràng)
// - Chương 6, 8, 10: Sâu lắng (Piano/Chuông ấm áp)

class ChristmasAudioEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = true;
    this.timerId = null;
    this.stepIndex = 0;
    this.currentMood = 'gentle';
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
  }

  getMoodForChapter(chapter) {
    if ([2, 3, 7, 9].includes(chapter)) return 'cheerful';
    if ([6, 8, 10].includes(chapter)) return 'deep';
    return 'gentle';
  }

  playTone(freq, duration = 0.35, type = 'sine', volume = 0.08, delay = 0) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  // Hiệu ứng âm thanh tương tác
  playSfx(kind) {
    if (this.isMuted) return;
    this.ensureContext();
    switch (kind) {
      case 'seal':
        this.playTone(523.25, 0.25, 'triangle', 0.11, 0);
        this.playTone(659.25, 0.3, 'triangle', 0.1, 0.08);
        this.playTone(783.99, 0.4, 'sine', 0.11, 0.16);
        break;
      case 'star':
        this.playTone(880, 0.18, 'sine', 0.09, 0);
        this.playTone(1174.66, 0.24, 'sine', 0.08, 0.06);
        break;
      case 'bump':
        this.playTone(196, 0.18, 'sawtooth', 0.05, 0);
        break;
      case 'heart':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
          this.playTone(f, 0.35, 'triangle', 0.09, idx * 0.07)
        );
        break;
      case 'shutter':
        this.playTone(1200, 0.06, 'square', 0.07, 0);
        this.playTone(800, 0.08, 'triangle', 0.06, 0.04);
        break;
      case 'firework':
        [587.33, 783.99, 987.77, 1174.66, 1567.98].forEach((f, idx) =>
          this.playTone(f, 0.42, 'sine', 0.08, idx * 0.055)
        );
        break;
      default:
        this.playTone(659.25, 0.16, 'sine', 0.06, 0);
    }
  }

  startBgm(chapter = 1) {
    this.ensureContext();
    this.isMuted = false;
    this.currentMood = this.getMoodForChapter(chapter);
    if (this.timerId) clearInterval(this.timerId);

    // Giai điệu từng tâm trạng
    const melodies = {
      gentle: {
        tempo: 480,
        wave: 'sine',
        notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 659.25, 523.25],
      },
      cheerful: {
        tempo: 320,
        wave: 'triangle',
        notes: [659.25, 659.25, 659.25, 0, 659.25, 659.25, 659.25, 0, 659.25, 783.99, 523.25, 587.33, 659.25, 0],
      },
      deep: {
        tempo: 560,
        wave: 'sine',
        notes: [392.0, 523.25, 659.25, 587.33, 523.25, 493.88, 440.0, 392.0],
      },
    };

    const tick = () => {
      if (this.isMuted) return;
      const track = melodies[this.currentMood] || melodies.gentle;
      const freq = track.notes[this.stepIndex % track.notes.length];
      if (freq > 0) {
        this.playTone(freq, 0.45, track.wave, 0.045, 0);
      }
      this.stepIndex += 1;
    };

    tick();
    const activeTempo = melodies[this.currentMood].tempo;
    this.timerId = setInterval(tick, activeTempo);
  }

  updateChapterMood(chapter) {
    const nextMood = this.getMoodForChapter(chapter);
    if (nextMood !== this.currentMood && !this.isMuted) {
      this.startBgm(chapter);
    } else {
      this.currentMood = nextMood;
    }
  }

  toggleMute(chapter = 1) {
    if (this.isMuted) {
      this.startBgm(chapter);
      return false;
    }
    this.isMuted = true;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    return true;
  }
}

export const audioEngine = new ChristmasAudioEngine();
