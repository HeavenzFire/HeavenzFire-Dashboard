<div align="center">

# HEAVENZFIRE
### A Light In The Dark

# DON'T BELIEVE THE LEGEND.
## OPEN THE EVIDENCE.

**THE GREAT WORK**  
*Hidden histories. Open sources. Testable ideas.*

An interactive world for exploring historical esotericism, cryptography, mathematics, and experimental engineering.

[Explore the repository](https://github.com/HeavenzFire/HeavenzFire-Dashboard) · [Read the launch kit](docs/LAUNCH_KIT.md) · [Review the development PR](https://github.com/HeavenzFire/HeavenzFire-Dashboard/pull/1)

</div>

---

## What if we investigated instead of simply believing?

History is full of texts, symbols, ciphers, schools, and traditions that invite difficult questions. The Great Work turns that curiosity into an interactive research experience.

Search the Archive. Follow the sources. Experiment with a cipher teaching model. Generate and validate mathematical constructions.

**The mystery is the invitation. Evidence is the standard.**

The goal is not to ask visitors to accept extraordinary claims. It is to make historical sources, symbolic systems, mathematical constructions, and working software available for direct exploration—with clear boundaries between evidence, interpretation, and speculation.

## Explore

### The Archive
A growing, source-linked library of esoteric and intellectual history, including:

- Hermeticism and late-antique philosophical texts
- Jewish mysticism and the history of Kabbalah
- Medieval Arabic and Latin astral magic
- Renaissance cryptography and learned magic: Trithemius, Agrippa, Ficino, and John Dee
- Grimoire manuscript traditions
- Ancient Greek and Roman mystery cults
- Pythagoreanism and Neoplatonism
- Rosicrucian manifestos, Freemasonry, the Golden Dawn, and Theosophy
- Sufi orders and contemplative traditions

Entries include historical context, period, source links, and evidence labels:
- **Documented** — supported by identifiable historical evidence.
- **Interpretation** — a scholarly or analytical reading of evidence.
- **Traditional attribution** — a claim preserved within a tradition but not established as literal history.
- **Contested** — chronology, authorship, or interpretation remains disputed.

The Archive is an expanding research index, not an exhaustive catalogue.

### Trithemius Cipher Laboratory
An interactive acrostic/null-cipher teaching model. Encode a short message into carrier words, edit the carrier, and decode it.

This is a modern educational demonstration. It is not secure encryption and is not a reconstruction of Trithemius's historical *Steganographia*.

### The Observatory
Experiment 001 generates normal odd-order magic squares (orders 3 through 15) using the deterministic Siamese method. The interface checks uniqueness, value range, rows, columns, and both main diagonals.

The construction is mathematical and reproducible; no supernatural or physical effect is claimed.

### The Forge and other environments
The Great Work also includes an application-level integrity trial, a local discovery journal, and additional environments under development. The Hidden Vault glyph sequence is an Easter egg, not a security boundary.

## Evidence and editorial standards

HeavenzFire aims to distinguish:
1. Primary sources and material evidence.
2. Reputable modern scholarship.
3. Traditional narratives and attributions.
4. Modern interpretations and hypotheses.

Historical descriptions of ritual, astrology, alchemy, or spiritual cosmologies are not endorsements of their efficacy. Sources should be checked in context; the initial catalogue is a work in progress and individual entries may need correction or expansion.

Contributions that improve citations, dates, translations, provenance, accessibility, tests, or usability are welcome.

## Run locally

**Requirements:** Node.js 22 or a compatible recent Node.js release, and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

Run the tests and production build:

```bash
npm test
npm run build
```

The existing Multimodal Starter uses the configured Gemini API. To use that feature, configure `GEMINI_API_KEY` in `.env.local` as required by the application. Prompts and uploaded images submitted to that feature are sent to the configured provider. The Archive and magic-square experiment do not require a model API.

## Project status

The Great Work is actively evolving. The current implementation is being reviewed in [draft PR #1](https://github.com/HeavenzFire/HeavenzFire-Dashboard/pull/1). Do not interpret a draft pull request as a production release. Check the repository's current CI status before relying on a build.

## Contributing

Useful contributions include:
- Primary-source references and reputable scholarly corrections.
- Better provenance, dates, translations, and manuscript identifiers.
- Reproducible mathematical or software experiments.
- Accessibility, responsive design, and usability improvements.
- Tests that verify actual behavior.

Please explain the evidence behind historical corrections and keep traditional claims distinct from established facts.

## About HeavenzFire

HeavenzFire is an independent project exploring the intersection of software engineering, research, mathematics, creative work, and interactive learning.

**A Light In The Dark.**
