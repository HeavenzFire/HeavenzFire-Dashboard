import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeAcrostic, decodeAcrostic } from '../lib/trithemiusCipher.ts';

test('round-trips uppercase messages and spaces', () => {
  const message = 'KNOWLEDGE IS POWER';
  const encoded = encodeAcrostic(message);
  assert.equal(decodeAcrostic(encoded.coverText), message);
  assert.deepEqual(encoded.ignoredCharacters, []);
});

test('normalizes lowercase input', () => {
  assert.equal(decodeAcrostic(encodeAcrostic('hello world').coverText), 'HELLO WORLD');
});

test('reports unsupported punctuation instead of silently encoding it', () => {
  const encoded = encodeAcrostic('HELLO, WORLD!');
  assert.deepEqual(encoded.ignoredCharacters, [',', '!']);
  assert.equal(decodeAcrostic(encoded.coverText), 'HELLO WORLD');
});

test('rejects empty-initial carrier tokens', () => {
  assert.throws(() => decodeAcrostic('123'), /Invalid carrier token/);
});
