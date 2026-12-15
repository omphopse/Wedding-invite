import type { AudioSettings } from './types';
import { GAME_CONFIG } from './types';

export type SfxName =
  | 'flower'
  | 'akshata'
  | 'obstacle'
  | 'start'
  | 'gameover'
  | 'highscore'
  | 'ui';

const AUDIO_PATHS: Record<'bg' | SfxName, string> = {
  bg: '/audio/game/bg-celebration.wav',
  flower: '/audio/game/sfx-flower.wav',
  akshata: '/audio/game/sfx-akshata.wav',
  obstacle: '/audio/game/sfx-obstacle.wav',
  start: '/audio/game/sfx-start.wav',
  gameover: '/audio/game/sfx-gameover.wav',
  highscore: '/audio/game/sfx-highscore.wav',
  ui: '/audio/game/sfx-ui.wav',
};

const SFX_COOLDOWN_MS: Record<SfxName, number> = {
  flower: 65,
  akshata: 80,
  obstacle: 140,
  start: 300,
  gameover: 300,
  highscore: 400,
  ui: 50,
};

const MAX_CONCURRENT_SFX = 5;

const DEFAULT_SETTINGS: AudioSettings = {
  muted: false,
  musicEnabled: true,
  musicVolume: 0.45,
  sfxVolume: 0.78,
};

export function loadAudioSettings(): AudioSettings {
  try {
    const raw = localStorage.getItem(GAME_CONFIG.STORAGE_AUDIO_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    return {
      muted: Boolean(parsed.muted ?? DEFAULT_SETTINGS.muted),
      musicEnabled: Boolean(parsed.musicEnabled ?? DEFAULT_SETTINGS.musicEnabled),
      musicVolume:
        typeof parsed.musicVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.musicVolume))
          : DEFAULT_SETTINGS.musicVolume,
      sfxVolume:
        typeof parsed.sfxVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.sfxVolume))
          : DEFAULT_SETTINGS.sfxVolume,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveAudioSettings(settings: AudioSettings): void {
  try {
    localStorage.setItem(GAME_CONFIG.STORAGE_AUDIO_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors on private browsing modes
  }
}

export class WeddingGameAudioEngine {
  private ctx: AudioContext | null = null;
  private masterCompressor: DynamicsCompressorNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
  private bgSource: AudioBufferSourceNode | null = null;
  private bgPlaying = false;
  private activeSfxCount = 0;
  private lastPlayedAt = new Map<SfxName, number>();
  private settings: AudioSettings;
  private unlocked = false;

  constructor(initialSettings?: AudioSettings) {
    this.settings = initialSettings ? { ...initialSettings } : loadAudioSettings();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.16;
      compressor.connect(ctx.destination);

      const musicGain = ctx.createGain();
      musicGain.connect(compressor);

      const sfxGain = ctx.createGain();
      sfxGain.connect(compressor);

      this.ctx = ctx;
      this.masterCompressor = compressor;
      this.musicGain = musicGain;
      this.sfxGain = sfxGain;
      this.syncGains();
    }
    return this.ctx;
  }

  private syncGains(): void {
    if (!this.ctx || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const targetMusic =
      this.settings.muted || !this.settings.musicEnabled
        ? 0
        : this.settings.musicVolume;
    const targetSfx = this.settings.muted ? 0 : this.settings.sfxVolume;

    this.musicGain.gain.setTargetAtTime(targetMusic, now, 0.03);
    this.sfxGain.gain.setTargetAtTime(targetSfx, now, 0.02);
  }

  public async unlockAndPreload(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume failure if not yet inside gesture
      }
    }
    this.unlocked = true;

    // Preload essential SFX & background track in parallel
    const keys: Array<'bg' | SfxName> = [
      'start',
      'flower',
      'akshata',
      'obstacle',
      'bg',
      'gameover',
      'highscore',
      'ui',
    ];
    await Promise.all(keys.map((k) => this.loadBuffer(k)));
  }

  private async loadBuffer(key: 'bg' | SfxName): Promise<AudioBuffer | null> {
    const existing = this.buffers.get(key);
    if (existing) return existing;

    const pending = this.loadingPromises.get(key);
    if (pending) return pending;

    const ctx = this.ensureContext();
    if (!ctx) return null;

    const promise = (async () => {
      try {
        const res = await fetch(AUDIO_PATHS[key]);
        if (!res.ok) return null;
        const arrayBuf = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf);
        this.buffers.set(key, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.loadingPromises.delete(key);
      }
    })();

    this.loadingPromises.set(key, promise);
    return promise;
  }

  public async startMusic(): Promise<void> {
    if (!this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain) return;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }

    if (this.bgPlaying) {
      this.syncGains();
      return;
    }

    const buffer = await this.loadBuffer('bg');
    if (!buffer || !this.ctx || !this.musicGain) return;
    if (this.bgPlaying) return;

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(this.musicGain);
    source.start(0);

    this.bgSource = source;
    this.bgPlaying = true;
    this.syncGains();
  }

  public stopMusic(): void {
    if (this.bgSource) {
      try {
        this.bgSource.stop();
        this.bgSource.disconnect();
      } catch {
        // Ignore already-stopped source
      }
      this.bgSource = null;
    }
    this.bgPlaying = false;
  }

  public async playSfx(name: SfxName): Promise<void> {
    if (this.settings.muted || this.settings.sfxVolume <= 0.01) return;

    const nowMs = performance.now();
    const lastMs = this.lastPlayedAt.get(name) ?? 0;
    if (nowMs - lastMs < SFX_COOLDOWN_MS[name]) {
      return;
    }
    if (this.activeSfxCount >= MAX_CONCURRENT_SFX) {
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    this.unlocked = true;

    const buffer = await this.loadBuffer(name);
    if (!buffer || !this.ctx || !this.sfxGain) return;

    this.lastPlayedAt.set(name, performance.now());
    this.activeSfxCount += 1;

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    // Slight natural pitch variation for repeated flower catches
    if (name === 'flower') {
      source.playbackRate.value = 0.96 + Math.random() * 0.09;
    } else if (name === 'akshata') {
      source.playbackRate.value = 0.98 + Math.random() * 0.05;
    }

    source.connect(this.sfxGain);
    source.onended = () => {
      this.activeSfxCount = Math.max(0, this.activeSfxCount - 1);
      try {
        source.disconnect();
      } catch {
        // Ignore
      }
    };
    source.start(0);
  }

  public updateSettings(next: Partial<AudioSettings>): AudioSettings {
    this.settings = { ...this.settings, ...next };
    saveAudioSettings(this.settings);
    this.syncGains();

    if (this.settings.musicEnabled && !this.settings.muted && this.unlocked && !this.bgPlaying) {
      // If music was toggled back on while in active game, startMusic handles it from caller
    }
    return { ...this.settings };
  }

  public getSettings(): AudioSettings {
    return { ...this.settings };
  }

  public dispose(): void {
    this.stopMusic();
    if (this.masterCompressor) {
      try {
        this.masterCompressor.disconnect();
      } catch {
        // Ignore
      }
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterCompressor = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.buffers.clear();
    this.loadingPromises.clear();
    this.unlocked = false;
  }
}
