/* Score report + detailed answer review (explanations, evidence, strategy tips, answer-change analysis, AI feedback). */
(function () {
  "use strict";
  var el = U.el;
  var main = document.getElementById("app");
  var Review = window.Review = {};
  var LETTERS = ["A", "B", "C", "D", "E"];

  Review.questionKeys = function (m, p) {
    var out = [], n = 0;
    if (m === "listening") {
      p.sections.forEach(function (s, si) { s.questions.forEach(function (q, qi) { out.push({ key: "L|" + p.part + "|" + si + "|" + qi, q: q, num: ++n, si: si }); }); });
      return out;
    }
    var qs = (p.questions || []).map(function (q, qi) { return { key: "R|" + p.part + "|q|" + qi, q: q }; });
    var cs = p.cloze ? p.cloze.questions.map(function (q, qi) { return { key: "R|" + p.part + "|c|" + qi, q: q, cloze: qi + 1 }; }) : [];
    var all = p.part === 2 ? cs.concat(qs) : qs.concat(cs);
    all.forEach(function (x) { x.num = ++n; });
    return all;
  };

  /* Highlight many evidence quotes in a block of text */
  function highlightMany(text, needles) {
    text = String(text || "");
    var spans = [];
    needles.forEach(function (n) {
      String(n || "").split(/\s*(?:\.\.\.|…)\s*|"\s+"|”\s+“/).forEach(function (piece) {
        piece = piece.trim().replace(/^["'“‘(\[]+|["'”’)\]]+$/g, "").replace(/^[A-Z][a-z]+: /, "");
        if (piece.length < 8) return;
        var i = text.toLowerCase().indexOf(piece.toLowerCase());
        if (i < 0 && piece.length > 40) { piece = piece.slice(0, 40); i = text.toLowerCase().indexOf(piece.toLowerCase()); }
        if (i >= 0) spans.push([i, i + piece.length]);
      });
    });
    spans.sort(function (a, b) { return a[0] - b[0]; });
    var frag = document.createDocumentFragment(), pos = 0;
    spans.forEach(function (s) {
      if (s[0] < pos) return;
      frag.appendChild(document.createTextNode(text.slice(pos, s[0])));
      frag.appendChild(el("mark", { class: "evidence", text: text.slice(s[0], s[1]) }));
      pos = s[1];
    });
    frag.appendChild(document.createTextNode(text.slice(pos)));
    return frag;
  }

  function levelBadge(level, est) {
    return el("div", { class: "lvl lvl-" + Math.min(12, Math.max(0, level)) }, el("div", { class: "lvl-num", text: Scoring.levelLabel(level) }), el("div", { class: "lvl-sub", text: Scoring.clb(level) + (est ? " · est." : "") }));
  }

  Review.dimTable = function (r, compact) {
    var box = el("div", { class: "dims" });
    r.dims.forEach(function (d) {
      var bar = el("div", { class: "dim-bar" }, el("span"));
      bar.firstChild.style.width = Math.round((d.score / 12) * 100) + "%";
      box.appendChild(el("div", { class: "dim" }, el("div", { class: "row between" }, el("strong", { text: d.name }), el("span", { class: "dim-score", text: d.score + " / 12" })), bar,
        compact ? null : el("ul", { class: "tiny notes" }, d.notes.map(function (n) { return el("li", { text: n }); }))));
    });
    if (r.tips && r.tips.length) box.appendChild(el("div", { class: "tips" }, el("strong", { text: "How to raise this score" }), el("ol", null, r.tips.slice(0, compact ? 4 : 12).map(function (t) { return el("li", { text: t }); }))));
    if (compact) box.insertBefore(el("p", null, el("strong", { text: "Estimated level: " + Scoring.levelLabel(r.level) })), box.firstChild);
    return box;
  };

  function saveHistory(S) {
    var levels = {};
    Object.keys(S.results).forEach(function (m) { levels[m] = S.results[m].level; });
    var hist = U.store.get("history", []).filter(function (h) { return h.sid !== S.id; });
    hist.push({ sid: S.id, date: new Date().toISOString(), testId: S.testId, title: S.title + (S.part ? " · " + (S.modules[0] === "writing" || S.modules[0] === "speaking" ? "Task " : "Part ") + S.part : ""), kind: S.kind, mode: S.mode, levels: levels });
    U.store.set("history", hist.slice(-300));
  }

  Review.showResults = function (S) {
    saveHistory(S);
    Review.last = S;
    if (location.hash === "#/results") Review.render(); else location.hash = "#/results";
  };
  Review.render = function () {
    var S = Review.last;
    if (!S) { location.hash = "#/"; return; }
    U.clear(main); main.className = "page";
    var mods = S.modules.filter(function (m) { return S.results[m]; });
    main.appendChild(el("div", { class: "section-head" }, el("h1", { text: "Score report" }),
      el("p", { class: "muted", text: S.title + " · " + (S.kind === "mock" ? "Full mock test" : "Practice") + " · " + (S.mode === "exam" ? "Exam conditions" : "Relaxed mode") + " · " + new Date().toLocaleDateString() })));
    if (S.mode === "practice") main.appendChild(el("div", { class: "notice", text: "Relaxed mode (replays/transcripts/extra time) usually gives higher scores than the real test. Use Exam conditions to measure your true level." }));

    var grid = el("div", { class: "grid grid-" + Math.min(4, Math.max(2, mods.length)) });
    mods.forEach(function (m) {
      var r = S.results[m];
      var detail;
      if (r.parts) detail = el("p", { class: "small", text: r.correct + " / " + r.total + " correct" + (r.estimated ? " (scaled to 38: " + Scoring.rawToLevel(m, r.correct, r.total).scaled + ")" : "") });
      else detail = el("p", { class: "small", text: r.tasks.length + " task(s) rated" });
      grid.appendChild(el("div", { class: "card mod-card mod-" + m }, el("h3", { text: App.MOD_ICON[m] + " " + App.MOD_LABEL[m] }), levelBadge(r.level, r.estimated || m === "writing" || m === "speaking"), detail,
        el("p", { class: "tiny muted", text: Scoring.levelText(r.level) })));
    });
    main.appendChild(grid);
    if (mods.length > 1) {
      var lv = mods.map(function (m) { return S.results[m].level; });
      var min = Math.min.apply(null, lv);
      main.appendChild(el("div", { class: "card soft mt" }, el("strong", { text: "Overall: " }), "Your weakest skill sets your CLB for most immigration programs — currently " + Scoring.clb(min) + " (" + mods.filter(function (m) { return S.results[m].level === min; }).map(function (m) { return App.MOD_LABEL[m]; }).join(", ") + "). Focus your next practice there."));
    }
    main.appendChild(el("p", { class: "tiny muted", text: "Listening/Reading levels use the official approximate raw-score charts. Writing/Speaking levels are estimates from the four official rating dimensions; real CELPIP ratings are given by trained raters." }));

    main.appendChild(el("div", { class: "row wrap mt" },
      el("button", { class: "btn btn-primary", text: "↺ Try again", onclick: function () { Runner.start({ testId: S.testId, kind: S.kind, modules: S.modules, part: S.part, mode: S.mode, customTask: S.customTask }); } }),
      el("a", { class: "btn btn-ghost", href: "#/practice", text: "Other practice" }),
      el("a", { class: "btn btn-ghost", href: "#/progress", text: "My progress" })));

    main.appendChild(el("div", { class: "section-head" }, el("h2", { text: "Review & feedback" }), el("p", { class: "muted", text: "See every answer with the evidence that proves it, a strategy for finding it, and which answer changes helped or hurt you." })));
    var tabs = el("div", { class: "seg" });
    var body = el("div");
    main.appendChild(tabs); main.appendChild(body);
    function show(m) {
      tabs.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.m === m); });
      U.clear(body);
      if (m === "listening" || m === "reading") reviewLR(S, m, body);
      else if (m === "writing") reviewW(S, body);
      else reviewS(S, body);
    }
    mods.forEach(function (m) { tabs.appendChild(el("button", { class: "seg-btn", dataset: { m: m }, text: App.MOD_ICON[m] + " " + App.MOD_LABEL[m], onclick: function () { show(m); } })); });
    if (mods.length) show(mods[0]);
    window.scrollTo(0, 0);
  };

  /* ---------- Listening & Reading review ---------- */
  function reviewLR(S, m, body) {
    var r = S.results[m];
    var parts = Runner.parts[m] ? (m === "listening" ? S.test.modules.listening.parts : S.test.modules.reading.parts).filter(function (p) { return r.parts.some(function (x) { return x.part === p.part; }); }) : [];
    // summary table
    body.appendChild(el("div", { class: "card" }, el("h3", { text: "Score by part" }), el("div", { class: "tbl-wrap" }, el("table", { class: "tbl" },
      el("thead", null, el("tr", null, el("th", { text: "Part" }), el("th", { text: "Correct" }), el("th", { text: "Accuracy" }), el("th", { text: "" }))),
      el("tbody", null, r.parts.map(function (p) {
        var pct = Math.round((p.correct / p.total) * 100);
        var bar = el("div", { class: "dim-bar" }, el("span")); bar.firstChild.style.width = pct + "%";
        return el("tr", null, el("td", { text: "Part " + p.part + " · " + p.title }), el("td", { text: p.correct + " / " + p.total }), el("td", null, bar),
          el("td", null, el("button", { class: "btn btn-ghost btn-small", text: "Retry part", onclick: function () { Runner.start({ testId: S.testId, kind: "part", modules: [m], part: p.part, mode: "practice" }); } })));
      }))))));
    var c = r.changed;
    var changes = c.r2w + c.w2r + c.w2w;
    body.appendChild(el("div", { class: "card soft" }, el("h3", { text: "🔁 Answer-change analysis" }),
      changes ? el("p", null, "You changed " + changes + " answer(s): ", el("b", { class: "good", text: c.w2r + " wrong → right" }), ", ", el("b", { class: "bad", text: c.r2w + " right → wrong" }), ", " + c.w2w + " wrong → wrong. ",
        c.r2w > c.w2r ? "Your first instinct was more reliable — only change an answer when you can point to clear evidence." : c.w2r > c.r2w ? "Your changes helped — re-checking with evidence works for you. Keep doing it within the time limit." : "Your changes were neutral overall.")
        : el("p", { text: "You didn’t change any answers. That’s fine — in CELPIP you may change answers within a part until you click NEXT; do so only when you find evidence in the text/audio." })));
    var only = el("input", { type: "checkbox" });
    var list = el("div");
    body.appendChild(el("label", { class: "chk" }, only, " Show only mistakes and blanks"));
    body.appendChild(list);
    function draw() {
      U.clear(list);
      parts.forEach(function (p) {
        var keys = Review.questionKeys(m, p);
        var block = el("div", { class: "card" }, el("h3", { text: (m === "listening" ? "Listening" : "Reading") + " Part " + p.part + ": " + p.title }));
        if (m === "listening") {
          p.sections.forEach(function (s, si) {
            var ks = keys.filter(function (k) { return k.si === si; });
            var ev = ks.map(function (k) { return k.q.evidence; });
            block.appendChild(el("details", { class: "transcript-box" }, el("summary", { text: "📄 Transcript" + (p.sections.length > 1 ? " — conversation " + (si + 1) : "") + " (evidence highlighted)" }),
              el("p", { class: "small muted", text: s.intro }),
              el("div", { class: "transcript" }, s.script.map(function (l) { var pp = el("p", null, el("b", { text: l.speaker + ": " })); pp.appendChild(highlightMany(l.text, ev)); return pp; })),
              el("button", { class: "btn btn-ghost btn-small", text: "▶ Listen again", onclick: function (e) { Audio2.stopAll(); Audio2.playScript(s.script, {}); e.target.textContent = "▶ Playing…"; } }),
              el("button", { class: "btn btn-ghost btn-small", text: "■ Stop", onclick: function () { Audio2.stopAll(); } })));
            ks.forEach(function (k) { var n = qReview(S, k); if (n) block.appendChild(n); });
          });
        } else {
          var ev = keys.map(function (k) { return k.q.evidence; });
          var passage;
          if (p.part === 2) passage = Runner.diagramNode(p.diagram);
          else if (p.part === 3) passage = el("div", null, el("h4", { text: p.passage.title }), ["A", "B", "C", "D"].map(function (L) { var pp = el("p", null, el("span", { class: "plbl", text: L })); pp.appendChild(highlightMany(p.passage.paragraphs[L], ev)); return pp; }));
          else { passage = el("div", null, el("h4", { text: p.passage.title })); String(p.passage.text).split(/\n{2,}/).forEach(function (para) { var pp = el("p"); pp.appendChild(highlightMany(para, ev)); passage.appendChild(pp); }); }
          var det = el("details", { class: "transcript-box" }, el("summary", { text: "📄 " + (p.part === 2 ? "Diagram" : "Passage") + " (evidence highlighted)" }), passage);
          if (p.cloze) {
            var filled = String(p.cloze.text).replace(/\{\{(\d)\}\}/g, function (_, n) { var q = p.cloze.questions[n - 1]; return "[" + n + ": " + q.options[q.answer] + "]"; });
            det.appendChild(el("h4", { text: "Response with correct answers" }));
            det.appendChild(el("div", { class: "transcript" }, U.paras(filled)));
          }
          block.appendChild(det);
          keys.forEach(function (k) { var n = qReview(S, k, p.part === 3); if (n) block.appendChild(n); });
        }
        list.appendChild(block);
      });
    }
    function qReview(S, k, isP3) {
      var a = S.answers[k.key], q = k.q;
      var ok = a === q.answer;
      if (only.checked && ok) return null;
      var opts = isP3 ? ["A", "B", "C", "D", "E (Not given)"] : q.options;
      var hist = S.changes[k.key] || [];
      return el("div", { class: "rq " + (ok ? "ok" : a === undefined ? "blank" : "bad") },
        el("div", { class: "row between" }, el("strong", null, k.num + ". " + (k.cloze ? "Blank " + k.cloze : q.prompt)),
          el("span", { class: "chip " + (ok ? "good" : "bad"), text: ok ? "✓ Correct" : a === undefined ? "— No answer" : "✗ Incorrect" })),
        isP3 && !k.cloze ? null : null,
        el("ul", { class: "rq-opts" }, opts.map(function (o, i) {
          return el("li", { class: (i === q.answer ? "correct" : "") + (i === a && !ok ? " wrong" : "") }, el("span", { class: "opt-letter", text: LETTERS[i] }), o, i === a ? el("span", { class: "tiny", text: "  ← your answer" }) : null);
        })),
        hist.length > 1 ? el("p", { class: "tiny" }, "🔁 Answer history: " + hist.map(function (h) { return LETTERS[h]; }).join(" → ") + (hist[0] === q.answer && !ok ? " — your first answer was right!" : !(hist[0] === q.answer) && ok ? " — good change!" : "")) : null,
        el("div", { class: "explain" },
          el("p", null, el("b", { text: "Why: " }), q.explanation),
          el("p", null, el("b", { text: "Where to find it: " }), el("q", { text: q.evidence })),
          el("p", null, el("b", { text: "Strategy: " }), q.tip)));
    }
    only.addEventListener("change", draw);
    draw();
  }

  /* ---------- AI helpers ---------- */
  function aiBox(module, task, getResponse, extra) {
    var out = el("div", { class: "ai-out" });
    var btns = el("div", { class: "row wrap" });
    btns.appendChild(el("button", { class: "btn btn-ghost btn-small", text: "📋 Copy AI prompt (free, any chatbot)", onclick: function () {
      var txt = AI.buildPrompt(module, task, getResponse(), extra && extra());
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { U.toast("Copied — paste into ChatGPT, Claude, Gemini or Copilot"); }).catch(function () {
        var ta = el("textarea", { class: "writer short", readonly: true }); ta.value = txt; U.modal("Copy this prompt", ta);
      });
    } }));
    if (AI.enabled()) btns.appendChild(el("button", { class: "btn btn-primary btn-small", text: "✨ Get AI feedback", onclick: function (e) {
      var b = e.target; b.disabled = true; b.textContent = "Rating…";
      AI.grade(module, task, getResponse(), extra && extra()).then(function (r) { U.clear(out); out.appendChild(renderAI(r)); })
        .catch(function (err) { U.clear(out); out.appendChild(el("p", { class: "bad", text: err.message })); })
        .finally(function () { b.disabled = false; b.textContent = "✨ Get AI feedback"; });
    } }));
    else btns.appendChild(el("a", { class: "small", href: "#/settings", text: "Connect a free AI provider for automatic feedback →" }));
    return el("div", { class: "ai-box" }, btns, out);
  }
  function renderAI(r) {
    return el("div", { class: "card soft" }, el("h4", { text: "AI rater: level " + Scoring.levelLabel(r.level) + " (" + Scoring.clb(r.level) + ")" }),
      el("ul", null, r.dimensions.map(function (d) { return el("li", null, el("b", { text: d.name + " — " + d.level + ": " }), d.comment); })),
      r.strengths.length ? el("div", null, el("b", { text: "Strengths" }), el("ul", null, r.strengths.map(function (s) { return el("li", { text: s }); }))) : null,
      r.improvements.length ? el("div", null, el("b", { text: "Improve" }), el("ol", null, r.improvements.map(function (s) { return el("li", { text: s }); }))) : null,
      r.errors.length ? el("div", null, el("b", { text: "Corrections" }), el("ul", null, r.errors.map(function (x) { return el("li", null, el("s", { text: x.original }), " → ", el("b", { text: x.correction }), x.why ? " (" + x.why + ")" : ""); }))) : null,
      r.improvedVersion ? el("details", null, el("summary", { text: "Improved version of your response" }), el("div", { class: "transcript" }, U.paras(r.improvedVersion))) : null,
      el("p", { class: "tiny muted", text: "AI feedback is a study aid, not an official CELPIP rating." }));
  }

  /* ---------- Writing review ---------- */
  function reviewW(S, body) {
    S.results.writing.tasks.forEach(function (r) {
      var t = r.taskObj;
      var resp = S.writing[t.task] || "";
      body.appendChild(el("div", { class: "card" },
        el("div", { class: "row between" }, el("h3", { text: "Task " + t.task + ": " + t.title }), levelBadge(r.level, true)),
        el("details", null, el("summary", { text: "Task prompt" }), Runner.writingPrompt(t)),
        el("h4", { text: "Your response (" + r.words + " words)" }),
        el("div", { class: "transcript pre", text: resp || "(no response)" }),
        el("h4", { text: "Rubric breakdown (official dimensions)" }),
        Review.dimTable(r),
        el("details", { class: "model" }, el("summary", { text: "⭐ Model answer (level 10–12)" }), el("div", { class: "transcript" }, U.paras(t.sample)),
          el("h4", { text: "What high scorers do" }), el("ul", { class: "checklist" }, (t.keyPoints || []).map(function (k) { return el("li", { text: k }); }))),
        aiBox("writing", t, function () { return resp; })));
    });
  }

  /* ---------- Speaking review ---------- */
  function reviewS(S, body) {
    var res = S.results.speaking;
    if (!res.tasks.length) { body.appendChild(el("p", { text: "No speaking responses were recorded." })); return; }
    res.tasks.forEach(function (r, idx) {
      var t = r.taskObj, d = S.speaking[t.task];
      var holder = el("div");
      var ta = el("textarea", { class: "writer short", spellcheck: "false", "aria-label": "Transcript" });
      ta.value = d.transcript || "";
      ta.placeholder = "No speech was transcribed. Type what you said, then click “Re-score”.";
      function draw(rr) {
        U.clear(holder);
        holder.appendChild(el("div", { class: "row between" }, el("h3", { text: "Task " + t.task + ": " + t.title }), levelBadge(rr.level, true)));
        holder.appendChild(el("details", null, el("summary", { text: "Task prompt" }), Runner.speakingPrompt(t, t.task === 5 ? d.choice : undefined)));
        if (d.url) holder.appendChild(el("audio", { controls: true, src: d.url, class: "full" }));
        holder.appendChild(el("h4", { text: "Transcript (" + rr.words + " words)" }));
        holder.appendChild(ta);
        holder.appendChild(el("button", { class: "btn btn-ghost btn-small", text: "Re-score with edited transcript", onclick: function () {
          d.transcript = ta.value;
          var nr = Scoring.scoreSpeaking(t, ta.value, d.meta); nr.taskObj = t;
          res.tasks[idx] = nr;
          res.level = Scoring.combine(res.tasks.map(function (x) { return x.level; }));
          saveHistory(S);
          draw(nr); U.toast("Re-scored · Speaking level now " + Scoring.levelLabel(res.level));
        } }));
        holder.appendChild(el("h4", { text: "Rubric breakdown (official dimensions)" }));
        holder.appendChild(Review.dimTable(rr));
        holder.appendChild(el("details", { class: "model" }, el("summary", { text: "⭐ Sample response (level 10–12)" }), el("div", { class: "transcript" }, U.paras(t.sample)),
          el("h4", { text: "What high scorers do" }), el("ul", { class: "checklist" }, (t.keyPoints || []).map(function (k) { return el("li", { text: k }); }))));
        holder.appendChild(aiBox("speaking", t, function () { return ta.value; }, function () {
          var m = d.meta || {};
          return "Stats: speaking time " + t.speakSec + " s; words " + U.wordCount(ta.value) + (m.longestPause ? "; longest pause ~" + Math.round(m.longestPause) + " s" : "") + (m.confidence ? "; speech-recognition confidence " + Math.round(m.confidence * 100) + "%" : "") + (m.chosenText ? "; candidate chose: " + m.chosenText : "");
        }));
      }
      draw(r);
      body.appendChild(el("div", { class: "card" }, holder));
    });
  }
})();
