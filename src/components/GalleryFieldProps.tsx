import React from 'react';
import type { GalleryFieldObject } from '../utils/partySystem';

interface GalleryFieldObjectProps {
  obj: GalleryFieldObject;
  isNearby: boolean;
}

/**
 * Interactive overworld obstacles styled in authentic TTYD flat-cel paper cutout art:
 * - Cracked Carnival Crates: smashed by Violent J's Hatchet Swing [F]
 * - High Midway Gongs: rung from afar by Shaggy 2 Dope's Faygo Punt [F]
 */
export const GalleryFieldProp: React.FC<GalleryFieldObjectProps> = ({ obj, isNearby }) => {
  if (obj.kind === 'crate') {
    return (
      <div
        data-field-object={obj.id}
        data-field-kind="crate"
        data-activated={obj.activated ? 'true' : 'false'}
        className="pointer-events-none absolute top-[57%] flex flex-col items-center transition-all duration-300"
        style={{
          left: obj.x - 42,
          transform: `translate3d(0, ${Math.round(obj.z + 24)}px, 0)`,
          zIndex: 40 + Math.round(obj.z + 70),
        }}
      >
        {!obj.activated && isNearby && (
          <div className="mb-1 px-2 py-0.5 rounded bg-red-600 text-stone-50 border-2 border-stone-950 font-display font-extrabold text-[10px] whitespace-nowrap shadow">
            Violent J: Hatchet [F]
          </div>
        )}
        {obj.activated ? (
          /* Smashed wooden splinters + glowing golden token */
          <svg
            viewBox="0 0 88 54"
            width="84"
            height="52"
            aria-label={`${obj.label} (Smashed)`}
            className="opacity-85"
          >
            <ellipse cx="44" cy="46" rx="34" ry="5" fill="#09080c" opacity="0.45" />
            <path
              d="M12 42 L30 35 L36 44 L16 48 Z"
              fill="#78350f"
              stroke="#140d14"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M52 38 L74 32 L78 43 L56 47 Z"
              fill="#92400e"
              stroke="#140d14"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M34 40 L54 37 L50 47 L30 46 Z"
              fill="#b45309"
              stroke="#140d14"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <polygon
              points="44,10 48,20 59,20 50,26 53,36 44,30 35,36 38,26 29,20 40,20"
              fill="#fbbf24"
              stroke="#140d14"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          /* Intact heavy Cracked Midway Crate */
          <svg
            viewBox="0 0 88 86"
            width="84"
            height="82"
            aria-label={obj.label}
          >
            <ellipse cx="44" cy="79" rx="33" ry="5.5" fill="#09080c" opacity="0.55" />
            {/* Main wooden box */}
            <rect
              x="14"
              y="18"
              width="60"
              height="58"
              rx="4"
              fill="#9a4e1c"
              stroke="#140d14"
              strokeWidth="3.4"
            />
            {/* Flat-cel shadow right plane */}
            <rect x="52" y="20" width="20" height="54" fill="#7c3a12" />
            {/* Plank seams */}
            <line x1="16" y1="37" x2="72" y2="37" stroke="#140d14" strokeWidth="2.4" />
            <line x1="16" y1="56" x2="72" y2="56" stroke="#140d14" strokeWidth="2.4" />
            {/* Rusted iron corner brackets */}
            <path
              d="M14 18 L74 18 L74 28 L14 28 Z M14 66 L74 66 L74 76 L14 76 Z"
              fill="#52525b"
              stroke="#140d14"
              strokeWidth="3"
            />
            {/* Diagonal wooden brace */}
            <path
              d="M22 26 L66 66 L60 71 L16 31 Z"
              fill="#b45309"
              stroke="#140d14"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Big Jagged Fracture Cracks signaling Hatchet Smash */}
            <path
              d="M44 20 L38 35 L48 45 L41 60 L47 73"
              fill="none"
              stroke="#140d14"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M44 20 L38 35 L48 45 L41 60"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Mini red hatchet stencil icon */}
            <circle cx="44" cy="47" r="9.5" fill="#dc2626" stroke="#140d14" strokeWidth="2.6" />
            <path d="M40 43 L49 51 M46 42 L50 46 L46 49" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
      </div>
    );
  }

  /* High-Mount Carnival Gong Switch — rung from afar by Shaggy's Faygo Punt */
  return (
    <div
      data-field-object={obj.id}
      data-field-kind="switch"
      data-activated={obj.activated ? 'true' : 'false'}
      className="pointer-events-none absolute top-[24%] flex flex-col items-center transition-all duration-300"
      style={{
        left: obj.x - 42,
        zIndex: 32,
      }}
    >
      {!obj.activated && isNearby && (
        <div className="mb-1 px-2 py-0.5 rounded bg-lime-400 text-stone-950 border-2 border-stone-950 font-display font-extrabold text-[10px] whitespace-nowrap shadow">
          Shaggy: Punt Faygo [F]
        </div>
      )}
      <svg
        viewBox="0 0 84 150"
        width="84"
        height="150"
        aria-label={obj.activated ? `${obj.label} (Activated)` : obj.label}
      >
        {/* Tall wrought-iron stanchion post keeping target above melee reach */}
        <rect
          x="37"
          y="58"
          width="10"
          height="84"
          fill="#27272a"
          stroke="#140d14"
          strokeWidth="3.2"
        />
        <rect
          x="22"
          y="134"
          width="40"
          height="11"
          rx="3"
          fill="#3f3f46"
          stroke="#140d14"
          strokeWidth="3"
        />
        {/* Arch frame */}
        <path
          d="M14 62 Q42 2 70 62"
          fill="none"
          stroke="#140d14"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M14 62 Q42 2 70 62"
          fill="none"
          stroke={obj.activated ? '#4ade80' : '#f59e0b'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Target Bullseye Gong */}
        <circle
          cx="42"
          cy="44"
          r="22"
          fill={obj.activated ? '#22c55e' : '#eab308'}
          stroke="#140d14"
          strokeWidth="3.4"
        />
        <circle
          cx="42"
          cy="44"
          r="13.5"
          fill={obj.activated ? '#bbf7d0' : '#fef08a'}
          stroke="#140d14"
          strokeWidth="2.4"
        />
        <circle
          cx="42"
          cy="44"
          r="6"
          fill={obj.activated ? '#15803d' : '#dc2626'}
          stroke="#140d14"
          strokeWidth="2.2"
        />
        {/* Lit sparkle beams when rung */}
        {obj.activated && (
          <g stroke="#4ade80" strokeWidth="3" strokeLinecap="round">
            <line x1="42" y1="6" x2="42" y2="15" />
            <line x1="12" y1="26" x2="19" y2="31" />
            <line x1="72" y1="26" x2="65" y2="31" />
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * Shared crisp flat-cel OPEN/UNCAPPED 2-Liter Faygo Moon Mist bottle SVG.
 * Drawn upright (open mouth at local -Y top) so rotating by `rotationDeg`
 * aligns the spraying open neck directly with `(rotationDeg - 90) deg`.
 */
export const OpenFaygoBottleSvg: React.FC<{ width?: number; height?: number }> = ({
  width = 46,
  height = 58,
}) => (
  <svg
    viewBox="0 0 46 58"
    width={width}
    height={height}
    overflow="visible"
    shapeRendering="geometricPrecision"
    style={{ filter: 'drop-shadow(0 3px 2px rgba(9,9,11,0.52))' }}
  >
    {/* Pressurized foaming Moon Mist jet erupting right out of the OPEN bottle mouth */}
    <g stroke="#140d14" strokeWidth="1.9" strokeLinejoin="round">
      <path
        d="M19 14 C13 6 15 -2 23 -9 C21 -1 25 2 31 -2 C28 5 26 9 27 14 Z"
        fill="#bef264"
      />
      <path
        d="M21 13 C18 7 20 1 24 -4 C23 2 24 7 25 13 Z"
        fill="#ffffff"
        stroke="none"
      />
      <circle cx="15" cy="-1" r="2.6" fill="#fef08a" />
      <circle cx="31" cy="2" r="2.2" fill="#86efac" />
    </g>

    {/* Open uncapped bottle body */}
    <path
      d="M19 14 L27 14 L31 23 C33 27 33 44 31 50 C30 53 26 54 23 54 C20 54 16 53 15 50 C13 44 13 27 15 23 Z"
      fill="#65a30d"
      stroke="#140d14"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    {/* Bright lime liquid highlight inside shoulder */}
    <path d="M16.5 23.5 Q23 25.5 29.5 23.5 L26.6 16.5 L19.4 16.5 Z" fill="#bef264" stroke="none" />
    {/* OPEN dark hollow bottle mouth rim (NO red cap!) */}
    <ellipse cx="23" cy="14" rx="4.6" ry="1.9" fill="#140d14" stroke="#140d14" strokeWidth="1.6" />
    <ellipse cx="23" cy="13.7" rx="3.1" ry="1.1" fill="#ecfccb" stroke="none" />
    {/* Bubbling froth collar spilling over the open rim */}
    <path
      d="M18.6 13.4 C18.2 10.2 21.4 9.2 23 10.8 C24.8 9.2 27.8 10.6 27.4 13.6 Z"
      fill="#fef08a"
      stroke="#140d14"
      strokeWidth="1.6"
    />
    {/* Iconic Red & Yellow Faygo Wrap Label */}
    <path
      d="M14.4 30 Q23 32 31.6 30 L31.4 41.5 Q23 43.2 14.6 41.5 Z"
      fill="#dc2626"
      stroke="#140d14"
      strokeWidth="2.2"
    />
    <path
      d="M14.8 33.8 Q23 35.4 31.2 33.8 L31 38 Q23 39.4 15 38 Z"
      fill="#facc15"
      stroke="none"
    />
    {/* Specular gloss line */}
    <path
      d="M18 25.5 L17.6 29.5 M17.5 43.5 L17.9 49.5"
      fill="none"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

interface HatchetArcVfxProps {
  x: number;
  z: number;
  facing: 'left' | 'right';
}

export const HatchetArcVfx: React.FC<HatchetArcVfxProps> = ({ x, z, facing }) => {
  const dir = facing === 'right' ? 1 : -1;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[55%]"
      style={{
        left: Math.round(x + dir * 48 - 54),
        transform: `translate3d(0, ${Math.round(z + 12)}px, 0) scaleX(${dir})`,
        zIndex: 130,
      }}
    >
      <div className="pm-hatchet-cleave-vfx">
        <svg
          viewBox="0 0 108 108"
          width="108"
          height="108"
          shapeRendering="geometricPrecision"
          style={{ filter: 'drop-shadow(0 4px 0 #140d14)' }}
        >
          {/* Heavy outer crimson cleave swoosh */}
          <path
            d="M12 10 C66 4 98 38 88 92 C68 68 54 42 12 30 Z"
            fill="#ef4444"
            stroke="#140d14"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Inner blazing yellow steel crescent */}
          <path
            d="M22 18 C58 16 80 42 74 74 C58 55 46 36 22 28 Z"
            fill="#fde047"
            stroke="none"
          />
          {/* White hot razor edge */}
          <path
            d="M32 22 C58 22 72 42 68 62 C57 48 48 34 32 27 Z"
            fill="#ffffff"
            stroke="none"
          />
          {/* Comic impact starburst */}
          <polygon
            points="82,70 88,58 92,70 104,72 93,79 97,91 86,83 75,90 79,78 68,72"
            fill="#fef08a"
            stroke="#140d14"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

export interface SprayDropVisual {
  id: number;
  x: number;
  y: number;
  radius: number;
  ageSec: number;
  maxAgeSec: number;
  color: string;
}

interface FaygoProjectileSpriteProps {
  x: number;
  y: number;
  z: number;
  dir: 1 | -1;
  rotationDeg: number;
  sprayDrops: SprayDropVisual[];
}

export const FaygoProjectileSprite: React.FC<FaygoProjectileSpriteProps> = ({
  x,
  y,
  z,
  rotationDeg,
  sprayDrops,
}) => (
  <>
    {/* Live fizzy Moon Mist spray droplets ejected from the spinning open bottle */}
    {sprayDrops.map((drop) => {
      const life = Math.max(0, 1 - drop.ageSec / Math.max(0.05, drop.maxAgeSec));
      const size = Math.max(4, Math.round(drop.radius * 2.4));
      return (
        <div
          key={`spray-${drop.id}`}
          data-testid="faygo-spray-drop"
          aria-hidden="true"
          className="pointer-events-none absolute top-[57%] rounded-full border-[1.8px] border-[#140d14]"
          style={{
            left: Math.round(drop.x - size / 2),
            width: size,
            height: size,
            backgroundColor: drop.color,
            opacity: Number(Math.min(1, life * 1.25).toFixed(2)),
            transform: `translate3d(0, ${Math.round(z + 24 + drop.y)}px, 0) scale(${(0.55 + 0.55 * life).toFixed(2)})`,
            zIndex: 133,
          }}
        />
      );
    })}

    {/* Spinning OPEN 2-liter Faygo bottle following true 2D parabolic arc */}
    <div
      data-testid="faygo-projectile"
      aria-hidden="true"
      className="pointer-events-none absolute top-[57%]"
      style={{
        left: Math.round(x - 23),
        transform: `translate3d(0, ${Math.round(z + 18 + y - 28)}px, 0) rotate(${Math.round(rotationDeg)}deg)`,
        transformOrigin: '50% 50%',
        zIndex: 136,
      }}
    >
      <OpenFaygoBottleSvg width={44} height={56} />
    </div>
  </>
);

export const BootPuntBurstVfx: React.FC<{
  x: number;
  y: number;
  dir?: 1 | -1;
  mode?: 'gallery' | 'stage';
}> = ({ x, y, dir = 1, mode = 'gallery' }) => (
  <div
    data-testid="boot-punt-burst"
    aria-hidden="true"
    className={`pointer-events-none absolute ${mode === 'gallery' ? 'top-[55%]' : ''}`}
    style={{
      left: Math.round(x - 36),
      ...(mode === 'gallery'
        ? { transform: `translate3d(0, ${Math.round(y)}px, 0) scaleX(${dir})` }
        : { top: Math.round(y - 36), transform: `scaleX(${dir})` }),
      zIndex: 138,
    }}
  >
    <div className="pm-boot-punt-burst">
      <svg viewBox="0 0 72 72" width="72" height="72" shapeRendering="geometricPrecision">
        <polygon
          points="36,4 44,22 64,14 52,32 70,42 50,46 56,66 36,54 20,66 24,46 4,42 22,30 12,12 30,22"
          fill="#bef264"
          stroke="#140d14"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <polygon
          points="36,16 42,28 54,26 46,36 56,46 42,44 36,56 30,44 16,46 26,36 18,26 30,28"
          fill="#fef08a"
          stroke="none"
        />
        <text
          x="36"
          y="40"
          textAnchor="middle"
          fontSize="11"
          fontWeight="900"
          fill="#140d14"
        >
          PUNT!
        </text>
      </svg>
    </div>
  </div>
);

export const SodaSplashBurstVfx: React.FC<{
  x: number;
  y: number;
  mode?: 'gallery' | 'stage';
}> = ({ x, y, mode = 'gallery' }) => (
  <div
    data-testid="soda-splash-burst"
    aria-hidden="true"
    className={`pointer-events-none absolute ${mode === 'gallery' ? 'top-[55%]' : ''}`}
    style={{
      left: Math.round(x - 52),
      ...(mode === 'gallery'
        ? { transform: `translate3d(0, ${Math.round(y)}px, 0)` }
        : { top: Math.round(y - 52) }),
      zIndex: 139,
    }}
  >
    <div className="pm-soda-splash-burst">
      <svg viewBox="0 0 104 104" width="104" height="104" shapeRendering="geometricPrecision">
        <path
          d="M52 8 C59 24 74 14 78 28 C94 28 96 48 84 58 C96 72 80 92 64 82 C58 96 42 96 36 82 C20 92 8 74 20 58 C6 46 12 26 28 28 C30 14 45 24 52 8 Z"
          fill="#84cc16"
          stroke="#140d14"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M52 20 C57 32 68 26 71 36 C82 38 82 52 72 58 C80 68 68 80 58 72 C54 82 46 82 42 72 C32 80 22 68 30 58 C20 50 22 36 34 36 C36 26 47 32 52 20 Z"
          fill="#fef08a"
          stroke="none"
        />
        <circle cx="14" cy="18" r="6" fill="#bef264" stroke="#140d14" strokeWidth="2.4" />
        <circle cx="90" cy="20" r="5" fill="#ffffff" stroke="#140d14" strokeWidth="2.2" />
        <circle cx="92" cy="82" r="5.5" fill="#86efac" stroke="#140d14" strokeWidth="2.2" />
        <circle cx="16" cy="84" r="4.5" fill="#fef08a" stroke="#140d14" strokeWidth="2.2" />
      </svg>
    </div>
  </div>
);

export const CrateSplinterVfx: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <div
    data-testid="crate-splinter-vfx"
    aria-hidden="true"
    className="pointer-events-none absolute top-[55%]"
    style={{
      left: Math.round(x - 54),
      transform: `translate3d(0, ${Math.round(z + 8)}px, 0)`,
      zIndex: 139,
    }}
  >
    <div className="pm-splinter-burst">
      <svg viewBox="0 0 108 92" width="108" height="92" shapeRendering="geometricPrecision">
        <polygon points="18,46 34,26 42,34 24,52" fill="#d97706" stroke="#140d14" strokeWidth="2.6" />
        <polygon points="68,24 90,40 82,48 62,32" fill="#b45309" stroke="#140d14" strokeWidth="2.6" />
        <polygon points="48,12 58,10 60,34 50,36" fill="#f59e0b" stroke="#140d14" strokeWidth="2.6" />
        <polygon points="28,66 44,58 48,68 32,76" fill="#92400e" stroke="#140d14" strokeWidth="2.6" />
        <polygon points="64,60 84,68 78,78 60,68" fill="#d97706" stroke="#140d14" strokeWidth="2.6" />
        <polygon
          points="54,28 60,42 74,40 62,50 70,64 54,56 38,64 46,50 34,40 48,42"
          fill="#fde047"
          stroke="#140d14"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
);

