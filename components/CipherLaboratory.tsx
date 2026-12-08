import React, { useMemo, useState } from 'react';
import { decodeAcrostic, encodeAcrostic } from '../lib/trithemiusCipher';

const SAMPLE = 'KNOWLEDGE IS POWER';

export default function CipherLaboratory() {
  const [message, setMessage] = useState(SAMPLE);
  const [coverText, setCoverText] = useState(() => encodeAcrostic(SAMPLE).coverText);
  const [error, setError] = useState('');
  const encoded = useMemo(() => encodeAcrostic(message), [message]);
  const decoded = useMemo(() => {
    try { return decodeAcrostic(coverText); } catch { return ''; }
  }, [coverText]);

  const encode = () => { setCoverText(encoded.coverText); setError(''); };
  const decode = () => {
    try { setMessage(decodeAcrostic(coverText)); setError(''); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Unable to decode this carrier text.'); }
  };

  return (
    <div className="mt-6 space-y-5">
      <div className="rounded-2xl border border-amber-300/20 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20 p-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-300">Archive exhibit · Cipher study 001</p>
        <h3 className="mt-2 text-2xl font-bold text-white">The Acrostic Carrier</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">Hide alphabetic characters in the first letters of ordinary-looking carrier words. A slash represents a space. Edit either side, encode, then decode to inspect the reversible transformation.</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <label className="block"><span className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Plaintext · A–Z and spaces</span><textarea value={message} onChange={event => setMessage(event.target.value)} rows={4} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-sm text-white outline-none focus:border-amber-300" /></label>
          <label className="block"><span className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Carrier text · editable</span><textarea value={coverText} onChange={event => setCoverText(event.target.value)} rows={4} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-sm text-white outline-none focus:border-amber-300" /></label>
        </div>
        <div className="mt-4 flex flex-wrap gap-3"><button onClick={encode} className="rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-950 hover:bg-amber-200">Encode message →</button><button onClick={decode} className="rounded-lg border border-amber-200/40 px-5 py-3 font-semibold text-amber-100 hover:bg-amber-950/40">← Decode carrier</button><button onClick={() => { setMessage(SAMPLE); setCoverText(encodeAcrostic(SAMPLE).coverText); setError(''); }} className="rounded-lg border border-slate-700 px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Reset example</button></div>
        {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-black/20 p-4"><p className="font-mono text-xs uppercase text-slate-500">Decoded preview</p><p className="mt-2 break-words font-mono text-lg text-emerald-200">{decoded || '—'}</p></div>
          <div className="rounded-xl border border-slate-800 bg-black/20 p-4"><p className="font-mono text-xs uppercase text-slate-500">Encoding notes</p><p className="mt-2 text-sm text-slate-300">Alphabetic characters: {encoded.coverText ? encoded.coverText.split(/\s+/).filter(token => token !== '/').length : 0}</p><p className="mt-1 text-sm text-slate-300">Ignored characters: {encoded.ignoredCharacters.length ? encoded.ignoredCharacters.join(' ') : 'none'}</p></div>
        </div>
      </div>
      <div className="rounded-xl border border-amber-300/20 bg-amber-950/10 p-4 text-xs leading-relaxed text-slate-400"><strong className="text-amber-100">Historical boundary:</strong> This is a deliberately simple, modern teaching model of an acrostic/null-cipher carrier. It is not presented as Trithemius's actual method, not secure encryption, and not a reconstruction of the *Steganographia*. The exhibit makes the distinction between a working demonstration and a historical claim explicit.</div>
    </div>
  );
}
