export type GameScreen = 'welcome' | 'playing' | 'result';

export type FallingKind = 'flower' | 'akshata' | 'leaf';

export type FlowerVariant = 'marigold' | 'rose' | 'hibiscus';

export interface FallingObject {
  id: number;
  kind: FallingKind;
  variant: FlowerVariant;
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swayAmp: number;
  sparklePhase: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  shape: 'petal' | 'star' | 'circle';
  rotation: number;
  rotationSpeed: number;
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  subText?: string;
  color: string;
  strokeColor: string;
  alpha: number;
  scale: number;
}

export interface GameResult {
  playerName: string;
  score: number;
  flowersCollected: number;
  akshataCollected: number;
  leavesHit: number;
  endReason: 'time' | 'lives';
  isNewHighScore: boolean;
  highScore: number;
  highScoreHolder: string;
}

export interface AudioSettings {
  muted: boolean;
  musicEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
}

export const GAME_CONFIG = {
  DURATION_SECONDS: 60,
  MAX_LIVES: 3,
  FLOWER_POINTS: 10,
  AKSHATA_POINTS: 25,
  LEAF_PENALTY: 10,
  STORAGE_HIGH_SCORE_KEY: 'phool_akshata_high_score',
  STORAGE_CHAMPION_KEY: 'phool_akshata_champion_name',
  STORAGE_PLAYER_NAME_KEY: 'phool_akshata_player_name',
  STORAGE_AUDIO_KEY: 'phool_akshata_audio_settings',
} as const;
