/* Test runner: Listening, Reading, Writing, Speaking — exam and relaxed practice modes. */
(function () {
  "use strict";
  var el = U.el;
  var main = document.getElementById("app");
  var Runner = window.Runner = {};
  var S = null;           // current session
  var timers = [];        // active countdowns
  var live = { player: null, rec: null, meterStop: null };
  var LISTEN_SEC_PER_Q = 40;
  var LETTERS = ["A", "B", "C", "D", "E"];

  function cleanup() {
    timers.forEach(function (t) { t.stop(); }); timers = [];
    if (live.player) { live.player.cancel(); live.player = null; }
    if (live.meterStop) { live.meterStop(); live.meterStop = null; }
    if (live.rec) { live.rec.stop(); live.rec = null; }
    Audio2.stopAll();
  }
  function exam() { return S.mode === "exam"; }

  Runner.start = function (cfg) {
    var test = CELPIP_DATA.get(cfg.testId);
    if (!test) return U.modal("Test not found", "Please choose another test.");
    cleanup();
    S = { id: U.uid(), testId: test.id, title: test.title, test: test, kind: cfg.kind, mode: cfg.mode || "exam", modules: cfg.modules.slice(), part: cfg.part || null,
      customTask: cfg.customTask || null, mi: 0, answers: {}, changes: {}, results: {}, writing: {}, speaking: {}, started: Date.now(), timeUsed: {} };
    App.cleanup = cleanup;
    location.hash = "#/test";
    App.setTestMode(true);
    intro();
  };
  Runner.session = function () { return S; };

  /* ---------- frame ---------- */
  function frame(module, title, sub) {
    cleanup();
    U.clear(main); main.className = "page test";
    var timerEl = el("div", { class: "timer", role: "timer", "aria-label": "Time remaining" });
    var bar = el("div", { class: "testbar" },
      el("div", { class: "tb-left" }, el("span", { class: "tb-mod", text: (App.MOD_ICON[module] || "📝") + " " + (App.MOD_LABEL[module] || "Test") }), el("span", { class: "tb-title", text: title })),
      el("div", { class: "tb-right" }, S.mode === "practice" ? el("span", { class: "badge", text: "Relaxed" }) : el("span", { class: "badge badge-exam", text: "Exam" }), timerEl,
        el("button", { class: "btn btn-ghost btn-small", text: "Exit", onclick: exitTest })));
    var body = el("div", { class: "test-body" });
    if (sub) body.appendChild(el("p", { class: "instructions", text: sub }));
    var foot = el("div", { class: "testfoot" });
    main.appendChild(bar); main.appendChild(body); main.appendChild(foot);
    window.scrollTo(0, 0);
    return { body: body, foot: foot, timerEl: timerEl };
  }
  function exitTest() {
    U.modal("Exit the test?", "You can see a score for what you finished, or discard this attempt.", [
      { label: "Keep going", value: 0, primary: true }, { label: "Finish & score now", value: 1 }, { label: "Discard", value: 2, danger: true }]).then(function (v) {
      if (v === 1) { cleanup(); finishModule(S.modules[S.mi], true); }
      if (v === 2) { App.abortTest(); location.hash = "#/"; App.route(); }
    });
  }
  /* Countdown shown in the bar. In exam mode, time running out triggers onEnd. In practice mode it only warns. */
  function timer(f, sec, onEnd, opts) {
    opts = opts || {};
    var enforce = opts.enforce !== undefined ? opts.enforce : exam();
    var t = U.Countdown(sec, function (rem) {
      f.timerEl.textContent = (opts.label ? opts.label + " " : "") + U.fmtTime(rem);
      f.timerEl.classList.toggle("low", rem <= Math.min(60, sec * 0.15));
      if (rem === 0 && !enforce) f.timerEl.textContent = "Time’s up (relaxed mode)";
    }, function () { if (enforce && onEnd) onEnd(); });
    timers.push(t);
    return t;
  }
  function nextBtn(label, fn, cls) { return el("button", { class: "btn " + (cls || "btn-primary"), text: label || "Next ›", onclick: fn }); }

  function setAnswer(key, idx) {
    if (S.answers[key] === idx) return;
    (S.changes[key] = S.changes[key] || []).push(idx);
    S.answers[key] = idx;
  }
  function unanswered(keys) { return keys.filter(function (k) { return S.answers[k] === undefined; }).length; }
  function confirmNext(keys, go) {
    var n = unanswered(keys);
    if (!n) return go();
    U.modal("Unanswered questions", n + " question(s) have no answer. There is no penalty for guessing — an empty answer is always wrong.", [{ label: "Go back", value: false, primary: true }, { label: "Continue anyway", value: true }]).then(function (ok) { if (ok) go(); });
  }

  /* MCQ with radio buttons */
  function mcq(q, key, num) {
    var fs = el("fieldset", { class: "q" }, el("legend", null, el("span", { class: "qnum", text: num + "." }), " " + q.prompt));
    q.options.forEach(function (o, i) {
      fs.appendChild(el("label", { class: "opt" + (S.answers[key] === i ? " on" : "") },
        el("input", { type: "radio", name: key, value: String(i), checked: S.answers[key] === i, onchange: function () {
          setAnswer(key, i); fs.querySelectorAll(".opt").forEach(function (l, j) { l.classList.toggle("on", j === i); });
        } }), el("span", { class: "opt-letter", text: LETTERS[i] }), el("span", { text: o })));
    });
    return fs;
  }
  /* compact dropdown question (cloze blanks, Reading Part 3) */
  function dropdown(q, key, label) {
    var s = el("select", { class: "input inline-sel" + (S.answers[key] !== undefined ? " filled" : ""), "aria-label": label || q.prompt, onchange: function () { if (s.value !== "") { setAnswer(key, Number(s.value)); s.classList.add("filled"); } } },
      el("option", { value: "", text: "— select —" }), q.options.map(function (o, i) { return el("option", { value: String(i), text: o, selected: S.answers[key] === i }); }));
    return s;
  }
  function clozeText(cloze, keyBase) {
    var box = el("div", { class: "cloze" });
    String(cloze.text).split(/\n{2,}/).forEach(function (para) {
      var p = el("p");
      para.split(/(\{\{\d\}\})/).forEach(function (chunk) {
        var m = chunk.match(/^\{\{(\d)\}\}$/);
        if (m) { var n = Number(m[1]); var q = cloze.questions[n - 1]; if (q) { p.appendChild(el("span", { class: "blank-num", text: n })); p.appendChild(dropdown(q, keyBase + (n - 1), "Blank " + n)); } }
        else chunk.split("\n").forEach(function (line, i) { if (i) p.appendChild(el("br")); p.appendChild(document.createTextNode(line)); });
      });
      box.appendChild(p);
    });
    return box;
  }

  /* ---------- intro & flow ---------- */
  function intro() {
    var f = frame(S.modules[0], S.title);
    var mods = S.modules.map(function (m) { return App.MOD_ICON[m] + " " + App.MOD_LABEL[m]; }).join("  →  ");
    f.body.appendChild(el("div", { class: "card center-card" },
      el("h2", { text: S.title + (S.kind === "mock" ? " — Full mock test" : S.part ? " — " + App.MOD_LABEL[S.modules[0]] + " " + (S.modules[0] === "writing" || S.modules[0] === "speaking" ? "Task " : "Part ") + S.part : " — " + App.MOD_LABEL[S.modules[0]]) }),
      el("p", { class: "lead", text: mods }),
      el("ul", { class: "checklist" },
        exam() ? el("li", { text: "Exam conditions: timers are enforced, audio plays once, and you cannot go back after clicking NEXT." }) : el("li", { text: "Relaxed mode: you can pause and replay audio, view transcripts, and re-record. Timers are shown but not enforced." }),
        S.modules.indexOf("listening") >= 0 ? el("li", { text: "Listening audio uses your browser’s voices. Turn your volume up and use headphones." }) : null,
        S.modules.indexOf("speaking") >= 0 ? el("li", { text: "Speaking needs microphone access. Recordings never leave your device." }) : null,
        el("li", { text: "You will get your CELPIP level, a full answer review with explanations, and improvement tips at the end." })),
      nextBtn("Begin", function () { runModule(); }, "btn-primary btn-lg")));
  }
  function runModule() {
    var m = S.modules[S.mi];
    S.moduleStart = Date.now();
    if (m === "listening") listening();
    else if (m === "reading") reading();
    else if (m === "writing") writing();
    else speaking();
  }
  function finishModule(m, early) {
    cleanup();
    S.timeUsed[m] = Math.round((Date.now() - (S.moduleStart || Date.now())) / 1000);
    S.results[m] = computeResult(m);
    if (!early && S.mi < S.modules.length - 1) {
      S.mi++;
      var nm = S.modules[S.mi];
      var f = frame(nm, "Section complete");
      f.body.appendChild(el("div", { class: "card center-card" }, el("h2", { text: App.MOD_LABEL[m] + " complete ✓" }),
        el("p", { text: "Next: " + App.MOD_ICON[nm] + " " + App.MOD_LABEL[nm] + ". Take a breath — in the real test the next section starts right away." }),
        nextBtn("Start " + App.MOD_LABEL[nm], runModule, "btn-primary btn-lg")));
      return;
    }
    if (early) S.modules = S.modules.slice(0, S.mi + 1).filter(function (x) { return S.results[x]; });
    App.setTestMode(false);
    Audio2.releaseMic();
    Review.showResults(S);
  }

  function listeningParts() { var p = S.test.modules.listening.parts; return S.part ? p.filter(function (x) { return x.part === S.part; }) : p; }
  function readingParts() { var p = S.test.modules.reading.parts; return S.part ? p.filter(function (x) { return x.part === S.part; }) : p; }
  function writingTasks() { if (S.customTask && S.modules[0] === "writing") return [S.customTask]; var t = S.test.modules.writing.tasks; return S.part ? t.filter(function (x) { return x.task === S.part; }) : t; }
  function speakingTasks() { if (S.customTask && S.modules[0] === "speaking") return [S.customTask]; var t = S.test.modules.speaking.tasks; return S.part ? t.filter(function (x) { return x.task === S.part; }) : t; }
  Runner.parts = { listening: listeningParts, reading: readingParts, writing: writingTasks, speaking: speakingTasks };

  function computeResult(m) {
    if (m === "listening" || m === "reading") {
      var parts = m === "listening" ? listeningParts() : readingParts();
      var rows = [], tot = 0, ok = 0, changed = { r2w: 0, w2r: 0, w2w: 0 };
      parts.forEach(function (p) {
        var keys = Review.questionKeys(m, p);
        var c = 0;
        keys.forEach(function (k) {
          if (S.answers[k.key] === k.q.answer) c++;
          var h = S.changes[k.key];
          if (h && h.length > 1) {
            var first = h[0] === k.q.answer, last = h[h.length - 1] === k.q.answer;
            if (first && !last) changed.r2w++; else if (!first && last) changed.w2r++; else if (!first && !last) changed.w2w++;
          }
        });
        rows.push({ part: p.part, title: p.title, correct: c, total: keys.length });
        tot += keys.length; ok += c;
      });
      var lv = Scoring.rawToLevel(m, ok, tot);
      return { module: m, parts: rows, correct: ok, total: tot, level: lv.level, label: lv.label, band: lv.band, estimated: lv.estimated, changed: changed };
    }
    if (m === "writing") {
      var tasks = writingTasks().map(function (t) { var r = Scoring.scoreWriting(t, S.writing[t.task] || ""); r.taskObj = t; return r; });
      return { module: m, tasks: tasks, level: Scoring.combine(tasks.map(function (t) { return t.level; })) };
    }
    var st = speakingTasks().filter(function (t) { return S.speaking[t.task]; }).map(function (t) {
      var d = S.speaking[t.task];
      var r = Scoring.scoreSpeaking(t, d.transcript || "", d.meta);
      r.taskObj = t; return r;
    });
    return { module: m, tasks: st, level: Scoring.combine(st.map(function (t) { return t.level; })) };
  }
  Runner.computeResult = function (sess, m) { var keep = S; S = sess; var r = computeResult(m); S = keep; return r; };

  /* ================= LISTENING ================= */
  function listening() {
    var steps = [];
    listeningParts().forEach(function (p) {
      steps.push({ t: "intro", p: p });
      p.sections.forEach(function (s, si) { steps.push({ t: "audio", p: p, si: si }); steps.push({ t: "qs", p: p, si: si }); });
    });
    var i = 0;
    function go() {
      if (i >= steps.length) return finishModule("listening");
      var st = steps[i++];
      if (st.t === "intro") lIntro(st.p, go);
      else if (st.t === "audio") lAudio(st.p, st.si, go);
      else lQuestions(st.p, st.si, go);
    }
    go();
  }
  function lIntro(p, next) {
    var f = frame("listening", "Part " + p.part + ": " + p.title);
    var n = p.sections.reduce(function (a, s) { return a + s.questions.length; }, 0);
    f.body.appendChild(el("div", { class: "card center-card" }, el("h2", { text: "Listening Part " + p.part + ": " + p.title }),
      el("p", { text: (p.sections.length > 1 ? "You will hear " + p.sections.length + " conversations. " : "") + "After each recording you will answer " + (n) + " question(s) in total. " + (exam() ? "The audio plays only once — take notes." : "You may replay the audio in relaxed mode.") }),
      p.part === 5 ? el("p", { class: "small muted", text: "In the real test this part is a video. Here you will hear the discussion and see who is speaking." }) : null,
      nextBtn("Continue", next)));
  }
  function speakerCards(script) {
    var names = [];
    script.forEach(function (l) { if (names.indexOf(l.speaker) < 0) names.push(l.speaker); });
    var box = el("div", { class: "speakers" });
    var cards = {};
    names.forEach(function (n) {
      var g = (script.filter(function (l) { return l.speaker === n; })[0] || {}).gender;
      cards[n] = el("div", { class: "speaker" }, el("div", { class: "avatar " + (g === "f" ? "f" : "m"), text: n.charAt(0) }), el("div", { class: "small", text: n }));
      box.appendChild(cards[n]);
    });
    return { node: box, set: function (n) { Object.keys(cards).forEach(function (k) { cards[k].classList.toggle("talking", k === n); }); } };
  }
  function transcriptNode(script) {
    return el("div", { class: "transcript" }, script.map(function (l) { return el("p", null, el("b", { text: l.speaker + ": " }), l.text); }));
  }
  function lAudio(p, si, next) {
    var s = p.sections[si];
    var f = frame("listening", "Part " + p.part + (p.sections.length > 1 ? " · Conversation " + (si + 1) + " of " + p.sections.length : ""));
    var sc = speakerCards(s.script);
    var prog = el("div", { class: "progress" }, el("div", { class: "progress-bar" }));
    var status = el("p", { class: "muted center", text: "Press play when you are ready." });
    var eq = el("div", { class: "eq" }, [1, 2, 3, 4, 5].map(function () { return el("span"); }));
    var tr = el("div", { class: "hidden" }, transcriptNode(s.script));
    var playBtn = el("button", { class: "btn btn-primary btn-lg", text: "▶ Play audio" });
    var ctl = el("div", { class: "row center" }, playBtn);
    f.body.appendChild(el("div", { class: "card center-card" }, el("p", { class: "lead", text: s.intro }), sc.node, eq, prog, status, ctl, tr));
    var played = false, finished = false, paused = false, progTimer;
    if (!Audio2.hasTTS()) {
      status.textContent = "Your browser cannot play speech. Read the transcript instead.";
      tr.classList.remove("hidden"); playBtn.remove();
      f.foot.appendChild(nextBtn("Go to questions ›", next));
      return;
    }
    function done() {
      finished = true; clearInterval(progTimer); eq.classList.remove("on"); sc.set(null);
      prog.firstChild.style.width = "100%";
      status.textContent = "Recording finished.";
      if (exam()) { setTimeout(next, 900); }
      else { U.clear(ctl); ctl.appendChild(el("button", { class: "btn btn-ghost", text: "↺ Replay", onclick: play })); ctl.appendChild(nextBtn("Go to questions ›", next)); }
    }
    function play() {
      if (live.player) live.player.cancel();
      played = true; finished = false; paused = false;
      eq.classList.add("on");
      status.textContent = exam() ? "Now playing — listen carefully. The audio plays only once." : "Now playing…";
      U.clear(ctl);
      if (!exam()) {
        var pb = el("button", { class: "btn btn-ghost", text: "⏸ Pause", onclick: function () {
          if (!live.player) return;
          if (paused) { live.player.resume(); pb.textContent = "⏸ Pause"; eq.classList.add("on"); } else { live.player.pause(); pb.textContent = "▶ Resume"; eq.classList.remove("on"); }
          paused = !paused;
        } });
        ctl.appendChild(pb);
        ctl.appendChild(el("button", { class: "btn btn-ghost", text: "Transcript", onclick: function () { tr.classList.toggle("hidden"); } }));
        ctl.appendChild(el("button", { class: "btn btn-ghost", text: "Skip to questions ›", onclick: function () { if (live.player) live.player.cancel(); next(); } }));
      }
      live.player = Audio2.playScript(s.script, { onLine: function (i, line) { sc.set(line.speaker); }, onEnd: done });
      clearInterval(progTimer);
      progTimer = setInterval(function () { if (live.player && !finished) prog.firstChild.style.width = Math.round(live.player.progress() * 100) + "%"; }, 300);
      timers.push({ stop: function () { clearInterval(progTimer); } });
    }
    playBtn.addEventListener("click", play);
    f.foot.appendChild(el("span", { class: "muted small", text: exam() ? "Questions appear automatically after the recording." : "" }));
    if (exam()) f.foot.appendChild(el("button", { class: "btn btn-ghost btn-small", text: "Audio not working?", onclick: function () {
      U.modal("Audio troubleshooting", "Make sure your volume is on and try Chrome or Edge. You can also pick a voice in Settings. If audio still fails, show the transcript (this counts as relaxed practice).", [{ label: "Close", value: 0, primary: true }, { label: "Show transcript", value: 1 }]).then(function (v) {
        if (v === 1) { if (live.player) live.player.cancel(); S.mode = "practice"; tr.classList.remove("hidden"); f.foot.appendChild(nextBtn("Go to questions ›", next)); }
      });
    } }));
    void played;
  }
  function lQuestions(p, si, next) {
    var s = p.sections[si];
    var f = frame("listening", "Part " + p.part + " · Questions");
    var keys = [];
    var startNum = p.sections.slice(0, si).reduce(function (a, x) { return a + x.questions.length; }, 0);
    f.body.appendChild(el("p", { class: "instructions", text: "Choose the best answer to each question." }));
    s.questions.forEach(function (q, qi) {
      var key = "L|" + p.part + "|" + si + "|" + qi;
      keys.push(key);
      f.body.appendChild(mcq(q, key, startNum + qi + 1));
    });
    if (!exam()) f.body.appendChild(el("details", { class: "card soft" }, el("summary", { text: "Show transcript (relaxed mode)" }), transcriptNode(s.script)));
    function go() { next(); }
    timer(f, LISTEN_SEC_PER_Q * s.questions.length, go);
    f.foot.appendChild(el("span", { class: "muted small", text: "You can change answers until you click Next." }));
    f.foot.appendChild(nextBtn("Next ›", function () { confirmNext(keys, go); }));
  }

  /* ================= READING ================= */
  function reading() {
    var parts = readingParts(), i = 0;
    function go() { if (i >= parts.length) return finishModule("reading"); rPart(parts[i++], go); }
    go();
  }
  function diagramNode(d) {
    return el("div", { class: "diagram" }, el("h3", { text: d.title }),
      el("div", { class: "tbl-wrap" }, el("table", { class: "tbl" }, el("thead", null, el("tr", null, d.columns.map(function (c) { return el("th", { text: c }); }))),
        el("tbody", null, d.rows.map(function (r) { return el("tr", null, r.map(function (c) { return el("td", { text: c }); })); })))),
      d.notes && d.notes.length ? el("ul", { class: "tiny notes" }, d.notes.map(function (n) { return el("li", { text: n }); })) : null);
  }
  function passageNode(p) {
    if (p.part === 2) return diagramNode(p.diagram);
    if (p.part === 3) return el("div", { class: "passage" }, el("h3", { text: p.passage.title }),
      ["A", "B", "C", "D"].map(function (k) { return el("div", { class: "para-lbl" }, el("span", { class: "plbl", text: k }), el("p", { text: p.passage.paragraphs[k] })); }));
    return el("div", { class: "passage" }, el("h3", { text: p.passage.title }), U.paras(p.passage.text));
  }
  Runner.passageNode = passageNode; Runner.diagramNode = diagramNode;
  function rPart(p, next) {
    var f = frame("reading", "Part " + p.part + ": " + p.title);
    var keys = [];
    var left = el("div", { class: "split-left" }, passageNode(p));
    var right = el("div", { class: "split-right" });
    var n = 0;
    if (p.part === 3) {
      right.appendChild(el("p", { class: "instructions", text: "Decide which paragraph (A, B, C or D) contains the information in each statement. Choose E if the information is not given in any paragraph." }));
      p.questions.forEach(function (q, qi) {
        var key = "R|3|q|" + qi; keys.push(key);
        right.appendChild(el("div", { class: "q q-row" }, el("span", { class: "qnum", text: (++n) + "." }), el("span", { class: "grow", text: q.prompt }),
          dropdown({ prompt: q.prompt, options: ["A", "B", "C", "D", "E (Not given)"] }, key, "Statement " + n)));
      });
    } else {
      var addQs = function () {
        if (!p.questions) return;
        right.appendChild(el("p", { class: "instructions", text: p.part === 2 ? "Using the diagram and the email, choose the best answer to each question." : "Choose the best answer to each question." }));
        p.questions.forEach(function (q, qi) { var key = "R|" + p.part + "|q|" + qi; keys.push(key); right.appendChild(mcq(q, key, ++n)); });
      };
      var addCloze = function () {
        if (!p.cloze) return;
        right.appendChild(el("p", { class: "instructions", text: p.cloze.intro }));
        p.cloze.questions.forEach(function (q, qi) { keys.push("R|" + p.part + "|c|" + qi); });
        right.appendChild(clozeText(p.cloze, "R|" + p.part + "|c|"));
        n += p.cloze.questions.length;
      };
      if (p.part === 2) { addCloze(); addQs(); } else { addQs(); addCloze(); }
    }
    f.body.appendChild(el("div", { class: "split" }, left, right));
    timer(f, (p.timeMin || 10) * 60, next);
    f.foot.appendChild(el("span", { class: "muted small", text: keys.length + " questions · change answers any time before Next" }));
    f.foot.appendChild(nextBtn("Next ›", function () { confirmNext(keys, next); }));
  }

  /* ================= WRITING ================= */
  function writing() {
    var tasks = writingTasks(), i = 0;
    function go() { if (i >= tasks.length) return finishModule("writing"); wTask(tasks[i++], go); }
    go();
  }
  function writingPrompt(t) {
    var box = el("div", { class: "passage" }, el("h3", { text: "Task " + t.task + ": " + t.title }), U.paras(t.prompt));
    if (t.bullets) box.appendChild(el("p", { text: "In your email, do the following:" })), box.appendChild(el("ul", null, t.bullets.map(function (b) { return el("li", { text: b }); })));
    if (t.optionA) box.appendChild(el("div", { class: "options-ab" }, el("div", { class: "card soft" }, el("b", { text: "Option A: " }), t.optionA), el("div", { class: "card soft" }, el("b", { text: "Option B: " }), t.optionB)),
      el("p", { class: "small", text: "Choose the option you prefer. Explain the reasons for your choice." }));
    box.appendChild(el("p", { class: "small muted", text: "Write " + (t.minWords || 150) + "–" + (t.maxWords || 200) + " words." }));
    return box;
  }
  Runner.writingPrompt = writingPrompt;
  function wTask(t, next) {
    var f = frame("writing", "Task " + t.task + ": " + t.title);
    var counter = el("span", { class: "wc", text: "Word count: 0" });
    var ta = el("textarea", { class: "writer", spellcheck: "false", autocomplete: "off", autocorrect: "off", autocapitalize: "sentences", "aria-label": "Your response", placeholder: "Type your response here…" });
    ta.value = S.writing[t.task] || "";
    function upd() {
      S.writing[t.task] = ta.value;
      var n = U.wordCount(ta.value);
      counter.textContent = "Word count: " + n;
      counter.className = "wc " + (n < (t.minWords || 150) ? "under" : n > (t.maxWords || 200) ? "over" : "ok");
    }
    ta.addEventListener("input", upd); upd();
    f.body.appendChild(el("div", { class: "split" }, el("div", { class: "split-left" }, writingPrompt(t)), el("div", { class: "split-right" }, ta, el("div", { class: "row between" }, counter, el("span", { class: "tiny muted", text: "No spell-check, like the real test." })))));
    function go() { S.writing[t.task] = ta.value; next(); }
    timer(f, (t.timeMin || 27) * 60, function () { U.toast("Time is up — response saved."); go(); });
    f.foot.appendChild(nextBtn("Submit & next ›", function () {
      if (U.wordCount(ta.value) < (t.minWords || 150)) U.modal("Below " + (t.minWords || 150) + " words", "Short responses lose Task Fulfillment marks. Submit anyway?", [{ label: "Keep writing", value: false, primary: true }, { label: "Submit", value: true }]).then(function (ok) { if (ok) go(); });
      else go();
    }));
    setTimeout(function () { ta.focus(); }, 50);
  }

  /* ================= SPEAKING ================= */
  function speaking() {
    var tasks = speakingTasks(), i = 0;
    function go() { if (i >= tasks.length) return finishModule("speaking"); sTask(tasks[i++], go); }
    micCheck(go);
  }
  function micCheck(next) {
    var f = frame("speaking", "Microphone check");
    var lvl = el("div", { class: "meter" }, el("div", { class: "meter-bar" }));
    var msg = el("p", { class: "center muted", text: "Click “Allow microphone” and say a few words. The bar should move." });
    var stt = el("p", { class: "small center", text: Audio2.hasSTT() ? "✓ Live speech-to-text available — your answers will be transcribed and scored automatically." : "⚠ This browser has no speech-to-text. You can still record; afterwards type what you said so it can be scored (or use Chrome/Edge)." });
    var player = el("audio", { controls: true, class: "hidden" });
    var btns = el("div", { class: "row center" });
    f.body.appendChild(el("div", { class: "card center-card" }, el("h2", { text: "🎤 Microphone check" }), msg, lvl, stt, player, btns));
    function allow() {
      Audio2.getMic().then(function (s) {
        msg.textContent = "Microphone connected. Record a 5-second test to check how you sound.";
        live.meterStop = Audio2.meter(s, function (v) { lvl.firstChild.style.width = Math.round(v * 100) + "%"; });
        U.clear(btns);
        btns.appendChild(el("button", { class: "btn btn-ghost", text: "● Record 5-second test", onclick: function (e) {
          var b = e.target; b.disabled = true; b.textContent = "Recording…";
          var r = Audio2.record(s);
          setTimeout(function () { r.stop().then(function (res) { b.disabled = false; b.textContent = "● Record again"; if (res.url) { player.src = res.url; player.classList.remove("hidden"); } if (res.transcript) msg.textContent = "Heard: “" + res.transcript + "”"; }); }, 5000);
        } }));
        btns.appendChild(nextBtn("Start speaking test ›", function () { if (live.meterStop) { live.meterStop(); live.meterStop = null; } next(); }));
      }).catch(function (e) {
        msg.textContent = "Microphone unavailable: " + (e && e.message ? e.message : "permission denied") + ". Check the browser’s site permissions (padlock icon) and reload.";
        U.clear(btns);
        btns.appendChild(el("button", { class: "btn btn-ghost", text: "Try again", onclick: allow }));
        btns.appendChild(el("button", { class: "btn btn-ghost", text: "Continue without microphone (type answers)", onclick: function () { S.noMic = true; next(); } }));
      });
    }
    btns.appendChild(el("button", { class: "btn btn-primary btn-lg", text: "Allow microphone", onclick: allow }));
  }
  function speakingPrompt(t, choice) {
    var box = el("div", { class: "passage" }, el("h3", { text: "Task " + t.task + ": " + t.title }));
    if (t.image) box.appendChild(U.svgImg(t.image, "Picture for task " + t.task));
    if (t.task === 5 && t.options) {
      if (choice === undefined) box.appendChild(el("p", { text: t.prompt }));
      else box.appendChild(el("p", { text: t.persuadePrompt }));
      box.appendChild(el("div", { class: "options-ab" }, t.options.map(function (o, i) {
        return el("div", { class: "card soft" + (choice === i ? " chosen" : choice !== undefined ? " other" : "") }, el("b", { text: o.title + (choice === i ? " (your choice)" : choice !== undefined ? " (family member’s choice)" : "") }), el("ul", null, o.details.map(function (d) { return el("li", { text: d }); })));
      })));
    } else {
      U.append(box, U.paras(t.prompt));
      if (t.choices) box.appendChild(el("ul", { class: "choices" }, t.choices.map(function (c, i) { return el("li", null, el("b", { text: (i ? "Option 2: " : "Option 1: ") }), c); })));
    }
    return box;
  }
  Runner.speakingPrompt = speakingPrompt;

  function sTask(t, next) {
    var f = frame("speaking", "Task " + t.task + ": " + t.title);
    var data = S.speaking[t.task] = S.speaking[t.task] || {};
    var phase = el("div", { class: "phase" });
    var promptBox = el("div", { class: "split-left" });
    f.body.appendChild(el("div", { class: "split" }, promptBox, el("div", { class: "split-right" }, phase)));
    function drawPrompt() { U.clear(promptBox); promptBox.appendChild(speakingPrompt(t, data.choice)); }
    drawPrompt();

    function choosePhase(go) {
      U.clear(phase);
      phase.appendChild(el("h3", { text: "Choose an option" }));
      var picks = el("div", { class: "grid grid-2" }, t.options.map(function (o, i) {
        return el("button", { class: "card pick" + (data.choice === i ? " on" : ""), text: o.title, onclick: function () { data.choice = i; picks.querySelectorAll(".pick").forEach(function (b, j) { b.classList.toggle("on", j === i); }); } });
      }));
      phase.appendChild(picks);
      phase.appendChild(nextBtn("Confirm choice ›", function () { if (data.choice === undefined) return U.toast("Choose one option."); go(); }));
      timer(f, t.chooseSec || 60, function () { if (data.choice === undefined) data.choice = 0; go(); }, { label: "Choose", enforce: true });
    }
    function prepPhase() {
      cleanup(); drawPrompt();
      U.clear(phase);
      var ring = el("div", { class: "ring prep" }, el("div", { class: "ring-num", text: String(t.prepSec) }), el("div", { class: "ring-lbl", text: "Preparation" }));
      phase.appendChild(ring);
      if (t.choices) {
        phase.appendChild(el("p", { class: "small", text: "Choose the option you will talk about:" }));
        var cs = el("div", { class: "grid grid-2" }, t.choices.map(function (c, i) {
          return el("button", { class: "card pick small" + (data.choice === i ? " on" : ""), text: "Option " + (i + 1), onclick: function () { data.choice = i; cs.querySelectorAll(".pick").forEach(function (b, j) { b.classList.toggle("on", j === i); }); } });
        }));
        phase.appendChild(cs);
      }
      phase.appendChild(el("p", { class: "small muted", text: "Plan: opening → 2–3 points with details → wrap-up. Recording starts automatically." }));
      phase.appendChild(el("button", { class: "btn btn-ghost btn-small", text: "I’m ready — start recording now", onclick: speakPhase }));
      timer(f, t.prepSec || 30, speakPhase, { label: "Prep", enforce: true });
      timers[timers.length - 1].ring = ring;
      var rt = setInterval(function () { var tm = timers.filter(function (x) { return x.ring === ring; })[0]; if (tm) ring.firstChild.textContent = String(tm.remaining()); }, 250);
      timers.push({ stop: function () { clearInterval(rt); } });
    }
    function speakPhase() {
      cleanup();
      U.clear(phase);
      var ring = el("div", { class: "ring rec" }, el("div", { class: "ring-num", text: String(t.speakSec) }), el("div", { class: "ring-lbl", text: "● Recording" }));
      var lvl = el("div", { class: "meter" }, el("div", { class: "meter-bar" }));
      var liveTr = el("p", { class: "live-tr small muted", text: exam() ? "Speak now…" : "Live transcript will appear here…" });
      phase.appendChild(ring); phase.appendChild(lvl); phase.appendChild(liveTr);
      if (t.task === 6 && data.choice === undefined) data.choice = 0;
      var stopBtn = el("button", { class: "btn btn-ghost btn-small", text: "Stop early", onclick: function () { finish(); } });
      if (!exam()) phase.appendChild(stopBtn);
      var started = Date.now();
      var finished = false;
      function finish() {
        if (finished) return; finished = true;
        timers.forEach(function (x) { x.stop(); }); timers = [];
        if (live.meterStop) { live.meterStop(); live.meterStop = null; }
        var r = live.rec; live.rec = null;
        var elapsed = (Date.now() - started) / 1000;
        U.clear(phase); phase.appendChild(el("p", { class: "center", text: "Saving your response…" }));
        (r ? r.stop() : Promise.resolve({ transcript: data.typed || "" })).then(function (res) {
          data.url = res.url || null;
          data.transcript = res.transcript || "";
          data.meta = { confidence: res.confidence, longestPause: res.longestPause, usedSec: res.usedSec ? Math.min(res.usedSec, elapsed) : null, chosenText: t.task === 5 && t.options ? t.options[data.choice].details.join(" ") : t.choices ? t.choices[data.choice || 0] : "" };
          if (exam() && data.transcript && !S.noMic) { U.toast("Response saved"); setTimeout(next, 800); }
          else review();
        });
      }
      if (S.noMic) {
        liveTr.textContent = "Speak aloud now. When the time ends, type what you said.";
      } else {
        Audio2.getMic().then(function (s) {
          if (finished) return;
          live.meterStop = Audio2.meter(s, function (v) { lvl.firstChild.style.width = Math.round(v * 100) + "%"; });
          live.rec = Audio2.record(s, function (txt, err) { if (!exam() && txt) liveTr.textContent = txt; if (err) liveTr.textContent = err; });
        }).catch(function () { S.noMic = true; liveTr.textContent = "Microphone unavailable — speak aloud, then type what you said."; });
      }
      timer(f, t.speakSec || 60, finish, { label: "Speak", enforce: true });
      var rt = setInterval(function () { ring.firstChild.textContent = String(Math.max(0, Math.round(t.speakSec - (Date.now() - started) / 1000))); }, 250);
      timers.push({ stop: function () { clearInterval(rt); } });
    }
    function review() {
      cleanup();
      U.clear(phase);
      phase.appendChild(el("h3", { text: "Your response" }));
      if (data.url) phase.appendChild(el("audio", { controls: true, src: data.url, class: "full" }));
      var ta = el("textarea", { class: "writer short", spellcheck: "false", "aria-label": "Transcript" });
      ta.value = data.transcript || "";
      ta.addEventListener("input", function () { data.transcript = ta.value; });
      phase.appendChild(el("p", { class: "small muted", text: data.url && Audio2.hasSTT() && !S.noMic ? "Automatic transcript (fix only recognition mistakes — not your own errors):" : "Type what you said as accurately as you can (include hesitations like “um”):" }));
      phase.appendChild(ta);
      var quick = el("div");
      phase.appendChild(el("div", { class: "row wrap" },
        el("button", { class: "btn btn-ghost btn-small", text: "Quick score", onclick: function () {
          var r = Scoring.scoreSpeaking(t, ta.value, data.meta);
          U.clear(quick); quick.appendChild(Review.dimTable(r, true));
        } }),
        el("button", { class: "btn btn-ghost btn-small", text: "↺ Re-record", onclick: function () { if (data.url) URL.revokeObjectURL(data.url); data.url = null; data.transcript = ""; prepPhase(); } }),
        nextBtn("Next task ›", next)));
      phase.appendChild(quick);
    }
    if (t.task === 5 && t.options) choosePhase(function () { prepPhase(); });
    else prepPhase();
  }
})();
