import React, { useState } from 'react';
import {
  Check,
  FlipHorizontal2,
  MessageSquare,
  RotateCcw,
  Sliders,
  Sparkles,
} from 'lucide-react';
import {
  CARNIVAL_STYLE_OPTIONS,
  type StylizedCardOption,
} from '../assets/rigs/carnivalStyleOptions';
import type {
  PaperRigSpec,
  RigAnimationState,
  RigVisualOverrides,
} from '../types/game';
import { PaperDollRig } from './PaperDollRig';

type BackdropMode = 'dark' | 'grid' | 'paper';
type PickerAnimMode = 'recommended' | RigAnimationState;

interface CarnivalStylePickerProps {
  currentCocRig: PaperRigSpec;
  isCocEdited: boolean;
  visualOverrides: RigVisualOverrides;
  onApplyOption: (option: StylizedCardOption) => void;
  onInspectOption: (option: StylizedCardOption) => void;
  onResetToOriginal: () => void;
}

const SYNC_ANIMATIONS: Array<{ value: PickerAnimMode; label: string }> = [
  { value: 'recommended', label: 'Signature' },
  { value: 'float', label: 'Float' },
  { value: 'idle', label: 'Idle' },
  { value: 'talk', label: 'Talk' },
  { value: 'walk', label: 'Walk' },
  { value: 'attack', label: 'Attack' },
  { value: 'celebrate', label: 'Celebrate' },
];

export const CarnivalStylePicker: React.FC<CarnivalStylePickerProps> = ({
  currentCocRig,
  isCocEdited,
  visualOverrides,
  onApplyOption,
  onInspectOption,
  onResetToOriginal,
}) => {
  const [animMode, setAnimMode] = useState<PickerAnimMode>('recommended');
  const [talking, setTalking] = useState(false);
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [backdrop, setBackdrop] = useState<BackdropMode>('dark');

  const stageBackdropStyle: React.CSSProperties =
    backdrop === 'paper'
      ? { backgroundColor: '#f5f0e6' }
      : backdrop === 'grid'
        ? {
            backgroundColor: '#120c1f',
            backgroundImage:
              'linear-gradient(45deg, #1b132e 25%, transparent 25%), linear-gradient(-45deg, #1b132e 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1b132e 75%), linear-gradient(-45deg, transparent 75%, #1b132e 75%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
          }
        : {
            background:
              'radial-gradient(circle at 50% 44%, #25173e 0%, #0e0919 78%)',
          };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#0d0818] overflow-hidden">
      {/* Synchronized Comparison Toolbar */}
      <div className="px-5 py-2.5 bg-[#150e24] border-b border-stone-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Card #1 · Carnival of Carnage — 5 TTYD Style Directions</span>
          </span>
          <span className="text-[11px] text-stone-400 hidden xl:inline">
            · Click any option to test live on Pedestal #1
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Synchronized Animation Picker */}
          <div className="inline-flex rounded-md bg-[#0e0918] border border-stone-800 p-0.5 text-[11px]">
            {SYNC_ANIMATIONS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  setAnimMode(item.value);
                  if (item.value === 'talk') setTalking(true);
                }}
                className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                  animMode === item.value
                    ? 'bg-amber-400 text-stone-950'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setTalking((t) => !t)}
            className={`px-2.5 py-1 rounded-md border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
              talking
                ? 'bg-amber-400 text-stone-950 border-amber-300'
                : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-stone-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Talk Face</span>
          </button>

          <button
            type="button"
            onClick={() => setFacing((f) => (f === 'right' ? 'left' : 'right'))}
            className="px-2.5 py-1 rounded-md bg-stone-900 hover:bg-stone-800 border border-stone-700 text-[11px] font-bold text-stone-200 flex items-center gap-1 cursor-pointer"
          >
            <FlipHorizontal2 className="w-3.5 h-3.5" />
            <span>{facing === 'right' ? 'Right' : 'Left'}</span>
          </button>

          <div className="inline-flex rounded-md bg-[#0e0918] border border-stone-800 p-0.5 text-[11px]">
            {(['dark', 'grid', 'paper'] as BackdropMode[]).map((bg) => (
              <button
                key={bg}
                type="button"
                onClick={() => setBackdrop(bg)}
                className={`px-2 py-0.5 rounded font-bold capitalize cursor-pointer ${
                  backdrop === bg
                    ? 'bg-stone-200 text-stone-950'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>

          {isCocEdited && (
            <button
              type="button"
              onClick={onResetToOriginal}
              className="px-2.5 py-1 rounded-md bg-rose-950/80 hover:bg-rose-900 border border-rose-700/70 text-[11px] font-bold text-rose-200 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Raw Vector</span>
            </button>
          )}
        </div>
      </div>

      {/* 5-Option Side-by-Side Showcase Grid */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 lg:p-5">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 max-w-[1680px] mx-auto"
          data-testid="coc-style-options-grid"
        >
          {CARNIVAL_STYLE_OPTIONS.map((option) => {
            const isApplied = isCocEdited && currentCocRig.label === option.rig.label;
            const effectiveAnim: RigAnimationState =
              animMode === 'recommended' ? option.recommendedAnim : animMode;

            return (
              <article
                key={option.id}
                data-testid={`coc-style-card-${option.optionNumber}`}
                className={`rounded-xl border-2 flex flex-col overflow-hidden transition-colors ${
                  isApplied
                    ? 'bg-[#1b122f] border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.18)]'
                    : 'bg-[#150e24] border-stone-800 hover:border-stone-600'
                }`}
              >
                {/* Card Header */}
                <div className="px-3.5 pt-3 pb-2.5 border-b border-stone-800/80">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono-num text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                      Option {option.optionNumber}
                    </span>
                    {isApplied ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/60 text-[10px] font-extrabold text-emerald-300 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>Applied</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-stone-400 truncate">
                        {option.archetype}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-extrabold text-base text-stone-50 leading-tight">
                    {option.title}
                  </h3>
                  <p className="text-[11px] text-cyan-300/90 mt-0.5 truncate">
                    Ref: {option.styleInspiration}
                  </p>
                </div>

                {/* Live Animated Paper-Doll Preview Stage */}
                <div
                  className="h-[248px] flex items-center justify-center relative overflow-hidden px-3 py-2"
                  style={stageBackdropStyle}
                >
                  <PaperDollRig
                    rig={option.rig}
                    facing={facing}
                    animation={effectiveAnim}
                    talking={talking}
                    width={184}
                    height={214}
                    strokeWidthOverride={option.rig.strokeWidth}
                    stickerBorderOverride={option.rig.stickerBorderWidth}
                    flipDurationMs={visualOverrides.flipDurationMs}
                  />
                </div>

                {/* Highlights + Actions */}
                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3 bg-[#120b1f]">
                  <ul className="space-y-1.5 text-[11.5px] text-stone-300 leading-snug">
                    {option.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-amber-400 font-bold mt-0.5 shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onApplyOption(option)}
                      className={`paper-btn flex-1 py-2 px-2.5 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer ${
                        isApplied
                          ? 'bg-emerald-500 text-stone-950'
                          : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Active in Game</span>
                        </>
                      ) : (
                        <span>Use Style #{option.optionNumber}</span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectOption(option)}
                      aria-label={`Inspect and edit Style ${option.optionNumber}`}
                      title="Open in Live Rig Editor"
                      className="paper-btn px-2.5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
