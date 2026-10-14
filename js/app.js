/* CELPIP Prep Studio — app shell, router and non-test pages. */
(function () {
  "use strict";
  var el = U.el;
  var main = document.getElementById("app");
  var App = window.App = { inTest: false };

  var MODULES = ["listening", "reading", "writing", "speaking"];
  var MOD_LABEL = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };
  var MOD_ICON = { listening: "🎧", reading: "📖", writing: "✍️", speaking: "🎤" };
  App.MODULES = MODULES; App.MOD_LABEL = MOD_LABEL; App.MOD_ICON = MOD_ICON;

  App.settings = function () {
    var s = U.store.get("settings", {});
    return { mode: s.mode || "exam", rate: s.rate || 0.95, voiceF: s.voiceF || "", voiceM: s.voiceM || "", sttLang: s.sttLang || "en-CA", theme: s.theme || "auto" };
  };
  function saveSettings(patch) { var s = U.store.get("settings", {}); Object.keys(patch).forEach(function (k) { s[k] = patch[k]; }); U.store.set("settings", s); }
  function applyTheme() { var t = App.settings().theme; if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); }

  /* ---------- imported community test packs ---------- */
  function loadPacks() {
    (U.store.get("packs", []) || []).forEach(function (p) {
      try { registerPack(p); } catch (e) { /* skip broken pack */ }
    });
  }
  function registerPack(p) {
    if (!p || typeof p.id !== "string" || !p.modules || typeof p.modules !== "object") throw new Error("Pack needs {id, title, modules}.");
    var id = "u-" + p.id.replace(/[^a-z0-9_-]/gi, "").slice(0, 40);
    var count = 0;
    MODULES.forEach(function (m) { if (p.modules[m]) { CELPIP_DATA.add(id, m, p.modules[m]); count++; } });
    if (!count) throw new Error("Pack has no listening/reading/writing/speaking modules.");
    CELPIP_DATA.meta(id, { title: String(p.title || p.id).slice(0, 80), difficulty: "Community", community: true });
    return id;
  }
  App.importPack = function (text) {
    var p = JSON.parse(text);
    var id = registerPack(p);
    var packs = U.store.get("packs", []).filter(function (x) { return x.id !== p.id; });
    packs.push(p);
    if (!U.store.set("packs", packs)) throw new Error("Browser storage is full or blocked.");
    return id;
  };

  /* ---------- router ---------- */
  var routes = {
    "": home, results: function () { Review.render(); }, practice: practice, mock: mock, guide: guide, progress: progress, settings: settings, about: about
  };
  var lastHash = location.hash;
  function route() {
    if (App.inTest) {
      if (location.hash === lastHash) return;
      var wanted = location.hash;
      history.replaceState(null, "", lastHash || "#/");
      U.modal("Leave this test?", "Your progress in this test will be lost.", [{ label: "Stay", value: false, primary: true }, { label: "Leave test", value: true, danger: true }]).then(function (ok) {
        if (ok) { App.abortTest(); location.hash = wanted; }
      });
      return;
    }
    lastHash = location.hash;
    var path = location.hash.replace(/^#\/?/, "").split("?")[0];
    var fn = routes[path] || home;
    document.querySelectorAll(".nav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#/" + path); });
    U.clear(main);
    main.className = "page";
    fn();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  App.route = route;
  App.setTestMode = function (on) {
    App.inTest = on; lastHash = location.hash;
    document.body.classList.toggle("in-test", on);
  };
  App.abortTest = function () { if (App.cleanup) { try { App.cleanup(); } catch (e) { /* ignore */ } } Audio2.stopAll(); Audio2.releaseMic(); App.setTestMode(false); };
  App.goHome = function () { App.setTestMode(false); location.hash = "#/"; route(); };

  function section(title, sub) { return el("div", { class: "section-head" }, el("h2", { text: title }), sub ? el("p", { class: "muted", text: sub }) : null); }
  function card(attrs) { return el("div", Object.assign({ class: "card" }, attrs || {}), [].slice.call(arguments, 1)); }

  /* ---------- HOME ---------- */
  function home() {
    var hist = U.store.get("history", []);
    var latest = {};
    hist.forEach(function (h) { MODULES.forEach(function (m) { if (h.levels && typeof h.levels[m] === "number") latest[m] = h.levels[m]; }); });
    main.appendChild(el("section", { class: "hero" },
      el("div", null,
        el("h1", null, "Your all-in-one ", el("span", { class: "accent", text: "CELPIP-General" }), " practice studio"),
        el("p", { class: "lead", text: "Full timed mock tests and focused practice for Listening, Reading, Writing and Speaking — with instant CELPIP-level scoring, answer explanations and step-by-step improvement tips. Free and open source." }),
        el("div", { class: "hero-actions" },
          el("a", { class: "btn btn-primary btn-lg", href: "#/mock", text: "Start full mock test" }),
          el("a", { class: "btn btn-ghost btn-lg", href: "#/practice", text: "Practise one module" }))),
      el("div", { class: "hero-stats" }, MODULES.map(function (m) {
        return el("div", { class: "stat" }, el("div", { class: "stat-icon", text: MOD_ICON[m] }), el("div", { class: "stat-num", text: latest[m] !== undefined ? Scoring.levelLabel(latest[m]) : "–" }), el("div", { class: "stat-lbl", text: MOD_LABEL[m] }));
      }), el("p", { class: "tiny muted center", text: hist.length ? "Your latest CELPIP levels" : "Take a test to see your levels" }))));

    main.appendChild(section("Choose how to practise"));
    main.appendChild(el("div", { class: "grid grid-3" },
      card(null, el("h3", { text: "📝 Full mock test" }), el("p", { text: "All 4 modules back-to-back in real exam order with official timings (~3 hours). Get a complete score report." }), el("a", { class: "btn btn-primary", href: "#/mock", text: "Start mock" })),
      card(null, el("h3", { text: "🎯 Module practice" }), el("p", { text: "Pick one skill — or even a single part/task — and practise in exam or relaxed mode." }), el("a", { class: "btn btn-primary", href: "#/practice", text: "Practise" })),
      card(null, el("h3", { text: "💡 Strategies & scoring" }), el("p", { text: "How CELPIP is scored, how to find answers fast, common traps, and when to change an answer." }), el("a", { class: "btn btn-ghost", href: "#/guide", text: "Read guide" }))));

    main.appendChild(section("Modules"));
    main.appendChild(el("div", { class: "grid grid-4" }, MODULES.map(function (m) {
      var g = GUIDE.modules[m];
      return card({ class: "card mod-card mod-" + m }, el("div", { class: "mod-icon", text: MOD_ICON[m] }), el("h3", { text: g.title }), el("p", { class: "muted small", text: g.time }),
        el("a", { class: "btn btn-ghost btn-small", href: "#/practice?m=" + m, text: "Practise " + g.title }));
    })));

    var tips = el("ul", { class: "checklist" }, GUIDE.examDay.map(function (t) { return el("li", { text: t }); }));
    main.appendChild(section("Exam-day essentials"));
    main.appendChild(card(null, tips));
    browserNotice();
  }

  function browserNotice() {
    var issues = [];
    if (!Audio2.hasTTS()) issues.push("Your browser has no text-to-speech, so Listening audio cannot play (transcripts will be shown instead).");
    if (!Audio2.hasMic()) issues.push("Microphone recording is unavailable (needs https and a modern browser).");
    if (!Audio2.hasSTT()) issues.push("Live speech-to-text is unavailable in this browser — for Speaking you can type what you said. Chrome or Edge give the best experience.");
    if (issues.length) main.appendChild(el("div", { class: "notice" }, el("strong", { text: "Browser check: " }), issues.join(" ")));
  }

  /* ---------- PRACTICE PICKER ---------- */
  function practice() {
    var q = new URLSearchParams(location.hash.split("?")[1] || "");
    var st = { module: MODULES.indexOf(q.get("m")) >= 0 ? q.get("m") : "listening", test: (CELPIP_DATA.all()[0] || {}).id, part: "all", mode: App.settings().mode };
    main.appendChild(section("Module practice", "Choose a skill, a test and (optionally) a single part or task."));
    var wrap = el("div", { class: "picker" });
    main.appendChild(wrap);
    function draw() {
      U.clear(wrap);
      wrap.appendChild(el("div", { class: "seg", role: "tablist" }, MODULES.map(function (m) {
        return el("button", { class: "seg-btn" + (st.module === m ? " on" : ""), role: "tab", "aria-selected": st.module === m ? "true" : "false", onclick: function () { st.module = m; st.part = "all"; draw(); } }, MOD_ICON[m] + " " + MOD_LABEL[m]);
      })));
      var tests = CELPIP_DATA.all().filter(function (t) { return t.modules[st.module]; });
      if (!tests.some(function (t) { return t.id === st.test; })) st.test = tests[0] && tests[0].id;
      wrap.appendChild(el("h3", { class: "mt", text: "1. Choose a test" }));
      wrap.appendChild(el("div", { class: "grid grid-3" }, tests.map(function (t) {
        var done = U.store.get("history", []).filter(function (h) { return h.testId === t.id && h.levels && typeof h.levels[st.module] === "number"; });
        return el("button", { class: "card pick" + (st.test === t.id ? " on" : ""), onclick: function () { st.test = t.id; st.part = "all"; draw(); } },
          el("strong", { text: t.title }), el("span", { class: "badge", text: t.difficulty || "Standard" }),
          el("span", { class: "muted small", text: done.length ? "Last level: " + Scoring.levelLabel(done[done.length - 1].levels[st.module]) : "Not attempted" }));
      })));
      var t = CELPIP_DATA.get(st.test);
      if (!t) return;
      var mod = t.modules[st.module];
      var items = st.module === "listening" || st.module === "reading" ? mod.parts.map(function (p) { return { v: String(p.part), l: "Part " + p.part + " · " + p.title }; }) : mod.tasks.map(function (k) { return { v: String(k.task), l: "Task " + k.task + " · " + k.title }; });
      wrap.appendChild(el("h3", { class: "mt", text: "2. Whole module or one part" }));
      var sel = el("select", { class: "input", "aria-label": "Part", onchange: function () { st.part = sel.value; } },
        el("option", { value: "all", text: "Whole " + MOD_LABEL[st.module] + " module", selected: st.part === "all" }),
        items.map(function (i) { return el("option", { value: i.v, text: i.l, selected: st.part === i.v }); }));
      wrap.appendChild(sel);
      wrap.appendChild(el("h3", { class: "mt", text: "3. Mode" }));
      wrap.appendChild(modePicker(st));
      if (st.module === "writing" || st.module === "speaking") {
        if (AI.enabled()) {
          var kinds = AI.GEN_KINDS.filter(function (k) { return k.indexOf(st.module) === 0; });
          wrap.appendChild(el("div", { class: "card soft mt" }, el("strong", { text: "✨ AI: generate a brand-new task" }), el("p", { class: "small muted", text: "Uses your free AI provider from Settings to create a fresh prompt in the official format." }),
            el("div", { class: "row wrap" }, kinds.map(function (k) {
              return el("button", { class: "btn btn-small btn-ghost", text: "New " + MOD_LABEL[st.module] + " Task " + k.split("-")[1], onclick: function (ev) {
                var b = ev.target; b.disabled = true; b.textContent = "Generating…";
                AI.generate(k).then(function (task) { Runner.start({ testId: st.test, kind: "part", modules: [st.module], part: task.task, mode: st.mode, customTask: task }); })
                  .catch(function (e) { U.modal("AI error", e.message); b.disabled = false; b.textContent = "New " + MOD_LABEL[st.module] + " Task " + k.split("-")[1]; });
              } });
            }))));
        }
      }
      wrap.appendChild(el("div", { class: "row mt" }, el("button", { class: "btn btn-primary btn-lg", text: "Start practice", onclick: function () {
        Runner.start({ testId: st.test, kind: st.part === "all" ? "module" : "part", modules: [st.module], part: st.part === "all" ? null : Number(st.part), mode: st.mode });
      } })));
    }
    draw();
  }

  function modePicker(st) {
    var box = el("div", { class: "grid grid-2" });
    [["exam", "⏱️ Exam conditions", "Official timers, audio plays once, no going back after NEXT. Best for measuring your real level."],
     ["practice", "🧘 Relaxed practice", "Timers shown but not enforced, audio can be paused/replayed, transcripts available, re-record speaking."]].forEach(function (m) {
      box.appendChild(el("label", { class: "card pick" + (st.mode === m[0] ? " on" : "") },
        el("input", { type: "radio", name: "mode", value: m[0], checked: st.mode === m[0], onchange: function () { st.mode = m[0]; box.querySelectorAll(".pick").forEach(function (p) { p.classList.toggle("on", p.querySelector("input").checked); }); } }),
        el("strong", { text: m[1] }), el("span", { class: "small muted", text: m[2] })));
    });
    return box;
  }

  /* ---------- MOCK ---------- */
  function mock() {
    var st = { test: null, mode: "exam", modules: MODULES.slice() };
    var full = CELPIP_DATA.all().filter(function (t) { return MODULES.every(function (m) { return t.modules[m]; }); });
    st.test = full[0] && full[0].id;
    main.appendChild(section("Full mock test", "All four modules in official order and timing: Listening → Reading → Writing → Speaking (about 3 hours)."));
    var wrap = el("div");
    main.appendChild(wrap);
    function draw() {
      U.clear(wrap);
      wrap.appendChild(el("div", { class: "grid grid-3" }, full.map(function (t) {
        return el("button", { class: "card pick" + (st.test === t.id ? " on" : ""), onclick: function () { st.test = t.id; draw(); } }, el("strong", { text: t.title }), el("span", { class: "badge", text: t.difficulty || "Standard" }));
      })));
      wrap.appendChild(el("h3", { class: "mt", text: "Modules to include" }));
      wrap.appendChild(el("div", { class: "row wrap" }, MODULES.map(function (m) {
        return el("label", { class: "chk" }, el("input", { type: "checkbox", checked: st.modules.indexOf(m) >= 0, onchange: function (e) {
          if (e.target.checked) st.modules = MODULES.filter(function (x) { return x === m || st.modules.indexOf(x) >= 0; }); else st.modules = st.modules.filter(function (x) { return x !== m; });
        } }), " " + MOD_ICON[m] + " " + MOD_LABEL[m]);
      })));
      wrap.appendChild(el("h3", { class: "mt", text: "Mode" }));
      wrap.appendChild(modePicker(st));
      wrap.appendChild(el("div", { class: "card soft mt" }, el("strong", { text: "Before you begin" }), el("ul", { class: "checklist" },
        el("li", { text: "Use headphones and a quiet room. Chrome or Edge on a computer is recommended." }),
        el("li", { text: "Allow microphone access when asked (Speaking). Nothing is uploaded — recordings stay in your browser." }),
        el("li", { text: "Have scrap paper ready for notes, like the real test." }))));
      wrap.appendChild(el("div", { class: "row mt" }, el("button", { class: "btn btn-primary btn-lg", text: "Start mock test", onclick: function () {
        if (!st.modules.length) return U.toast("Choose at least one module.");
        Runner.start({ testId: st.test, kind: "mock", modules: st.modules, mode: st.mode });
      } })));
    }
    draw();
  }

  /* ---------- GUIDE ---------- */
  function guide() {
    main.appendChild(section("Strategies & official scoring", "Everything that actually moves your CELPIP score — nothing extra."));
    var nav = el("div", { class: "seg" });
    var body = el("div");
    main.appendChild(nav); main.appendChild(body);
    var tabs = MODULES.concat(["scoring"]);
    function show(k) {
      nav.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.k === k); });
      U.clear(body);
      if (k === "scoring") return scoringGuide(body);
      var g = GUIDE.modules[k];
      body.appendChild(card(null, el("h3", { text: g.title + " — " + g.time }),
        el("table", { class: "tbl" }, el("thead", null, el("tr", null, el("th", { text: "Part" }), el("th", { text: "Name" }), el("th", { text: "Questions / time" }))),
          el("tbody", null, g.structure.map(function (r) { return el("tr", null, r.map(function (c) { return el("td", { text: c }); })); })))));
      body.appendChild(card(null, el("h3", { text: "How it is scored" }), el("p", { text: g.scoring })));
      body.appendChild(card(null, el("h3", { text: "How to find the answer / perform well" }), el("ol", { class: "steps" }, g.findAnswer.map(function (t) { return el("li", { text: t }); }))));
      body.appendChild(card(null, el("h3", { text: "Common traps" }), el("ul", { class: "checklist warn" }, g.traps.map(function (t) { return el("li", { text: t }); }))));
      body.appendChild(card(null, el("h3", { text: "Changing answers" }), el("p", { text: g.changing })));
    }
    tabs.forEach(function (k) { nav.appendChild(el("button", { class: "seg-btn", dataset: { k: k }, text: k === "scoring" ? "📊 Score charts" : MOD_ICON[k] + " " + MOD_LABEL[k], onclick: function () { show(k); } })); });
    show("listening");
    main.appendChild(section("Official free resources"));
    main.appendChild(card(null, el("ul", { class: "links" }, GUIDE.official.map(function (o) { return el("li", null, el("a", { href: o.url, target: "_blank", rel: "noopener noreferrer", text: o.label + " ↗" })); }))));
  }
  function scoringGuide(body) {
    function chart(title, rows) {
      return card(null, el("h3", { text: title }), el("table", { class: "tbl" },
        el("thead", null, el("tr", null, el("th", { text: "Correct answers (of 38)" }), el("th", { text: "CELPIP level" }), el("th", { text: "CLB" }))),
        el("tbody", null, rows.map(function (r, i) {
          var hi = i === 0 ? 38 : rows[i - 1][0] - 1;
          return el("tr", null, el("td", { text: r[0] + "–" + hi }), el("td", { text: r[2] || String(r[1]) }), el("td", { text: Scoring.clb(r[1]) }));
        }))), el("p", { class: "tiny muted", text: "Approximate guide published with the official CELPIP sample test. Official ranges overlap slightly because test forms vary in difficulty." }));
    }
    body.appendChild(el("div", { class: "grid grid-2" }, chart("Listening", Scoring.L_CHART), chart("Reading", Scoring.R_CHART)));
    body.appendChild(card(null, el("h3", { text: "Writing & Speaking — the four official dimensions" }),
      el("div", { class: "grid grid-2" },
        el("div", null, el("h4", { text: "Writing" }), el("ul", null,
          el("li", null, el("b", { text: "Content/Coherence: " }), "number and quality of ideas, organization, examples and supporting details."),
          el("li", null, el("b", { text: "Vocabulary: " }), "word choice, appropriate phrases, range, precision."),
          el("li", null, el("b", { text: "Readability: " }), "format & paragraphs, connectors, grammar, sentence structure, spelling, punctuation."),
          el("li", null, el("b", { text: "Task Fulfillment: " }), "relevance, completeness, tone, word count."))),
        el("div", null, el("h4", { text: "Speaking" }), el("ul", null,
          el("li", null, el("b", { text: "Content/Coherence: " }), "number and quality of ideas, organization, examples and details."),
          el("li", null, el("b", { text: "Vocabulary: " }), "word choice, appropriate phrases, range, precision."),
          el("li", null, el("b", { text: "Listenability: " }), "rhythm, pronunciation, intonation, pauses and self-correction, grammar and sentence variety."),
          el("li", null, el("b", { text: "Task Fulfillment: " }), "relevance, completeness, tone, length.")))),
      el("p", { class: "small muted", text: "In the real test, trained raters score these. This app estimates them with a free offline rubric engine and (optionally) a free AI model — use the estimate to track progress, not as an official result." })));
    body.appendChild(card(null, el("h3", { text: "Level descriptors" }), el("table", { class: "tbl" }, el("tbody", null, [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 0].map(function (l) {
      return el("tr", null, el("td", { text: Scoring.levelLabel(l) }), el("td", { text: Scoring.clb(l) }), el("td", { text: Scoring.levelText(l) }));
    })))));
  }

  /* ---------- PROGRESS ---------- */
  function progress() {
    var hist = U.store.get("history", []);
    main.appendChild(section("My progress", "Stored only in this browser. Export to keep a backup or move to another device."));
    main.appendChild(el("div", { class: "row wrap" },
      el("button", { class: "btn btn-ghost btn-small", text: "⬇ Export progress", onclick: function () { U.download("celpip-progress.json", JSON.stringify({ history: hist }, null, 2)); } }),
      fileButton("⬆ Import progress", function (text) {
        var d = JSON.parse(text);
        if (!d || !Array.isArray(d.history)) throw new Error("Not a progress file.");
        var clean = d.history.filter(function (h) { return h && typeof h.date === "string" && h.levels && typeof h.levels === "object"; }).slice(-500);
        U.store.set("history", clean); route();
      }),
      el("button", { class: "btn btn-danger btn-small", text: "Delete history", onclick: function () {
        U.modal("Delete all history?", "This cannot be undone.", [{ label: "Cancel", value: false }, { label: "Delete", value: true, danger: true }]).then(function (ok) { if (ok) { U.store.del("history"); route(); } });
      } })));
    if (!hist.length) { main.appendChild(card(null, el("p", { text: "No attempts yet. Take a practice test and your levels will appear here." }), el("a", { class: "btn btn-primary", href: "#/practice", text: "Start practising" }))); return; }

    main.appendChild(el("div", { class: "grid grid-4 mt" }, MODULES.map(function (m) {
      var pts = hist.filter(function (h) { return typeof h.levels[m] === "number"; }).map(function (h) { return h.levels[m]; });
      var best = pts.length ? Math.max.apply(null, pts) : null;
      var bars = el("div", { class: "spark" });
      pts.slice(-12).forEach(function (v) { var b = el("span", { class: "spark-bar", title: "Level " + v }); b.style.height = Math.max(6, (v / 12) * 100) + "%"; bars.appendChild(b); });
      return card({ class: "card mod-card mod-" + m }, el("h3", { text: MOD_ICON[m] + " " + MOD_LABEL[m] }),
        el("div", { class: "big", text: pts.length ? Scoring.levelLabel(pts[pts.length - 1]) : "–" }), el("div", { class: "muted small", text: pts.length ? "Latest · best " + Scoring.levelLabel(best) + " · " + pts.length + " attempt(s)" : "No attempts" }), bars);
    })));
    main.appendChild(section("Attempts"));
    var tb = el("tbody");
    hist.slice().reverse().forEach(function (h) {
      tb.appendChild(el("tr", null, el("td", { text: new Date(h.date).toLocaleString() }), el("td", { text: h.title || h.testId }), el("td", { text: h.kind + (h.mode === "practice" ? " (relaxed)" : "") }),
        MODULES.map(function (m) { return el("td", { class: "center", text: typeof h.levels[m] === "number" ? Scoring.levelLabel(h.levels[m]) : "" }); })));
    });
    main.appendChild(el("div", { class: "tbl-wrap" }, el("table", { class: "tbl" }, el("thead", null, el("tr", null, el("th", { text: "Date" }), el("th", { text: "Test" }), el("th", { text: "Type" }), MODULES.map(function (m) { return el("th", { text: MOD_LABEL[m] }); }))), tb)));
  }

  function fileButton(label, onText, accept) {
    var inp = el("input", { type: "file", accept: accept || ".json,application/json", class: "hidden", onchange: function () {
      var f = inp.files[0]; if (!f) return;
      if (f.size > 5 * 1024 * 1024) { U.modal("File too large", "Maximum 5 MB."); return; }
      f.text().then(function (t) { try { onText(t); U.toast("Imported ✓"); } catch (e) { U.modal("Import failed", e.message); } inp.value = ""; });
    } });
    return el("label", { class: "btn btn-ghost btn-small" }, label, inp);
  }
  App.fileButton = fileButton;

  /* ---------- SETTINGS ---------- */
  function settings() {
    var s = App.settings();
    main.appendChild(section("Settings"));
    // Exam
    main.appendChild(card(null, el("h3", { text: "Practice defaults" }),
      el("label", { class: "field" }, "Default mode", el("select", { class: "input", onchange: function (e) { saveSettings({ mode: e.target.value }); } },
        el("option", { value: "exam", text: "Exam conditions", selected: s.mode === "exam" }), el("option", { value: "practice", text: "Relaxed practice", selected: s.mode === "practice" }))),
      el("label", { class: "field" }, "Theme", el("select", { class: "input", onchange: function (e) { saveSettings({ theme: e.target.value }); applyTheme(); } },
        ["auto", "light", "dark"].map(function (t) { return el("option", { value: t, text: t[0].toUpperCase() + t.slice(1), selected: s.theme === t }); })))));

    // Audio
    var vs = Audio2.voices();
    function voiceSel(key, label) {
      return el("label", { class: "field" }, label, el("select", { class: "input", onchange: function (e) { var p = {}; p[key] = e.target.value; saveSettings(p); } },
        el("option", { value: "", text: "Automatic" }), vs.map(function (v) { return el("option", { value: v.name, text: v.name + " (" + v.lang + ")", selected: s[key] === v.name }); })));
    }
    var rateOut = el("span", { text: s.rate.toFixed(2) + "×" });
    main.appendChild(card(null, el("h3", { text: "Listening voices (text-to-speech)" }),
      el("p", { class: "small muted", text: vs.length ? vs.length + " English voices found on this device. Microsoft Edge and Chrome include natural-sounding online voices." : "No English voices detected yet — they may load a moment after the page opens. Reload this page if the list is empty." }),
      voiceSel("voiceF", "Female speaker voice"), voiceSel("voiceM", "Male speaker voice"),
      el("label", { class: "field" }, "Speaking rate ", rateOut, el("input", { type: "range", min: "0.75", max: "1.2", step: "0.05", value: String(s.rate), oninput: function (e) { rateOut.textContent = Number(e.target.value).toFixed(2) + "×"; saveSettings({ rate: Number(e.target.value) }); } })),
      el("button", { class: "btn btn-ghost btn-small", text: "▶ Test voices", onclick: function () {
        Audio2.playScript([{ speaker: "A", gender: "f", text: "Hi! This is the female voice used in listening practice." }, { speaker: "B", gender: "m", text: "And this is the male voice. Good luck on your test!" }], {});
      } }),
      el("label", { class: "field" }, "Speech-to-text accent", el("select", { class: "input", onchange: function (e) { saveSettings({ sttLang: e.target.value }); } },
        [["en-CA", "English (Canada)"], ["en-US", "English (US)"], ["en-GB", "English (UK)"], ["en-IN", "English (India)"], ["en-AU", "English (Australia)"]].map(function (o) { return el("option", { value: o[0], text: o[1], selected: s.sttLang === o[0] }); })))));

    // AI
    var ai = AI.cfg();
    var prov = el("select", { class: "input" }, el("option", { value: "", text: "Off — use built-in free rubric scorer only" }),
      Object.keys(AI.PROVIDERS).map(function (k) { return el("option", { value: k, text: AI.PROVIDERS[k].name, selected: ai.provider === k }); }));
    var key = el("input", { class: "input", type: "password", autocomplete: "off", spellcheck: "false", placeholder: "Paste your free API key", value: ai.key });
    var model = el("input", { class: "input", type: "text", spellcheck: "false", value: ai.model, placeholder: "model name" });
    var link = el("a", { target: "_blank", rel: "noopener noreferrer", class: "small" });
    function syncLink() { var p = AI.PROVIDERS[prov.value]; link.textContent = p ? "Get a free key / install ↗" : ""; link.setAttribute("href", p ? p.keyUrl : "#"); if (p && !model.value) model.value = p.model; }
    prov.addEventListener("change", function () { var p = AI.PROVIDERS[prov.value]; model.value = p ? p.model : ""; syncLink(); });
    syncLink();
    main.appendChild(card(null, el("h3", { text: "AI feedback (optional, free)" }),
      el("p", { class: "small muted", text: "Writing and Speaking are always scored for free by the built-in rubric engine. For deeper feedback you can (a) click “Copy AI prompt” on any result and paste it into any free chatbot, or (b) connect a FREE API: Google Gemini and Groq have free tiers; OpenRouter has free models; Ollama runs on your own computer. Your key is saved only in this browser and sent only to the provider you choose." }),
      el("label", { class: "field" }, "Provider", prov), el("label", { class: "field" }, "API key", key), el("label", { class: "field" }, "Model", model), link,
      el("div", { class: "row mt" },
        el("button", { class: "btn btn-primary btn-small", text: "Save", onclick: function () { U.store.set("ai", { provider: prov.value, key: key.value.trim(), model: model.value.trim() }); U.toast("AI settings saved"); } }),
        el("button", { class: "btn btn-ghost btn-small", text: "Test connection", onclick: function (e) {
          U.store.set("ai", { provider: prov.value, key: key.value.trim(), model: model.value.trim() });
          var b = e.target; b.disabled = true; b.textContent = "Testing…";
          AI.grade("writing", { task: 1, title: "Test", prompt: "Say hello.", timeMin: 1, minWords: 1, maxWords: 10 }, "Hello there, how are you?").then(function (r) { U.modal("Connected ✓", "The AI responded (test level " + r.level + ")."); })
            .catch(function (err) { U.modal("Connection failed", err.message); }).finally(function () { b.disabled = false; b.textContent = "Test connection"; });
        } }),
        el("button", { class: "btn btn-danger btn-small", text: "Forget key", onclick: function () { U.store.del("ai"); route(); } }))));

    // Content packs
    var packs = U.store.get("packs", []);
    main.appendChild(card(null, el("h3", { text: "Community test packs" }),
      el("p", { class: "small muted", text: "Import extra practice tests written by teachers or the community (JSON in the format described in docs/CONTENT_SCHEMA.md). Imported text is always displayed as plain text and images are sandboxed." }),
      packs.length ? el("ul", null, packs.map(function (p) { return el("li", { text: (p.title || p.id) }); })) : null,
      el("div", { class: "row" }, fileButton("⬆ Import test pack", function (t) { App.importPack(t); }),
        packs.length ? el("button", { class: "btn btn-danger btn-small", text: "Remove all packs", onclick: function () { U.store.del("packs"); location.reload(); } }) : null)));

    main.appendChild(card(null, el("h3", { text: "Privacy & data" }),
      el("p", { class: "small", text: "This app has no server, no accounts, no ads and no tracking. Answers, recordings and progress stay in your browser. Speech-to-text in Chrome/Edge is processed by the browser vendor’s speech service." }),
      el("button", { class: "btn btn-danger btn-small", text: "Erase all app data", onclick: function () {
        U.modal("Erase everything?", "Deletes history, settings, AI key and imported packs from this browser.", [{ label: "Cancel", value: false }, { label: "Erase", value: true, danger: true }]).then(function (ok) { if (ok) { U.store.clearAll(); location.reload(); } });
      } })));
  }

  function about() {
    main.appendChild(section("About"));
    main.appendChild(card(null,
      el("p", { text: "CELPIP Prep Studio is a free, open-source (MIT) practice tool. All practice questions are original and written to mirror the public CELPIP-General format; it is not affiliated with or endorsed by Paragon Testing Enterprises. CELPIP is a registered trademark of Paragon Testing Enterprises." }),
      el("p", { text: "Scores for Listening and Reading use the official approximate raw-score charts. Writing and Speaking levels are estimates based on the four official performance-standard dimensions — only a real CELPIP test gives an official result." }),
      el("p", null, "Want to contribute questions or report a problem? See the project’s GitHub repository (README and CONTRIBUTING).")));
  }

  /* ---------- boot ---------- */
  applyTheme();
  loadPacks();
  window.addEventListener("hashchange", route);
  window.addEventListener("beforeunload", function (e) { if (App.inTest) { e.preventDefault(); e.returnValue = ""; } });
  document.getElementById("year").textContent = String(new Date().getFullYear());
  route();
})();
