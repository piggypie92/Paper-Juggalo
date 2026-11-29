import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Check,
  Copy,
  Crosshair,
  Eye,
  EyeOff,
  Flame,
  FlipHorizontal2,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  MessageSquare,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { PMTTYD_MODEL_MANIFEST } from '../data/pmttydModelReferences';
import { getRigReferencePairing } from '../data/rigReferenceMap';
import type { StylizedCardOption } from '../assets/rigs/carnivalStyleOptions';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import { getRigTurnarounds } from '../assets/rigs/turnaroundRegistry';
import { useFocusTrap } from '../hooks/useFocusTrap';
import type {
  JokerCardSpirit,
  PaperRigSpec,
  RigAnimationState,
  RigPartId,
  RigVisualOverrides,
} from '../types/game';
import { CarnivalStylePicker } from './CarnivalStylePicker';
import { JeckelBrothersTandem } from './JeckelBrothersTandem';
import { PaperDollRig } from './PaperDollRig';
import { TtydModelReferenceBrowser } from './TtydModelReferenceBrowser';

interface SpriteViewerModalProps {
  open: boolean;
  rigs: RigRegistryMap;
  baseRigs: RigRegistryMap;
  editedRigIds: Set<string>;
  cards: JokerCardSpirit[];
  visualOverrides: RigVisualOverrides;
  onUpdateRig: (rigId: string, updatedRig: PaperRigSpec) => void;
  onResetRig: (rigId: string) => void;
  onResetAllRigs: () => void;
  onPlayWithEdits: () => void;
  onClose: () => void;
}

const RIG_SOURCE_FILES: Record<string, string> = {
  'spirit-carnival-of-carnage': 'src/assets/rigs/faithfulVectorRestyler.ts + spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-ringmaster': 'src/assets/rigs/faithfulVectorRestyler.ts + spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-riddle-box': 'src/assets/rigs/faithfulVectorRestyler.ts + spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-great-milenko': 'src/assets/rigs/faithfulVectorRestyler.ts + spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-jeckel-jake': 'src/assets/rigs/faithfulVectorRestyler.ts + spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-jeckel-jack': 'src/assets/rigs/faithfulVectorRestyler.ts + spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-wraith-shangri-la': 'src/assets/rigs/spiritRigs.ts + spiritTurnarounds.ts',
  'spirit-wraith-hells-pit': 'src/assets/rigs/spiritRigs.ts + spiritTurnarounds.ts',
  'protagonist-juggalo': 'src/assets/rigs/partyRigs.ts + partyEnemyTurnarounds.ts',
  'partner-violent-j': 'src/assets/rigs/partyRigs.ts + violentJTurnaround.ts',
  'partner-shaggy-2-dope': 'src/assets/rigs/shaggyRig.ts + shaggyTurnaround.ts',
  'enemy-chicken': 'src/assets/rigs/enemyRigs.ts + partyEnemyTurnarounds.ts',
  'enemy-richie': 'src/assets/rigs/enemyRigs.ts + partyEnemyTurnarounds.ts',
  'enemy-piggie': 'src/assets/rigs/enemyRigs.ts + partyEnemyTurnarounds.ts',
};

const ANIMATION_STATES: RigAnimationState[] = [
  'float',
  'idle',
  'talk',
  'walk',
  'jump',
  'attack',
  'guard',
  'hurt',
  'celebrate',
];

type BackdropMode = 'dark' | 'grid' | 'paper';

export const SpriteViewerModal: React.FC<SpriteViewerModalProps> = ({
  open,
  rigs,
  baseRigs,
  editedRigIds,
  cards,
  visualOverrides,
  onUpdateRig,
  onResetRig,
  onResetAllRigs,
  onPlayWithEdits,
  onClose,
}) => {
  const orderedRigs = useMemo(() => {
    const list = Object.values(rigs);
    const rank = { spirit: 0, party: 1, enemy: 2 };
    return [...list].sort((a, b) => rank[a.category] - rank[b.category]);
  }, [rigs]);

  const [viewerTab, setViewerTab] = useState<'coc-styles' | 'editor' | 'ttyd-refs'>('coc-styles');
  const [selectedRigId, setSelectedRigId] = useState<string>('partner-violent-j');
  const [focusedRefModelId, setFocusedRefModelId] = useState<string | null>(null);
  const [selectedPartId, setSelectedPartId] = useState<RigPartId>('head');
  const [hiddenParts, setHiddenParts] = useState<Record<string, boolean>>({});
  const [animation, setAnimation] = useState<RigAnimationState>('idle');
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [talking, setTalking] = useState(false);
  const [showPivots, setShowPivots] = useState(false);
  const [backdrop, setBackdrop] = useState<BackdropMode>('dark');
  const [zoom, setZoom] = useState<number>(1.4);
  const [stageMode, setStageMode] = useState<'rig' | 'tandem' | 'artwork'>('rig');
  const [turnaroundView, setTurnaroundView] = useState<'front' | 'side' | 'back'>('front');
  const [artLayerIdx, setArtLayerIdx] = useState(0);
  const [copiedState, setCopiedState] = useState<'prompt' | 'json' | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(modalRef, open);

  const activeRig = rigs[selectedRigId] ?? orderedRigs[0];
  const baseRig = baseRigs[activeRig?.id ?? ''] ?? activeRig;
  const activeTurnarounds = activeRig ? getRigTurnarounds(activeRig.id) : null;
  const activeReferencePairing = activeRig ? getRigReferencePairing(activeRig.id) : null;
  const activeReferenceModels = useMemo(() => {
    if (!activeReferencePairing) return [];
    const byId = new Map(PMTTYD_MODEL_MANIFEST.models.map((m) => [m.id, m]));
    return activeReferencePairing.referenceModelIds
      .map((id) => byId.get(id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m));
  }, [activeReferencePairing]);

  const matchedCard = useMemo(
    () => cards.find((c) => c.spiritRigIds.includes(activeRig?.id ?? '')) ?? null,
    [cards, activeRig]
  );

  // Sync default animation & selected part when switching sprites
  useEffect(() => {
    if (!activeRig) return;
    setAnimation(activeRig.category === 'spirit' ? 'float' : 'idle');
    setHiddenParts({});
    setStageMode('rig');
    setTurnaroundView('front');
    setArtLayerIdx(0);
    setTalking(false);
    const preferred =
      activeRig.parts.find((p) => p.id === 'rightArm') ??
      activeRig.parts.find((p) => p.id === 'head') ??
      activeRig.parts[0];
    if (preferred) setSelectedPartId(preferred.id);
  }, [selectedRigId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        ) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open || !activeRig) return null;

  const selectedPart =
    activeRig.parts.find((p) => p.id === selectedPartId) ?? activeRig.parts[0];

  const previewRig: PaperRigSpec = {
    ...activeRig,
    parts: activeRig.parts.filter((p) => !hiddenParts[p.id]),
  };

  const updateActiveRig = (updater: (rig: PaperRigSpec) => PaperRigSpec) => {
    onUpdateRig(activeRig.id, updater(activeRig));
  };

  const updateSelectedPart = (
    updater: (part: PaperRigSpec['parts'][number]) => PaperRigSpec['parts'][number]
  ) => {
    if (!selectedPart) return;
    updateActiveRig((rig) => ({
      ...rig,
      parts: rig.parts.map((part) => (part.id === selectedPart.id ? updater(part) : part)),
    }));
  };

  const handleTogglePartVisibility = (partId: RigPartId) => {
    setHiddenParts((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  const buildAiStudioPrompt = (): string => {
    const sourceFile = RIG_SOURCE_FILES[activeRig.id] ?? 'src/assets/rigs/';
    const diffLines: string[] = [];

    if (activeRig.auraColor !== baseRig.auraColor) {
      diffLines.push(`- Change auraColor to "${activeRig.auraColor ?? ''}"`);
    }
    if (activeRig.strokeWidth !== baseRig.strokeWidth) {
      diffLines.push(`- Change strokeWidth to ${activeRig.strokeWidth}`);
    }
    if (activeRig.stickerBorderWidth !== baseRig.stickerBorderWidth) {
      diffLines.push(`- Change stickerBorderWidth to ${activeRig.stickerBorderWidth}`);
    }

    for (const part of activeRig.parts) {
      const orig = baseRig.parts.find((p) => p.id === part.id);
      if (!orig) continue;
      if (part.pivotX !== orig.pivotX || part.pivotY !== orig.pivotY) {
        diffLines.push(
          `- Update part "${part.id}" pivot to (${part.pivotX}, ${part.pivotY})`
        );
      }
      if (part.zIndex !== orig.zIndex) {
        diffLines.push(`- Update part "${part.id}" zIndex to ${part.zIndex}`);
      }
      if (part.svgPaths !== orig.svgPaths) {
        diffLines.push(`- Replace part "${part.id}" svgPaths with updated SVG markup`);
      }
    }

    const changeSummary =
      diffLines.length > 0
        ? `Apply these live Sprite Viewer edits:\n${diffLines.join('\n')}`
        : `Inspect part "${selectedPart?.id ?? 'head'}" (pivot ${selectedPart?.pivotX ?? 60}, ${selectedPart?.pivotY ?? 60}) — [describe your edit here].`;

    return `Update sprite "${activeRig.label}" (rigId: "${activeRig.id}", file: ${sourceFile}):\n${changeSummary}`;
  };

  const copyToClipboard = async (mode: 'prompt' | 'json') => {
    const text =
      mode === 'prompt'
        ? buildAiStudioPrompt()
        : JSON.stringify(activeRig, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(mode);
      window.setTimeout(() => setCopiedState(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked in sandboxed iframe
    }
  };

  const backdropStyle: React.CSSProperties =
    backdrop === 'paper'
      ? { backgroundColor: '#f5f0e6' }
      : backdrop === 'grid'
        ? {
            backgroundColor: '#120c1f',
            backgroundImage:
              'linear-gradient(45deg, #1b132e 25%, transparent 25%), linear-gradient(-45deg, #1b132e 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1b132e 75%), linear-gradient(-45deg, transparent 75%, #1b132e 75%)',
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 0 12px, 12px -12px, -12px 0px',
          }
        : {
            background:
              'radial-gradient(circle at 50% 42%, #24173c 0%, #0d0818 76%)',
          };

  const previewWidth = Math.round(156 * zoom);
  const previewHeight = Math.round(182 * zoom);
  const isJeckelBrother =
    activeRig.id === 'spirit-jeckel-jake' || activeRig.id === 'spirit-jeckel-jack';
  const artworkLayers = matchedCard?.artworkAssets?.layers ?? [];
  const activeArtworkUrl =
    artworkLayers[artLayerIdx]?.url ?? matchedCard?.artworkAssets?.fullArtworkUrl ?? null;

  const groupedCategories: Array<{ key: PaperRigSpec['category']; label: string }> = [
    { key: 'spirit', label: "Joker's Card Spirits" },
    { key: 'party', label: 'Playable Party' },
    { key: 'enemy', label: 'Midway Enemies' },
  ];

  return (
    <div
      ref={modalRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-[#0c0816]/96 text-stone-100 pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Sprite Viewer and Live Rig Editor"
    >
      {/* Top Bar */}
      <div className="px-5 py-3 bg-[#150e24] border-b-[3px] border-stone-950 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center border-2 border-stone-950 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display font-extrabold text-lg text-amber-300 tracking-tight">
                Sprite Viewer & Live Rig Editor
              </h2>
              <div
                className="inline-flex rounded-lg bg-[#0d0818] border border-stone-700 p-0.5 text-xs"
                role="tablist"
                aria-label="Sprite Viewer Mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewerTab === 'coc-styles'}
                  onClick={() => setViewerTab('coc-styles')}
                  className={`px-2.5 py-1 rounded-md font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    viewerTab === 'coc-styles'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-300 hover:text-stone-100'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>5 CoC Styles</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewerTab === 'editor'}
                  onClick={() => setViewerTab('editor')}
                  className={`px-2.5 py-1 rounded-md font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    viewerTab === 'editor'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-300 hover:text-stone-100'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>All Sprites ({orderedRigs.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewerTab === 'ttyd-refs'}
                  onClick={() => setViewerTab('ttyd-refs')}
                  className={`px-2.5 py-1 rounded-md font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    viewerTab === 'ttyd-refs'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-300 hover:text-stone-100'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>TTYD Refs ({PMTTYD_MODEL_MANIFEST.totalModels})</span>
                </button>
              </div>
            </div>
            <p className="text-[11px] text-stone-400 truncate mt-0.5">
              {viewerTab === 'coc-styles' ? (
                <span>
                  TTYD-stylized Carnival of Carnage concepts · Source:{' '}
                  <span className="font-mono-num text-stone-300">
                    src/assets/rigs/carnivalStyleOptions.ts
                  </span>
                </span>
              ) : viewerTab === 'ttyd-refs' ? (
                <span>
                  Paper Mario: TTYD (GameCube) Reference Library · Manifest:{' '}
                  <span className="font-mono-num text-stone-300">
                    public/assets/references/pmttyd-models/manifest.json
                  </span>
                </span>
              ) : (
                <span>
                  Rig: <span className="font-mono-num text-stone-300">{activeRig.id}</span> · Source:{' '}
                  <span className="font-mono-num text-stone-300">
                    {RIG_SOURCE_FILES[activeRig.id] ?? 'src/assets/rigs/'}
                  </span>
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {viewerTab === 'editor' && (
            <>
              <button
                type="button"
                onClick={() => copyToClipboard('prompt')}
                className="paper-btn px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-stone-50 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {copiedState === 'prompt' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied AI Studio Prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy AI Studio Edit Prompt</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => copyToClipboard('json')}
                className="paper-btn px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {copiedState === 'json' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Rig JSON</span>
                  </>
                )}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onPlayWithEdits}
            className="paper-btn px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Play with Edits</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Sprite Viewer"
            className="paper-btn w-8 h-8 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main View: 5 CoC Styles Comparison OR 3-Column All-Sprites Studio */}
      {viewerTab === 'coc-styles' ? (
        <CarnivalStylePicker
          currentCocRig={rigs['spirit-carnival-of-carnage'] ?? activeRig}
          isCocEdited={editedRigIds.has('spirit-carnival-of-carnage')}
          visualOverrides={visualOverrides}
          onApplyOption={(option: StylizedCardOption) => {
            onUpdateRig('spirit-carnival-of-carnage', option.rig);
          }}
          onInspectOption={(option: StylizedCardOption) => {
            onUpdateRig('spirit-carnival-of-carnage', option.rig);
            setSelectedRigId('spirit-carnival-of-carnage');
            setViewerTab('editor');
          }}
          onResetToOriginal={() => onResetRig('spirit-carnival-of-carnage')}
        />
      ) : viewerTab === 'ttyd-refs' ? (
        <TtydModelReferenceBrowser initialSelectedModelId={focusedRefModelId} />
      ) : (
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[248px_1fr_360px]">
        {/* Left: All 14 Sprites Roster */}
        <aside className="bg-[#120c1f] border-r-2 border-stone-900 overflow-y-auto p-3 space-y-4">
          {groupedCategories.map((cat) => {
            const items = orderedRigs.filter((r) => r.category === cat.key);
            return (
              <div key={cat.key}>
                <div className="px-1.5 mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    {cat.label}
                  </span>
                  <span className="text-[10px] font-mono-num text-stone-500">
                    {items.length}
                  </span>
                </div>
                <div className="space-y-1">
                  {items.map((rig) => {
                    const isSelected = rig.id === activeRig.id;
                    const isEdited = editedRigIds.has(rig.id);
                    return (
                      <button
                        key={rig.id}
                        type="button"
                        onClick={() => setSelectedRigId(rig.id)}
                        className={`w-full px-2.5 py-2 rounded-lg border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-amber-400/15 border-amber-400 text-amber-200'
                            : 'bg-[#191129] border-stone-800/80 text-stone-200 hover:border-stone-600'
                        }`}
                      >
                        <div className="w-9 h-10 rounded bg-[#0e0918] border border-stone-800 flex items-center justify-center shrink-0 overflow-hidden">
                          <PaperDollRig
                            rig={rig}
                            animation="idle"
                            width={34}
                            height={40}
                            strokeWidthOverride={rig.strokeWidth}
                            stickerBorderOverride={rig.stickerBorderWidth}
                            flipDurationMs={visualOverrides.flipDurationMs}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold truncate">{rig.label}</div>
                          <div className="text-[10px] font-mono-num text-stone-400 truncate">
                            {rig.parts.length} layers
                          </div>
                        </div>
                        {isEdited && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/50 text-[9px] font-bold text-emerald-300 shrink-0">
                            Edited
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {editedRigIds.size > 0 && (
            <button
              type="button"
              onClick={onResetAllRigs}
              className="w-full py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-xs font-bold text-stone-300 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Edits ({editedRigIds.size})</span>
            </button>
          )}
        </aside>

        {/* Center: Interactive Live Stage */}
        <section className="flex flex-col min-h-0 bg-[#0d0818]">
          {/* Stage Toolbar */}
          <div className="px-4 py-2.5 bg-[#150e24] border-b border-stone-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {(matchedCard?.artworkAssets || isJeckelBrother) && (
                <div className="inline-flex p-0.5 rounded-md bg-[#0e0918] border border-stone-800 mr-1">
                  <button
                    type="button"
                    onClick={() => setStageMode('rig')}
                    className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                      stageMode === 'rig'
                        ? 'bg-amber-400 text-stone-950'
                        : 'text-stone-300 hover:text-stone-100'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Live Rig</span>
                  </button>
                  {isJeckelBrother && (
                    <button
                      type="button"
                      onClick={() => setStageMode('tandem')}
                      className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                        stageMode === 'tandem'
                          ? 'bg-orange-400 text-stone-950'
                          : 'text-stone-300 hover:text-stone-100'
                      }`}
                    >
                      <Flame className="w-3 h-3" />
                      <span>Tandem Juggle</span>
                    </button>
                  )}
                  {matchedCard?.artworkAssets && (
                    <button
                      type="button"
                      onClick={() => setStageMode('artwork')}
                      className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                        stageMode === 'artwork'
                          ? 'bg-amber-400 text-stone-950'
                          : 'text-stone-300 hover:text-stone-100'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>600DPI Art</span>
                    </button>
                  )}
                </div>
              )}

              {stageMode === 'rig' && (
                <>
                  {activeTurnarounds && (
                    <div
                      className="inline-flex rounded-md bg-[#0e0918] border border-stone-700 p-0.5 text-[11px]"
                      role="tablist"
                      aria-label="Turnaround angle"
                    >
                      {(['front', 'side', 'back'] as const).map((angle) => (
                        <button
                          key={angle}
                          type="button"
                          role="tab"
                          aria-selected={turnaroundView === angle}
                          onClick={() => setTurnaroundView(angle)}
                          className={`px-2 py-0.5 rounded font-bold capitalize cursor-pointer ${
                            turnaroundView === angle
                              ? 'bg-cyan-400 text-stone-950'
                              : 'text-stone-300 hover:text-stone-100'
                          }`}
                        >
                          {angle}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setFacing((f) => (f === 'right' ? 'left' : 'right'))}
                    className="px-2.5 py-1 rounded-md bg-stone-900 hover:bg-stone-800 border border-stone-700 text-[11px] font-bold text-stone-200 flex items-center gap-1 cursor-pointer"
                  >
                    <FlipHorizontal2 className="w-3.5 h-3.5" />
                    <span>Facing: {facing.toUpperCase()}</span>
                  </button>
                  {turnaroundView === 'front' && (
                    <>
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
                        onClick={() => setShowPivots((p) => !p)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                          showPivots
                            ? 'bg-cyan-400 text-stone-950 border-cyan-300'
                            : 'bg-stone-900 hover:bg-stone-800 border-stone-700 text-stone-200'
                        }`}
                      >
                        <Crosshair className="w-3.5 h-3.5" />
                        <span>Pivots</span>
                      </button>
                    </>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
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
              {(stageMode === 'rig' || stageMode === 'tandem') && (
                <div className="inline-flex rounded-md bg-[#0e0918] border border-stone-800 p-0.5 text-[11px] font-mono-num">
                  {[1, 1.4, 1.8].map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoom(z)}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                        zoom === z
                          ? 'bg-amber-400 text-stone-950'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {z}x
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Preview Canvas */}
          <div
            className="flex-1 min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden p-6"
            style={backdropStyle}
          >
            {stageMode === 'artwork' && activeArtworkUrl ? (
              <div className="flex flex-col items-center gap-4 max-h-full">
                <img
                  src={activeArtworkUrl}
                  alt={`${activeRig.label} Original 600DPI Artwork`}
                  className="max-h-[360px] max-w-full object-contain"
                  style={{
                    filter: `drop-shadow(0 0 14px ${(matchedCard?.accentColor ?? '#fbbf24')}88)`,
                  }}
                />
                {artworkLayers.length > 1 && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {artworkLayers.map((layer, idx) => (
                      <button
                        key={layer.url}
                        type="button"
                        onClick={() => setArtLayerIdx(idx)}
                        className={`px-3 py-1 rounded-md text-xs font-bold border cursor-pointer ${
                          artLayerIdx === idx
                            ? 'bg-amber-400 text-stone-950 border-amber-300'
                            : 'bg-[#191128] text-stone-200 border-stone-700 hover:border-stone-500'
                        }`}
                      >
                        {layer.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : stageMode === 'tandem' &&
              rigs['spirit-jeckel-jake'] &&
              rigs['spirit-jeckel-jack'] ? (
              <div className="relative flex flex-col items-center justify-center gap-3">
                <JeckelBrothersTandem
                  jakeRig={rigs['spirit-jeckel-jake']}
                  jackRig={rigs['spirit-jeckel-jack']}
                  animation={animation}
                  width={Math.round(236 * zoom)}
                  height={Math.round(154 * zoom)}
                  strokeWidthOverride={activeRig.strokeWidth}
                  stickerBorderOverride={activeRig.stickerBorderWidth}
                  flipDurationMs={visualOverrides.flipDurationMs}
                />
                <span className="text-xs font-bold text-amber-300/90 tracking-wide">
                  Jake &amp; Jack — Live Cross-Brother Fireball Passing Juggle
                </span>
              </div>
            ) : activeTurnarounds && turnaroundView !== 'front' ? (
              <div className="relative flex flex-col items-center justify-center gap-3">
                <div
                  data-testid={`turnaround-preview-${turnaroundView}`}
                  style={{
                    width: previewWidth,
                    height: previewHeight,
                    transform: facing === 'left' ? 'scaleX(-1)' : undefined,
                    transition: `transform ${visualOverrides.flipDurationMs}ms ease-out`,
                  }}
                  dangerouslySetInnerHTML={{
                    __html:
                      turnaroundView === 'side'
                        ? activeTurnarounds.sideSvg
                        : activeTurnarounds.backSvg,
                  }}
                />
                <span className="text-xs font-bold text-cyan-300/90 tracking-wide capitalize">
                  {activeRig.label} — {turnaroundView} Turnaround View
                </span>
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <PaperDollRig
                  rig={previewRig}
                  facing={facing}
                  animation={animation}
                  talking={talking}
                  width={previewWidth}
                  height={previewHeight}
                  strokeWidthOverride={activeRig.strokeWidth}
                  stickerBorderOverride={activeRig.stickerBorderWidth}
                  flipDurationMs={visualOverrides.flipDurationMs}
                />

                {/* Optional Pivot Overlay matching rig viewBox */}
                {showPivots && (
                  <svg
                    viewBox={activeRig.viewBox}
                    width={previewWidth}
                    height={previewHeight}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      transform: `scaleX(${facing === 'left' ? -1 : 1})`,
                    }}
                  >
                    {activeRig.parts.map((part) => {
                      const isCurrent = part.id === selectedPart?.id;
                      return (
                        <g key={part.id} opacity={hiddenParts[part.id] ? 0.25 : 1}>
                          <circle
                            cx={part.pivotX}
                            cy={part.pivotY}
                            r={isCurrent ? 3.8 : 2.3}
                            fill={isCurrent ? '#22d3ee' : '#fbbf24'}
                            stroke="#09090b"
                            strokeWidth="1.2"
                          />
                          {isCurrent && (
                            <>
                              <line
                                x1={part.pivotX - 7}
                                y1={part.pivotY}
                                x2={part.pivotX + 7}
                                y2={part.pivotY}
                                stroke="#22d3ee"
                                strokeWidth="1"
                              />
                              <line
                                x1={part.pivotX}
                                y1={part.pivotY - 7}
                                x2={part.pivotX}
                                y2={part.pivotY + 7}
                                stroke="#22d3ee"
                                strokeWidth="1"
                              />
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                )}
              </div>
            )}
          </div>

          {/* Animation Selector Strip */}
          {((stageMode === 'rig' && turnaroundView === 'front') || stageMode === 'tandem') && (
            <div className="px-4 py-2.5 bg-[#150e24] border-t border-stone-800 flex flex-wrap items-center justify-center gap-1.5">
              <span className="text-[11px] font-bold text-stone-400 mr-1">Animation:</span>
              {ANIMATION_STATES.map((anim) => (
                <button
                  key={anim}
                  type="button"
                  onClick={() => {
                    setAnimation(anim);
                    if (anim === 'talk') setTalking(true);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold capitalize border transition-colors cursor-pointer ${
                    animation === anim
                      ? 'bg-amber-400 text-stone-950 border-amber-300'
                      : 'bg-[#1d1431] text-stone-300 border-stone-700 hover:border-stone-500'
                  }`}
                >
                  {anim}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Right: Direct Rig & Part Editor */}
        <aside className="bg-[#130d21] border-l-2 border-stone-900 overflow-y-auto p-4 space-y-4">
          {/* PMTTYD Reference Anchor Card */}
          {activeReferencePairing && (
            <div
              className="p-3 rounded-lg bg-[#1a112b] border border-cyan-500/35 space-y-2.5"
              data-testid="pmttyd-reference-anchor"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5" />
                  <span>PMTTYD Reference Anchor</span>
                </h3>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/40 text-[9px] font-extrabold uppercase tracking-wide text-cyan-200">
                  Flat-Cel
                </span>
              </div>
              <div className="text-xs font-bold text-amber-200 leading-snug">
                {activeReferencePairing.archetype}
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                {activeReferencePairing.proportionNotes}
              </p>
              {activeReferenceModels.length > 0 && (
                <div className="space-y-1.5 pt-0.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    Inspect Source Models
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {activeReferenceModels.map((refModel) => (
                      <button
                        key={refModel.id}
                        type="button"
                        onClick={() => {
                          setFocusedRefModelId(refModel.id);
                          setViewerTab('ttyd-refs');
                        }}
                        className="w-full px-2 py-1.5 rounded-md bg-[#120c1f] hover:bg-cyan-500/15 border border-stone-700 hover:border-cyan-400/70 text-left flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        {refModel.localThumbnailPath ? (
                          <img
                            src={refModel.localThumbnailPath}
                            alt={refModel.name}
                            className="w-9 h-7 rounded bg-[#0c0716] border border-stone-800 object-contain shrink-0"
                          />
                        ) : (
                          <div className="w-9 h-7 rounded bg-[#0c0716] border border-stone-800 flex items-center justify-center shrink-0">
                            <Box className="w-3.5 h-3.5 text-cyan-300" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-bold text-stone-100 truncate">
                            {refModel.name}
                          </div>
                          <div className="text-[10px] font-mono-num text-stone-400 truncate">
                            {refModel.categoryName} · #{refModel.id}
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-cyan-300 shrink-0">
                          View →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Rig-Level Properties */}
          <div className="p-3 rounded-lg bg-[#1a112b] border border-stone-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Rig Style Properties
              </h3>
              {editedRigIds.has(activeRig.id) && (
                <button
                  type="button"
                  onClick={() => onResetRig(activeRig.id)}
                  className="text-[11px] font-bold text-rose-300 hover:text-rose-200 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Rig</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-stone-300">Aura Glow</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={activeRig.auraColor ?? '#9333ea'}
                    onChange={(e) =>
                      updateActiveRig((r) => ({ ...r, auraColor: e.target.value }))
                    }
                    className="w-8 h-7 rounded bg-transparent border border-stone-700 cursor-pointer"
                  />
                  <span className="font-mono-num text-[11px] text-stone-300">
                    {activeRig.auraColor ?? 'none'}
                  </span>
                </div>
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-stone-300">
                  <span>Sticker Halo</span>
                  <span className="font-mono-num text-amber-300">
                    {activeRig.stickerBorderWidth.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.5"
                  value={activeRig.stickerBorderWidth}
                  onChange={(e) =>
                    updateActiveRig((r) => ({
                      ...r,
                      stickerBorderWidth: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-stone-300">
                <span>Ink Stroke Width</span>
                <span className="font-mono-num text-amber-300">
                  {activeRig.strokeWidth.toFixed(1)}px
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="0.5"
                value={activeRig.strokeWidth}
                onChange={(e) =>
                  updateActiveRig((r) => ({
                    ...r,
                    strokeWidth: Number(e.target.value),
                  }))
                }
                className="w-full accent-amber-400 cursor-pointer"
              />
            </label>
          </div>

          {/* Modular Parts Selector */}
          <div className="p-3 rounded-lg bg-[#1a112b] border border-stone-800 space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Articulated Parts ({activeRig.parts.length})
            </h3>
            <div className="space-y-1">
              {activeRig.parts.map((part) => {
                const isSelected = part.id === selectedPart?.id;
                const isHidden = Boolean(hiddenParts[part.id]);
                return (
                  <div
                    key={part.id}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-md border ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400/70'
                        : 'bg-[#120c1f] border-stone-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleTogglePartVisibility(part.id)}
                      aria-label={`Toggle ${part.id} visibility`}
                      className="text-stone-400 hover:text-stone-100 cursor-pointer"
                    >
                      {isHidden ? (
                        <EyeOff className="w-3.5 h-3.5 text-stone-600" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-cyan-300" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedPartId(part.id)}
                      className="flex-1 text-left flex items-center justify-between text-xs font-bold cursor-pointer"
                    >
                      <span className={isHidden ? 'line-through text-stone-500' : 'text-stone-100'}>
                        {part.id}
                      </span>
                      <span className="font-mono-num text-[10px] text-stone-400">
                        z:{part.zIndex} · ({part.pivotX},{part.pivotY})
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Part Pivot & Raw SVG Markup Editor */}
          {selectedPart && (
            <div className="p-3 rounded-lg bg-[#1a112b] border border-stone-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                  Edit Part: {selectedPart.id}
                </h3>
                <span className="font-mono-num text-[10px] text-stone-400">
                  viewBox {activeRig.viewBox}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <label className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-stone-300">
                    <span>Pivot X</span>
                    <span className="font-mono-num text-cyan-300">{selectedPart.pivotX}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="120"
                    step="1"
                    value={selectedPart.pivotX}
                    onChange={(e) =>
                      updateSelectedPart((p) => ({ ...p, pivotX: Number(e.target.value) }))
                    }
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-stone-300">
                    <span>Pivot Y</span>
                    <span className="font-mono-num text-cyan-300">{selectedPart.pivotY}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="140"
                    step="1"
                    value={selectedPart.pivotY}
                    onChange={(e) =>
                      updateSelectedPart((p) => ({ ...p, pivotY: Number(e.target.value) }))
                    }
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-stone-300">
                    <span>Z-Index</span>
                    <span className="font-mono-num text-cyan-300">{selectedPart.zIndex}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="12"
                    step="1"
                    value={selectedPart.zIndex}
                    onChange={(e) =>
                      updateSelectedPart((p) => ({ ...p, zIndex: Number(e.target.value) }))
                    }
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-stone-300">
                  Live SVG Markup ({selectedPart.svgPaths.length.toLocaleString()} chars)
                </span>
                <textarea
                  value={selectedPart.svgPaths}
                  onChange={(e) =>
                    updateSelectedPart((p) => ({ ...p, svgPaths: e.target.value }))
                  }
                  spellCheck={false}
                  rows={6}
                  className="w-full rounded-md bg-[#0d0818] border border-stone-700 focus:border-cyan-400 focus:outline-none p-2 font-mono-num text-[11px] text-stone-200 leading-relaxed resize-y"
                />
              </label>

              <p className="text-[11px] text-stone-400 leading-relaxed">
                Edits apply live in-game immediately. Click <span className="text-purple-300 font-bold">Copy AI Studio Edit Prompt</span> above and paste it in chat to save changes permanently into source code.
              </p>
            </div>
          )}
        </aside>
      </div>
      )}
    </div>
  );
};
