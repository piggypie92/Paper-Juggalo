import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Check,
  Copy,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PMTTYD_MODEL_MANIFEST,
  filterPmttydModels,
  getPaperCarnivalReferenceCounts,
  isPaperCarnivalPick,
  type PmttydModelReference,
} from '../data/pmttydModelReferences';

type RefBackdrop = 'dark' | 'grid' | 'paper';

const TAG_LABELS: Record<string, string> = {
  'party-rig': 'Party Rig',
  'protagonist-scale': 'Hero Scale',
  'partner-rig': 'Partner Rig',
  'floating-spirit': 'Floating Spirit',
  'battle-stage': 'Battle Stage',
  'proscenium-ref': 'Proscenium',
  'boss-silhouette': 'Boss Scale',
  'spirit-boss-ref': 'Spirit Boss',
  'enemy-rig': 'Enemy Rig',
  'vfx-ref': 'VFX',
  'prop-ref': 'Prop',
  'diorama-ref': 'Diorama',
  'npc-silhouette': 'NPC Silhouette',
  'carnival-cast-ref': 'Carnival Cast',
  'legacy-study': 'Legacy Study',
};

interface TtydModelReferenceBrowserProps {
  initialSelectedModelId?: string | null;
}

export const TtydModelReferenceBrowser: React.FC<TtydModelReferenceBrowserProps> = ({
  initialSelectedModelId = null,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [only3dPreview, setOnly3dPreview] = useState<boolean>(false);
  const [onlyPicks, setOnlyPicks] = useState<boolean>(false);
  const [backdrop, setBackdrop] = useState<RefBackdrop>('dark');
  const [selectedModelId, setSelectedModelId] = useState<string>(
    initialSelectedModelId ?? PMTTYD_MODEL_MANIFEST.models[0]?.id ?? ''
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!initialSelectedModelId) return;
    setSelectedCategoryId('all');
    setSearchQuery('');
    setOnly3dPreview(false);
    setOnlyPicks(false);
    setSelectedModelId(initialSelectedModelId);
  }, [initialSelectedModelId]);

  const summary = useMemo(
    () => getPaperCarnivalReferenceCounts(PMTTYD_MODEL_MANIFEST.models),
    []
  );

  const filteredModels = useMemo(
    () =>
      filterPmttydModels(PMTTYD_MODEL_MANIFEST.models, {
        categoryId: selectedCategoryId,
        query: searchQuery,
        only3dPreview,
        onlyPaperCarnivalPicks: onlyPicks,
      }),
    [selectedCategoryId, searchQuery, only3dPreview, onlyPicks]
  );

  const activeModel: PmttydModelReference | null = useMemo(() => {
    const exact = filteredModels.find((m) => m.id === selectedModelId);
    if (exact) return exact;
    return filteredModels[0] ?? PMTTYD_MODEL_MANIFEST.models[0] ?? null;
  }, [filteredModels, selectedModelId]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore if clipboard blocked by iframe policy
    }
  };

  const thumbBackdropStyle: React.CSSProperties =
    backdrop === 'paper'
      ? { backgroundColor: '#f5f0e6' }
      : backdrop === 'grid'
        ? {
            backgroundColor: '#120c1f',
            backgroundImage:
              'linear-gradient(45deg, #1b132e 25%, transparent 25%), linear-gradient(-45deg, #1b132e 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1b132e 75%), linear-gradient(-45deg, transparent 75%, #1b132e 75%)',
            backgroundSize: '16px 16px',
            backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
          }
        : {
            background: 'radial-gradient(circle at 50% 45%, #24173c 0%, #0d0818 82%)',
          };

  return (
    <div
      className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[248px_1fr_340px]"
      data-testid="ttyd-reference-browser"
    >
      {/* Left Sidebar: Categories & Quick Filters */}
      <aside className="bg-[#120c1f] border-r-2 border-stone-900 overflow-y-auto p-3 space-y-4">
        <div className="rounded-lg bg-[#191129] border border-stone-800 p-2.5 space-y-2">
          {PMTTYD_MODEL_MANIFEST.gameIcon.localPath && (
            <img
              src={PMTTYD_MODEL_MANIFEST.gameIcon.localPath}
              alt="Paper Mario: The Thousand-Year Door"
              className="w-full h-auto rounded border border-stone-800 object-cover"
            />
          )}
          <div className="text-xs font-extrabold text-amber-300 leading-tight">
            {PMTTYD_MODEL_MANIFEST.gameTitle}
          </div>
          <div className="text-[10px] text-stone-400 leading-snug">
            {summary.total} models indexed · {summary.downloadedThumbnails} local previews cached
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="px-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400">
            Quick Filters
          </div>
          <button
            type="button"
            onClick={() => setOnlyPicks((v) => !v)}
            className={`w-full px-2.5 py-2 rounded-lg border text-left text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
              onlyPicks
                ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                : 'bg-[#191129] border-stone-800 text-stone-200 hover:border-stone-600'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Paper Carnival Picks</span>
            </span>
            <span className="font-mono-num text-[10px] text-stone-400">
              {summary.paperCarnivalPicks}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setOnly3dPreview((v) => !v)}
            className={`w-full px-2.5 py-2 rounded-lg border text-left text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
              only3dPreview
                ? 'bg-cyan-400/20 border-cyan-400 text-cyan-200'
                : 'bg-[#191129] border-stone-800 text-stone-200 hover:border-stone-600'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Box className="w-3.5 h-3.5 text-cyan-400" />
              <span>Has 3D Preview</span>
            </span>
            <span className="font-mono-num text-[10px] text-stone-400">
              {summary.with3dPreview}
            </span>
          </button>
        </div>

        <div className="space-y-1">
          <div className="px-1.5 mb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              Categories
            </span>
            <span className="text-[10px] font-mono-num text-stone-500">
              {PMTTYD_MODEL_MANIFEST.categories.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCategoryId('all')}
            className={`w-full px-2.5 py-2 rounded-lg border text-left text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
              selectedCategoryId === 'all'
                ? 'bg-amber-400/15 border-amber-400 text-amber-200'
                : 'bg-[#191129] border-stone-800/80 text-stone-200 hover:border-stone-600'
            }`}
          >
            <span>All Models</span>
            <span className="font-mono-num text-[10px] text-stone-400">
              {PMTTYD_MODEL_MANIFEST.totalModels}
            </span>
          </button>

          {PMTTYD_MODEL_MANIFEST.categories.map((cat) => {
            const isSelected = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`w-full px-2.5 py-2 rounded-lg border text-left text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-amber-400/15 border-amber-400 text-amber-200'
                    : 'bg-[#191129] border-stone-800/80 text-stone-200 hover:border-stone-600'
                }`}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span className="font-mono-num text-[10px] text-stone-400 shrink-0">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Center: Search Toolbar + Model Thumbnail Grid */}
      <section className="flex flex-col min-h-0 bg-[#0d0818]">
        <div className="px-4 py-2.5 bg-[#150e24] border-b border-stone-800 flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 254 PMTTYD models, IDs, or tags..."
              aria-label="Search PMTTYD models"
              className="w-full pl-8 pr-8 py-1.5 rounded-md bg-[#0e0918] border border-stone-700 focus:border-amber-400 focus:outline-none text-xs text-stone-100 placeholder:text-stone-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono-num text-stone-400">
              Showing {filteredModels.length} / {PMTTYD_MODEL_MANIFEST.totalModels}
            </span>
            <div className="inline-flex rounded-md bg-[#0e0918] border border-stone-800 p-0.5 text-[11px]">
              {(['dark', 'grid', 'paper'] as RefBackdrop[]).map((bg) => (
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
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          {filteredModels.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-stone-400 gap-2 py-12">
              <p className="text-sm font-bold text-stone-200">No models match those filters</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId('all');
                  setSearchQuery('');
                  setOnly3dPreview(false);
                  setOnlyPicks(false);
                }}
                className="px-3 py-1.5 rounded-md bg-amber-400 text-stone-950 text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
              {filteredModels.map((model) => {
                const isSelected = activeModel?.id === model.id;
                const pick = isPaperCarnivalPick(model);
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelectedModelId(model.id)}
                    className={`group rounded-lg border text-left overflow-hidden flex flex-col transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400/15 border-amber-400'
                        : 'bg-[#160f26] border-stone-800 hover:border-stone-600'
                    }`}
                  >
                    <div
                      className="relative aspect-[148/125] w-full flex items-center justify-center overflow-hidden border-b border-stone-800/80"
                      style={thumbBackdropStyle}
                    >
                      {model.localThumbnailPath ? (
                        <img
                          src={model.localThumbnailPath}
                          alt={`${model.name} (${model.categoryName})`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain p-1"
                        />
                      ) : (
                        <span className="text-[10px] font-mono-num text-stone-500">
                          No Preview
                        </span>
                      )}
                      {model.has3dPreview && (
                        <span
                          title="3D Preview available on Models Resource"
                          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-stone-950/85 border border-cyan-400/50 text-[9px] font-extrabold text-cyan-300"
                        >
                          3D
                        </span>
                      )}
                      {pick && (
                        <span
                          title="Key reference for Paper Carnival"
                          className="absolute top-1.5 left-1.5 w-5 h-5 rounded bg-stone-950/85 border border-amber-400/60 flex items-center justify-center text-amber-300"
                        >
                          <Sparkles className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="p-2 space-y-0.5">
                      <div className="text-[11px] font-bold text-stone-100 truncate">
                        {model.name}
                      </div>
                      <div className="text-[10px] text-stone-400 truncate">
                        {model.categoryName}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Right Sidebar: Selected Model Inspector */}
      <aside className="bg-[#130d21] border-l-2 border-stone-900 overflow-y-auto p-4 space-y-4">
        {activeModel ? (
          <>
            <div className="rounded-lg bg-[#1a112b] border border-stone-800 overflow-hidden">
              <div
                className="aspect-[148/125] w-full flex items-center justify-center p-3 border-b border-stone-800"
                style={thumbBackdropStyle}
              >
                {activeModel.localThumbnailPath ? (
                  <img
                    src={activeModel.localThumbnailPath}
                    alt={activeModel.name}
                    className="w-full h-full object-contain"
                    style={{ imageRendering: 'auto' }}
                  />
                ) : (
                  <span className="text-xs text-stone-500">Preview Unavailable</span>
                )}
              </div>
              <div className="p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-amber-300 leading-snug">
                      {activeModel.name}
                    </h3>
                    <p className="text-[11px] text-stone-400">
                      {activeModel.categoryName} · Asset #{activeModel.id}
                    </p>
                  </div>
                  {activeModel.has3dPreview && (
                    <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400/50 text-[10px] font-bold text-cyan-200 shrink-0">
                      3D Mesh
                    </span>
                  )}
                </div>

                {activeModel.paperCarnivalTags.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {activeModel.paperCarnivalTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-[#0e0918] border border-stone-700 text-[10px] font-bold text-stone-200"
                      >
                        {TAG_LABELS[tag] ?? tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#1a112b] border border-stone-800 space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Reference Links &amp; Files
              </h4>

              <div className="space-y-1.5 text-[11px]">
                <div className="text-stone-400">Local Preview Asset</div>
                <div className="px-2 py-1.5 rounded bg-[#0e0918] border border-stone-800 font-mono-num text-[10px] text-stone-200 break-all">
                  {activeModel.localThumbnailPath ?? 'Not cached'}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-1.5 pt-1">
                <a
                  href={activeModel.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open on Models Resource</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText('page', activeModel.pageUrl)}
                  className="px-3 py-1.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === 'page' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied Canonical URL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Models Resource URL</span>
                    </>
                  )}
                </button>
                <a
                  href={activeModel.waybackPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-[#0e0918] hover:bg-stone-900 border border-stone-700 text-stone-300 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Wayback Archive Snapshot</span>
                </a>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#1a112b] border border-stone-800 space-y-1.5 text-[11px] text-stone-400 leading-relaxed">
              <div className="font-bold text-stone-200">Provenance &amp; Archive Note</div>
              <p>
                Catalog and {summary.downloadedThumbnails}/{summary.total} preview PNGs archived
                from Wayback snapshot{' '}
                <span className="font-mono-num text-stone-300">
                  {PMTTYD_MODEL_MANIFEST.waybackTimestamp}
                </span>
                . Use the Models Resource link above in a browser to download raw 3D{' '}
                <span className="font-mono-num text-stone-300">.zip</span> archives.
              </p>
            </div>
          </>
        ) : null}
      </aside>
    </div>
  );
};
