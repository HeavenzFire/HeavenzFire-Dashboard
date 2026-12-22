const WORDS = [
  'amber','birch','cinder','dawn','ember','fable','garden','harbor','ivory','juniper',
  'kingdom','lantern','meadow','north','orchid','pollen','quartz','river','silver','thistle',
  'umber','velvet','willow','xenon','yellow','zephyr'
] as const;

export type EncodedMessage = { coverText: string; ignoredCharacters: string[] };

export function encodeAcrostic(message: string): EncodedMessage {
  const ignoredCharacters: string[] = [];
  const groups = message.toUpperCase().split('').map(character => {
    if (character === ' ') return '/';
    const index = character.charCodeAt(0) - 65;
    if (index >= 0 && index < 26) return WORDS[index];
    ignoredCharacters.push(character);
    return '';
  }).filter(Boolean);
  return { coverText: groups.join(' '), ignoredCharacters };
}

export function decodeAcrostic(coverText: string): string {
  return coverText.trim().split(/\s+/).filter(Boolean).map(token => {
    if (token === '/') return ' ';
    const initial = token[0].toLowerCase();
    const index = initial.charCodeAt(0) - 97;
    if (index < 0 || index > 25) throw new Error(`Invalid carrier token: ${token}`);
    return String.fromCharCode(65 + index);
  }).join('');
}
