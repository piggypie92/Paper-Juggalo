import rawManifest from './pmttydModelReferences.json';

export interface PmttydModelCategory {
  id: string;
  name: string;
  declaredCount: number;
  count: number;
}

export interface PmttydModelReference {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  has3dPreview: boolean;
  pageUrl: string;
  waybackPageUrl: string;
  remoteThumbnailUrl: string;
  waybackThumbnailUrl: string;
  localThumbnailPath: string | null;
  thumbnailStatus: 'downloaded' | 'unavailable' | 'pending';
  thumbnailBytes: number;
  paperCarnivalTags: string[];
}

export interface PmttydModelManifest {
  schemaVersion: string;
  gameTitle: string;
  platform: string;
  sourceSite: string;
  sourceUrl: string;
  archiveSource: string;
  waybackTimestamp: string;
  waybackCatalogUrl: string;
  collectedAt: string;
  accessNotes: string;
  usagePolicy: string;
  gameIcon: {
    remoteUrl: string;
    waybackUrl: string;
    localPath: string | null;
    status: 'downloaded' | 'unavailable';
  };
  totalModels: number;
  downloadedThumbnails: number;
  unavailableThumbnails: number;
  categories: PmttydModelCategory[];
  models: PmttydModelReference[];
}

export interface PmttydFilterOptions {
  categoryId?: string | 'all';
  query?: string;
  only3dPreview?: boolean;
  onlyPaperCarnivalPicks?: boolean;
}

export const PAPER_CARNIVAL_PICK_TAGS = new Set<string>([
  'party-rig',
  'protagonist-scale',
  'partner-rig',
  'floating-spirit',
  'proscenium-ref',
  'spirit-boss-ref',
  'carnival-cast-ref',
]);

export const PMTTYD_MODEL_MANIFEST: PmttydModelManifest =
  rawManifest as PmttydModelManifest;

export function isPaperCarnivalPick(model: PmttydModelReference): boolean {
  return model.paperCarnivalTags.some((tag) => PAPER_CARNIVAL_PICK_TAGS.has(tag));
}

export function filterPmttydModels(
  models: readonly PmttydModelReference[],
  options: PmttydFilterOptions
): PmttydModelReference[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const categoryId = options.categoryId ?? 'all';

  return models.filter((model) => {
    if (categoryId !== 'all' && model.categoryId !== categoryId) {
      return false;
    }
    if (options.only3dPreview && !model.has3dPreview) {
      return false;
    }
    if (options.onlyPaperCarnivalPicks && !isPaperCarnivalPick(model)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystacks = [
        model.name.toLowerCase(),
        model.id.toLowerCase(),
        model.categoryName.toLowerCase(),
        ...model.paperCarnivalTags.map((t) => t.toLowerCase()),
      ];
      if (!haystacks.some((h) => h.includes(normalizedQuery))) {
        return false;
      }
    }
    return true;
  });
}

export function getPaperCarnivalReferenceCounts(
  models: readonly PmttydModelReference[]
): {
  total: number;
  with3dPreview: number;
  paperCarnivalPicks: number;
  downloadedThumbnails: number;
} {
  let with3dPreview = 0;
  let paperCarnivalPicks = 0;
  let downloadedThumbnails = 0;
  for (const m of models) {
    if (m.has3dPreview) with3dPreview++;
    if (isPaperCarnivalPick(m)) paperCarnivalPicks++;
    if (m.thumbnailStatus === 'downloaded' && m.localThumbnailPath) {
      downloadedThumbnails++;
    }
  }
  return {
    total: models.length,
    with3dPreview,
    paperCarnivalPicks,
    downloadedThumbnails,
  };
}
