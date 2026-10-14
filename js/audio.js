/* Audio layer: free, built-in browser APIs only.
   - Listening audio: Web Speech API speechSynthesis (text-to-speech), separate male/female voices.
   - Speaking: getUserMedia + MediaRecorder (record/play back) + SpeechRecognition (free live transcript in Chrome/Edge/Safari). */
(function () {
  "use strict";
  var synth = window.speechSynthesis || null;
  var voices = [];
  var FEMALE = /(female|woman|samantha|victoria|karen|moira|tessa|fiona|zira|aria|jenny|sonia|libby|clara|natasha|susan|hazel|serena|allison|ava|nicky|google uk english female|google us english|salli|joanna|kendra|kimberly|ivy|emma|amy|linda|heather|catherine)/i;
  var MALE = /(male|man\b|daniel|alex|fred|david|mark|guy|ryan|thomas|george|oliver|arthur|aaron|rishi|liam|google uk english male|matthew|justin|joey|brian|russell|james|richard|william|eric|christopher)/i;

  function loadVoices() { if (synth) voices = synth.getVoices().filter(function (v) { return /^en(-|_|$)/i.test(v.lang); }); return voices; }
  if (synth) { loadVoices(); if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices); else synth.onvoiceschanged = loadVoices; }

  function rankLang(v) { return /en-CA/i.test(v.lang) ? 0 : /en-US/i.test(v.lang) ? 1 : /en-GB/i.test(v.lang) ? 2 : 3; }
  function pickVoice(gender, nth) {
    loadVoices();
    var pref = U.store.get("settings", {})[gender === "f" ? "voiceF" : "voiceM"];
    if (pref) { var p = voices.filter(function (v) { return v.name === pref; })[0]; if (p) return p; }
    var re = gender === "f" ? FEMALE : MALE, other = gender === "f" ? MALE : FEMALE;
    var list = voices.filter(function (v) { return re.test(v.name) && !(gender === "f" && /\bmale\b/i.test(v.name) && !/female/i.test(v.name)); })
      .sort(function (a, b) { return rankLang(a) - rankLang(b); });
    if (!list.length) list = voices.filter(function (v) { return !other.test(v.name); });
    if (!list.length) list = voices;
    return list.length ? list[(nth || 0) % list.length] : null;
  }

  /* Plays a script (array of {speaker, gender, text}). Returns controller.
     opts: onLine(index, line), onEnd(), rate */
  function playScript(script, opts) {
    opts = opts || {};
    var cancelled = false, paused = false, queue = [], qi = 0, watchdog = null;
    var rate = opts.rate || (U.store.get("settings", {}).rate || 0.95);
    var speakerIdx = {}, fCount = 0, mCount = 0;
    script.forEach(function (line, li) {
      if (!(line.speaker in speakerIdx)) speakerIdx[line.speaker] = line.gender === "f" ? fCount++ : mCount++;
      // split into sentences: avoids Chrome's ~15 s utterance cut-off
      (String(line.text).match(/[^.!?]+[.!?]+["')]*|[^.!?]+$/g) || [line.text]).forEach(function (s) {
        if (s.trim()) queue.push({ li: li, line: line, text: s.trim() });
      });
    });
    var lastLi = -1;
    function next() {
      clearTimeout(watchdog);
      if (cancelled) return;
      if (qi >= queue.length) { opts.onEnd && opts.onEnd(); return; }
      var item = queue[qi++];
      if (item.li !== lastLi) { lastLi = item.li; opts.onLine && opts.onLine(item.li, item.line); }
      if (!synth) { watchdog = setTimeout(next, Math.max(800, U.wordCount(item.text) * 380 / rate)); return; }
      var u = new SpeechSynthesisUtterance(item.text);
      var v = pickVoice(item.line.gender, speakerIdx[item.line.speaker]);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-CA";
      u.rate = rate;
      // If two same-gender speakers share a voice, shift pitch so they sound different.
      u.pitch = item.line.gender === "f" ? (speakerIdx[item.line.speaker] % 2 ? 1.25 : 1.05) : (speakerIdx[item.line.speaker] % 2 ? 0.75 : 0.95);
      var done = false;
      function fin() { if (done) return; done = true; setTimeout(next, item.li !== (queue[qi] || {}).li ? 350 : 60); }
      u.onend = fin; u.onerror = fin;
      // Watchdog: some browsers never fire onend (or have no voices) — move on based on estimated duration.
      watchdog = setTimeout(function () { if (!done && !paused) { try { synth.cancel(); } catch (e) { /* ignore */ } fin(); } }, 4000 + U.wordCount(item.text) * 700 / rate);
      synth.speak(u);
    }
    if (synth) synth.cancel();
    setTimeout(next, 300);
    return {
      cancel: function () { cancelled = true; clearTimeout(watchdog); if (synth) synth.cancel(); },
      pause: function () { paused = true; if (synth) synth.pause(); },
      resume: function () { paused = false; if (synth) synth.resume(); },
      progress: function () { return queue.length ? qi / queue.length : 1; }
    };
  }

  function stopAll() { if (synth) synth.cancel(); }

  /* ---------- Microphone ---------- */
  var stream = null;
  function hasMic() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  function getMic() {
    if (stream && stream.active) return Promise.resolve(stream);
    if (!hasMic()) return Promise.reject(new Error("This browser does not support microphone recording. Use the latest Chrome, Edge or Safari over https."));
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (s) { stream = s; return s; });
  }
  function releaseMic() { if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } }

  /* Level meter: calls cb(0..1) ~20x per second; returns stop fn */
  function meter(s, cb) {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return function () {};
    var ctx = new Ctx(), src = ctx.createMediaStreamSource(s), an = ctx.createAnalyser();
    an.fftSize = 512; src.connect(an);
    var data = new Uint8Array(an.fftSize), id = setInterval(function () {
      an.getByteTimeDomainData(data);
      var sum = 0; for (var i = 0; i < data.length; i++) { var x = (data[i] - 128) / 128; sum += x * x; }
      cb(Math.min(1, Math.sqrt(sum / data.length) * 4));
    }, 50);
    return function () { clearInterval(id); try { ctx.close(); } catch (e) { /* ignore */ } };
  }

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  function hasSTT() { return !!SR; }

  /* Records audio + transcribes. Returns controller with stop() -> Promise<{blob, url, transcript, confidence, longestPause, usedSec}> */
  function record(s, onInterim) {
    var chunks = [], rec = null, recog = null, finals = [], confs = [], startedAt = Date.now(), lastSpeech = Date.now(), longestPause = 0, firstSpeech = 0, lastSpeechAt = 0, stopping = false;
    try {
      var mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].filter(function (m) { return window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m); })[0];
      rec = new MediaRecorder(s, mime ? { mimeType: mime } : undefined);
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.start(500);
    } catch (e) { rec = null; }
    function startRecog() {
      if (!SR || stopping) return;
      recog = new SR();
      recog.lang = U.store.get("settings", {}).sttLang || "en-CA";
      recog.continuous = true; recog.interimResults = true; recog.maxAlternatives = 1;
      recog.onresult = function (e) {
        var interim = "";
        var now = Date.now();
        if (!firstSpeech) firstSpeech = now;
        longestPause = Math.max(longestPause, (now - lastSpeech) / 1000 - 1.5);
        lastSpeech = now; lastSpeechAt = now;
        for (var i = e.resultIndex; i < e.results.length; i++) {
          var r = e.results[i];
          if (r.isFinal) { finals.push(r[0].transcript.trim()); if (r[0].confidence) confs.push(r[0].confidence); }
          else interim += r[0].transcript;
        }
        onInterim && onInterim(finals.join(" ") + (interim ? " " + interim : ""));
      };
      recog.onerror = function (ev) { if (ev.error === "not-allowed" || ev.error === "service-not-allowed") { stopping = true; onInterim && onInterim(finals.join(" "), "Speech recognition blocked: " + ev.error); } };
      recog.onend = function () { if (!stopping) { try { startRecog(); } catch (e) { /* ignore */ } } }; // Chrome stops after silence; restart
      try { recog.start(); } catch (e) { /* ignore */ }
    }
    startRecog();
    return {
      stop: function () {
        stopping = true;
        return new Promise(function (resolve) {
          var endAt = Date.now();
          function done() {
            var blob = chunks.length ? new Blob(chunks, { type: (rec && rec.mimeType) || "audio/webm" }) : null;
            var conf = confs.length ? confs.reduce(function (a, b) { return a + b; }, 0) / confs.length : null;
            var usedSec = firstSpeech ? Math.max(1, (Math.max(lastSpeechAt, firstSpeech) - startedAt) / 1000 + 1.5) : null;
            resolve({ blob: blob, url: blob ? URL.createObjectURL(blob) : null, transcript: finals.join(" ").replace(/\s+/g, " ").trim(), confidence: conf, longestPause: Math.max(0, longestPause, firstSpeech ? 0 : (endAt - startedAt) / 1000), usedSec: usedSec });
          }
          if (recog) { try { recog.stop(); } catch (e) { /* ignore */ } }
          // give recognition a moment to deliver final results
          setTimeout(function () {
            if (rec && rec.state !== "inactive") { rec.onstop = done; try { rec.stop(); } catch (e) { done(); } } else done();
          }, SR ? 900 : 50);
        });
      }
    };
  }

  window.Audio2 = { playScript: playScript, stopAll: stopAll, voices: function () { return loadVoices(); }, pickVoice: pickVoice, hasTTS: function () { return !!synth; },
    hasMic: hasMic, getMic: getMic, releaseMic: releaseMic, meter: meter, hasSTT: hasSTT, record: record };
})();
