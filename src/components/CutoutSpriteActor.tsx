import React from 'react';
import type { RigAnimationState } from '../types/game';

export interface CutoutSpriteActorProps {
  src: string;
  label: string;
  facing?: 'left' | 'right';
  anim?: RigAnimationState;
  width?: number;
  height?: number;
  accentColor?: string;
  className?: string;
}

/**
 * Renders a staged CC0 PNG enemy sprite as a Paper-Mario TTYD die-cut cardstock standee
 * with crisp double-rim sticker border (#faf6ee + #18121f) and clean alpha edges.
 */
export const CutoutSpriteActor: React.FC<CutoutSpriteActorProps> = ({
  src,
  label,
  facing = 'left',
  anim = 'idle',
  width = 122,
  height = 142,
  accentColor = '#f59e0b',
  className = '',
}) => {
  const flipScaleX = facing === 'left' ? -1 : 1;

  return (
    <div
      className={`paper-rig-wrapper paper-cardstock-cutout inline-flex items-end justify-center ${className}`}
      style={{
        width,
        height,
        transform: `scaleX(${flipScaleX})`,
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      data-category="enemy"
      data-cutout-actor="true"
      data-animation={anim}
      data-facing={facing}
    >
      <div
        className={`w-full h-full flex items-end justify-center rig-anim-${anim}`}
        style={{ transformOrigin: '50% 100%' }}
      >
        <img
          src={src}
          alt={label}
          draggable={false}
          className="max-w-full max-h-full object-contain select-none"
          style={{
            imageRendering: 'pixelated',
            filter: [
              'drop-shadow(1.5px 0 0 #faf6ee)',
              'drop-shadow(-1.5px 0 0 #faf6ee)',
              'drop-shadow(0 1.5px 0 #faf6ee)',
              'drop-shadow(0 -1.5px 0 #faf6ee)',
              'drop-shadow(0 0 1px #18121f)',
              `drop-shadow(0 5px 4px rgba(9, 9, 11, 0.7))`,
              `drop-shadow(0 0 8px ${accentColor}55)`,
            ].join(' '),
          }}
        />
      </div>
    </div>
  );
};
