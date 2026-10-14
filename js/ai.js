/* Optional AI feedback — 100% free options only:
   1) "Copy AI prompt": paste into any free chatbot (ChatGPT, Claude, Gemini, Copilot). No key needed.
   2) Your own FREE API key: Google Gemini (AI Studio free tier), Groq (free tier), OpenRouter (":free" models),
      or a local Ollama model on your computer. Keys are stored only in this browser and sent only to that provider. */
(function () {
  "use strict";

  var PROVIDERS = {
    gemini: { name: "Google Gemini (free tier)", model: "gemini-2.5-flash", keyUrl: "https://aistudio.google.com/app/apikey" },
    groq: { name: "Groq (free tier)", model: "llama-3.3-70b-versatile", url: "https://api.groq.com/openai/v1/chat/completions", keyUrl: "https://console.groq.com/keys" },
    openrouter: { name: "OpenRouter (free models)", model: "meta-llama/llama-3.3-70b-instruct:free", url: "https://openrouter.ai/api/v1/chat/completions", keyUrl: "https://openrouter.ai/keys" },
    ollama: { name: "Ollama (local, offline)", model: "llama3.1", url: "http://localhost:11434/v1/chat/completions", keyUrl: "https://ollama.com/download", noKey: true }
  };

  function cfg() {
    var s = U.store.get("ai", {});
    var p = PROVIDERS[s.provider] ? s.provider : "";
    return { provider: p, key: s.key || "", model: s.model || (p ? PROVIDERS[p].model : "") };
  }
  function enabled() { var c = cfg(); return !!c.provider && (PROVIDERS[c.provider].noKey || !!c.key); }

  var RUBRIC = {
    writing: "Official CELPIP Writing performance-standard dimensions:\n1. Content/Coherence – number and quality of ideas, organization, examples and supporting details.\n2. Vocabulary – word choice, suitable use of words and phrases, range, precision and accuracy.\n3. Readability – format and paragraphing, connectors and transitions, grammar and sentence structure, spelling and punctuation.\n4. Task Fulfillment – relevance, completeness, tone, word count (150–200 words).",
    speaking: "Official CELPIP Speaking performance-standard dimensions:\n1. Content/Coherence – number and quality of ideas, organization, examples and supporting details.\n2. Vocabulary – word choice, suitable use of words and phrases, range, precision and accuracy.\n3. Listenability – rhythm, pronunciation, intonation; pauses, interjections, self-correction; grammar and sentence variety. (You only have a transcript; judge fluency from the transcript and the stats given.)\n4. Task Fulfillment – relevance, completeness, tone, and length (using the full response time)."
  };

  function taskText(module, task, extra) {
    var lines = ["Task " + task.task + ": " + task.title];
    if (task.prompt) lines.push("Prompt: " + task.prompt);
    if (task.bullets) lines.push("Required points:\n- " + task.bullets.join("\n- "));
    if (task.optionA) lines.push("Option A: " + task.optionA + "\nOption B: " + task.optionB);
    if (task.options) lines.push(task.options.map(function (o) { return o.title + ": " + o.details.join("; "); }).join("\n"));
    if (task.persuadePrompt) lines.push("Second part: " + task.persuadePrompt);
    if (task.choices) lines.push("Choices: " + task.choices.join(" | "));
    if (extra) lines.push(extra);
    if (module === "writing") lines.push("Time: " + task.timeMin + " minutes. Length: " + task.minWords + "–" + task.maxWords + " words.");
    else lines.push("Preparation: " + task.prepSec + " s. Speaking time: " + task.speakSec + " s.");
    return lines.join("\n");
  }

  function buildPrompt(module, task, response, extra) {
    return [
      "You are an experienced CELPIP-General " + module + " rater. Rate the candidate response strictly using the official CELPIP performance standards and levels (M, 1–12, where 7 ≈ CLB 7 and 10–12 ≈ CLB 10+). Be honest and calibrated; do not inflate.",
      RUBRIC[module],
      "=== TASK ===\n" + taskText(module, task, extra),
      "=== CANDIDATE RESPONSE" + (module === "speaking" ? " (speech-to-text transcript)" : "") + " ===\n" + (response || "(empty)"),
      "Return ONLY valid JSON (no markdown) in this shape:\n{\"level\": <1-12 overall>, \"dimensions\": [{\"name\": \"Content/Coherence\", \"level\": n, \"comment\": \"...\"}, {\"name\": \"Vocabulary\", ...}, {\"name\": \"" + (module === "writing" ? "Readability" : "Listenability") + "\", ...}, {\"name\": \"Task Fulfillment\", ...}], \"strengths\": [\"...\"], \"improvements\": [\"specific, actionable fix with an example rewrite\"], \"errors\": [{\"original\": \"...\", \"correction\": \"...\", \"why\": \"...\"}], \"improvedVersion\": \"a level-10+ rewrite of the response keeping the candidate's ideas\"}"
    ].join("\n\n");
  }

  function call(prompt, json) {
    var c = cfg();
    if (!c.provider) return Promise.reject(new Error("No AI provider configured. Open Settings → AI feedback."));
    var p = PROVIDERS[c.provider];
    var ctl = new AbortController();
    var to = setTimeout(function () { ctl.abort(); }, 90000);
    var req;
    if (c.provider === "gemini") {
      req = fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(c.model) + ":generateContent", {
        method: "POST", signal: ctl.signal, referrerPolicy: "no-referrer",
        headers: { "Content-Type": "application/json", "x-goog-api-key": c.key },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: json ? { responseMimeType: "application/json", temperature: 0.2 } : { temperature: 0.7 } })
      }).then(handle).then(function (d) {
        return ((((d.candidates || [])[0] || {}).content || {}).parts || []).map(function (x) { return x.text || ""; }).join("");
      });
    } else {
      var headers = { "Content-Type": "application/json" };
      if (c.key) headers.Authorization = "Bearer " + c.key;
      if (c.provider === "openrouter") headers["X-Title"] = "CELPIP Prep Studio";
      var body = { model: c.model, temperature: json ? 0.2 : 0.7, messages: [{ role: "user", content: prompt }] };
      if (json && c.provider !== "ollama") body.response_format = { type: "json_object" };
      req = fetch(p.url, { method: "POST", signal: ctl.signal, referrerPolicy: "no-referrer", headers: headers, body: JSON.stringify(body) })
        .then(handle).then(function (d) { return (((d.choices || [])[0] || {}).message || {}).content || ""; });
    }
    return req.finally(function () { clearTimeout(to); });
  }
  function handle(r) {
    if (!r.ok) return r.text().then(function (t) {
      var msg = t; try { var j = JSON.parse(t); msg = (j.error && (j.error.message || j.error)) || t; } catch (e) { /* ignore */ }
      throw new Error("AI provider error " + r.status + ": " + String(msg).slice(0, 300));
    });
    return r.json();
  }
  function parseJSON(text) {
    var t = String(text || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    var s = t.indexOf("{"), e = t.lastIndexOf("}");
    if (s < 0 || e < 0) throw new Error("AI did not return JSON.");
    return JSON.parse(t.slice(s, e + 1));
  }

  function grade(module, task, response, extra) {
    return call(buildPrompt(module, task, response, extra), true).then(parseJSON).then(function (r) {
      var lvl = Math.max(0, Math.min(12, Math.round(Number(r.level) || 0)));
      return {
        level: lvl,
        dimensions: (Array.isArray(r.dimensions) ? r.dimensions : []).slice(0, 4).map(function (d) { return { name: String(d.name || ""), level: Math.max(0, Math.min(12, Math.round(Number(d.level) || 0))), comment: String(d.comment || "") }; }),
        strengths: (r.strengths || []).map(String).slice(0, 6),
        improvements: (r.improvements || []).map(String).slice(0, 8),
        errors: (r.errors || []).slice(0, 12).map(function (x) { return { original: String(x.original || ""), correction: String(x.correction || ""), why: String(x.why || "") }; }),
        improvedVersion: String(r.improvedVersion || "")
      };
    });
  }

  /* Generate a brand-new writing or speaking task (text only). */
  var GEN = {
    "writing-1": "Create ONE new original CELPIP-General Writing Task 1 (Writing an Email) set in Canada. Return JSON: {\"task\":1,\"type\":\"email\",\"title\":\"Writing an Email\",\"timeMin\":27,\"minWords\":150,\"maxWords\":200,\"prompt\":\"situation (2-4 sentences)\",\"bullets\":[\"3 points to cover\"],\"keyPoints\":[\"4-5 scoring tips\"],\"sample\":\"model answer 180-200 words at level 11\"}",
    "writing-2": "Create ONE new original CELPIP-General Writing Task 2 (Responding to Survey Questions) set in Canada. Return JSON: {\"task\":2,\"type\":\"survey\",\"title\":\"Responding to Survey Questions\",\"timeMin\":26,\"minWords\":150,\"maxWords\":200,\"prompt\":\"survey context\",\"optionA\":\"...\",\"optionB\":\"...\",\"keyPoints\":[\"4-5 scoring tips\"],\"sample\":\"model answer 180-200 words at level 11\"}",
    "speaking-1": "Create ONE new original CELPIP Speaking Task 1 (Giving Advice). Return JSON: {\"task\":1,\"title\":\"Giving Advice\",\"prepSec\":30,\"speakSec\":90,\"prompt\":\"...\",\"keyPoints\":[\"4-5 tips\"],\"sample\":\"~200-word model answer\"}",
    "speaking-2": "Create ONE new original CELPIP Speaking Task 2 (Talking about a Personal Experience). Return JSON: {\"task\":2,\"title\":\"Talking about a Personal Experience\",\"prepSec\":30,\"speakSec\":60,\"prompt\":\"...\",\"keyPoints\":[...],\"sample\":\"~140-word model answer\"}",
    "speaking-6": "Create ONE new original CELPIP Speaking Task 6 (Dealing with a Difficult Situation). Return JSON: {\"task\":6,\"title\":\"Dealing with a Difficult Situation\",\"prepSec\":60,\"speakSec\":60,\"prompt\":\"situation\",\"choices\":[\"choice 1\",\"choice 2\"],\"keyPoints\":[...],\"sample\":\"~140-word model answer\"}",
    "speaking-7": "Create ONE new original CELPIP Speaking Task 7 (Expressing Opinions). Return JSON: {\"task\":7,\"title\":\"Expressing Opinions\",\"prepSec\":30,\"speakSec\":90,\"prompt\":\"question\",\"keyPoints\":[...],\"sample\":\"~200-word model answer\"}"
  };
  function generate(kind) {
    return call(GEN[kind] + "\nUse Canadian English. Return ONLY JSON.", true).then(parseJSON).then(function (t) {
      ["prompt", "sample", "title"].forEach(function (k) { if (typeof t[k] !== "string" || !t[k]) throw new Error("Generated task missing " + k); });
      t.keyPoints = (t.keyPoints || []).map(String);
      t.aiGenerated = true;
      return t;
    });
  }

  window.AI = { PROVIDERS: PROVIDERS, cfg: cfg, enabled: enabled, buildPrompt: buildPrompt, grade: grade, generate: generate, GEN_KINDS: Object.keys(GEN) };
})();
