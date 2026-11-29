import React, { useId, useMemo } from 'react';
import type { PaperRigSpec, RigAnimationState, RigPartId } from '../types/game';

interface PaperDollRigProps {
  rig: PaperRigSpec;
  facing?: 'left' | 'right';
  animation?: RigAnimationState;
  talking?: boolean;
  width?: number;
  height?: number;
  strokeWidthOverride?: number;
  stickerBorderOverride?: number;
  flipDurationMs?: number;
  animationDelayMs?: number;
  hidePartIds?: RigPartId[];
  className?: string;
}

export const PaperDollRig: React.FC<PaperDollRigProps> = ({
  rig,
  facing = 'right',
  animation = 'idle',
  talking = false,
  width = 112,
  height = 132,
  strokeWidthOverride,
  stickerBorderOverride,
  flipDurationMs = 180,
  animationDelayMs = 0,
  hidePartIds,
  className = '',
}) => {
  const rawId = useId();
  const filterId = `paper-sticker-${rawId.replace(/:/g, '')}`;

  const strokeWidth = strokeWidthOverride ?? rig.strokeWidth;
  const stickerBorder = stickerBorderOverride ?? rig.stickerBorderWidth;

  const sortedParts = useMemo(() => {
    const hiddenSet = hidePartIds && hidePartIds.length > 0 ? new Set(hidePartIds) : null;
    return [...rig.parts]
      .filter((part) => {
        if (hiddenSet && hiddenSet.has(part.id)) return false;
        if (part.id === 'faceTalk') return talking;
        if (part.id === 'faceNeutral') return !talking;
        return true;
      })
      .sort((a, b) => a.zIndex - b.zIndex);
  }, [rig.parts, talking, hidePartIds]);

  const flipScaleX = facing === 'left' ? -1 : 1;

  return (
    <div
      className={`paper-rig-wrapper ${className}`}
      style={{
        width,
        height,
        transform: `scaleX(${flipScaleX})`,
        transition: `transform ${flipDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      }}
      data-rig-id={rig.id}
      data-category={rig.category}
      data-animation={animation}
      data-facing={facing}
    >
      <div
        className={`w-full h-full rig-anim-${animation}`}
        style={{
          transformOrigin: rig.category === 'spirit' ? '50% 50%' : '50% 100%',
          ...(animationDelayMs ? { animationDelay: `${animationDelayMs}ms` } : {}),
        }}
      >
        <svg
          viewBox={rig.viewBox}
          width="100%"
          height="100%"
          overflow="visible"
          role="img"
          aria-label={rig.label}
        >
          <defs>
            <filter id={filterId} x="-28%" y="-28%" width="156%" height="156%">
              <feMorphology
                in="SourceAlpha"
                result="DILATED"
                operator="dilate"
                radius={Math.max(0.5, stickerBorder)}
              />
              <feFlood floodColor="#fafaf9" floodOpacity="0.96" result="WHITE_HALO" />
              <feComposite in="WHITE_HALO" in2="DILATED" operator="in" result="OUTLINE" />
              {rig.auraColor ? (
                <>
                  <feDropShadow
                    in="OUTLINE"
                    dx="0"
                    dy="0"
                    stdDeviation="4.5"
                    floodColor={rig.auraColor}
                    floodOpacity="0.58"
                    result="GLOW_OUTLINE"
                  />
                  <feMerge>
                    <feMergeNode in="GLOW_OUTLINE" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </>
              ) : (
                <>
                  <feDropShadow
                    in="OUTLINE"
                    dx="0"
                    dy="3"
                    stdDeviation="1.2"
                    floodColor="#09090b"
                    floodOpacity="0.55"
                    result="SHADOW_OUTLINE"
                  />
                  <feMerge>
                    <feMergeNode in="SHADOW_OUTLINE" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </>
              )}
            </filter>
          </defs>

          <g
            filter={`url(#${filterId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {sortedParts.map((part) => (
              <g
                key={part.id}
                className={`paper-rig-part rig-part-${part.id}`}
                style={{ transformOrigin: `${part.pivotX}px ${part.pivotY}px` }}
                // Static trusted SVG paths defined in local rig modules
                dangerouslySetInnerHTML={{ __html: part.svgPaths }}
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
};
