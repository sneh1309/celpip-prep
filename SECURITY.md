# Security policy

CELPIP Prep Studio is a static website: there is no backend, database or user account system.

## Design

* Strict Content-Security-Policy (`script-src 'self'`, no inline script, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-src 'none'`).
* All dynamic text is rendered with `textContent`; SVG images are rendered through `data:` image URLs so embedded scripts cannot execute.
* CI (`tools/security-check.js`) rejects `innerHTML`, `eval`, `new Function`, inline `<script>`, inline event handlers and third-party script URLs.
* Content files are validated by `tools/validate.js` (including SVG safety rules) before every deployment.
* Optional AI keys are stored only in the user’s own browser and sent only to the provider they select.

## Reporting a vulnerability

Please open a private **Security advisory** on GitHub (Security tab → *Report a vulnerability*) rather than a public issue. We aim to respond within 7 days.
