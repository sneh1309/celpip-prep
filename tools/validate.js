#!/usr/bin/env node
/* Validates every data/*.js file against docs/CONTENT_SCHEMA.md.
   Usage: node tools/validate.js [data/test1-listening.js ...]   (no args = all files) */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const dataDir = path.join(root, "data");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(dataDir, "registry.js"), "utf8"), sandbox);
sandbox.CELPIP_DATA = sandbox.window.CELPIP_DATA;

let files = process.argv.slice(2).map((f) => path.resolve(f));
if (!files.length) files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".js") && f !== "registry.js" && f !== "index.js").map((f) => path.join(dataDir, f));

const errors = [];
const warns = [];
const err = (w, m) => errors.push(w + ": " + m);
const warn = (w, m) => warns.push(w + ": " + m);
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f }); }
  catch (e) { err(path.basename(f), "JS error: " + e.message); }
}

const wc = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
const dist = {};
function checkQ(where, q, nOpts) {
  if (!q || typeof q.prompt !== "string" || !q.prompt.trim()) err(where, "missing prompt");
  if (!Array.isArray(q.options) || q.options.length !== nOpts) err(where, "needs exactly " + nOpts + " options");
  else if (new Set(q.options).size !== q.options.length) err(where, "duplicate options");
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= nOpts) err(where, "bad answer index");
  ["explanation", "evidence", "tip"].forEach((k) => { if (!q[k] || !String(q[k]).trim()) err(where, "missing " + k); });
  dist[q.answer] = (dist[q.answer] || 0) + 1;
}
function checkCloze(where, c) {
  if (!c || !c.text || !Array.isArray(c.questions)) return err(where, "cloze missing");
  if (c.questions.length !== 5) err(where, "cloze needs 5 blanks");
  for (let i = 1; i <= c.questions.length; i++) if (c.text.indexOf("{{" + i + "}}") === -1) err(where, "cloze text missing {{" + i + "}}");
  c.questions.forEach((q, i) => checkQ(where + " blank " + (i + 1), q, 4));
}
function checkSvg(where, svg) {
  if (typeof svg !== "string" || !/^\s*<svg[\s>]/i.test(svg)) return err(where, "image must be an <svg> string");
  if (/<script|\son\w+\s*=|javascript:|<foreignObject|xlink:href\s*=\s*["']https?:|href\s*=\s*["']https?:|\sstyle\s*=/i.test(svg)) err(where, "unsafe SVG content (script/on*/external/style attr)");
  if (!/viewBox="0 0 640 400"/.test(svg)) warn(where, 'viewBox should be "0 0 640 400"');
  if (!/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg)) err(where, 'svg needs xmlns="http://www.w3.org/2000/svg"');
}

const L_SPEC = { 1: [3, 3, 2], 2: [5], 3: [6], 4: [5], 5: [8], 6: [6] };
for (const t of sandbox.CELPIP_DATA.all()) {
  const M = t.modules;
  if (M.listening) {
    const parts = M.listening.parts || [];
    if (parts.length !== 6) err(t.id + " listening", "needs 6 parts");
    let total = 0;
    parts.forEach((p) => {
      const spec = L_SPEC[p.part];
      const w = t.id + " L" + p.part;
      if (!spec) return err(w, "bad part number");
      if (!p.title) err(w, "missing title");
      if (!Array.isArray(p.sections) || p.sections.length !== spec.length) return err(w, "needs " + spec.length + " section(s)");
      p.sections.forEach((s, si) => {
        if (!s.intro) err(w, "section " + si + " missing intro");
        if (!Array.isArray(s.script) || !s.script.length) err(w, "missing script");
        else s.script.forEach((l) => { if (!l.speaker || !l.text || (l.gender !== "f" && l.gender !== "m")) err(w, "bad script line " + JSON.stringify(l).slice(0, 80)); });
        const words = (s.script || []).reduce((a, l) => a + wc(l.text), 0);
        if (words < 150) warn(w, "script only " + words + " words");
        if (!Array.isArray(s.questions) || s.questions.length !== spec[si]) err(w, "section " + si + " needs " + spec[si] + " questions");
        (s.questions || []).forEach((q, qi) => { checkQ(w + " q" + (qi + 1), q, 4); total++; });
      });
    });
    if (total !== 38) err(t.id + " listening", "total questions " + total + " (need 38)");
  }
  if (M.reading) {
    const parts = M.reading.parts || [];
    if (parts.length !== 4) err(t.id + " reading", "needs 4 parts");
    let total = 0;
    parts.forEach((p) => {
      const w = t.id + " R" + p.part;
      if (!p.timeMin) err(w, "missing timeMin");
      if (p.part === 1 || p.part === 4) {
        if (!p.passage || !p.passage.text) err(w, "passage.text missing");
        if ((p.questions || []).length !== (p.part === 1 ? 6 : 5)) err(w, "wrong number of questions");
        (p.questions || []).forEach((q, i) => checkQ(w + " q" + (i + 1), q, 4));
        checkCloze(w + " cloze", p.cloze);
      } else if (p.part === 2) {
        const d = p.diagram;
        if (!d || !Array.isArray(d.columns) || !Array.isArray(d.rows) || d.rows.length < 4) err(w, "diagram invalid");
        else d.rows.forEach((r) => { if (r.length !== d.columns.length) err(w, "diagram row length mismatch"); });
        checkCloze(w + " cloze", p.cloze);
        if ((p.questions || []).length !== 3) err(w, "needs 3 questions");
        (p.questions || []).forEach((q, i) => checkQ(w + " q" + (i + 1), q, 4));
      } else if (p.part === 3) {
        const pp = p.passage && p.passage.paragraphs;
        if (!pp || !["A", "B", "C", "D"].every((k) => pp[k])) err(w, "paragraphs A-D required");
        if ((p.questions || []).length !== 9) err(w, "needs 9 questions");
        (p.questions || []).forEach((q, i) => { checkQ(w + " q" + (i + 1), q, 5); });
      } else err(w, "bad part number");
      total += (p.questions || []).length + ((p.cloze && p.cloze.questions) || []).length;
    });
    if (total !== 38) err(t.id + " reading", "total questions " + total + " (need 38)");
  }
  if (M.writing) {
    const ts = M.writing.tasks || [];
    if (ts.length !== 2) err(t.id + " writing", "needs 2 tasks");
    ts.forEach((k) => {
      const w = t.id + " W" + k.task;
      ["prompt", "sample"].forEach((f) => { if (!k[f]) err(w, "missing " + f); });
      if (!Array.isArray(k.keyPoints) || !k.keyPoints.length) err(w, "missing keyPoints");
      if (k.type === "email" && (!Array.isArray(k.bullets) || k.bullets.length < 2)) err(w, "email needs bullets");
      if (k.type === "survey" && (!k.optionA || !k.optionB)) err(w, "survey needs optionA/optionB");
      const n = wc(k.sample);
      if (n < 150 || n > 230) warn(w, "sample is " + n + " words");
    });
  }
  if (M.speaking) {
    const ts = M.speaking.tasks || [];
    if (ts.length !== 8) err(t.id + " speaking", "needs 8 tasks");
    ts.forEach((k) => {
      const w = t.id + " S" + k.task;
      ["prompt", "sample", "prepSec", "speakSec"].forEach((f) => { if (!k[f]) err(w, "missing " + f); });
      if (!Array.isArray(k.keyPoints) || !k.keyPoints.length) err(w, "missing keyPoints");
      if ([3, 4, 8].includes(k.task)) checkSvg(w, k.image);
      if (k.task === 5 && (!Array.isArray(k.options) || k.options.length !== 2 || !k.persuadePrompt)) err(w, "task 5 needs 2 options + persuadePrompt");
      if (k.task === 6 && (!Array.isArray(k.choices) || k.choices.length !== 2)) err(w, "task 6 needs 2 choices");
    });
  }
}

warns.forEach((w) => console.log("WARN  " + w));
errors.forEach((e) => console.log("ERROR " + e));
console.log("Answer-position distribution:", JSON.stringify(dist));
console.log("Tests:", sandbox.CELPIP_DATA.all().map((t) => t.id + "[" + Object.keys(t.modules).join(",") + "]").join(" "));
console.log(errors.length ? "FAILED with " + errors.length + " error(s)" : "OK");
process.exit(errors.length ? 1 : 0);
