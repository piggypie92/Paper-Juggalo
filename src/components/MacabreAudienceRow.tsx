import React from 'react';

export type AudienceMood = 'idle' | 'cheer' | 'gasp' | 'hype';

export interface AudienceMoodSpec {
  animClass: string;
  label: string;
  glowColor: string;
}

export const AUDIENCE_MOOD_CONFIG: Record<AudienceMood, AudienceMoodSpec> = Object.freeze({
  idle: {
    animClass: 'pm-audience-idle',
    label: 'The Dark Carnival crowd watches in eerie anticipation',
    glowColor: 'rgba(251, 191, 36, 0.25)',
  },
  cheer: {
    animClass: 'pm-audience-cheer',
    label: 'The Dark Carnival crowd cheers loudly!',
    glowColor: 'rgba(74, 222, 128, 0.42)',
  },
  gasp: {
    animClass: 'pm-audience-gasp',
    label: 'The Dark Carnival crowd gasps in shock!',
    glowColor: 'rgba(244, 63, 94, 0.42)',
  },
  hype: {
    animClass: 'pm-audience-hype',
    label: 'The Dark Carnival crowd erupts for the Joker Spirit!',
    glowColor: 'rgba(192, 132, 252, 0.5)',
  },
});

interface MacabreAudienceRowProps {
  mood: AudienceMood;
  className?: string;
}

const AUDIENCE_SEATS = [
  { id: 'seat-1', archetype: 'jester', delay: '0s', scale: 0.94 },
  { id: 'seat-2', archetype: 'tophat', delay: '-0.35s', scale: 1.02 },
  { id: 'seat-3', archetype: 'hood', delay: '-0.7s', scale: 0.92 },
  { id: 'seat-4', archetype: 'jester', delay: '-0.2s', scale: 1.04 },
  { id: 'seat-5', archetype: 'skull', delay: '-0.55s', scale: 0.96 },
  { id: 'seat-6', archetype: 'tophat', delay: '-0.9s', scale: 1.06 },
  { id: 'seat-7', archetype: 'hood', delay: '-0.15s', scale: 0.94 },
  { id: 'seat-8', archetype: 'jester', delay: '-0.6s', scale: 1.01 },
  { id: 'seat-9', archetype: 'skull', delay: '-0.4s', scale: 0.95 },
  { id: 'seat-10', archetype: 'tophat', delay: '-0.8s', scale: 1.0 },
  { id: 'seat-11', archetype: 'jester', delay: '-0.25s', scale: 0.93 },
] as const;

export const MacabreAudienceRow: React.FC<MacabreAudienceRowProps> = ({
  mood,
  className = '',
}) => {
  const moodSpec = AUDIENCE_MOOD_CONFIG[mood];

  return (
    <div
      aria-hidden="true"
      data-audience-mood={mood}
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-center gap-2 sm:gap-4 px-8 overflow-hidden select-none ${className}`}
      style={{
        height: 54,
        background: `linear-gradient(180deg, transparent 0%, ${moodSpec.glowColor} 58%, rgba(7, 4, 12, 0.92) 100%)`,
      }}
    >
      {AUDIENCE_SEATS.map((seat) => (
        <div
          key={seat.id}
          className={`${moodSpec.animClass} shrink-0`}
          style={{
            animationDelay: seat.delay,
            transformOrigin: '50% 100%',
          }}
        >
          <svg
            width={Math.round(44 * seat.scale)}
            height={Math.round(48 * seat.scale)}
            viewBox="0 0 44 48"
            className="block drop-shadow-[0_-1px_0_rgba(250,246,238,0.45)]"
          >
            {/* Paper-cutout shoulders */}
            <path
              d="M5 48 C6 35 12 31 22 31 C32 31 38 35 39 48 Z"
              fill="#120b1d"
              stroke="#050309"
              strokeWidth="2"
            />
            {seat.archetype === 'jester' && (
              <>
                <path
                  d="M12 20 C7 12 4 8 8 6 C12 4 17 11 22 14 C27 11 32 4 36 6 C40 8 37 12 32 20 Z"
                  fill="#1f1130"
                  stroke="#f59e0b"
                  strokeWidth="1.2"
                />
                <circle cx="8" cy="7" r="2.2" fill="#fbbf24" />
                <circle cx="36" cy="7" r="2.2" fill="#fbbf24" />
                <circle cx="22" cy="23" r="8.5" fill="#170d24" stroke="#050309" strokeWidth="1.8" />
                <circle cx="19" cy="22" r="1.4" fill="#fde047" />
                <circle cx="25" cy="22" r="1.4" fill="#fde047" />
              </>
            )}
            {seat.archetype === 'tophat' && (
              <>
                <rect x="13" y="4" width="18" height="12" rx="1.5" fill="#170d24" stroke="#991b1b" strokeWidth="1.2" />
                <rect x="9" y="15" width="26" height="3" rx="1.2" fill="#170d24" stroke="#fbbf24" strokeWidth="0.9" />
                <circle cx="22" cy="24" r="8" fill="#140b20" stroke="#050309" strokeWidth="1.8" />
                <circle cx="19" cy="23.5" r="1.4" fill="#f87171" />
                <circle cx="25" cy="23.5" r="1.4" fill="#f87171" />
              </>
            )}
            {seat.archetype === 'hood' && (
              <>
                <path
                  d="M11 29 C11 16 15 10 22 10 C29 10 33 16 33 29 Z"
                  fill="#190f28"
                  stroke="#a855f7"
                  strokeWidth="1.1"
                />
                <circle cx="19" cy="22" r="1.5" fill="#4ade80" />
                <circle cx="25" cy="22" r="1.5" fill="#4ade80" />
              </>
            )}
            {seat.archetype === 'skull' && (
              <>
                <circle cx="22" cy="21" r="9" fill="#1b1228" stroke="#faf6ee" strokeOpacity="0.45" strokeWidth="1.2" />
                <ellipse cx="18.5" cy="20.5" rx="2" ry="2.4" fill="#f59e0b" />
                <ellipse cx="25.5" cy="20.5" rx="2" ry="2.4" fill="#f59e0b" />
                <path d="M18 26.5 L26 26.5" stroke="#faf6ee" strokeOpacity="0.6" strokeWidth="1.2" />
              </>
            )}
          </svg>
        </div>
      ))}
    </div>
  );
};
