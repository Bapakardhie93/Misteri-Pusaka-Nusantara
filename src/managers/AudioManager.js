export class AudioManager {
  constructor(state) {
    this.state = state;
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambienceGain = null;
    this.timer = null;
    this.ambienceSource = null;
    this.ambienceFilter = null;
    this.lobbyMusic = null;
    this.lobbyMusicLoad = null;
    this.lobbyMusicRequested = false;
    this.alur1Music = null;
    this.alur1MusicLoad = null;
    this.alur1MusicRequested = false;
    this.alur2Music = null;
    this.alur2MusicLoad = null;
    this.alur2MusicRequested = false;
    this.alur3Music = null;
    this.alur3MusicLoad = null;
    this.alur3MusicRequested = false;
    this.alur4Music = null;
    this.alur4MusicLoad = null;
    this.alur4MusicRequested = false;
    this.alur5Music = null;
    this.alur5MusicLoad = null;
    this.alur5MusicRequested = false;
    this.theme = '';
    this.stepToggle = false;
  }

  unlock() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.ambienceGain = this.ctx.createGain();
        this.musicGain.connect(this.master);
        this.sfxGain.connect(this.master);
        this.ambienceGain.connect(this.master);
        this.master.connect(this.ctx.destination);
        this.apply();
        this.startAmbience();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      // Ignore browser autoplay restrictions.
    }
  }

  apply() {
    if (!this.master) return;
    const s = this.state.settings;
    const now = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(s.muted ? 0 : s.master, now, 0.04);
    this.musicGain.gain.setTargetAtTime(s.music, now, 0.04);
    this.sfxGain.gain.setTargetAtTime(s.sfx, now, 0.04);
    this.ambienceGain.gain.setTargetAtTime(s.ambience, now, 0.04);
  }

  set(key, value) {
    this.state.settings[key] = value;
    this.apply();
  }

  startAmbience() {
    if (!this.ctx || this.ambienceSource) return;
    const length = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 1.4;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;

    const gain = this.ctx.createGain();
    gain.value = 0.07;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ambienceGain);
    source.start();
    this.ambienceSource = source;
    this.ambienceFilter = filter;
  }

  tone(freq, duration = 0.14, type = 'triangle', gain = 0.08, target = this.sfxGain, endFreq = null, delay = 0) {
    if (!this.ctx || this.state.settings.muted) return;
    const start = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(g);
    g.connect(target || this.sfxGain);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  }

  pluck(freq, duration = 0.9, gain = 0.032, target = this.musicGain, delay = 0) {
    if (!this.ctx || this.state.settings.muted) return;
    this.tone(freq, duration, 'sine', gain, target, null, delay);
    this.tone(freq * 2.008, duration * 0.48, 'triangle', gain * 0.36, target, null, delay);
    this.tone(freq * 3.97, duration * 0.2, 'sine', gain * 0.12, target, null, delay);
  }

  /** Soft kendang-like low drum tap */
  kendang(freq = 128, gain = 0.04, target = this.musicGain, delay = 0) {
    this.tone(freq, 0.14, 'sine', gain, target, freq * 0.45, delay);
  }

  gong(freq = 104, duration = 1.8, gain = 0.14) {
    if (!this.ctx || this.state.settings.muted) return;
    this.tone(freq, duration, 'sine', gain, this.sfxGain, freq * 0.94);
    this.tone(freq * 1.498, duration * 0.72, 'triangle', gain * 0.34, this.sfxGain);
    this.tone(freq * 2.38, duration * 0.45, 'sine', gain * 0.16, this.sfxGain);
  }

  sfx(kind, param = 'stone') {
    this.unlock();
    if (!this.ctx || this.state.settings.muted) return;

    switch (kind) {
      case 'click':
        this.tone(540, 0.05, 'triangle', 0.05, this.sfxGain, 420);
        break;
      case 'hover':
        this.tone(720, 0.03, 'sine', 0.018, this.sfxGain, 820);
        break;
      case 'step': {
        this.stepToggle = !this.stepToggle;
        const base = param === 'wood' ? 148 : param === 'grass' ? 112 : 196;
        const f = this.stepToggle ? base : base * 0.88;
        this.tone(f, 0.045, param === 'grass' ? 'sine' : 'triangle', 0.026, this.sfxGain, f * 0.62);
        break;
      }
      case 'dash':
        this.tone(420, 0.14, 'triangle', 0.065, this.sfxGain, 150);
        this.tone(880, 0.09, 'sine', 0.035, this.sfxGain, 260, 0.02);
        break;
      case 'smash':
        this.tone(620, 0.07, 'square', 0.06, this.sfxGain, 180);
        this.tone(290, 0.11, 'triangle', 0.08, this.sfxGain, 85, 0.02);
        this.tone(1120, 0.06, 'sine', 0.04, this.sfxGain, 440, 0.04);
        break;
      case 'coin': {
        const pitch = typeof param === 'number' ? Math.min(param, 5) * 60 : 0;
        this.pluck(880 + pitch, 0.28, 0.075, this.sfxGain, 0);
        this.pluck(1320 + pitch, 0.35, 0.065, this.sfxGain, 0.05);
        break;
      }
      case 'heal':
        [440, 554, 659, 880].forEach((n, i) => this.pluck(n, 0.35, 0.075, this.sfxGain, i * 0.06));
        break;
      case 'npc':
        this.pluck(392, 0.24, 0.05, this.sfxGain, 0);
        this.pluck(494, 0.3, 0.045, this.sfxGain, 0.08);
        break;
      case 'pickup':
        this.pluck(523, 0.45, 0.09, this.sfxGain, 0);
        this.pluck(659, 0.5, 0.09, this.sfxGain, 0.08);
        this.pluck(784, 0.65, 0.1, this.sfxGain, 0.16);
        break;
      case 'collectible':
        [523, 659, 784, 1046, 1318].forEach((n, i) => this.pluck(n, 0.65, 0.085, this.sfxGain, i * 0.075));
        break;
      case 'correct':
        this.pluck(440, 0.5, 0.09, this.sfxGain, 0);
        this.pluck(554, 0.55, 0.09, this.sfxGain, 0.07);
        this.pluck(659, 0.78, 0.11, this.sfxGain, 0.14);
        break;
      case 'wrong':
        this.tone(180, 0.16, 'sawtooth', 0.06, this.sfxGain, 128);
        this.tone(132, 0.2, 'triangle', 0.065, this.sfxGain, 94, 0.08);
        break;
      case 'attack': {
        const boost = typeof param === 'number' ? Math.min(param, 3) * 45 : 0;
        this.tone(560 + boost, 0.11, 'sawtooth', 0.06, this.sfxGain, 185);
        this.tone(920 + boost, 0.08, 'triangle', 0.05, this.sfxGain, 320, 0.02);
        break;
      }
      case 'hit':
        this.tone(260, 0.11, 'square', 0.075, this.sfxGain, 92);
        this.tone(116, 0.18, 'triangle', 0.09, this.sfxGain, 58);
        break;
      case 'hint':
        this.pluck(587, 0.6, 0.08, this.sfxGain, 0);
        this.pluck(880, 0.85, 0.065, this.sfxGain, 0.12);
        break;
      case 'gong':
        this.gong(108, 2.0, 0.13);
        break;
      case 'door':
      case 'unlock':
        this.gong(102, 1.8, 0.14);
        this.pluck(392, 0.9, 0.065, this.sfxGain, 0.2);
        this.pluck(523, 0.9, 0.06, this.sfxGain, 0.34);
        break;
      case 'relic':
        this.gong(130, 2.2, 0.15);
        [523, 659, 784, 987, 1046, 1318].forEach((n, i) => this.pluck(n, 0.95, 0.085, this.sfxGain, 0.12 + i * 0.1));
        break;
      case 'complete':
        this.gong(118, 1.6, 0.12);
        this.pluck(523, 0.7, 0.085, this.sfxGain, 0.1);
        this.pluck(659, 0.95, 0.09, this.sfxGain, 0.22);
        break;
      case 'wave':
        this.tone(760, 0.22, 'triangle', 0.09, this.sfxGain, 280);
        this.pluck(1046, 0.35, 0.06, this.sfxGain, 0.02);
        break;
      case 'finisher':
        this.tone(420, 0.16, 'sawtooth', 0.09, this.sfxGain, 140);
        this.pluck(784, 0.38, 0.08, this.sfxGain, 0.03);
        break;
      case 'boom':
        this.tone(160, 0.38, 'sawtooth', 0.15, this.sfxGain, 38);
        this.tone(92, 0.48, 'triangle', 0.18, this.sfxGain, 28, 0.02);
        this.tone(340, 0.14, 'square', 0.07, this.sfxGain, 70, 0.04);
        break;
      case 'powerup':
        [392, 523, 659, 784, 1046].forEach((n, i) => this.pluck(n, 0.45, 0.09, this.sfxGain, i * 0.055));
        break;
      case 'buff':
        [523, 659, 988].forEach((n, i) => this.pluck(n, 0.4, 0.09, this.sfxGain, i * 0.045));
        break;
      case 'sakti':
        this.gong(148, 1.5, 0.14);
        [587, 784, 1046, 1318].forEach((n, i) => this.pluck(n, 0.55, 0.085, this.sfxGain, 0.05 + i * 0.05));
        break;
      case 'shield':
        this.tone(420, 0.2, 'sine', 0.09, this.sfxGain, 840);
        this.pluck(1046, 0.3, 0.06, this.sfxGain, 0.04);
        break;
      case 'chest':
        this.gong(164, 1.0, 0.1);
        [523, 659, 784, 1046].forEach((n, i) => this.pluck(n, 0.5, 0.085, this.sfxGain, 0.06 + i * 0.05));
        break;
      case 'quake':
        this.gong(76, 1.4, 0.16);
        this.tone(140, 0.35, 'sawtooth', 0.12, this.sfxGain, 42);
        this.tone(240, 0.22, 'triangle', 0.09, this.sfxGain, 68, 0.04);
        break;
      case 'torch':
        this.tone(420, 0.14, 'triangle', 0.075, this.sfxGain, 760);
        this.pluck(880, 0.32, 0.065, this.sfxGain, 0.03);
        break;
      case 'portal':
        this.gong(136, 1.0, 0.09);
        [392, 523, 659, 988].forEach((n, i) => this.pluck(n, 0.45, 0.065, this.sfxGain, i * 0.05));
        break;
      case 'boss':
        this.gong(82, 2.5, 0.18);
        this.tone(110, 1.2, 'sawtooth', 0.07, this.sfxGain, 64, 0.05);
        break;
      case 'trap':
        this.tone(240, 0.09, 'square', 0.055, this.sfxGain, 90);
        break;
      default:
        this.tone(420, 0.05, 'triangle', 0.04, this.sfxGain);
    }
  }

  startLobbyMusic() {
    this.unlock();
    this.stopTheme();
    this.stopAlur1Music();
    this.stopAlur2Music();
    this.stopAlur3Music();
    this.stopAlur4Music();
    this.stopAlur5Music();
    this.lobbyMusicRequested = true;
    this.theme = 'lobby';

    if (!this.ctx || this.lobbyMusic || this.lobbyMusicLoad) return;

    const assetUrl = `${import.meta.env.BASE_URL}audio/lobby-pusanusa.wav`;
    this.lobbyMusicLoad = fetch(assetUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Lobby music failed to load: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => this.ctx.decodeAudioData(arrayBuffer))
      .then((buffer) => {
        this.lobbyMusicLoad = null;
        if (!this.ctx || !this.lobbyMusicRequested) return;

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        // AudioBufferSourceNode loops at the decoded sample boundary, without
        // a JavaScript timer gap between the end and the next iteration.
        source.loop = true;
        source.connect(this.musicGain);
        source.onended = () => {
          if (this.lobbyMusic === source) this.lobbyMusic = null;
        };
        source.start(0);
        this.lobbyMusic = source;
      })
      .catch(() => {
        this.lobbyMusicLoad = null;
        if (this.lobbyMusicRequested) this.startTheme('menu');
      });
  }

  startAlur1Music() {
    this.unlock();
    this.stopTheme();
    this.stopLobbyMusic();
    this.stopAlur2Music();
    this.stopAlur3Music();
    this.stopAlur4Music();
    this.stopAlur5Music();
    this.alur1MusicRequested = true;
    this.theme = 'alur1';

    if (!this.ctx || this.alur1Music || this.alur1MusicLoad) return;

    const assetUrl = `${import.meta.env.BASE_URL}audio/alur1-pusanusa.wav`;
    this.alur1MusicLoad = fetch(assetUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Alur 1 music failed to load: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => this.ctx.decodeAudioData(arrayBuffer))
      .then((buffer) => {
        this.alur1MusicLoad = null;
        if (!this.ctx || !this.alur1MusicRequested) return;

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(this.musicGain);
        source.onended = () => {
          if (this.alur1Music === source) this.alur1Music = null;
        };
        source.start(0);
        this.alur1Music = source;
      })
      .catch(() => {
        this.alur1MusicLoad = null;
        if (this.alur1MusicRequested) this.startTheme('training', false);
      });
  }

  startAlur2Music() {
    this.unlock();
    this.stopTheme();
    this.stopLobbyMusic();
    this.stopAlur1Music();
    this.stopAlur3Music();
    this.stopAlur4Music();
    this.stopAlur5Music();
    this.alur2MusicRequested = true;
    this.theme = 'alur2';

    if (!this.ctx || this.alur2Music || this.alur2MusicLoad) return;

    const assetUrl = `${import.meta.env.BASE_URL}audio/alur2-pusanusa.wav`;
    this.alur2MusicLoad = fetch(assetUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Alur 2 music failed to load: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => this.ctx.decodeAudioData(arrayBuffer))
      .then((buffer) => {
        this.alur2MusicLoad = null;
        if (!this.ctx || !this.alur2MusicRequested) return;

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(this.musicGain);
        source.onended = () => {
          if (this.alur2Music === source) this.alur2Music = null;
        };
        source.start(0);
        this.alur2Music = source;
      })
      .catch(() => {
        this.alur2MusicLoad = null;
        if (this.alur2MusicRequested) this.startTheme('jawa', false);
      });
  }

  startAlur3Music() {
    this.unlock();
    this.stopTheme();
    this.stopLobbyMusic();
    this.stopAlur1Music();
    this.stopAlur2Music();
    this.stopAlur4Music();
    this.stopAlur5Music();
    this.alur3MusicRequested = true;
    this.theme = 'alur3';

    if (!this.ctx || this.alur3Music || this.alur3MusicLoad) return;

    const assetUrl = `${import.meta.env.BASE_URL}audio/alur3-pusanusa.wav`;
    this.alur3MusicLoad = fetch(assetUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Alur 3 music failed to load: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => this.ctx.decodeAudioData(arrayBuffer))
      .then((buffer) => {
        this.alur3MusicLoad = null;
        if (!this.ctx || !this.alur3MusicRequested) return;

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(this.musicGain);
        source.onended = () => {
          if (this.alur3Music === source) this.alur3Music = null;
        };
        source.start(0);
        this.alur3Music = source;
      })
      .catch(() => {
        this.alur3MusicLoad = null;
        if (this.alur3MusicRequested) this.startTheme('bali', false);
      });
  }

  startAlur4Music() {
    this.unlock();
    this.stopTheme();
    this.stopLobbyMusic();
    this.stopAlur1Music();
    this.stopAlur2Music();
    this.stopAlur3Music();
    this.stopAlur5Music();
    this.alur4MusicRequested = true;
    this.theme = 'alur4';

    if (!this.ctx || this.alur4Music || this.alur4MusicLoad) return;

    const assetUrl = `${import.meta.env.BASE_URL}audio/alur4-pusanusa.wav`;
    this.alur4MusicLoad = fetch(assetUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Alur 4 music failed to load: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => this.ctx.decodeAudioData(arrayBuffer))
      .then((buffer) => {
        this.alur4MusicLoad = null;
        if (!this.ctx || !this.alur4MusicRequested) return;

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(this.musicGain);
        source.onended = () => {
          if (this.alur4Music === source) this.alur4Music = null;
        };
        source.start(0);
        this.alur4Music = source;
      })
      .catch(() => {
        this.alur4MusicLoad = null;
        if (this.alur4MusicRequested) this.startTheme('sumatra', false);
      });
  }

  startAlur5Music() {
    this.unlock();
    this.stopTheme();
    this.stopLobbyMusic();
    this.stopAlur1Music();
    this.stopAlur2Music();
    this.stopAlur3Music();
    this.stopAlur4Music();
    this.alur5MusicRequested = true;
    this.theme = 'alur5';

    if (!this.ctx || this.alur5Music || this.alur5MusicLoad) return;

    const assetUrl = `${import.meta.env.BASE_URL}audio/alur5-pusanusa.wav`;
    this.alur5MusicLoad = fetch(assetUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Alur 5 music failed to load: ${response.status}`);
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => this.ctx.decodeAudioData(arrayBuffer))
      .then((buffer) => {
        this.alur5MusicLoad = null;
        if (!this.ctx || !this.alur5MusicRequested) return;

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(this.musicGain);
        source.onended = () => {
          if (this.alur5Music === source) this.alur5Music = null;
        };
        source.start(0);
        this.alur5Music = source;
      })
      .catch(() => {
        this.alur5MusicLoad = null;
        if (this.alur5MusicRequested) this.startTheme('final', false);
      });
  }

  stopLobbyMusic() {
    this.lobbyMusicRequested = false;
    if (!this.lobbyMusic) return;
    try {
      this.lobbyMusic.stop();
      this.lobbyMusic.disconnect();
    } catch {
      // The source may already have ended or been disconnected.
    }
    this.lobbyMusic = null;
  }

  stopAlur1Music() {
    this.alur1MusicRequested = false;
    if (!this.alur1Music) return;
    try {
      this.alur1Music.stop();
      this.alur1Music.disconnect();
    } catch {
      // The source may already have ended or been disconnected.
    }
    this.alur1Music = null;
  }

  stopAlur2Music() {
    this.alur2MusicRequested = false;
    if (!this.alur2Music) return;
    try {
      this.alur2Music.stop();
      this.alur2Music.disconnect();
    } catch {
      // The source may already have ended or been disconnected.
    }
    this.alur2Music = null;
  }

  stopAlur3Music() {
    this.alur3MusicRequested = false;
    if (!this.alur3Music) return;
    try {
      this.alur3Music.stop();
      this.alur3Music.disconnect();
    } catch {
      // The source may already have ended or been disconnected.
    }
    this.alur3Music = null;
  }

  stopAlur4Music() {
    this.alur4MusicRequested = false;
    if (!this.alur4Music) return;
    try {
      this.alur4Music.stop();
      this.alur4Music.disconnect();
    } catch {
      // The source may already have ended or been disconnected.
    }
    this.alur4Music = null;
  }

  stopAlur5Music() {
    this.alur5MusicRequested = false;
    if (!this.alur5Music) return;
    try {
      this.alur5Music.stop();
      this.alur5Music.disconnect();
    } catch {
      // The source may already have ended or been disconnected.
    }
    this.alur5Music = null;
  }

  startTheme(name, useCustomTrack = true) {
    if (name === 'training' && useCustomTrack) {
      this.startAlur1Music();
      return;
    }
    if (name === 'jawa' && useCustomTrack) {
      this.startAlur2Music();
      return;
    }
    if (name === 'bali' && useCustomTrack) {
      this.startAlur3Music();
      return;
    }
    if (name === 'sumatra' && useCustomTrack) {
      this.startAlur4Music();
      return;
    }
    if (name === 'final' && useCustomTrack) {
      this.startAlur5Music();
      return;
    }
    this.unlock();
    this.stopAlur1Music();
    this.stopAlur2Music();
    this.stopAlur3Music();
    this.stopAlur4Music();
    this.stopAlur5Music();
    this.stopLobbyMusic();
    if (this.theme === name && this.timer) return;
    this.stopTheme();
    this.theme = name;

    const themes = {
      menu:     { notes: [262, 294, 330, 392, 440, 392, 330, 294], bass: 131, tempo: 640, cutoff: 300, drum: false },
      training: { notes: [294, 330, 392, 440, 392, 330, 294, 262], bass: 147, tempo: 700, cutoff: 320, drum: true },
      jawa:     { notes: [220, 233, 294, 330, 349, 330, 294, 233], bass: 110, tempo: 720, cutoff: 260, drum: true },
      bali:     { notes: [330, 392, 440, 523, 587, 523, 440, 392], bass: 165, tempo: 520, cutoff: 440, drum: true },
      sumatra:  { notes: [247, 294, 330, 370, 330, 294, 220, 247], bass: 123, tempo: 640, cutoff: 310, drum: true },
      final:    { notes: [196, 233, 294, 349, 392, 349, 294, 233], bass: 98,  tempo: 780, cutoff: 250, drum: true },
      boss:     { notes: [220, 262, 233, 330, 220, 294, 349, 330], bass: 110, tempo: 320, cutoff: 420, drum: true },
      ending:   { notes: [262, 330, 392, 523, 587, 523, 392, 440], bass: 131, tempo: 680, cutoff: 400, drum: false },
    };

    const cfg = themes[name] || themes.menu;
    if (this.ambienceFilter && this.ctx) {
      this.ambienceFilter.frequency.setTargetAtTime(cfg.cutoff, this.ctx.currentTime, 0.4);
    }

    let i = 0;
    const play = () => {
      if (!this.ctx || this.state.settings.muted) return;
      const n = cfg.notes[i % cfg.notes.length];
      this.pluck(n, cfg.tempo / 520, 0.025, this.musicGain);
      if (i % 4 === 0) {
        this.tone(cfg.bass, cfg.tempo / 280, 'sine', 0.03, this.musicGain);
        if (cfg.drum) this.kendang(116, 0.03, this.musicGain);
      }
      if (cfg.drum && i % 4 === 2) {
        this.kendang(164, 0.02, this.musicGain);
      }
      if (i % 8 === 6) {
        this.pluck(n * 1.5, 0.72, 0.015, this.musicGain, cfg.tempo / 1800);
      }
      i += 1;
    };

    play();
    this.timer = window.setInterval(play, cfg.tempo);
  }

  stopTheme() {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}
