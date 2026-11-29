import React from 'react';
import { CARNIVAL_ASSETS } from '../data/carnivalAssetManifest';

export type StageBackdropVariant = 'gallery' | 'battle' | 'title';
export type StageSpotlightSide = 'left' | 'right' | 'center';

export interface CarnivalStageBackdropProps {
  variant: StageBackdropVariant;
  spotlightSide?: StageSpotlightSide;
  glitchPulseKey?: number;
  className?: string;
}

const HANGING_GALLERY_CARDS = [
  { x: '6%', src: CARNIVAL_ASSETS.cards.joker, rot: -11, delay: '0s' },
  { x: '18%', src: CARNIVAL_ASSETS.cards.backRed1, rot: 7, delay: '-0.8s' },
  { x: '31%', src: CARNIVAL_ASSETS.cards.spadesA, rot: -6, delay: '-1.5s' },
  { x: '45%', src: CARNIVAL_ASSETS.cards.joker, rot: 9, delay: '-0.4s' },
  { x: '59%', src: CARNIVAL_ASSETS.cards.backRed5, rot: -8, delay: '-1.2s' },
  { x: '73%', src: CARNIVAL_ASSETS.cards.heartsA, rot: 6, delay: '-1.9s' },
  { x: '86%', src: CARNIVAL_ASSETS.cards.joker, rot: -10, delay: '-0.6s' },
  { x: '95%', src: CARNIVAL_ASSETS.cards.spadesK, rot: 8, delay: '-1.4s' },
];

const SMOKE_WISPS = [
  { src: CARNIVAL_ASSETS.vfx.blackSmoke00, left: '4%', bottom: '8%', size: 220, duration: '26s', delay: '0s' },
  { src: CARNIVAL_ASSETS.vfx.blackSmoke02, left: '28%', bottom: '12%', size: 260, duration: '31s', delay: '-7s' },
  { src: CARNIVAL_ASSETS.vfx.blackSmoke04, left: '56%', bottom: '6%', size: 240, duration: '28s', delay: '-13s' },
  { src: CARNIVAL_ASSETS.vfx.blackSmoke05, left: '78%', bottom: '10%', size: 250, duration: '34s', delay: '-4s' },
];

export const CarnivalStageBackdrop: React.FC<CarnivalStageBackdropProps> = ({
  variant,
  spotlightSide = 'center',
  glitchPulseKey = 0,
  className = '',
}) => {
  const spotlightLeft =
    spotlightSide === 'left' ? '14%' : spotlightSide === 'right' ? '56%' : '35%';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      data-backdrop-variant={variant}
    >
      {/* Layer 1: Deep Moonlit Sky & Starfield */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.nightSky})` }}
      />
      <div
        className="absolute inset-0 bg-repeat-x bg-top opacity-55"
        style={{
          backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.nightStars})`,
          backgroundSize: 'auto 65%',
        }}
      />

      {/* Layer 2: Variant-Specific Gothic Carnival Architecture */}
      {variant === 'gallery' && (
        <>
          {/* Cemetery moon horizon along upper gallery vista */}
          <div
            className="absolute inset-x-0 top-0 h-[56%] bg-repeat-x bg-bottom opacity-35 mix-blend-screen"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.cemeteryMoonHorizon})`,
              backgroundSize: '960px 100%',
            }}
          />
          {/* Deep carnival tent stripes layered over Gothic Library colonnades */}
          <div
            className="absolute inset-x-0 top-0 h-[56%] opacity-55"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(24,11,42,0.88) 0px, rgba(24,11,42,0.88) 68px, rgba(48,14,34,0.84) 68px, rgba(48,14,34,0.84) 136px)',
            }}
          />
          <div
            className="absolute inset-x-0 top-6 h-[50%] bg-repeat-x bg-bottom opacity-45"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.gothicLibrary})`,
              backgroundSize: '640px 100%',
            }}
          />
          <div
            className="absolute inset-x-0 top-[36%] h-[20%] bg-repeat-x bg-bottom opacity-40"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.dungeonTorchWall})`,
              backgroundSize: '420px 100%',
            }}
          />
          {/* Hanging Dark Carnival Playing-Card Pennants */}
          <div className="absolute inset-x-0 top-9 h-28">
            {HANGING_GALLERY_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="pm-card-pennant absolute top-0 flex flex-col items-center"
                style={{
                  left: card.x,
                  animationDelay: card.delay,
                }}
              >
                <div className="w-[2px] h-5 bg-amber-400/60" />
                <img
                  src={card.src}
                  alt=""
                  draggable={false}
                  className="w-10 h-14 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.75)] opacity-85"
                  style={{ transform: `rotate(${card.rot}deg)` }}
                />
              </div>
            ))}
          </div>
          {/* Scalloped Velvet Valance + Warm Marquee Bulbs */}
          <div
            className="absolute inset-x-0 top-0 h-14 opacity-95"
            style={{
              backgroundImage:
                'radial-gradient(circle at 34px 0, #7f1d1d 26px, #09090b 29px, transparent 30px)',
              backgroundSize: '68px 56px',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-1 bg-amber-400/40" />
          {/* Architectural Dark Wainscoting */}
          <div className="absolute inset-x-0 top-[50%] h-[6%] bg-gradient-to-b from-[#170e26]/85 to-[#0b0614] border-t-2 border-amber-500/30 border-b-[6px] border-stone-950" />
        </>
      )}

      {variant === 'battle' && (
        <>
          {/* Moonlit graveyard horizon behind stage cyclorama */}
          <div
            className="absolute inset-x-0 top-0 bottom-14 bg-cover bg-center opacity-40"
            style={{ backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.cemeteryMoonHorizon})` }}
          />
          {/* Carnival clockwork gears backstage silhouette */}
          <div
            className="absolute inset-x-0 top-4 h-[68%] bg-repeat-x bg-center opacity-30 mix-blend-lighten"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.dungeonGearsSilhouette})`,
              backgroundSize: 'auto 100%',
            }}
          />
          {/* Torchlit stone proscenium wall */}
          <div
            className="absolute inset-x-0 top-0 bottom-14 bg-repeat-x bg-bottom opacity-35"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.dungeonTorchWall})`,
              backgroundSize: '460px 100%',
            }}
          />
          {/* Deep theatrical vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 35%, rgba(45,20,59,0.28) 0%, rgba(16,8,28,0.68) 65%, rgba(7,4,12,0.92) 100%)',
            }}
          />
          {/* Overhead Dynamic Spotlight Cone */}
          <div
            className="absolute top-0 w-[390px] h-[86%] transition-all duration-300"
            style={{
              left: spotlightLeft,
              clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
              background:
                'linear-gradient(180deg, rgba(253, 224, 71, 0.3) 0%, rgba(251, 191, 36, 0.09) 62%, transparent 100%)',
            }}
          />
          {/* Scalloped Proscenium Valance */}
          <div
            className="absolute inset-x-0 top-0 h-11 z-10 opacity-95"
            style={{
              backgroundImage:
                'radial-gradient(circle at 28px 0, #7f1d1d 21px, #09090b 24px, transparent 25px)',
              backgroundSize: '56px 44px',
            }}
          />
        </>
      )}

      {variant === 'title' && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-bottom opacity-55"
            style={{ backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.cemeteryMoonHorizon})` }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[55%] bg-repeat-x bg-bottom opacity-45"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.nightTreeline})`,
              backgroundSize: 'auto 100%',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[45%] bg-repeat-x bg-bottom opacity-35"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.backdrops.nightFog})`,
              backgroundSize: 'auto 100%',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 42%, rgba(26,14,43,0.42) 0%, rgba(11,6,20,0.82) 72%, rgba(7,4,12,0.94) 100%)',
            }}
          />
        </>
      )}

      {/* Layer 3: Drifting Carnival Smoke / Fog Wisps (GPU-composited transform) */}
      <div className="absolute inset-0 overflow-hidden opacity-35">
        {SMOKE_WISPS.map((wisp, idx) => (
          <img
            key={idx}
            src={wisp.src}
            alt=""
            draggable={false}
            className="pm-smoke-drift absolute object-contain opacity-30 mix-blend-screen"
            style={{
              left: wisp.left,
              bottom: wisp.bottom,
              width: wisp.size,
              height: wisp.size,
              animationDuration: wisp.duration,
              animationDelay: wisp.delay,
              filter: 'hue-rotate(250deg) brightness(0.65)',
            }}
          />
        ))}
      </div>

      {/* Layer 4: Subtle Handcrafted Paper-Theatre Dither & Print Grain */}
      <div
        className="absolute inset-0 opacity-[0.09] mix-blend-overlay"
        style={{
          backgroundImage: `url(${CARNIVAL_ASSETS.overlays.dither1})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-soft-light"
        style={{
          backgroundImage: `url(${CARNIVAL_ASSETS.overlays.texture1})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      {/* Layer 5: Single Brief WCAG-Safe Glitch Pulse Overlay on Combat Hurt / Spirit Flash */}
      {glitchPulseKey > 0 && (
        <div
          key={glitchPulseKey}
          className="pm-glitch-pulse absolute inset-0 mix-blend-screen"
          style={{
            backgroundImage: `url(${CARNIVAL_ASSETS.overlays.pattern26})`,
            backgroundRepeat: 'repeat',
            backgroundSize: '192px 192px',
          }}
        />
      )}
    </div>
  );
};
