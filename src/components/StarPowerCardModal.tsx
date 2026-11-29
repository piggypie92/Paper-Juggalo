import React, { useEffect, useRef, useState } from 'react';
import { X, Sparkles, Layers, Image as ImageIcon } from 'lucide-react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import { useFocusTrap } from '../hooks/useFocusTrap';
import type { JokerCardSpirit, RigVisualOverrides } from '../types/game';
import { JeckelBrothersTandem } from './JeckelBrothersTandem';
import { PaperDollRig } from './PaperDollRig';

interface StarPowerCardModalProps {
  card: JokerCardSpirit;
  rigs: RigRegistryMap;
  visualOverrides: RigVisualOverrides;
  onClose: () => void;
}

export const StarPowerCardModal: React.FC<StarPowerCardModalProps> = ({
  card,
  rigs,
  visualOverrides,
  onClose,
}) => {
  const [showcaseMode, setShowcaseMode] = useState<'rig' | 'artwork'>('rig');
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(modalRef, true);

  useEffect(() => {
    setShowcaseMode('rig');
    setSelectedLayerIndex(0);
  }, [card.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'i') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const targetLabel =
    card.starPower.target === 'all-enemies'
      ? 'All Enemies'
      : card.starPower.target === 'party'
        ? 'Party'
        : 'Single Enemy';

  const artworkLayers = card.artworkAssets?.layers ?? [];
  const activeArtworkUrl =
    artworkLayers[selectedLayerIndex]?.url ?? card.artworkAssets?.fullArtworkUrl ?? null;

  return (
    <div
      ref={modalRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${card.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl paper-card-panel rounded-xl bg-[#161024] text-stone-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Banner */}
        <div
          className="px-6 py-4 flex items-center justify-between border-b-[3px] border-stone-950"
          style={{ backgroundColor: card.accentColor }}
        >
          <div>
            <p className="text-xs font-mono-num text-stone-950/85 font-bold">
              First Deck Card #{card.order} · Released {card.releaseYear}
              {card.discogsMasterId ? ` · Discogs Master #${card.discogsMasterId}` : ''}
            </p>
            <h2 className="font-display font-extrabold text-2xl text-stone-950 tracking-tight">
              {card.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close card inspector"
            className="paper-btn w-9 h-9 rounded-md bg-stone-950 text-stone-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-[232px_1fr] gap-6 items-center">
          {/* Spirit Rig / Original Artwork Showcase */}
          <div className="rounded-lg bg-[#0e0918] border-[2.5px] border-stone-800 p-3.5 flex flex-col items-center justify-between min-h-[248px] relative overflow-hidden">
            <div
              className="absolute inset-x-6 top-0 h-28 opacity-25 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at top, ${card.accentColor}, transparent 70%)`,
              }}
            />

            {/* Segmented Mode Switch when Original Art assets are attached */}
            {card.artworkAssets && (
              <div className="relative z-10 w-full grid grid-cols-2 gap-1 p-1 rounded-md bg-[#191128] border border-stone-800 mb-2">
                <button
                  type="button"
                  onClick={() => setShowcaseMode('rig')}
                  className={`px-2 py-1.5 rounded text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                    showcaseMode === 'rig'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-300 hover:text-stone-100'
                  }`}
                >
                  <Layers className="w-3 h-3 shrink-0" />
                  <span>Paper Rig</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowcaseMode('artwork')}
                  className={`px-2 py-1.5 rounded text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                    showcaseMode === 'artwork'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-300 hover:text-stone-100'
                  }`}
                >
                  <ImageIcon className="w-3 h-3 shrink-0" />
                  <span>Original Art</span>
                </button>
              </div>
            )}

            {showcaseMode === 'artwork' && activeArtworkUrl ? (
              <div className="relative z-10 flex flex-col items-center justify-center w-full flex-1 gap-2">
                <div className="h-[156px] w-full flex items-center justify-center p-1">
                  <img
                    src={activeArtworkUrl}
                    alt={`${card.title} — ${artworkLayers[selectedLayerIndex]?.label ?? 'Original Artwork'}`}
                    className="max-h-full max-w-full object-contain"
                    style={{
                      filter: `drop-shadow(0 0 12px ${card.accentColor}88)`,
                    }}
                  />
                </div>
                {artworkLayers.length > 1 && (
                  <div className="w-full grid grid-cols-2 gap-1">
                    {artworkLayers.map((layer, idx) => (
                      <button
                        key={layer.url}
                        type="button"
                        onClick={() => setSelectedLayerIndex(idx)}
                        className={`px-1.5 py-1 rounded text-[10px] font-bold border transition-colors cursor-pointer truncate ${
                          artworkLayers.length === 3 && idx === 0 ? 'col-span-2' : ''
                        } ${
                          selectedLayerIndex === idx
                            ? 'bg-stone-100 text-stone-950 border-stone-100'
                            : 'bg-[#191128] text-stone-300 border-stone-700 hover:border-stone-500'
                        }`}
                      >
                        {layer.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center gap-1 relative z-10 flex-1 py-1">
                  {card.isDualSpirit &&
                  card.spiritRigIds.includes('spirit-jeckel-jake') &&
                  card.spiritRigIds.includes('spirit-jeckel-jack') &&
                  rigs['spirit-jeckel-jake'] &&
                  rigs['spirit-jeckel-jack'] ? (
                    <JeckelBrothersTandem
                      jakeRig={rigs['spirit-jeckel-jake']}
                      jackRig={rigs['spirit-jeckel-jack']}
                      animation="float"
                      width={196}
                      height={128}
                      strokeWidthOverride={visualOverrides.strokeWidth}
                      stickerBorderOverride={visualOverrides.stickerBorderWidth}
                      flipDurationMs={visualOverrides.flipDurationMs}
                    />
                  ) : (
                    card.spiritRigIds.map((rigId, idx) => {
                      const rig = rigs[rigId];
                      if (!rig) return null;
                      return (
                        <PaperDollRig
                          key={rigId}
                          rig={rig}
                          animation="float"
                          width={card.isDualSpirit ? 92 : 126}
                          height={card.isDualSpirit ? 110 : 148}
                          animationDelayMs={idx * 420}
                          strokeWidthOverride={visualOverrides.strokeWidth}
                          stickerBorderOverride={visualOverrides.stickerBorderWidth}
                          flipDurationMs={visualOverrides.flipDurationMs}
                        />
                      );
                    })
                  )}
                </div>
                <span className="mt-1.5 text-xs text-stone-400 font-medium text-center">
                  {card.isDualSpirit
                    ? 'Dual Spirit Shrine (Jake & Jack)'
                    : 'Star Spirit Manifestation'}
                </span>
              </>
            )}
          </div>

          {/* Lore & Star Spirit Power */}
          <div className="space-y-4">
            <p className="text-sm text-stone-200 leading-relaxed">{card.loreSummary}</p>

            <div>
              <h3 className="text-xs font-bold text-stone-400 tracking-wide mb-2">
                Visual Rig Motifs
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-200">
                {card.visualMotifs.map((motif, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: card.secondaryColor }}
                    />
                    <span>{motif}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-stone-800">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 font-display font-bold text-base text-amber-300">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Star Spirit Power: {card.starPower.name}</span>
                </div>
                <span className="font-mono-num text-xs font-bold text-stone-200 whitespace-nowrap shrink-0">
                  {card.starPower.cpCost} CP · {targetLabel}
                </span>
              </div>
              <p className="text-sm text-stone-300">{card.starPower.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
