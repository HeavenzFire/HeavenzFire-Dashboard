import React, { useState } from 'react';

type Section = 'overview' | 'notae' | 'memory' | 'lineage' | 'evidence' | 'practice';

const tabs: { id: Section; label: string }[] = [
  { id: 'overview', label: 'The Work' },
  { id: 'notae', label: 'The Notae' },
  { id: 'memory', label: 'Arts & Memory' },
  { id: 'lineage', label: 'Manuscript Lineage' },
  { id: 'evidence', label: 'Claims & Evidence' },
  { id: 'practice', label: 'Learning Lab' }
];

const subjects = [
  ['Grammar', 'Language, reading, and the organization of words.'],
  ['Dialectic', 'Reasoning, distinction, and structured argument.'],
  ['Rhetoric', 'Eloquence, expression, and persuasive speech.'],
  ['Arithmetic & Geometry', 'Number, proportion, and spatial reasoning.'],
  ['Music & Astronomy', 'Harmonic proportion and historical cosmology.'],
  ['Philosophy & Theology', 'The intellectual and devotional aspirations named by the text.']
];

const sources = [
  ['Joseph H. Peterson — digital text and notes', 'https://www.esotericarchives.com/notoria/notoria.htm', 'Transcription, introduction, textual notes, and manuscript references.'],
  ['Yale Beinecke — Mellon MS 1', 'https://collections.library.yale.edu/catalog/2037169', 'Digitized manuscript witness for direct inspection.'],
  ['Julien Véronèse — critical edition (2007)', 'https://www.sismel.it/', 'A major critical edition of the medieval Latin tradition.'],
  ['Claire Fanger (ed.) — Invoking Angels', 'https://www.psupress.org/books/titles/978-0-271-05142-0.html', 'Scholarship on theurgy, angelology, and medieval ritual texts.'],
  ['Robert Turner — 1657 English edition', 'https://theemeraldtablet.com/books/turner-ars-notoria-1657/', 'Bibliographic details and a searchable transcription of the early printed translation.']
];


const practiceCards = [
  { prompt: 'What does the term notae refer to in this textual tradition?', options: ['Manuscript diagrams or visual notes', 'A list of historical kings', 'A musical instrument'], answer: 0, explain: 'Notae are diagrammatic figures associated with the work. Their forms vary across manuscript witnesses.' },
  { prompt: 'Which statement best describes the work’s Solomonic authorship?', options: ['It is independently proven', 'It is a traditional pseudepigraphic attribution', 'It was written by Robert Turner'], answer: 1, explain: 'The Solomon attribution is part of the text’s authority framing, not established authorship.' },
  { prompt: 'What did Robert Turner publish in 1657?', options: ['A new medieval manuscript', 'An English translation based on a printed Latin text', 'The first digital transcription'], answer: 1, explain: 'Turner’s 1657 English translation is a distinct stage in the text’s print transmission.' },
  { prompt: 'Why should the medieval Ars Notoria be distinguished from the Lemegeton version?', options: ['They are identical in every witness', 'The later compilation transmits a Turner-derived version and is not the whole medieval tradition', 'The medieval text was written in the 20th century'], answer: 1, explain: 'The Lemegeton’s Ars Notoria section belongs to a later textual setting and should not be conflated with medieval manuscript witnesses.' },
  { prompt: 'How should claims of instant mastery or guaranteed revelation be classified?', options: ['As empirically demonstrated outcomes', 'As historical claims made by the tradition, not verified effects', 'As modern scientific consensus'], answer: 1, explain: 'The exhibit records what the text claims while distinguishing those claims from independently demonstrated effects.' }
];

function PracticePanel() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const card = practiceCards[index];
  const submit = () => {
    if (choice === null) return;
    if (choice === card.answer) setScore(value => value + 1);
    if (index === practiceCards.length - 1) setFinished(true);
    else { setIndex(value => value + 1); setChoice(null); }
  };
  const restart = () => { setIndex(0); setChoice(null); setScore(0); setFinished(false); };
  if (finished) return <div className="space-y-4 rounded-xl border border-amber-300/20 bg-amber-950/10 p-6">
    <p className="font-mono text-xs uppercase tracking-widest text-amber-300">Learning Lab · Session complete</p>
    <h3 className="text-2xl font-bold text-white">You completed the source-literacy check.</h3>
    <p className="text-slate-300">Score: <strong className="text-amber-200">{score} / {practiceCards.length}</strong></p>
    <p className="text-sm text-slate-400">This exercise tests historical distinctions and evidence classification—not supernatural claims or ritual performance.</p>
    <button onClick={restart} className="rounded-lg border border-amber-300/30 px-4 py-2 text-sm text-amber-100 hover:bg-amber-300/10">Run the learning check again</button>
  </div>;
  return <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="font-mono text-xs uppercase tracking-widest text-amber-300">Learning Lab · Source literacy</p><h3 className="mt-2 text-xl font-bold text-white">Test what the sources actually establish</h3></div>
      <span className="rounded-full border border-slate-700 px-3 py-1 font-mono text-xs text-slate-400">{index + 1} / {practiceCards.length}</span>
    </div>
    <div className="h-1.5 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-amber-300 transition-all" style={{ width: ((index + 1) / practiceCards.length * 100) + '%' }} /></div>
    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
      <p className="text-base font-semibold leading-relaxed text-slate-100">{card.prompt}</p>
      <div className="mt-4 space-y-2">{card.options.map((option, optionIndex) => <button key={option} disabled={choice !== null} onClick={() => setChoice(optionIndex)} className={`w-full rounded-lg border p-3 text-left text-sm transition ${choice === optionIndex ? 'border-amber-300/60 bg-amber-300/10 text-amber-100' : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600'}`}>{option}</button>)}</div>
      {choice !== null && <div className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-3"><p className={choice === card.answer ? 'text-sm font-semibold text-emerald-300' : 'text-sm font-semibold text-amber-200'}>{choice === card.answer ? 'Correct distinction.' : 'Not quite — review the evidence.'}</p><p className="mt-1 text-sm leading-relaxed text-slate-400">{card.explain}</p><button onClick={submit} className="mt-3 rounded-lg bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950">{index === practiceCards.length - 1 ? 'Finish session' : 'Next question'} →</button></div>}
    </div>
    <p className="text-xs text-slate-500">Your score is held in this browser session only; no account data or external service is required.</p>
  </div>;
}

function Panel({ section }: { section: Section }) {
  if (section === 'practice') return <PracticePanel />;
  if (section === 'overview') return <div className="space-y-5">
    <div className="rounded-xl border border-amber-300/20 bg-amber-950/20 p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-300">Archive dossier · Medieval ritual literature</p>
      <h3 className="mt-2 text-2xl font-bold text-white">The Art of Knowing</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">The Ars Notoria is a Latin work in the medieval Solomonic textual tradition. It presents prayer, contemplation, memory, and diagrammatic figures as a path toward knowledge of the liberal arts, philosophy, and theology. Its promises belong to the history of religious and learned culture; they are not verified techniques for instantly acquiring expertise.</p>
    </div>
    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-xs text-slate-500">Traditional authority</p><p className="mt-2 font-semibold text-slate-100">Solomon</p><p className="mt-1 text-xs text-slate-400">Pseudepigraphic attribution lending the work scriptural antiquity and authority.</p></div>
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-xs text-slate-500">Narrative association</p><p className="mt-2 font-semibold text-slate-100">Apollonius</p><p className="mt-1 text-xs text-slate-400">The text associates an early section with the “Golden Flowers”; this is its literary framing.</p></div>
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-xs text-slate-500">Central artefact</p><p className="mt-2 font-semibold text-slate-100">Notae</p><p className="mt-1 text-xs text-slate-400">Visual notes and figures transmitted in manuscript witnesses, with substantial variation.</p></div>
    </div>
    <h4 className="font-semibold text-slate-100">A map of the intellectual programme</h4>
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{subjects.map(item => <div key={item[0]} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3"><p className="text-sm font-semibold text-amber-200">{item[0]}</p><p className="mt-1 text-xs text-slate-400">{item[1]}</p></div>)}</div>
  </div>;

  if (section === 'notae') return <div className="space-y-4">
    <h3 className="text-xl font-bold text-white">The Notae Gallery</h3>
    <p className="text-sm leading-relaxed text-slate-300">The notae are diagrammatic figures associated with prayers and fields of learning. Manuscript copies do not preserve one uniform set: forms, layouts, and the number of figures differ between witnesses.</p>
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-slate-700 bg-slate-950 p-5"><div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-amber-300/30 bg-amber-950/10"><div className="flex h-40 w-40 items-center justify-center rounded-full border border-amber-300/40 p-3"><div className="flex h-full w-full items-center justify-center rounded-full border border-amber-300/30 p-3"><div className="flex h-full w-full items-center justify-center rounded-full border border-amber-300/20 text-center font-serif text-xs text-amber-200">MANUSCRIPT<br/>FIGURE</div></div></div></div><p className="mt-3 text-sm font-semibold text-slate-100">Diagrammatic structure</p><p className="mt-1 text-xs text-slate-400">An original interface placeholder—not a historical nota or manuscript facsimile.</p></div>
      <div className="rounded-xl border border-slate-700 bg-slate-950 p-5"><div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-indigo-300/30 bg-indigo-950/10"><div className="w-4/5 space-y-3 text-center"><div className="h-px bg-indigo-200/40"/><p className="font-serif text-lg tracking-[0.35em] text-indigo-200">NOTAE</p><div className="mx-auto h-px w-2/3 bg-indigo-200/40"/><p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/70">Text · Image · Memory</p></div></div><p className="mt-3 text-sm font-semibold text-slate-100">Text arranged as image</p><p className="mt-1 text-xs text-slate-400">Some figures integrate words and visual arrangement. Inspect witnesses before assigning a specific design.</p></div>
    </div>
    <p className="rounded-xl border border-amber-300/20 bg-amber-950/10 p-4 text-xs leading-relaxed text-amber-100/80"><strong className="text-amber-200">Provenance rule:</strong> These diagrams are clearly labelled interface placeholders. The Yale Mellon MS 1 source opens a digitized witness for direct inspection; no invented image is presented as a medieval artefact.</p>
  </div>;

  if (section === 'memory') return <div className="space-y-4">
    <h3 className="text-xl font-bold text-white">The Arts, Memory & Learning</h3>
    <p className="text-sm leading-relaxed text-slate-300">The work frames knowledge as both intellectual and devotional. Its curriculum overlaps with the medieval liberal arts, then extends to philosophy and theology. This map is an editorial guide to subjects named in the tradition, not a modern course or validated learning method.</p>
    <div className="grid gap-3 sm:grid-cols-2">{subjects.map((item, index) => <div key={item[0]} className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4"><span className="font-mono text-xs text-amber-300">0{index + 1}</span><div><p className="font-semibold text-slate-100">{item[0]}</p><p className="mt-1 text-xs text-slate-400">{item[1]}</p></div></div>)}</div>
    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"><p className="font-semibold text-slate-100">A modern comparison</p><p className="mt-2 text-sm leading-relaxed text-slate-400">Contemporary learning science studies retrieval practice, spaced repetition, sleep, attention, and prior knowledge empirically. These can be compared with the Ars Notoria’s historical concern for memory, but they do not validate its supernatural promises.</p></div>
  </div>;

  if (section === 'lineage') return <div className="space-y-4">
    <h3 className="text-xl font-bold text-white">Manuscript Lineage & Editions</h3>
    <p className="text-sm leading-relaxed text-slate-300">“Ars Notoria” names a textual tradition, not one unchanged artefact. Keep medieval manuscript witnesses distinct from early printed editions and from the later Lemegeton compilation.</p>
    <ol className="ml-2 space-y-4 border-l border-amber-300/25 pl-5">
      <li><p className="font-mono text-xs text-amber-300">Late 12th–13th century · proposed emergence</p><p className="mt-1 text-sm text-slate-300">Modern scholarship places the Latin work’s formation in the medieval period; exact origins and development remain subjects of textual scholarship.</p></li>
      <li><p className="font-mono text-xs text-amber-300">Medieval manuscript witnesses</p><p className="mt-1 text-sm text-slate-300">Multiple Latin witnesses preserve varying text and figures. Compare catalogues, foliation, scribal hands, and image sequences.</p></li>
      <li><p className="font-mono text-xs text-amber-300">c. 1620 · printed Latin transmission</p><p className="mt-1 text-sm text-slate-300">A Latin version circulated in collected works associated with Agrippa; this printed witness is not the origin of the medieval tradition.</p></li>
      <li><p className="font-mono text-xs text-amber-300">1657 · Robert Turner</p><p className="mt-1 text-sm text-slate-300">Turner published an English translation based on a printed Latin text. It does not reproduce the full range of manuscript notae.</p></li>
      <li><p className="font-mono text-xs text-amber-300">17th-century Lemegeton witnesses</p><p className="mt-1 text-sm text-slate-300">The Ars Notoria section in later Lemegeton manuscripts follows the Turner printed version. It should not be conflated with the broader medieval manuscript tradition.</p></li>
    </ol>
  </div>;

  return <div className="space-y-4">
    <h3 className="text-xl font-bold text-white">Claims, Context & Evidence</h3>
    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-xl border border-emerald-400/20 bg-emerald-950/10 p-4"><p className="font-mono text-xs uppercase tracking-widest text-emerald-300">Documented</p><p className="mt-2 text-sm text-slate-300">Medieval Latin manuscripts, transmission of prayers and figures, the 1657 Turner edition, and the text’s stated intellectual aims.</p></div>
      <div className="rounded-xl border border-amber-400/20 bg-amber-950/10 p-4"><p className="font-mono text-xs uppercase tracking-widest text-amber-200">Traditional attribution</p><p className="mt-2 text-sm text-slate-300">Authorship by Solomon, angelic revelation, and the narrative role assigned to Apollonius belong to the text’s authority claims.</p></div>
      <div className="rounded-xl border border-sky-400/20 bg-sky-950/10 p-4"><p className="font-mono text-xs uppercase tracking-widest text-sky-300">Interpretation</p><p className="mt-2 text-sm text-slate-300">How individual figures function, how the text relates to monastic education, and how its programme developed require comparison across witnesses.</p></div>
      <div className="rounded-xl border border-fuchsia-400/20 bg-fuchsia-950/10 p-4"><p className="font-mono text-xs uppercase tracking-widest text-fuchsia-200">Not established</p><p className="mt-2 text-sm text-slate-300">Claims of instant mastery, guaranteed revelation, or supernatural transfer of knowledge are historical assertions, not empirically demonstrated outcomes.</p></div>
    </div>
    <p className="text-xs leading-relaxed text-slate-500">References to Hebrew, Greek, Chaldean, or “Cabalistical” language in early modern Christian texts must be situated in their own context; they are not transparent representations of Jewish Kabbalah.</p>
  </div>;
}

export default function ArsNotoriaExhibit({ onDiscover }: { onDiscover?: () => void }) {
  const [section, setSection] = useState<Section>('overview');
  const [recorded, setRecorded] = useState(false);
  const record = () => { if (!recorded) { onDiscover?.(); setRecorded(true); } };

  return <section className="mt-8 overflow-hidden rounded-2xl border border-amber-300/20 bg-slate-950/80">
    <div className="border-b border-amber-300/15 bg-gradient-to-r from-amber-950/30 via-slate-950 to-indigo-950/30 p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-300">The Archive · Special collection</p><h2 className="mt-2 text-3xl font-black text-white">ARS NOTORIA</h2><p className="mt-2 text-sm text-slate-300">The Notory Art of Solomon · A manuscript and memory laboratory</p></div><span className="rounded-full border border-amber-300/25 px-3 py-1 font-mono text-[10px] text-amber-200">HISTORICAL EXHIBIT</span></div>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-300">Enter a medieval textual tradition concerned with memory, eloquence, learning, prayer, and illuminated figures. Explore its claims, compare editions, and follow the evidence from manuscript to print.</p>
      <button onClick={record} className="mt-5 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-300/20">{recorded ? 'Chamber recorded in your journal ✓' : 'Record this discovery in my journal ↗'}</button>
    </div>
    <div className="flex gap-2 overflow-x-auto border-b border-slate-800 px-4 py-3" role="tablist" aria-label="Ars Notoria exhibit sections">
      {tabs.map(item => <button key={item.id} role="tab" aria-selected={section === item.id} onClick={() => setSection(item.id)} className={section === item.id ? 'shrink-0 rounded-lg bg-amber-300/15 px-3 py-2 text-xs font-semibold text-amber-100' : 'shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white'}>{item.label}</button>)}
    </div>
    <div className="grid gap-6 p-5 md:p-7 xl:grid-cols-[minmax(0,1fr)_260px]">
      <div role="tabpanel" className="min-w-0"><Panel section={section} /></div>
      <aside className="space-y-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"><p className="font-mono text-[10px] uppercase tracking-widest text-amber-300">Source shelf</p><ul className="mt-3 space-y-3">{sources.map(source => <li key={source[1]}><a href={source[1]} target="_blank" rel="noreferrer" className="text-xs font-semibold leading-relaxed text-amber-200 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-100">{source[0]} ↗</a><p className="mt-1 text-[10px] leading-relaxed text-slate-500">{source[2]}</p></li>)}</ul></div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"><p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Research standard</p><p className="mt-2 text-xs leading-relaxed text-slate-400">Separate manuscript evidence, editorial reconstruction, traditional attribution, and claims about efficacy. A modern diagram is never labelled as a historical artefact.</p></div>
      </aside>
    </div>
  </section>;
}
