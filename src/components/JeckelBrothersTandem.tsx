import React, { useEffect, useId, useMemo, useRef } from 'react';
import type { PaperRigSpec, RigAnimationState, RigPartId } from '../types/game';
import {
  evaluateTandemFireballs,
  JECKEL_TANDEM_BALL_COUNT,
  JECKEL_TANDEM_VIEWBOX,
} from '../utils/jeckelJuggleMath';
import { PaperDollRig } from './PaperDollRig';

const HIDE_SOLO_FIREBALLS: RigPartId[] = ['backProp'];

interface JeckelBrothersTandemProps {
  jakeRig: PaperRigSpec;
  jackRig: PaperRigSpec;
  width?: number;
  height?: number;
  animation?: RigAnimationState;
  strokeWidthOverride?: number;
  stickerBorderOverride?: number;
  flipDurationMs?: number;
  animationDelayMs?: number;
  className?: string;
}

/**
 * Dual-brother showcase for The Amazing Jeckel Brothers (Jake & Jack).
 * Hides each brother's static solo fireball layer and renders a shared
 * 60fps parabolic passing juggle where 5 authentic TTYD fireballs arc
 * continuously back and forth between Jake's and Jack's flaming hands.
 */
export const JeckelBrothersTandem: React.FC<JeckelBrothersTandemProps> = ({
  jakeRig,
  jackRig,
  width = 212,
  height = 138,
  animation = 'float',
  strokeWidthOverride,
  stickerBorderOverride,
  flipDurationMs = 180,
  animationDelayMs = 0,
  className = '',
}) => {
  const rawUid = useId();
  const uid = `jeckel-tandem-${rawUid.replace(/:/g, '')}`;
  const ballRefs = useRef<(SVGGElement | null)[]>([]);

  const brotherW = Math.round((width * 120) / JECKEL_TANDEM_VIEWBOX.width);
  const brotherH = Math.round((height * 140) / JECKEL_TANDEM_VIEWBOX.height);
  const brotherTopPx = Math.round((height * 34) / JECKEL_TANDEM_VIEWBOX.height);
  const jackLeftPx = Math.round((width * 128) / JECKEL_TANDEM_VIEWBOX.width);

  const initialPoses = useMemo(() => evaluateTandemFireballs(0), []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyPoses = (elapsedMs: number) => {
      const poses = evaluateTandemFireballs(elapsedMs);
      for (let i = 0; i < poses.length; i++) {
        const el = ballRefs.current[i];
        if (!el) continue;
        const p = poses[i];
        el.setAttribute(
          'transform',
          `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angleDeg.toFixed(1)}) scale(${p.scaleX.toFixed(3)} ${p.scaleY.toFixed(3)})`
        );
        el.setAttribute('data-ball-x', p.x.toFixed(1));
        el.setAttribute('data-ball-y', p.y.toFixed(1));
      }
    };

    if (prefersReducedMotion) {
      applyPoses(360);
      return;
    }

    let rafId = 0;
    const startMs = performance.now();

    const tick = (now: number) => {
      applyPoses(now - startMs);
      rafId = window.requestAnimationFrame(tick);
    };

    applyPoses(0);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const stickerRadius = Math.max(0.8, (stickerBorderOverride ?? 3.0) * 0.65);

  return (
    <div
      className={`relative inline-block overflow-visible select-none ${className}`}
      style={{ width, height }}
      data-testid="jeckel-brothers-tandem"
    >
      {/* Left Brother: Jake Jeckel (smiling red-haired candle juggler) */}
      <div
        className="absolute left-0"
        style={{ top: brotherTopPx, width: brotherW, height: brotherH }}
      >
        <PaperDollRig
          rig={jakeRig}
          animation={animation}
          width={brotherW}
          height={brotherH}
          animationDelayMs={animationDelayMs}
          strokeWidthOverride={strokeWidthOverride}
          stickerBorderOverride={stickerBorderOverride}
          flipDurationMs={flipDurationMs}
          hidePartIds={HIDE_SOLO_FIREBALLS}
        />
      </div>

      {/* Right Brother: Jack Jeckel (snarling yellow-haired candle juggler) */}
      <div
        className="absolute"
        style={{ left: jackLeftPx, top: brotherTopPx, width: brotherW, height: brotherH }}
      >
        <PaperDollRig
          rig={jackRig}
          animation={animation}
          width={brotherW}
          height={brotherH}
          animationDelayMs={animationDelayMs + 550}
          strokeWidthOverride={strokeWidthOverride}
          stickerBorderOverride={stickerBorderOverride}
          flipDurationMs={flipDurationMs}
          hidePartIds={HIDE_SOLO_FIREBALLS}
        />
      </div>

      {/* Shared Overhead & Cross-Brother Parabolic Fireball Juggling Layer */}
      <svg
        viewBox={`0 0 ${JECKEL_TANDEM_VIEWBOX.width} ${JECKEL_TANDEM_VIEWBOX.height}`}
        width="100%"
        height="100%"
        overflow="visible"
        shapeRendering="geometricPrecision"
        style={{ filter: 'drop-shadow(0 0 5px rgba(249,115,22,0.65))' }}
        className="absolute inset-0 pointer-events-none z-20"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-yellow`} cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#fffde0" />
            <stop offset="48%" stopColor="#fff200" />
            <stop offset="100%" stopColor="#e59a00" />
          </radialGradient>
          <radialGradient id={`${uid}-red`} cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ff734a" />
            <stop offset="50%" stopColor="#ed1c24" />
            <stop offset="100%" stopColor="#940912" />
          </radialGradient>
          <filter id={`${uid}-halo`} x="-35%" y="-35%" width="170%" height="170%">
            <feMorphology
              in="SourceAlpha"
              result="DILATED"
              operator="dilate"
              radius={stickerRadius}
            />
            <feFlood floodColor="#fafaf9" floodOpacity="0.96" result="WHITE_HALO" />
            <feComposite in="WHITE_HALO" in2="DILATED" operator="in" result="OUTLINE" />
            <feDropShadow
              in="OUTLINE"
              dx="0"
              dy="0"
              stdDeviation="3.4"
              floodColor="#f97316"
              floodOpacity="0.62"
              result="GLOW_OUTLINE"
            />
            <feMerge>
              <feMergeNode in="GLOW_OUTLINE" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g>
          {Array.from({ length: JECKEL_TANDEM_BALL_COUNT }).map((_, i) => {
            const init = initialPoses[i];
            const isJakeBall = init.variant === 'jake';
            const outerFill = isJakeBall ? `url(#${uid}-red)` : `url(#${uid}-yellow)`;
            const coreFill = isJakeBall ? `url(#${uid}-yellow)` : `url(#${uid}-red)`;

            return (
              <g
                key={i}
                ref={(el) => {
                  ballRefs.current[i] = el;
                }}
                data-testid="jeckel-tandem-fireball"
                data-ball-variant={init.variant}
                data-ball-x={init.x.toFixed(1)}
                data-ball-y={init.y.toFixed(1)}
                transform={`translate(${init.x.toFixed(2)} ${init.y.toFixed(2)}) rotate(${init.angleDeg.toFixed(1)}) scale(${init.scaleX.toFixed(3)} ${init.scaleY.toFixed(3)})`}
              >
                {/* Authentic Jeckel Comet Flame Tail trailing opposite velocity (-x) */}
                <path
                  d="M 6.9,0 C 6.9,4.1 3.7,6.9 -0.5,6.8 C -4.6,6.6 -7.4,3.9 -11.3,4.6 C -10.0,2.7 -13.2,1.3 -16.8,0.2 C -12.5,-1.2 -9.6,-3.1 -12.0,-4.9 C -7.8,-3.7 -4.9,-6.6 -0.5,-6.8 C 3.7,-6.9 6.9,-4.1 6.9,0 Z"
                  fill={outerFill}
                  stroke="#140a1d"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                />
                {/* Inner Blazing Fireball Core */}
                <path
                  d="M 4.7,0 C 4.7,2.7 2.6,4.7 -0.2,4.6 C -2.9,4.5 -5.1,2.7 -7.9,2.0 C -6.6,0.9 -8.3,-0.7 -10.4,-0.9 C -7.3,-1.9 -5.2,-4.4 -0.2,-4.6 C 2.6,-4.7 4.7,-2.7 4.7,0 Z"
                  fill={coreFill}
                  stroke="none"
                />
                {/* Crisp TTYD Gloss Specular Dot */}
                <circle cx="1.4" cy="-1.6" r="1.45" fill="#ffffff" opacity="0.88" />
                {/* Trailing Spark Ember */}
                <path
                  d="M -12.4,-4.2 L -11.4,-2.9 L -12.9,-2.0 L -14.1,-3.2 Z"
                  fill={outerFill}
                  stroke="#140a1d"
                  strokeWidth="0.8"
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
