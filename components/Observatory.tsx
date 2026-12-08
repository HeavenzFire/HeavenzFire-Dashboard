import React, { useMemo, useState } from 'react';
import { runMagicSquareExperiment } from '../lib/magicSquare';

const ORDERS = [3, 5, 7, 9, 11, 13, 15];

export default function Observatory() {
  const [order, setOrder] = useState(3);
  const [runNumber, setRunNumber] = useState(0);
  const result = useMemo(() => runMagicSquareExperiment(order), [order, runNumber]);

  return (
    <div className="mt-7 space-y-6">
      <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/30 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">Experiment 001 · Deterministic number theory</p><h3 className="mt-2 text-2xl font-bold text-white">The Magic Square Laboratory</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Generate a normal odd-order magic square, then independently inspect every row, column, and main diagonal. The pattern is mathematical; the interpretation is yours to explore.</p></div>
          <span className="rounded-full border border-cyan-300/30 px-3 py-1 font-mono text-xs text-cyan-200">LOCAL · NO API</span>
        </div>
        <div className="mt-6 flex flex-wrap items-end gap-4">
          <label className="block"><span className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-400">Square order</span><select value={order} onChange={event => setOrder(Number(event.target.value))} className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white">{ORDERS.map(value => <option key={value} value={value}>{value} × {value}</option>)}</select></label>
          <button onClick={() => setRunNumber(value => value + 1)} className="rounded-lg bg-cyan-300 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-200">Run experiment ↻</button>
          <span className="pb-3 text-xs text-slate-500">Run #{runNumber + 1} · Same inputs produce the same result</span>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)]">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
          <div className="mb-4 flex items-center justify-between"><h4 className="font-semibold text-white">Generated matrix</h4><span className="font-mono text-xs text-slate-500">n = {order}</span></div>
          <div className="mx-auto grid max-w-xl gap-1.5" style={{ gridTemplateColumns: `repeat(${order}, minmax(0, 1fr))` }}>
            {result.cells.flatMap((row, rowIndex) => row.map((value, columnIndex) => (
              <div key={`${rowIndex}-${columnIndex}`} className="flex aspect-square items-center justify-center rounded-md border border-cyan-300/10 bg-cyan-950/30 font-mono text-sm font-semibold text-cyan-100 sm:text-base">{value}</div>
            )))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Invariant</p><p className="mt-2 text-4xl font-black text-cyan-200">{result.magicConstant}</p><p className="mt-1 text-sm text-slate-400">Expected sum · n(n² + 1) / 2</p>
            <div className="mt-4 border-t border-slate-800 pt-4"><p className="text-sm text-slate-300">Rows: {result.rowSums.every(sum => sum === result.magicConstant) ? 'all match' : 'mismatch'}</p><p className="mt-1 text-sm text-slate-300">Columns: {result.columnSums.every(sum => sum === result.magicConstant) ? 'all match' : 'mismatch'}</p><p className="mt-1 text-sm text-slate-300">Main diagonals: {result.diagonalSums.every(sum => sum === result.magicConstant) ? 'both match' : 'mismatch'}</p></div>
            <div className="mt-4 rounded-lg border border-emerald-400/20 bg-emerald-950/30 p-3"><p className="font-mono text-xs text-emerald-300">VALIDATION</p><p className="mt-1 text-lg font-bold text-emerald-100">{result.valid ? 'All invariants satisfied ✓' : 'Validation failed'}</p><p className="mt-1 text-xs text-emerald-200/70">Unique integers 1 through {order * order}; every tested line sums to {result.magicConstant}.</p></div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5"><h4 className="font-semibold text-white">How it is constructed</h4><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-400"><li>Start in the top row, middle column.</li><li>Move one cell up and one right, wrapping at edges.</li><li>If the target cell is occupied, move one cell down from the previous position.</li><li>Repeat until all n² values are placed.</li></ol></div>
        </div>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-xs leading-relaxed text-slate-500"><strong className="text-slate-300">Scope:</strong> This experiment demonstrates a known construction for normal odd-order magic squares. Equal sums are arithmetic invariants; they do not establish physical resonance, healing effects, or supernatural causation. No network request or external model is used.</div>
    </div>
  );
}
