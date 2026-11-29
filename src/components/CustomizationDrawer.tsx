import React, { useMemo, useRef, useState } from 'react';
import { Download, RotateCcw, Sliders, Sparkles, MessageSquareText, Layers, X } from 'lucide-react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import mechanicsData from '../data/paperMarioMechanics.json';
import { useFocusTrap } from '../hooks/useFocusTrap';
import type {
  CustomizationConfig,
  DialogueEntry,
  FacepaintPresetId,
  PaperMarioMechanicsConfig,
  PaperMarioPresetId,
  PropPresetId,
  RigAnimationState,
} from '../types/game';
import { PaperDollRig } from './PaperDollRig';

const mechanics = mechanicsData as PaperMarioMechanicsConfig;

type DrawerTab = 'protagonist' | 'feel' | 'dialogue' | 'rigs';

interface CustomizationDrawerProps {
  open: boolean;
  config: CustomizationConfig;
  dialogueEntries: DialogueEntry[];
  rigs: RigRegistryMap;
  onUpdateConfig: (next: CustomizationConfig) => void;
  onResetConfig: () => void;
  onUpdateDialogueEntries: (next: DialogueEntry[]) => void;
  onPreviewDialogue: (entryId: string) => void;
  onClose: () => void;
}

const FACEPAINT_OPTIONS: { id: FacepaintPresetId; label: string }[] = [
  { id: 'classic-triangles', label: 'Classic Triangles' },
  { id: 'jagged-smiles', label: 'Jagged Smiles' },
  { id: 'milenko-diamond', label: 'Milenko Diamond' },
  { id: 'minimal-goth', label: 'Minimal Goth' },
];

const PROP_OPTIONS: { id: PropPresetId; label: string }[] = [
  { id: 'faygo-moon-mist', label: 'Faygo Moon Mist' },
  { id: 'faygo-redpop', label: 'Faygo Redpop' },
  { id: 'rusty-mic', label: 'Rusty Stage Mic' },
];

const HOODIE_THEMES = [
  { label: 'Classic Hatchet', hoodie: '#18181b', accent: '#dc2626', shoe: '#dc2626' },
  { label: 'Milenko Purple', hoodie: '#2e1065', accent: '#a855f7', shoe: '#eab308' },
  { label: 'Riddle Emerald', hoodie: '#052e16', accent: '#22c55e', shoe: '#facc15' },
  { label: 'Shangri-La Sky', hoodie: '#0f172a', accent: '#38bdf8', shoe: '#fde047' },
];

const RIG_ANIM_STATES: RigAnimationState[] = [
  'idle',
  'walk',
  'jump',
  'talk',
  'float',
  'attack',
  'guard',
  'hurt',
  'celebrate',
];

function downloadJsonFile(filename: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const CustomizationDrawer: React.FC<CustomizationDrawerProps> = ({
  open,
  config,
  dialogueEntries,
  rigs,
  onUpdateConfig,
  onResetConfig,
  onUpdateDialogueEntries,
  onPreviewDialogue,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('protagonist');
  const [selectedDialogueId, setSelectedDialogueId] = useState<string>(
    dialogueEntries[0]?.id ?? 'intro-gallery'
  );
  const [inspectAnim, setInspectAnim] = useState<RigAnimationState>('idle');
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(drawerRef, open);

  const selectedEntry = useMemo(
    () => dialogueEntries.find((e) => e.id === selectedDialogueId) ?? dialogueEntries[0],
    [dialogueEntries, selectedDialogueId]
  );

  if (!open) return null;

  const protagonistRig = rigs['protagonist-juggalo'];

  const handlePresetChange = (presetId: PaperMarioPresetId) => {
    const preset = mechanics.presets[presetId];
    onUpdateConfig({
      ...config,
      paperMarioPreset: presetId,
      rigVisualOverrides: {
        strokeWidth: preset.strokeWidth,
        stickerBorderWidth: preset.stickerBorderWidth,
        flipDurationMs: preset.flipDurationMs,
      },
    });
  };

  const handleLineTextChange = (lineIndex: number, nextText: string) => {
    const updated = dialogueEntries.map((entry) => {
      if (entry.id !== selectedDialogueId) return entry;
      return {
        ...entry,
        lines: entry.lines.map((line, i) => (i === lineIndex ? { ...line, text: nextText } : line)),
      };
    });
    onUpdateDialogueEntries(updated);
  };

  const handleAppendTag = (lineIndex: number, snippet: string) => {
    const currentText = selectedEntry?.lines[lineIndex]?.text ?? '';
    handleLineTextChange(lineIndex, `${currentText} ${snippet}`.trim());
  };

  return (
    <div
      ref={drawerRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Customization Studio Drawer"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-xl h-full bg-[#140e20] border-l-[3px] border-stone-950 flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#1d1330] border-b-[3px] border-stone-950 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-extrabold text-xl text-stone-100">
              Customization Studio
            </h2>
            <p className="text-xs text-stone-400">
              Live-edit protagonist, Paper Mario feel, dialogue, and export JSON configs
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetConfig}
              title="Reset to defaults"
              aria-label="Reset customization defaults"
              className="paper-btn px-2.5 py-1.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Customization Studio"
              className="paper-btn w-8 h-8 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Tabs */}
        <div
          className="px-4 py-2.5 bg-[#100b1a] border-b border-stone-800 grid grid-cols-4 gap-1.5"
          role="tablist"
        >
          {(
            [
              { id: 'protagonist', label: 'Protagonist', icon: Sparkles },
              { id: 'feel', label: 'PM Feel', icon: Sliders },
              { id: 'dialogue', label: 'Dialogue', icon: MessageSquareText },
              { id: 'rigs', label: 'Rigs & Export', icon: Layers },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={`px-2 py-2 rounded-md text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-stone-950 border-2 border-stone-950'
                    : 'bg-stone-900 text-stone-300 hover:text-stone-100 border border-stone-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {activeTab === 'protagonist' && (
            <>
              {/* Live Rig Preview */}
              <div className="rounded-xl bg-[#0c0814] border-2 border-stone-800 p-4 flex items-center justify-between gap-4">
                <div className="w-36 h-36 rounded-lg bg-[#191128] border-2 border-stone-950 flex items-center justify-center shrink-0">
                  {protagonistRig && (
                    <PaperDollRig
                      rig={protagonistRig}
                      animation="idle"
                      width={116}
                      height={136}
                      strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                      stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                      flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                    />
                  )}
                </div>
                <div className="flex-1 space-y-2.5">
                  <label className="block">
                    <span className="text-xs font-semibold text-stone-400">Display Name</span>
                    <input
                      type="text"
                      value={config.protagonist.displayName}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          protagonist: { ...config.protagonist, displayName: e.target.value },
                        })
                      }
                      className="mt-1 w-full px-3 py-1.5 rounded-md bg-stone-900 border border-stone-700 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {HOODIE_THEMES.map((theme) => (
                      <button
                        key={theme.label}
                        type="button"
                        onClick={() =>
                          onUpdateConfig({
                            ...config,
                            protagonist: {
                              ...config.protagonist,
                              hoodieColor: theme.hoodie,
                              accentColor: theme.accent,
                              shoeColor: theme.shoe,
                            },
                          })
                        }
                        className="px-2.5 py-1.5 rounded bg-stone-900 hover:bg-stone-800 border border-stone-700 text-xs font-medium text-stone-200 flex items-center gap-2 cursor-pointer"
                      >
                        <span
                          className="w-3 h-3 rounded-sm border border-stone-950 shrink-0"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span className="truncate">{theme.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Facepaint & Hand Prop Selectors */}
              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-semibold text-stone-300">Facepaint Preset</span>
                  <select
                    value={config.protagonist.facepaintPreset}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        protagonist: {
                          ...config.protagonist,
                          facepaintPreset: e.target.value as FacepaintPresetId,
                        },
                      })
                    }
                    className="mt-1.5 w-full px-3 py-2 rounded-md bg-stone-900 border border-stone-700 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  >
                    {FACEPAINT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-stone-300">Hand Prop</span>
                  <select
                    value={config.protagonist.propPreset}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        protagonist: {
                          ...config.protagonist,
                          propPreset: e.target.value as PropPresetId,
                        },
                      })
                    }
                    className="mt-1.5 w-full px-3 py-2 rounded-md bg-stone-900 border border-stone-700 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  >
                    {PROP_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Color Pickers */}
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { key: 'hoodieColor', label: 'Hoodie' },
                    { key: 'accentColor', label: 'Accent' },
                    { key: 'shoeColor', label: 'Shoes' },
                  ] as const
                ).map(({ key, label }) => (
                  <label
                    key={key}
                    className="p-3 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-stone-300">{label}</span>
                    <input
                      type="color"
                      value={config.protagonist[key]}
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          protagonist: { ...config.protagonist, [key]: e.target.value },
                        })
                      }
                      className="w-8 h-7 rounded border border-stone-700 bg-transparent cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </>
          )}

          {activeTab === 'feel' && (
            <>
              <div>
                <h3 className="text-xs font-bold text-stone-400 mb-2.5">
                  Paper Mario Trilogy Feel Presets
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {(['pm64', 'ttyd', 'spm'] as PaperMarioPresetId[]).map((presetId) => {
                    const preset = mechanics.presets[presetId];
                    const selected = config.paperMarioPreset === presetId;
                    return (
                      <button
                        key={presetId}
                        type="button"
                        onClick={() => handlePresetChange(presetId)}
                        className={`text-left p-3.5 rounded-lg border-2 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-amber-400/15 border-amber-400 text-stone-100'
                            : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-sm">{preset.label}</span>
                          <span className="font-mono-num text-xs text-stone-400">
                            {preset.strokeWidth}px ink · {preset.flipDurationMs}ms flip ·{' '}
                            {preset.actionCommandWindowMs}ms AC
                          </span>
                        </div>
                        <p className="text-xs text-stone-400 mt-1">{preset.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Manual Sliders */}
              <div className="space-y-4 pt-2 border-t border-stone-800">
                <label className="block">
                  <div className="flex justify-between text-xs font-semibold text-stone-300 mb-1">
                    <span>Ink Stroke Width</span>
                    <span className="font-mono-num">{config.rigVisualOverrides.strokeWidth.toFixed(1)} px</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={5}
                    step={0.1}
                    value={config.rigVisualOverrides.strokeWidth}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        rigVisualOverrides: {
                          ...config.rigVisualOverrides,
                          strokeWidth: parseFloat(e.target.value),
                        },
                      })
                    }
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-semibold text-stone-300 mb-1">
                    <span>White Sticker Halo</span>
                    <span className="font-mono-num">
                      {config.rigVisualOverrides.stickerBorderWidth.toFixed(1)} px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={0.2}
                    value={config.rigVisualOverrides.stickerBorderWidth}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        rigVisualOverrides: {
                          ...config.rigVisualOverrides,
                          stickerBorderWidth: parseFloat(e.target.value),
                        },
                      })
                    }
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-semibold text-stone-300 mb-1">
                    <span>Paper-Flip Duration</span>
                    <span className="font-mono-num">{config.rigVisualOverrides.flipDurationMs} ms</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={320}
                    step={10}
                    value={config.rigVisualOverrides.flipDurationMs}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        rigVisualOverrides: {
                          ...config.rigVisualOverrides,
                          flipDurationMs: parseInt(e.target.value, 10),
                        },
                      })
                    }
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-semibold text-stone-300 mb-1">
                    <span>Web Audio SFX Volume</span>
                    <span className="font-mono-num">
                      {config.sfxEnabled ? `${Math.round(config.sfxVolume * 100)}%` : 'Muted'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={config.sfxVolume}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        sfxEnabled: parseFloat(e.target.value) > 0,
                        sfxVolume: parseFloat(e.target.value),
                      })
                    }
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs font-semibold text-stone-300 mb-1">
                    <span>Screen Shake Strength</span>
                    <span className="font-mono-num">
                      {Math.round((config.shakeStrength ?? 1) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={config.shakeStrength ?? 1}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        shakeStrength: parseFloat(e.target.value),
                      })
                    }
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-lg bg-stone-900 border border-stone-800 cursor-pointer">
                  <span className="text-xs font-semibold text-stone-300">
                    Reduce Flashing (WCAG Safe Tint)
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(config.reduceFlashing)}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, reduceFlashing: e.target.checked })
                    }
                    className="w-4 h-4 accent-amber-400"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-lg bg-stone-900 border border-stone-800 cursor-pointer">
                  <span className="text-xs font-semibold text-stone-300">
                    Show Pedestal Proximity Markers
                  </span>
                  <input
                    type="checkbox"
                    checked={config.showDebugHitboxes}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, showDebugHitboxes: e.target.checked })
                    }
                    className="w-4 h-4 accent-amber-400"
                  />
                </label>
              </div>
            </>
          )}

          {activeTab === 'dialogue' && selectedEntry && (
            <div className="space-y-4">
              <div className="flex items-end gap-2">
                <label className="flex-1 block">
                  <span className="text-xs font-semibold text-stone-300">Select Dialogue Entry</span>
                  <select
                    value={selectedDialogueId}
                    onChange={(e) => setSelectedDialogueId(e.target.value)}
                    className="mt-1.5 w-full px-3 py-2 rounded-md bg-stone-900 border border-stone-700 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                  >
                    {dialogueEntries.map((entry) => (
                      <option key={entry.id} value={entry.id}>
                        {entry.label} ({entry.id})
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onPreviewDialogue(selectedEntry.id);
                  }}
                  className="paper-btn px-3.5 py-2 rounded-md bg-purple-600 hover:bg-purple-500 text-stone-50 text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  Preview Live
                </button>
              </div>

              <div className="space-y-3">
                {selectedEntry.lines.map((line, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-stone-900 border border-stone-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-300">
                        Line {idx + 1}: {line.speaker}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleAppendTag(idx, '[wave]wavy[/wave]')}
                          className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 font-mono text-[11px] cursor-pointer"
                        >
                          +wave
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAppendTag(idx, '[shake]shaky[/shake]')}
                          className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 font-mono text-[11px] cursor-pointer"
                        >
                          +shake
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAppendTag(idx, '[color=#fbbf24]gold[/color]')}
                          className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-300 font-mono text-[11px] cursor-pointer"
                        >
                          +color
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={3}
                      value={line.text}
                      onChange={(e) => handleLineTextChange(idx, e.target.value)}
                      className="w-full px-2.5 py-2 rounded bg-[#0c0814] border border-stone-700 text-sm text-stone-100 focus:outline-none focus:border-amber-400 font-sans"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => downloadJsonFile('dialogue.json', dialogueEntries)}
                className="w-full paper-btn py-2.5 px-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Updated dialogue.json</span>
              </button>
            </div>
          )}

          {activeTab === 'rigs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                  <span>Animation State:</span>
                  <select
                    value={inspectAnim}
                    onChange={(e) => setInspectAnim(e.target.value as RigAnimationState)}
                    className="px-2.5 py-1.5 rounded bg-stone-900 border border-stone-700 text-xs text-stone-100"
                  >
                    {RIG_ANIM_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={() => downloadJsonFile('customizationConfig.json', config)}
                  className="paper-btn px-3 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Config JSON</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {Object.values(rigs).map((rig) => (
                  <div
                    key={rig.id}
                    className="p-2.5 rounded-lg bg-[#0c0814] border border-stone-800 flex flex-col items-center text-center"
                  >
                    <PaperDollRig
                      rig={rig}
                      animation={inspectAnim}
                      talking={inspectAnim === 'talk'}
                      width={82}
                      height={96}
                      strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                      stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                      flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                    />
                    <span className="mt-1.5 text-[11px] font-bold text-stone-200 leading-tight">
                      {rig.label}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500 truncate w-full">
                      {rig.id}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
