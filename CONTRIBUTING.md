# Contributing

Thanks for helping CELPIP test takers!

* **Original content only.** Do not copy questions, recordings, passages or images from official CELPIP/Paragon materials or paid prep books. Write new material that follows the format in `docs/CONTENT_SCHEMA.md`.
* Every question needs `explanation`, `evidence` (exact quote) and `tip`. Spread correct answers across A–D.
* Run `node tools/validate.js` and `node tools/security-check.js` — both must print OK.
* Keep the app dependency-free (plain HTML/CSS/JS). Never add third-party scripts or `innerHTML`.
* Open a pull request; the maintainer reviews and merges.
