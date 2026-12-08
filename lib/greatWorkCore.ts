export type RoomId = 'archive' | 'observatory' | 'forge' | 'garden' | 'vault';

export type Room = {
  id: RoomId;
  title: string;
  subtitle: string;
  symbol: string;
  detail: string;
};

export type Progress = {
  discoveries: string[];
  completedTrial: boolean;
  openedRooms: RoomId[];
};

export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export const ROOMS: Room[] = [
  { id: 'archive', title: 'The Archive', subtitle: 'History · Sources · Symbolic systems', symbol: '𓂀', detail: 'A provenance-first library for manuscripts, ideas, claims, and their sources. Every historical assertion can be traced to evidence.' },
  { id: 'observatory', title: 'The Observatory', subtitle: 'Mathematics · Models · Experiments', symbol: '✳', detail: 'Explore mathematical structures, run deterministic experiments, and separate measured results from interpretation.' },
  { id: 'forge', title: 'The Forge', subtitle: 'Code · Tests · Engineering', symbol: '⚒', detail: 'Build practical systems, inspect their behavior, and verify their invariants with repeatable tests.' },
  { id: 'garden', title: 'The Garden', subtitle: 'Creative work · Play · Easter eggs', symbol: '❋', detail: 'A space for playful interactions, visual experiments, and unexpected discoveries. Curiosity is the only required credential.' },
  { id: 'vault', title: 'The Hidden Vault', subtitle: 'A secret room · Optional discovery', symbol: '⌘', detail: 'You found the hidden room. It contains a small glyph puzzle and a reminder: the best secrets reward exploration, not exclusion.' }
];

export const DEFAULT_OPEN_ROOMS: RoomId[] = ['archive', 'observatory', 'garden'];
export const STORAGE_KEY = 'heavenzfire.great-work.v1';
export const VAULT_SEQUENCE = ['☉', '☽', '✳'] as const;
export const EMPTY_PROGRESS: Progress = {
  discoveries: [],
  completedTrial: false,
  openedRooms: [...DEFAULT_OPEN_ROOMS]
};

const ROOM_IDS = new Set<RoomId>(ROOMS.map(room => room.id));

export function createInitialProgress(): Progress {
  return {
    discoveries: [],
    completedTrial: false,
    openedRooms: [...DEFAULT_OPEN_ROOMS]
  };
}

export function normalizeProgress(value: unknown): Progress {
  if (!value || typeof value !== 'object') return createInitialProgress();
  const candidate = value as Partial<Progress>;
  const opened = Array.isArray(candidate.openedRooms)
    ? candidate.openedRooms.filter((id): id is RoomId => typeof id === 'string' && ROOM_IDS.has(id as RoomId))
    : [];
  const openedRooms = Array.from(new Set([...DEFAULT_OPEN_ROOMS, ...opened]));
  if (candidate.completedTrial === true && !openedRooms.includes('forge')) openedRooms.push('forge');
  const discoveries = Array.isArray(candidate.discoveries)
    ? Array.from(new Set(candidate.discoveries.filter((id): id is string => typeof id === 'string' && id.length > 0 && id.length <= 120)))
    : [];
  return {
    discoveries,
    completedTrial: candidate.completedTrial === true,
    openedRooms
  };
}

export function parseProgress(raw: string | null): Progress {
  if (!raw) return createInitialProgress();
  try {
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return createInitialProgress();
  }
}

export function serializeProgress(progress: Progress): string {
  return JSON.stringify(normalizeProgress(progress));
}

export function matchesVaultSequence(sequence: readonly string[]): boolean {
  return sequence.length === VAULT_SEQUENCE.length &&
    sequence.every((glyph, index) => glyph === VAULT_SEQUENCE[index]);
}

export type TrialResult = { id: string; label: string; passed: boolean };

export function runIntegrityTrial(storage: StorageLike): TrialResult[] {
  const ids = ROOMS.map(room => room.id);
  const probeKey = 'heavenzfire.great-work.integrity-probe';
  let storageRoundTrip = false;
  let previousValue: string | null = null;
  let hadPreviousValue = false;

  try {
    previousValue = storage.getItem(probeKey);
    hadPreviousValue = previousValue !== null;
    const probe = 'great-work-integrity-v1';
    storage.setItem(probeKey, probe);
    storageRoundTrip = storage.getItem(probeKey) === probe;
  } catch {
    storageRoundTrip = false;
  } finally {
    try {
      if (hadPreviousValue) storage.setItem(probeKey, previousValue as string);
      else storage.removeItem(probeKey);
    } catch {
      storageRoundTrip = false;
    }
  }

  const roundTrip = parseProgress(serializeProgress(createInitialProgress()));
  return [
    { id: 'unique-room-ids', label: 'Room identifiers are unique', passed: new Set(ids).size === ids.length },
    { id: 'complete-room-metadata', label: 'Every room has complete display metadata', passed: ROOMS.every(room => Boolean(room.title && room.subtitle && room.symbol && room.detail)) },
    { id: 'valid-entry-rooms', label: 'Default entry rooms exist in the registry', passed: DEFAULT_OPEN_ROOMS.every(id => ROOM_IDS.has(id)) },
    { id: 'progress-round-trip', label: 'Progress survives serialization and parsing', passed: JSON.stringify(roundTrip) === JSON.stringify(createInitialProgress()) },
    { id: 'vault-sequence', label: 'The glyph sequence parser recognizes the vault key', passed: matchesVaultSequence(VAULT_SEQUENCE) },
    { id: 'browser-storage', label: 'Browser storage can write, read, and restore a probe value', passed: storageRoundTrip }
  ];
}
