# CELPIP Coach

A free CELPIP-General study coach for all four modules: **Listening, Reading, Writing and Speaking**. It looks and behaves like the computer-delivered test, and after every answer it shows **where the proof is and why the answer is right**.

> Independent practice tool, not affiliated with or endorsed by Paragon Testing Enterprises or Prometric. CELPIP is a registered trademark of Paragon Testing Enterprises. All practice questions in this repository are original.

## What's inside

| Section | What it does |
|---|---|
| **Dashboard** | Exam-date countdown, a target level for each skill (default 9), your estimated level per skill, success rate by part, course progress, a day-by-day study plan, and **Start over** to reset scoring. |
| **Learn** | 13 strategy lessons, step-by-step **teacher demos**, and practice sets: 11 Reading sets (all 4 parts), a 6-part Listening set, 6 Writing prompts and 8 Speaking tasks. Practice never changes your scores. |
| **Tests** | Unseen tests under exam conditions: **4 Reading tests** (38 questions each), **3 Listening tests** (38 questions each), 3 Writing pairs and 3 Speaking sets (8 tasks). **Only Tests count toward the dashboard.** |

Every review highlights the proof in the passage, diagram or transcript and explains the answer, the trap and a faster way to find it.

## Scoring

* **Listening and Reading:** raw score out of 38 mapped to a CELPIP level using the approximate official charts (Level 9 ≈ 33/38 in Listening, ≈ 31/38 in Reading). Single-part practice is scaled to /38.
* **Writing and Speaking:** inside Claude, answers are rated on the four official dimensions with corrections highlighted and a model answer. Anywhere else, click **Copy rating prompt**, paste it into a chat with Claude, and record the level you get so the dashboard can track it.

## How audio and the microphone work

* Inside Claude: Claude's voices read the Listening audio and Claude turns your speech into text.
* Anywhere else: your browser's own voices and speech recognition (best in Chrome or Edge). If none are available, Listening shows the conversation line by line and Speaking lets you type what you said.

## Run it

* **Locally:** `python3 -m http.server 8000`, then open `http://localhost:8000`.
* **GitHub Pages:** Settings → Pages → Source: *GitHub Actions*. Every push to `main` validates the test data and publishes the site (see [docs/DEPLOY.md](docs/DEPLOY.md)).

## Project structure

```
index.html            page shell
app.js                the whole app: dashboard, Learn, Tests, review, feedback
coach.css             styles (copies the look of the official sample test)
data/*.js             unseen Tests (format: docs/CONTENT_SCHEMA.md)
learn/*.js            Learn content: practice sets, teacher demos, lessons, study plan
tools/validate.js     checks every test file (runs in CI)
```

## Adding a test

1. Copy a file in `data/` (for example `data/test4-reading.js`) to a new test id.
2. Write original content following [docs/CONTENT_SCHEMA.md](docs/CONTENT_SCHEMA.md).
3. Add its `<script>` line to `index.html`, then run `node tools/validate.js` until it prints **OK**.

## Official resources

* Test format: https://www.celpip.ca/take-celpip/test-format/
* Free practice tests: https://www.celpip.ca/prepare-for-celpip/free-practice-tests/
* Performance standards: https://www.celpip.ca/wp-content/uploads/2023/05/CELPIP-Performance-Standards.pdf

## License

MIT, see [LICENSE](LICENSE).
