import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getRigRegistry } from './assets/rigs/rigRegistry';
import { CustomizationDrawer } from './components/CustomizationDrawer';
import { DialogueBox } from './components/DialogueBox';
import { SpriteViewerModal } from './components/SpriteViewerModal';
import { CarnivalStageBackdrop } from './components/CarnivalStageBackdrop';
import { CARNIVAL_ASSETS } from './data/carnivalAssetManifest';
import defaultCustomization from './data/customizationConfig.json';
import defaultDialogue from './data/dialogue.json';
import jokerCardsData from './data/jokerCards.json';
import {
  cyclePartyLead,
  getProtagonistSpec,
  type ProtagonistId,
} from './utils/partySystem';
import { useFocusTrap } from './hooks/useFocusTrap';
import { DarkCarnivalGallery } from './scenes/DarkCarnivalGallery';
import { MidwayBattleStage } from './scenes/MidwayBattleStage';
import type {
  CustomizationConfig,
  DialogueEntry,
  GameScreenState,
  JokerCardId,
  JokerCardSpirit,
  PaperRigSpec,
  RoomId,
} from './types/game';
import { soundEngine } from './utils/soundEngine';

const JOKER_CARDS = jokerCardsData as JokerCardSpirit[];
const INITIAL_CONFIG = defaultCustomization as CustomizationConfig;
const INITIAL_DIALOGUE = defaultDialogue as DialogueEntry[];

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [screenState, setScreenState] = useState<GameScreenState>(() =>
    shouldAutostart() ? 'playing' : 'title'
  );
  const [activeRoom, setActiveRoom] = useState<RoomId>('gallery');
  const [config, setConfig] = useState<CustomizationConfig>(INITIAL_CONFIG);
  const [dialogueEntries, setDialogueEntries] = useState<DialogueEntry[]>(INITIAL_DIALOGUE);
  const [activeDialogueId, setActiveDialogueId] = useState<string | null>(null);
  const [adHocDialogue, setAdHocDialogue] = useState<DialogueEntry | null>(null);
  const [activeLeadId, setActiveLeadId] = useState<ProtagonistId>('partner-violent-j');
  const [discoveredCards, setDiscoveredCards] = useState<Set<JokerCardId>>(() => new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [spriteViewerOpen, setSpriteViewerOpen] = useState(false);
  const [customRigOverrides, setCustomRigOverrides] = useState<Record<string, PaperRigSpec>>({});
  const pauseModalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(pauseModalRef, screenState === 'paused');

  // Sync document.body.dataset.state for deterministic game state tracking
  useEffect(() => {
    document.body.dataset.state = screenState;
  }, [screenState]);

  // Sync Web Audio sound engine with customization config
  useEffect(() => {
    soundEngine.configure(config.sfxEnabled, config.sfxVolume);
  }, [config.sfxEnabled, config.sfxVolume]);

  // Base registry without live Sprite Viewer overrides (used for diffing/resets)
  const baseRigs = useMemo(
    () => getRigRegistry(config.protagonist, config.rigVisualOverrides),
    [config.protagonist, config.rigVisualOverrides]
  );

  // Rebuild modular SVG rig registry whenever protagonist customization, visual overrides, or live sprite edits change
  const rigs = useMemo(
    () => getRigRegistry(config.protagonist, config.rigVisualOverrides, customRigOverrides),
    [config.protagonist, config.rigVisualOverrides, customRigOverrides]
  );

  const editedRigIds = useMemo(() => new Set(Object.keys(customRigOverrides)), [customRigOverrides]);

  const activeDialogue = useMemo(
    () => adHocDialogue ?? dialogueEntries.find((e) => e.id === activeDialogueId) ?? null,
    [adHocDialogue, dialogueEntries, activeDialogueId]
  );

  const activeLead = useMemo(() => getProtagonistSpec(activeLeadId), [activeLeadId]);

  const handleSwitchLead = useCallback(() => {
    setActiveLeadId((prev) => cyclePartyLead(prev));
    soundEngine.playPartnerSwap();
  }, []);

  const handleSelectLead = useCallback((id: ProtagonistId) => {
    setActiveLeadId((prev) => {
      if (prev === id) return prev;
      soundEngine.playPartnerSwap();
      return id;
    });
  }, []);

  const handleStartGame = useCallback((targetRoom: RoomId = 'gallery') => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setActiveRoom(targetRoom);
    setScreenState('playing');
    document.body.dataset.state = 'playing';
    soundEngine.playDoorTransition();
  }, []);

  const handleOpenDialogue = useCallback(
    (dialogueId: string, discoveredCardId?: JokerCardId, customEntry?: DialogueEntry) => {
      if (customEntry) {
        setAdHocDialogue(customEntry);
        setActiveDialogueId(null);
      } else {
        setAdHocDialogue(null);
        setActiveDialogueId(dialogueId);
      }
      if (discoveredCardId) {
        setDiscoveredCards((prev) => {
          if (prev.has(discoveredCardId)) return prev;
          const next = new Set(prev);
          next.add(discoveredCardId);
          return next;
        });
      }
    },
    []
  );

  const handleToggleMute = useCallback(() => {
    setConfig((prev) => ({ ...prev, sfxEnabled: !prev.sfxEnabled }));
  }, []);

  // Global keyboard shortcuts: [Enter/Space] on Title, [C] Customization Drawer, [Esc/P] Pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (screenState === 'title') {
        if (spriteViewerOpen) return;
        if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) {
          e.preventDefault();
          handleStartGame('gallery');
        }
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === 'c' && !e.repeat && !activeDialogueId && !spriteViewerOpen) {
        e.preventDefault();
        setDrawerOpen((open) => !open);
        return;
      }

      if ((e.key === 'Escape' || lower === 'p') && !e.repeat) {
        if (spriteViewerOpen) {
          e.preventDefault();
          setSpriteViewerOpen(false);
          return;
        }
        if (drawerOpen) {
          e.preventDefault();
          setDrawerOpen(false);
          return;
        }
        if (activeDialogueId) {
          return; // DialogueBox handles Escape
        }
        e.preventDefault();
        setScreenState((prev) => (prev === 'paused' ? 'playing' : 'paused'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screenState, drawerOpen, spriteViewerOpen, activeDialogueId, handleStartGame]);

  const inputBlocked =
    screenState !== 'playing' || drawerOpen || spriteViewerOpen || Boolean(activeDialogue);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0d0914]">
      {/* Active Game Room */}
      {activeRoom === 'gallery' ? (
        <DarkCarnivalGallery
          cards={JOKER_CARDS}
          rigs={rigs}
          config={config}
          activeLeadId={activeLeadId}
          discoveredCards={discoveredCards}
          inputBlocked={inputBlocked}
          isPaused={screenState !== 'playing'}
          hideHud={screenState === 'title'}
          onOpenDialogue={handleOpenDialogue}
          onSwitchLead={handleSwitchLead}
          onSelectLead={handleSelectLead}
          onEnterMidwayStage={() => setActiveRoom('sandbox')}
          onOpenCustomization={() => setDrawerOpen(true)}
          onToggleMute={handleToggleMute}
          onOpenPause={() => setScreenState('paused')}
        />
      ) : (
        <MidwayBattleStage
          cards={JOKER_CARDS}
          rigs={rigs}
          config={config}
          activeLeadId={activeLeadId}
          inputBlocked={inputBlocked}
          isPaused={screenState !== 'playing' || drawerOpen || spriteViewerOpen || Boolean(activeDialogue)}
          onSwitchLead={handleSwitchLead}
          onBackToGallery={() => setActiveRoom('gallery')}
          onOpenDialogue={(id, customEntry) => handleOpenDialogue(id, undefined, customEntry)}
          onOpenCustomization={() => setDrawerOpen(true)}
          onToggleMute={handleToggleMute}
          onOpenPause={() => setScreenState('paused')}
        />
      )}

      {/* Paper Mario Dialogue Box */}
      {activeDialogue && (
        <DialogueBox
          entry={activeDialogue}
          rigs={rigs}
          visualOverrides={config.rigVisualOverrides}
          onClose={() => {
            setActiveDialogueId(null);
            setAdHocDialogue(null);
          }}
        />
      )}

      {/* Live In-App Customization Studio Drawer ([C]) */}
      <CustomizationDrawer
        open={drawerOpen}
        config={config}
        dialogueEntries={dialogueEntries}
        rigs={rigs}
        onUpdateConfig={setConfig}
        onResetConfig={() => setConfig(INITIAL_CONFIG)}
        onUpdateDialogueEntries={setDialogueEntries}
        onPreviewDialogue={(id) => setActiveDialogueId(id)}
        onClose={() => setDrawerOpen(false)}
      />

      {/* === DIEGETIC TITLE OVERLAY OVER LIVE DARK CARNIVAL GALLERY === */}
      {screenState === 'title' && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-between py-10 px-6 bg-[#090510]/85 pointer-events-auto overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Paper Carnival Title Screen"
        >
          {/* Macabre Moonlit Carnival Stage Backdrop */}
          <CarnivalStageBackdrop variant="title" />

          {/* Hanging Corner Joker & Ace Playing Cards (Decorative, Pointer-Safe) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between px-6 sm:px-14">
            <div className="flex items-start gap-4">
              <div className="pm-card-pennant flex flex-col items-center">
                <div className="w-[2px] h-10 bg-amber-400/65" />
                <img
                  src={CARNIVAL_ASSETS.cards.joker}
                  alt=""
                  draggable={false}
                  className="w-12 sm:w-14 h-auto -rotate-12 drop-shadow-[0_8px_12px_rgba(0,0,0,0.85)]"
                />
              </div>
              <div className="pm-card-pennant hidden md:flex flex-col items-center" style={{ animationDelay: '-1.3s' }}>
                <div className="w-[2px] h-16 bg-amber-400/50" />
                <img
                  src={CARNIVAL_ASSETS.cards.backRed1}
                  alt=""
                  draggable={false}
                  className="w-11 h-auto rotate-6 drop-shadow-[0_8px_12px_rgba(0,0,0,0.85)] opacity-90"
                />
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="pm-card-pennant hidden md:flex flex-col items-center" style={{ animationDelay: '-0.8s' }}>
                <div className="w-[2px] h-16 bg-amber-400/50" />
                <img
                  src={CARNIVAL_ASSETS.cards.spadesA}
                  alt=""
                  draggable={false}
                  className="w-11 h-auto -rotate-6 drop-shadow-[0_8px_12px_rgba(0,0,0,0.85)] opacity-90"
                />
              </div>
              <div className="pm-card-pennant flex flex-col items-center" style={{ animationDelay: '-1.9s' }}>
                <div className="w-[2px] h-10 bg-amber-400/65" />
                <img
                  src={CARNIVAL_ASSETS.cards.joker}
                  alt=""
                  draggable={false}
                  className="w-12 sm:w-14 h-auto rotate-12 drop-shadow-[0_8px_12px_rgba(0,0,0,0.85)]"
                />
              </div>
            </div>
          </div>

          <div className="h-4 relative z-20" />

          {/* Bespoke Inline SVG Title Emblem Lockup */}
          <div className="relative z-20 flex flex-col items-center text-center max-w-3xl">
            <svg
              viewBox="0 0 740 225"
              className="w-full max-w-[660px] h-auto drop-shadow-[0_12px_0_rgba(9,9,11,0.95)]"
              role="img"
              aria-label="Paper Carnival — The Dark Carnival Gallery"
            >
              {/* Folded Cardstock Ribbon Banner */}
              <path
                d="M22 48 L718 32 L702 146 L38 156 Z"
                fill="#7f1d1d"
                stroke="#09090b"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              <path
                d="M36 58 L704 44 L690 134 L50 144 Z"
                fill="#191029"
                stroke="#fbbf24"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Corner Carnival Stars — Positioned Outside Lettering */}
              <polygon
                points="68,84 72,95 84,95 74,102 78,113 68,106 58,113 62,102 52,95 64,95"
                fill="#fbbf24"
                stroke="#09090b"
                strokeWidth="2.5"
              />
              <polygon
                points="672,74 676,85 688,85 678,92 682,103 672,96 662,103 666,92 656,85 668,85"
                fill="#fbbf24"
                stroke="#09090b"
                strokeWidth="2.5"
              />
              {/* Main Display Wordmark in Kenney Thick Marquee Font */}
              <text
                x="370"
                y="108"
                textAnchor="middle"
                fontFamily="'Kenney Thick', 'Bricolage Grotesque', sans-serif"
                fontWeight="800"
                fontSize="36"
                letterSpacing="1.5"
                fill="#fafaf9"
                stroke="#09090b"
                strokeWidth="8"
                paintOrder="stroke fill"
              >
                PAPER CARNIVAL
              </text>
              {/* Sub-Plaque with Generous Padding */}
              <rect
                x="155"
                y="142"
                width="430"
                height="46"
                rx="7"
                fill="#f59e0b"
                stroke="#09090b"
                strokeWidth="5"
              />
              <text
                x="370"
                y="172"
                textAnchor="middle"
                fontFamily="Bricolage Grotesque, sans-serif"
                fontWeight="800"
                fontSize="21"
                letterSpacing="1.4"
                fill="#09090b"
              >
                THE DARK CARNIVAL GALLERY
              </text>
            </svg>

            {/* Primary & Secondary CTAs (<= 3 menu actions) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                data-start="true"
                onClick={() => handleStartGame('gallery')}
                className="paper-btn px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-extrabold text-lg cursor-pointer"
              >
                Enter the Gallery
              </button>
              <button
                type="button"
                onClick={() => handleStartGame('sandbox')}
                className="paper-btn px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-stone-50 font-display font-extrabold text-base cursor-pointer"
              >
                Midway Battle Stage
              </button>
              <button
                type="button"
                onClick={() => setSpriteViewerOpen(true)}
                className="paper-btn px-6 py-3.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-stone-50 font-display font-extrabold text-base cursor-pointer"
              >
                View Sprites
              </button>
            </div>
          </div>

          {/* Flat Borderless Bottom Control Hint */}
          <p className="relative z-20 text-xs md:text-sm font-medium text-stone-300/85 tracking-wide text-center">
            WASD / Arrows Move · Space Jump · F Hatchet / Faygo Punt · Q/Tab Switch Lead · E Talk · T Tattle · I Inspect
          </p>
        </div>
      )}

      {/* === PAUSE MODAL === */}
      {screenState === 'paused' && (
        <div
          ref={pauseModalRef}
          tabIndex={-1}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Game Paused"
        >
          <div className="paper-card-panel rounded-xl bg-[#181028] p-6 w-full max-w-sm text-center space-y-5">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-amber-300">Paused</h2>
              <p className="text-xs text-stone-400 mt-1">
                {activeRoom === 'gallery' ? 'Room 1 · Dark Carnival Gallery' : 'Room 2 · Midway Battle Stage'} · Lead: {activeLead.name} ({activeLead.fieldAbility.name})
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-2.5 rounded-lg bg-[#100a1c] border border-stone-800">
                <div className="text-[10px] uppercase font-bold text-stone-400">Spirits Found</div>
                <div className="font-mono-num font-extrabold text-lg text-stone-100">
                  {discoveredCards.size} / {JOKER_CARDS.length}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#100a1c] border border-stone-800">
                <div className="text-[10px] uppercase font-bold text-stone-400">PM Feel</div>
                <div className="font-display font-extrabold text-lg text-amber-300 uppercase">
                  {config.paperMarioPreset}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setScreenState('playing')}
                className="paper-btn w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-extrabold text-sm cursor-pointer"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  setScreenState('playing');
                  setActiveRoom((r) => (r === 'gallery' ? 'sandbox' : 'gallery'));
                }}
                className="paper-btn w-full py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 font-display font-bold text-sm cursor-pointer"
              >
                Switch to {activeRoom === 'gallery' ? 'Midway Battle Stage' : 'Dark Carnival Gallery'}
              </button>
              <button
                type="button"
                onClick={() => setScreenState('title')}
                className="paper-btn w-full py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 font-display font-bold text-xs cursor-pointer"
              >
                Return to Title
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === SPRITE VIEWER & LIVE RIG EDITOR === */}
      <SpriteViewerModal
        open={spriteViewerOpen}
        rigs={rigs}
        baseRigs={baseRigs}
        editedRigIds={editedRigIds}
        cards={JOKER_CARDS}
        visualOverrides={config.rigVisualOverrides}
        onUpdateRig={(rigId, updatedRig) =>
          setCustomRigOverrides((prev) => ({ ...prev, [rigId]: updatedRig }))
        }
        onResetRig={(rigId) =>
          setCustomRigOverrides((prev) => {
            const next = { ...prev };
            delete next[rigId];
            return next;
          })
        }
        onResetAllRigs={() => setCustomRigOverrides({})}
        onPlayWithEdits={() => {
          setSpriteViewerOpen(false);
          handleStartGame('gallery');
        }}
        onClose={() => setSpriteViewerOpen(false)}
      />
    </div>
  );
}
