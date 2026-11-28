import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import type { DialogueEntry, RigVisualOverrides } from '../types/game';
import { getPlainDialogueLength, parseDialogueText } from '../utils/dialogueParser';
import { soundEngine } from '../utils/soundEngine';
import { PaperDollRig } from './PaperDollRig';

interface DialogueBoxProps {
  entry: DialogueEntry;
  rigs: RigRegistryMap;
  visualOverrides: RigVisualOverrides;
  onClose: () => void;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  entry,
  rigs,
  visualOverrides,
  onClose,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [revealedChars, setRevealedChars] = useState(0);

  const activeLine = entry.lines[lineIndex] ?? entry.lines[0];

  const segments = useMemo(
    () => parseDialogueText(activeLine?.text ?? ''),
    [activeLine?.text]
  );

  const totalChars = useMemo(() => getPlainDialogueLength(segments), [segments]);
  const isTyping = revealedChars < totalChars;
  const isLastLine = lineIndex >= entry.lines.length - 1;

  // Reset cursor when entry or line changes
  useEffect(() => {
    setLineIndex(0);
    setRevealedChars(0);
  }, [entry.id]);

  useEffect(() => {
    setRevealedChars(0);
  }, [lineIndex]);

  // Typewriter reveal tick
  useEffect(() => {
    if (!isTyping) return;
    const timer = window.setTimeout(() => {
      setRevealedChars((prev) => {
        const next = Math.min(totalChars, prev + 1);
        if (next % 3 === 1) {
          const pitch =
            activeLine?.speakerRole === 'partner'
              ? 360
              : activeLine?.speakerRole === 'spirit'
                ? 520
                : 440;
          soundEngine.playTextBlip(pitch);
        }
        return next;
      });
    }, 22);
    return () => window.clearTimeout(timer);
  }, [isTyping, revealedChars, totalChars, activeLine?.speakerRole]);

  const handleAdvance = useCallback(() => {
    if (isTyping) {
      setRevealedChars(totalChars);
      return;
    }
    if (!isLastLine) {
      setLineIndex((i) => i + 1);
    } else {
      onClose();
    }
  }, [isTyping, totalChars, isLastLine, onClose]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter' || e.key.toLowerCase() === 'e') {
        e.preventDefault();
        e.stopPropagation();
        handleAdvance();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [handleAdvance, onClose]);

  if (!activeLine) return null;

  const portraitRig = rigs[activeLine.portraitRigId] ?? rigs['partner-violent-j'];
  const badgeColor =
    activeLine.accentColor ||
    (activeLine.speakerRole === 'partner' ? '#9333ea' : '#dc2626');

  // Render visible characters while preserving [wave], [shake], and [color] styling
  let runningCount = 0;
  const renderedContent = segments.map((seg, segIdx) => {
    const segStart = runningCount;
    runningCount += seg.text.length;
    const visibleCount = Math.max(0, Math.min(seg.text.length, revealedChars - segStart));
    if (visibleCount <= 0) return null;

    const visibleSlice = seg.text.slice(0, visibleCount);
    const style = seg.color ? { color: seg.color, fontWeight: 700 } : undefined;

    if (seg.wave || seg.shake) {
      return (
        <span key={segIdx} style={style}>
          {visibleSlice.split('').map((ch, charIdx) => (
            <span
              key={charIdx}
              className={seg.wave ? 'dlg-wave-char' : 'dlg-shake-char'}
              style={{
                animationDelay: `${(segStart + charIdx) * 45}ms`,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </span>
      );
    }

    return (
      <span key={segIdx} style={style}>
        {visibleSlice}
      </span>
    );
  });

  return (
    <div
      className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 pointer-events-auto"
      role="dialog"
      aria-label={`Dialogue with ${activeLine.speaker}`}
    >
      <div className="relative w-full max-w-3xl paper-card-panel rounded-xl bg-[#1d1330] border-[3px] border-amber-400/80 text-stone-100 p-4 md:p-5 shadow-[0_8px_0_#09090b]">
        {/* Speaker Nameplate */}
        <div
          className="absolute -top-5 left-5 px-4 py-1 rounded-md border-[3px] border-stone-950 font-display font-extrabold text-sm md:text-base tracking-wide text-stone-50 shadow-[0_3px_0_#09090b]"
          style={{ backgroundColor: badgeColor }}
        >
          {activeLine.speaker}
        </div>

        {/* Line Progress Counter */}
        <div className="absolute -top-4 right-5 px-2.5 py-0.5 rounded bg-stone-950 text-stone-200 text-xs font-mono-num border-2 border-stone-700">
          {lineIndex + 1} / {entry.lines.length}
        </div>

        <div className="flex items-center gap-4 md:gap-5 pt-1">
          {/* Animated Paper-Doll Portrait */}
          <div className="shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-lg bg-[#110a1e] border-[3px] border-stone-950 flex items-center justify-center overflow-hidden shadow-inner">
            {portraitRig && (
              <PaperDollRig
                rig={portraitRig}
                facing="right"
                animation="talk"
                talking={isTyping}
                width={96}
                height={112}
                strokeWidthOverride={visualOverrides.strokeWidth}
                stickerBorderOverride={visualOverrides.stickerBorderWidth}
                flipDurationMs={visualOverrides.flipDurationMs}
              />
            )}
          </div>

          {/* Speech Text Body */}
          <div className="flex-1 min-h-[84px] flex flex-col justify-between gap-3">
            <p className="text-base md:text-lg leading-relaxed font-semibold text-stone-50 tracking-[0.01em]">
              {renderedContent}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-stone-700/80">
              <span className="text-xs text-stone-300 font-medium">
                Press Space, Enter, or E to continue · Esc to close
              </span>
              <button
                type="button"
                onClick={handleAdvance}
                className="paper-btn px-4 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isTyping ? 'Skip' : isLastLine ? 'Done' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
