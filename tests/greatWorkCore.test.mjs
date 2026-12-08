import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_OPEN_ROOMS,
  ROOMS,
  createInitialProgress,
  normalizeProgress,
  parseProgress,
  serializeProgress,
  matchesVaultSequence,
  runIntegrityTrial
} from '../lib/greatWorkCore.ts';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  };
}

test('room registry has unique IDs and complete metadata', () => {
  assert.equal(new Set(ROOMS.map(room => room.id)).size, ROOMS.length);
  assert.ok(ROOMS.every(room => room.title && room.subtitle && room.symbol && room.detail));
});

test('initial progress opens only the intended entry rooms', () => {
  assert.deepEqual(createInitialProgress().openedRooms, DEFAULT_OPEN_ROOMS);
});

test('normalization removes unknown rooms and duplicate discoveries', () => {
  const result = normalizeProgress({
    discoveries: ['first', 'first', '', 7],
    openedRooms: ['archive', 'vault', 'unknown', 'vault'],
    completedTrial: false
  });
  assert.deepEqual(result.discoveries, ['first']);
  assert.deepEqual(result.openedRooms, ['archive', 'observatory', 'garden', 'vault']);
});

test('a completed integrity trial always implies Forge access', () => {
  const result = normalizeProgress({ completedTrial: true, openedRooms: [] });
  assert.equal(result.openedRooms.includes('forge'), true);
});

test('corrupt and absent persistence data falls back safely', () => {
  assert.deepEqual(parseProgress('{broken'), createInitialProgress());
  assert.deepEqual(parseProgress(null), createInitialProgress());
});

test('progress survives a serialization round trip', () => {
  const progress = { ...createInitialProgress(), discoveries: ['glyph-sequence'], openedRooms: [...DEFAULT_OPEN_ROOMS, 'vault'] };
  assert.deepEqual(parseProgress(serializeProgress(progress)), progress);
});

test('vault glyph sequence is order-sensitive', () => {
  assert.equal(matchesVaultSequence(['☉', '☽', '✳']), true);
  assert.equal(matchesVaultSequence(['☽', '☉', '✳']), false);
  assert.equal(matchesVaultSequence(['☉', '☽']), false);
});

test('integrity trial passes against working browser storage', () => {
  const results = runIntegrityTrial(memoryStorage());
  assert.equal(results.length, 6);
  assert.ok(results.every(result => result.passed), JSON.stringify(results));
});

test('integrity trial detects unavailable browser storage', () => {
  const brokenStorage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); }
  };
  const results = runIntegrityTrial(brokenStorage);
  assert.equal(results.find(result => result.id === 'browser-storage')?.passed, false);
  assert.equal(results.some(result => !result.passed), true);
});
