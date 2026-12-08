import React, { useEffect, useMemo, useState } from 'react';
import Observatory from './Observatory';
import CipherLaboratory from './CipherLaboratory';
import ArchiveLibrary from './ArchiveLibrary';
import ArsNotoriaExhibit from './ArsNotoriaExhibit';
import {
  parseProgress,
  matchesVaultSequence,
  runIntegrityTrial,
  ROOMS,
  STORAGE_KEY,
  createInitialProgress,
  type Progress,
  type RoomId,
  type TrialResult
} from '../lib/greatWorkCore';

function loadProgress(): Progress {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return createInitialProgress();
  }
}

export default function GreatWork() {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);
  const [trialResults, setTrialResults] = useState<TrialResult[]>([]);
  const [glyphs, setGlyphs] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      setToast('Local storage is unavailable. Exploration will not persist after this session.');
    }
  }, [progress]);

  const active = useMemo(() => ROOMS.find(room => room.id === activeRoom) ?? null, [activeRoom]);
  const recordDiscovery = (id: string, message: string) => {
    setProgress(current => ({
      ...current,
      discoveries: current.discoveries.includes(id) ? current.discoveries : [...current.discoveries, id]
    }));
    setToast(message);
  };

  const runTrial = () => {
    const results = runIntegrityTrial({
      getItem: key => window.localStorage.getItem(key),
      setItem: (key, value) => window.localStorage.setItem(key, value),
      removeItem: key => window.localStorage.removeItem(key)
    });
    setTrialResults(results);
    if (results.every(result => result.passed)) {
      setProgress(current => ({
        ...current,
        completedTrial: true,
        openedRooms: Array.from(new Set([...current.openedRooms, 'forge']))
      }));
      recordDiscovery('integrity-trial', 'World Integrity Trial passed. The Forge is open.');
      return;
    }
    setToast('One or more checks failed. Review the results before proceeding.');
  };

  const clickGlyph = (glyph: string) => {
    const next = [...glyphs, glyph].slice(-3);
    setGlyphs(next);
    if (matchesVaultSequence(next)) {
      setProgress(current => ({
        ...current,
        openedRooms: Array.from(new Set([...current.openedRooms, 'vault'])),
        discoveries: current.discoveries.includes('glyph-sequence')
          ? current.discoveries
          : [...current.discoveries, 'glyph-sequence']
      }));
      setToast('A hidden door has opened. Sequence recognized.');
      setGlyphs([]);
    }
  };

  const reset = () => {
    setProgress(createInitialProgress());
    setActiveRoom(null);
    setGlyphs([]);
    setTrialResults([]);
    setToast('Local exploration progress reset.');
  };

  return (
    <div className="min-h-screen text-slate-100">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="relative overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 p-8 md:p-12">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-amber-300">HeavenzFire · An interactive engineering world</p>
            <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">THE GREAT <span className="text-orange-400">WORK</span></h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">A world built for curious minds and determined makers. Follow clues, explore ideas, test what is real, and uncover the next door.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-mono text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">✦ {progress.discoveries.length} discoveries</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">⌂ {progress.openedRooms.length} / {ROOMS.length} rooms open</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">◈ Progress stored locally</span>
            </div>
          </div>
        </header>

        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div><p className="font-mono text-xs uppercase tracking-[0.25em] text-orange-400">Choose a passage</p><h2 className="mt-2 text-2xl font-bold">Explore the environments</h2></div>
            <span className="hidden text-xs text-slate-500 md:block">Some doors are earned. Others are found.</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {ROOMS.filter(room => room.id !== 'vault').map(room => {
              const locked = !progress.openedRooms.includes(room.id);
              return (
                <button key={room.id} onClick={() => !locked && setActiveRoom(room.id)} disabled={locked} className={`group rounded-2xl border p-6 text-left transition-all ${locked ? 'cursor-not-allowed border-slate-800 bg-slate-900/30 opacity-50' : 'border-slate-800 bg-slate-900/70 hover:-translate-y-1 hover:border-orange-400/50 hover:bg-slate-900'}`}>
                  <div className="flex items-start justify-between"><span className="text-4xl text-amber-300 transition-transform group-hover:scale-110">{room.symbol}</span><span className="text-xs font-mono text-slate-500">{locked ? 'LOCKED' : 'OPEN ↗'}</span></div>
                  <h3 className="mt-5 text-xl font-bold">{room.title}</h3><p className="mt-2 text-sm text-slate-400">{room.subtitle}</p>
                </button>
              );
            })}
            {progress.openedRooms.includes('vault') && (
              <button onClick={() => setActiveRoom('vault')} className="rounded-2xl border border-fuchsia-400/40 bg-gradient-to-br from-fuchsia-950/40 to-slate-900 p-6 text-left hover:border-fuchsia-300">
                <span className="text-4xl text-fuchsia-200">⌘</span><p className="mt-5 text-xl font-bold">The Hidden Vault</p><p className="mt-2 text-sm text-fuchsia-200/70">You followed the glyphs. The door is yours.</p>
              </button>
            )}
          </div>
        </section>

        {active && (
          <section className="rounded-2xl border border-orange-400/30 bg-slate-900/80 p-7">
            <div className="flex items-start justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-widest text-orange-400">Environment opened</p><h2 className="mt-2 text-3xl font-bold">{active.symbol} {active.title}</h2></div><button onClick={() => setActiveRoom(null)} className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">Close ×</button></div>
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">{active.detail}</p>
            {active.id === 'forge' && <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-4"><p className="font-mono text-xs text-emerald-300">WORLD CHECKS PASSED</p><p className="mt-2 text-sm text-slate-300">The Forge is open because the room registry, progress serialization, glyph parser, and browser storage checks passed. Repository build and test status are reported separately by CI.</p></div>}
            {active.id === 'vault' && <div className="mt-6 flex gap-3 text-3xl">{['☉','☽','✳'].map(glyph => <span key={glyph} className="rounded-xl border border-fuchsia-300/20 bg-fuchsia-950/40 p-4">{glyph}</span>)}</div>}
          </section>
        )}

        {active?.id === 'observatory' && <Observatory />}
        {active?.id === 'archive' && <><ArchiveLibrary /><ArsNotoriaExhibit onDiscover={() => recordDiscovery('ars-notoria-chamber', 'Ars Notoria chamber recorded in your journal.')} /><CipherLaboratory /></>}

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-orange-400">The World Integrity Trial</p><h2 className="mt-2 text-xl font-bold">Earn the Forge key</h2><p className="mt-2 text-sm text-slate-400">Checks the live room registry, progress serialization, glyph parser, and browser storage. This is an application-level check, not a substitute for repository CI.</p>
            <button onClick={runTrial} className="mt-5 rounded-xl bg-orange-500 px-5 py-3 font-bold text-slate-950 transition hover:bg-orange-400"> {progress.completedTrial ? 'Run trial again ✓' : 'Run Integrity Trial →'}</button>
            {trialResults.length > 0 && <ul className="mt-5 space-y-2">{trialResults.map(result => <li key={result.id} className="flex gap-2 text-sm"><span className={result.passed ? 'text-emerald-400' : 'text-red-400'}>{result.passed ? '✓' : '×'}</span><span className="text-slate-300">{result.label}</span></li>)}</ul>}
            {progress.completedTrial && <p className="mt-3 text-sm text-emerald-300">Forge unlocked and recorded in local progress.</p>}
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-fuchsia-300">A quiet secret</p><h2 className="mt-2 text-xl font-bold">The three-glyph passage</h2><p className="mt-2 text-sm text-slate-400">A sequence is hidden in plain sight. Tap the symbols in the correct order to reveal a fifth environment.</p>
            <div className="mt-5 flex flex-wrap gap-3">{['☉','☽','✳','𓂀','⚒'].map(glyph => <button key={glyph} onClick={() => clickGlyph(glyph)} className="h-14 w-14 rounded-xl border border-slate-700 bg-slate-950 text-2xl text-amber-200 transition hover:border-fuchsia-300 hover:bg-fuchsia-950/40">{glyph}</button>)}</div>
            <p className="mt-3 font-mono text-xs text-slate-500">Sequence buffer: {glyphs.length ? glyphs.join(' ') : '—'}</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-widest text-slate-500">Discovery journal</p><h2 className="mt-2 text-xl font-bold">Your trail through the Work</h2></div><button onClick={reset} className="text-xs text-slate-500 underline hover:text-slate-300">Reset local progress</button></div>
          {progress.discoveries.length ? <ul className="mt-5 space-y-2">{progress.discoveries.map(id => <li key={id} className="flex items-center gap-3 text-sm text-slate-300"><span className="text-amber-300">✧</span>{id.replace(/-/g, ' ')}</li>)}</ul> : <p className="mt-4 text-sm text-slate-500">No discoveries recorded yet. Every great expedition starts with one step.</p>}
        </section>
        <footer className="pb-8 text-center font-mono text-xs text-slate-600">A LIGHT IN THE DARK · BUILT TO BE EXPLORED · BUILT TO BE VERIFIED</footer>
      </div>
      {toast && <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-amber-300/30 bg-slate-900 px-5 py-3 text-sm text-amber-100 shadow-2xl">{toast}</div>}
    </div>
  );
}
