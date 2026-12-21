# Contributing

Thanks for helping CELPIP test takers!

* **Original content only.** Do not copy questions, recordings, passages or images from official CELPIP/Paragon materials or paid prep books. Write new material that follows the format in `docs/CONTENT_SCHEMA.md`.
* Every question needs `explanation`, `evidence` (exact quote) and `tip`. Spread correct answers across A–D.
* Run `node tools/validate.js` — it must print OK.
* Keep the app dependency-free (plain HTML/CSS/JS). Escape any text that comes from users before it goes into the page.
* Open a pull request; the maintainer reviews and merges.
