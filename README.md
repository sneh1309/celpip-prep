# CELPIP Prep Studio

**Free, open-source, all-in-one CELPIP-General practice tool.** Full timed mock tests and focused practice for all four modules — Listening, Reading, Writing and Speaking — with instant CELPIP-level scoring, answer explanations, evidence highlighting and step-by-step improvement tips.

No server, no accounts, no ads, no tracking. Runs entirely in the browser and deploys free on GitHub Pages.

> Independent practice tool — not affiliated with or endorsed by Paragon Testing Enterprises. CELPIP is a registered trademark of Paragon Testing Enterprises. All practice questions in this repository are original and written to mirror the public test format.

---

## Features

| | |
|---|---|
| **Full mock test** | All 4 modules in the official order (Listening → Reading → Writing → Speaking) with official part timings (~3 h). |
| **Module & part practice** | Practise any one module, or one single part/task (e.g. *Reading Part 3* or *Speaking Task 5*). |
| **Two modes** | *Exam conditions* (enforced timers, audio once, no going back after NEXT) or *Relaxed* (pause/replay, transcripts, re-record). |
| **Listening audio** | Generated with the browser’s built-in text-to-speech — separate male/female voices, speaker indicators. Voice and speed are adjustable. |
| **Speaking with microphone** | Mic check, prep and response countdowns, recording + playback, live speech-to-text (Chrome/Edge/Safari), automatic scoring. |
| **Scoring** | Listening/Reading → CELPIP level from the official approximate raw-score charts. Writing/Speaking → free offline rubric estimator on the 4 official dimensions (Content/Coherence, Vocabulary, Readability/Listenability, Task Fulfillment). |
| **Review** | Every question shows your answer, the correct answer, *why*, *where to find it* (evidence highlighted in the transcript/passage) and a reusable *strategy*. |
| **Answer-change analysis** | Tracks every changed answer: wrong→right, right→wrong — so you learn when changing answers helps you. |
| **Writing/Speaking feedback** | Dimension bars, specific fixes (missing bullet points, word count, transitions, fillers, pace, grammar patterns), model answers, “what high scorers do”. |
| **Free AI feedback (optional)** | “Copy AI prompt” for any free chatbot, or connect a free API (Google Gemini free tier, Groq free tier, OpenRouter free models, or local Ollama). |
| **Progress tracking** | History and trends per module, export/import. |
| **Strategies guide** | Format, timing, scoring charts, how to find answers, common traps — nothing extra. |
| **Content packs** | Import extra tests (JSON) written by teachers or the community. |
| **3 complete practice tests** | 3 × (38 listening + 38 reading questions, 2 writing tasks, 8 speaking tasks) with explanations. |

## Quick start

**Use it locally:** open `index.html` in Chrome or Edge. (For the microphone, serving over `http://localhost` or https is most reliable: `python3 -m http.server 8000` then visit `http://localhost:8000`.)

**Publish it free on GitHub Pages:** see [docs/DEPLOY.md](docs/DEPLOY.md) — about 5 minutes.

## Browser support

Best: **Chrome or Edge (desktop)** — natural TTS voices + live speech-to-text. Safari works (speech-to-text on recent versions). Firefox works for Listening/Reading/Writing; for Speaking it records but cannot transcribe, so you type what you said.

## How scoring works

* **Listening & Reading:** 1 point per correct answer, no penalty for guessing. Raw score /38 → CELPIP level using the approximate charts published with the official CELPIP free sample test. Single-part practice is scaled to /38 and marked *est.*
* **Writing & Speaking:** the built-in engine analyses your text/transcript against the four official CELPIP performance-standard dimensions and caps the result when a response is off-topic, incomplete or too short. It tops out at level 10; use AI feedback for finer judgement. It is a study aid — **only an official CELPIP test gives a real score.**

## Project structure

```
index.html            app shell + strict Content-Security-Policy
css/app.css           styles (light/dark)
js/util.js            safe DOM helpers, storage, timers, modal
js/scoring.js         raw→level charts + writing/speaking rubric estimator
js/audio.js           text-to-speech, microphone, recording, speech-to-text
js/ai.js              optional free AI feedback / task generation
js/runner.js          exam engine for all 4 modules
js/review.js          score report + answer review
js/guide.js           strategy & format guide
js/app.js             router, home, practice, mock, progress, settings
data/*.js             test content (one file per test + module)
tools/validate.js     content validator (runs in CI)
tools/security-check.js  blocks inline scripts / HTML injection / eval (runs in CI)
docs/                 schema, deployment, security
```

## Adding a new practice test

1. Copy an existing set (e.g. `data/test3-*.js`) to `data/test4-*.js` and change the id to `"t4"`.
2. Write original content following [docs/CONTENT_SCHEMA.md](docs/CONTENT_SCHEMA.md).
3. Add the `<script src="data/test4-….js">` lines to `index.html`.
4. Run `node tools/validate.js` until it prints **OK**.

**Never copy official CELPIP/Paragon test material** — it is copyrighted. Write original questions modelled on the format.

## Official free resources

* Test format & scoring — https://www.celpip.ca/take-celpip/test-format/
* Free practice tests — https://www.celpip.ca/prepare-for-celpip/free-practice-tests/
* Performance standards — https://www.celpip.ca/wp-content/uploads/2023/05/CELPIP-Performance-Standards.pdf

## License

MIT — see [LICENSE](LICENSE).
