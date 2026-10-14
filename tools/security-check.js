#!/usr/bin/env node
/* Fails CI if risky patterns are introduced into the app code or pages. */
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const problems = [];

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (!/http-equiv="Content-Security-Policy"/.test(html)) problems.push("index.html: Content-Security-Policy meta tag missing");
if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) problems.push("index.html: inline <script> found (blocked by CSP — move code to js/)");
if (/\son[a-z]+\s*=/i.test(html)) problems.push("index.html: inline event handler attribute found");
(html.match(/<script[^>]*src="([^"]+)"/g) || []).forEach((t) => {
  const src = t.match(/src="([^"]+)"/)[1];
  if (/^(https?:)?\/\//.test(src)) problems.push("index.html: third-party script " + src);
  else if (!fs.existsSync(path.join(root, src))) problems.push("index.html: missing script " + src);
});

const rules = [
  [/\binnerHTML\b|\bouterHTML\b|insertAdjacentHTML/, "use textContent / U.el instead of HTML injection"],
  [/\beval\s*\(|new Function\s*\(/, "dynamic code execution"],
  [/document\.write/, "document.write"],
  [/setTimeout\s*\(\s*["']/, "string passed to setTimeout"]
];
for (const dir of ["js", "data"]) {
  for (const f of fs.readdirSync(path.join(root, dir)).filter((x) => x.endsWith(".js"))) {
    const src = fs.readFileSync(path.join(root, dir, f), "utf8");
    rules.forEach(([re, msg]) => { if (re.test(src)) problems.push(dir + "/" + f + ": " + msg); });
  }
}
problems.forEach((p) => console.log("SECURITY: " + p));
console.log(problems.length ? "FAILED" : "Security check OK");
process.exit(problems.length ? 1 : 0);
