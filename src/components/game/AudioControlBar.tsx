import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music, SlidersHorizontal } from 'lucide-react';
import type { AudioSettings } from '../../game/types';

interface AudioControlBarProps {
  settings: AudioSettings;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onChangeMusicVolume: (val: number) => void;
  onChangeSfxVolume: (val: number) => void;
  onButtonClickSfx: () => void;
}

export const AudioControlBar: React.FC<AudioControlBarProps> = ({
  settings,
  onToggleMute,
  onToggleMusic,
  onChangeMusicVolume,
  onChangeSfxVolume,
  onButtonClickSfx,
}) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  return (
    <div className="relative flex items-center gap-1.5" ref={panelRef}>
      {/* Quick Music On/Off toggle (keeps SFX active) */}
      <button
        type="button"
        onClick={() => {
          onButtonClickSfx();
          onToggleMusic();
        }}
        aria-pressed={settings.musicEnabled}
        title={
          settings.musicEnabled
            ? 'Turn off background music (keep sound effects)'
            : 'Turn on background music'
        }
        className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
          settings.musicEnabled && !settings.muted
            ? 'border-[#FACC15]/70 bg-[#53111E]/90 text-[#FEF08A]'
            : 'border-[#B68A35]/45 bg-[#FFFDF8]/90 text-[#6D132B]/70'
        }`}
      >
        <Music className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">
          {settings.musicEnabled ? 'Music On' : 'Music Off'}
        </span>
      </button>

      {/* Master Mute / Unmute */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-pressed={settings.muted}
        aria-label={settings.muted ? 'Unmute all game audio' : 'Mute all game audio'}
        className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
          settings.muted
            ? 'border-rose-300 bg-rose-50 text-rose-700'
            : 'border-[#B68A35]/60 bg-[#FFFDF8]/95 text-[#53111E] hover:bg-[#FFF3DB]'
        }`}
      >
        {settings.muted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#C96518]" />
        )}
        <span className="hidden sm:inline">
          {settings.muted ? 'Muted' : 'Sound'}
        </span>
      </button>

      {/* Volume Mixer Toggle */}
      <button
        type="button"
        onClick={() => {
          onButtonClickSfx();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label="Open audio volume controls"
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#B68A35]/60 bg-[#FFFDF8]/95 text-[#53111E] transition-colors hover:bg-[#FFF3DB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
      >
        <SlidersHorizontal className="h-4 w-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Game Audio Volume Controls"
          className="font-arcade absolute top-11 right-0 z-50 w-64 rounded-2xl border-2 border-[#D49A2A] bg-[#FFFDF8] p-4 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-[#53111E]">
              Audio Controls
            </span>
            <button
              type="button"
              onClick={onToggleMute}
              className="cursor-pointer rounded-full bg-[#FDE68A] px-2.5 py-0.5 text-[11px] font-bold text-[#6D132B] hover:bg-[#FACC15]"
            >
              {settings.muted ? 'Unmute All' : 'Mute All'}
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#53111E]">
                <span>Background Music</span>
                <button
                  type="button"
                  onClick={onToggleMusic}
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    settings.musicEnabled
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {settings.musicEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(settings.musicVolume * 100)}
                onChange={(e) => onChangeMusicVolume(Number(e.target.value) / 100)}
                disabled={!settings.musicEnabled || settings.muted}
                aria-label="Background music volume"
                className="h-2 w-full cursor-pointer accent-[#C96518] disabled:opacity-45"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#53111E]">
                <span>Sound Effects</span>
                <span className="text-[11px] text-[#8A641E]">
                  {Math.round(settings.sfxVolume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(settings.sfxVolume * 100)}
                onChange={(e) => onChangeSfxVolume(Number(e.target.value) / 100)}
                disabled={settings.muted}
                aria-label="Sound effects volume"
                className="h-2 w-full cursor-pointer accent-[#DB2777] disabled:opacity-45"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
