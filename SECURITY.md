# Security policy

CELPIP Coach is a static website: there is no backend, database or account system of its own.

## Design

* All test content is plain JavaScript data in `data/` and `learn/`, written by the maintainer. Text typed by the user (writing and speaking answers) is escaped before it is shown.
* Progress is stored in the user's own browser (`localStorage`). When the page runs inside Claude, progress can also be saved to the user's Claude account.
* No API keys are used or stored. Outside Claude, AI feedback works by copying a prompt into a chat, so no answer leaves the browser unless the user pastes it somewhere.
* Content files are validated by `tools/validate.js` (including SVG safety rules) before every deployment.

## Reporting a vulnerability

Please open a private **Security advisory** on GitHub (Security tab → *Report a vulnerability*) rather than a public issue.
