import React, { useId, useMemo } from 'react';
import type { PaperFinishMode, PaperRigSpec, RigAnimationState, RigPartId } from '../types/game';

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
  paperFinish?: PaperFinishMode;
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
  paperFinish = 'auto',
  className = '',
}) => {
  const rawId = useId();
  const filterId = `paper-sticker-${rawId.replace(/:/g, '')}`;

  const strokeWidth = strokeWidthOverride ?? rig.strokeWidth;
  const stickerBorder = stickerBorderOverride ?? rig.stickerBorderWidth;
  const resolvedFinish: 'standard' | 'cardstock' =
    paperFinish === 'auto'
      ? rig.category === 'spirit'
        ? 'cardstock'
        : 'standard'
      : paperFinish;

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
      className={`paper-rig-wrapper ${resolvedFinish === 'cardstock' ? 'paper-cardstock-spirit' : ''} ${className}`}
      style={{
        width,
        height,
        transform: `scaleX(${flipScaleX})`,
        transition: `transform ${flipDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      }}
      data-rig-id={rig.id}
      data-category={rig.category}
      data-paper-finish={resolvedFinish}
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
              {resolvedFinish === 'cardstock' ? (
                <>
                  {/* Double-rim die-cut cardstock sticker halo (#faf6ee + #18121f hairline) */}
                  <feMorphology
                    in="SourceAlpha"
                    result="CARDSTOCK_DILATED"
                    operator="dilate"
                    radius={Math.max(0.8, stickerBorder)}
                  />
                  <feFlood floodColor="#faf6ee" floodOpacity="0.98" result="CARDSTOCK_CREAM" />
                  <feComposite
                    in="CARDSTOCK_CREAM"
                    in2="CARDSTOCK_DILATED"
                    operator="in"
                    result="CARDSTOCK_RIM"
                  />
                  <feMorphology
                    in="CARDSTOCK_DILATED"
                    result="HAIRLINE_DILATED"
                    operator="dilate"
                    radius="0.7"
                  />
                  <feFlood floodColor="#18121f" floodOpacity="0.92" result="HAIRLINE_INK" />
                  <feComposite
                    in="HAIRLINE_INK"
                    in2="HAIRLINE_DILATED"
                    operator="in"
                    result="HAIRLINE_RIM"
                  />
                  <feComposite
                    in="CARDSTOCK_RIM"
                    in2="HAIRLINE_RIM"
                    operator="over"
                    result="DOUBLE_RIM"
                  />
                  <feDropShadow
                    in="DOUBLE_RIM"
                    dx="0"
                    dy={rig.auraColor ? '2.5' : '3.5'}
                    stdDeviation={rig.auraColor ? '4.4' : '1.8'}
                    floodColor={rig.auraColor ?? '#09090b'}
                    floodOpacity={rig.auraColor ? '0.62' : '0.58'}
                    result="RIM_WITH_GLOW"
                  />

                  {/* Subtle paper fiber grain masked strictly to SourceAlpha */}
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.85"
                    numOctaves="2"
                    seed="7"
                    result="PAPER_NOISE"
                  />
                  <feColorMatrix
                    in="PAPER_NOISE"
                    type="matrix"
                    values="0 0 0 0 0.97  0 0 0 0 0.94  0 0 0 0 0.88  0 0 0 0.085 0"
                    result="SOFT_GRAIN"
                  />
                  <feComposite
                    in="SOFT_GRAIN"
                    in2="SourceAlpha"
                    operator="in"
                    result="MASKED_GRAIN"
                  />

                  {/* Top-left stage spotlight beveled sheen masked strictly to SourceAlpha */}
                  <feGaussianBlur
                    in="SourceAlpha"
                    stdDeviation="1.2"
                    result="BEVEL_ALPHA"
                  />
                  <feSpecularLighting
                    in="BEVEL_ALPHA"
                    surfaceScale="1.6"
                    specularConstant="0.24"
                    specularExponent="22"
                    lightingColor="#fff7e6"
                    result="STAGE_SPECULAR"
                  >
                    <feDistantLight azimuth="225" elevation="52" />
                  </feSpecularLighting>
                  <feComposite
                    in="STAGE_SPECULAR"
                    in2="SourceAlpha"
                    operator="in"
                    result="MASKED_SHEEN"
                  />

                  <feMerge>
                    <feMergeNode in="RIM_WITH_GLOW" />
                    <feMergeNode in="SourceGraphic" />
                    <feMergeNode in="MASKED_GRAIN" />
                    <feMergeNode in="MASKED_SHEEN" />
                  </feMerge>
                </>
              ) : (
                <>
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
