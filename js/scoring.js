/* Scoring engine.
   - Listening/Reading: raw score (out of 38) -> CELPIP level using the official approximate conversion charts
     published with the CELPIP free online sample test (instructionalproducts.paragontesting.ca).
   - Writing/Speaking: a free, offline rubric estimator built on the four official CELPIP performance-standard
     dimensions (celpip.ca "CELPIP Performance Standards"):
       Writing : Content/Coherence, Vocabulary, Readability,   Task Fulfillment
       Speaking: Content/Coherence, Vocabulary, Listenability, Task Fulfillment
     Real CELPIP responses are rated by trained human raters; this estimator only approximates that. */
(function () {
  "use strict";

  // Non-overlapping version of the official approximate charts (official ranges overlap slightly between tests).
  var L_CHART = [[35, 10, "10–12"], [33, 9], [31, 8], [27, 7], [22, 6], [17, 5], [11, 4], [7, 3], [0, 0, "M"]];
  var R_CHART = [[33, 10, "10–12"], [31, 9], [28, 8], [24, 7], [19, 6], [15, 5], [10, 4], [8, 3], [0, 0, "M"]];

  function rawToLevel(module, correct, total) {
    var scaled = total === 38 ? correct : Math.round((correct / Math.max(1, total)) * 38);
    var chart = module === "listening" ? L_CHART : R_CHART;
    for (var i = 0; i < chart.length; i++) {
      if (scaled >= chart[i][0]) {
        var lvl = chart[i][1];
        if (lvl === 10) lvl = scaled >= 38 ? 12 : scaled >= (module === "listening" ? 37 : 36) ? 11 : 10;
        return { level: lvl, label: lvl === 0 ? "M" : String(lvl), band: chart[i][2] || String(lvl), scaled: scaled, estimated: total !== 38 };
      }
    }
    return { level: 0, label: "M", band: "M", scaled: scaled };
  }

  var LEVEL_TEXT = {
    12: "Advanced proficiency in workplace and community contexts",
    11: "Advanced proficiency in workplace and community contexts",
    10: "Highly effective proficiency in workplace and community contexts",
    9: "Effective proficiency in workplace and community contexts",
    8: "Good proficiency in workplace and community contexts",
    7: "Adequate proficiency in workplace and community contexts",
    6: "Developing proficiency in workplace and community contexts",
    5: "Acquiring proficiency in workplace and community contexts",
    4: "Adequate proficiency for daily life activities",
    3: "Some proficiency in limited contexts",
    2: "Some proficiency in limited contexts",
    1: "Some proficiency in limited contexts",
    0: "Minimal proficiency or insufficient information to assess"
  };
  function levelText(l) { return LEVEL_TEXT[Math.max(0, Math.min(12, l))]; }
  function levelLabel(l) { return l <= 0 ? "M" : String(l); }
  function clb(l) { return l <= 0 ? "Below CLB 3" : l >= 10 ? "CLB 10+" : "CLB " + l; }

  /* ---------- text analysis helpers ---------- */
  var COMMON = ("a about above across after again against all almost alone along already also although always am among an and another any anyone anything are area around as ask asked at away back be became because become been before began begin behind being believe below best better between big both bring brought but buy by call came can car care case change child children city close come could country course day did different do does doing done door down during each early end enough even ever every eye face fact family far feel felt few find first five follow food for found four friend from full gave get girl give go going good got great group grow had half hand happen hard has have he head hear heard help her here high him his home house how however i if important in into is it its job just keep kind knew know large last later learn least leave left less let life light like line little live long look lot love made make man many may me mean men might mind money more morning most mother move much must my name near need never new next night no not nothing now number of off often old on once one only open or order other our out over own part people person place plan play point put question quite rather read real really right room run said same saw say school see seem seemed seen set she should show side since small so some something sometimes soon start state still stop story student study such sure take talk tell than thank that the their them then there these they thing think this those though thought three through time to today together told too took town tree try turn two under until up us use used very want was watch water way we week well went were what when where which while white who why will with without woman word work world would write year yes yet you young your yours hi hello dear okay ok lot lots got get gets getting went go goes going make makes made making thing things stuff good bad nice big small very really also so just because but and or if then than that this these those it is was are were be been being have has had do does did can could will would should may might must shall i me my mine we us our you your he him his she her they them their its who whom what which when where why how not no yes all any some many much more most few less least one two three first second next last new old day days time times year years people person man men woman women child kids kid friend friends family home house work job school money place way thing think know like want need see look go come take give tell say said ask use find feel try keep let help start show hear play run move live believe hold bring happen write sit stand lose pay meet include continue set learn change lead understand watch follow stop create speak read spend grow open walk win offer remember love consider appear buy wait serve die send expect build stay fall cut reach kill remain").split(" ");
  var COMMON_SET = {};
  COMMON.forEach(function (w) { COMMON_SET[w] = 1; });
  var STOP = ("a an the and or but if then so of to in on at by for with from as is are was were be been being it its this that these those i you he she we they me him her us them my your his our their what which who whom whose when where why how all any both each few more most other some such no nor not only own same than too very can will just should would could may might must do does did have has had am about into over after before also there here up down out off again further once because while during until against between through above below").split(" ");
  STOP = STOP.concat("describe explain suggest recommend offer specific situation express congratulate tell give talk choose option prefer reasons reason section persuade computer person speaking picture following detail details able happening probably".split(" "));
  var STOP_SET = {};
  STOP.forEach(function (w) { STOP_SET[w] = 1; });

  var CONNECTORS = ["however", "moreover", "furthermore", "in addition", "additionally", "for example", "for instance", "such as", "on the other hand", "in contrast", "therefore", "as a result", "consequently", "although", "even though", "whereas", "while", "because", "since", "first", "firstly", "second", "secondly", "finally", "lastly", "in conclusion", "to sum up", "overall", "besides", "otherwise", "meanwhile", "instead", "nevertheless", "nonetheless", "that is why", "this means", "in fact", "not only", "as well as", "so that", "in my opinion", "personally", "to begin with", "another reason", "above all", "for these reasons", "similarly", "likewise", "unless", "despite", "in spite of"];
  var FILLERS = ["um", "uh", "erm", "er", "ah", "hmm", "like", "you know", "i mean", "sort of", "kind of", "basically", "actually", "literally"];
  var MISSPELL = { recieve: "receive", definately: "definitely", seperate: "separate", untill: "until", wich: "which", becuase: "because", beleive: "believe", goverment: "government", enviroment: "environment", occured: "occurred", neccessary: "necessary", tommorow: "tomorrow", accomodation: "accommodation", adress: "address", begining: "beginning", calender: "calendar", comming: "coming", concious: "conscious", embarass: "embarrass", existance: "existence", familar: "familiar", finaly: "finally", foward: "forward", freind: "friend", garantee: "guarantee", happend: "happened", immediatly: "immediately", independant: "independent", knowlege: "knowledge", libary: "library", neighbor: "neighbour (Canadian spelling)", ocasion: "occasion", oppurtunity: "opportunity", posession: "possession", prefered: "preferred", realy: "really", reccomend: "recommend", recomend: "recommend", responsability: "responsibility", sincerly: "sincerely", succesful: "successful", suprise: "surprise", truely: "truly", wierd: "weird", alot: "a lot", wont: "won't", dont: "don't", doesnt: "doesn't", didnt: "didn't", cant: "can't", im: "I'm", ive: "I've", thats: "that's", isnt: "isn't", becasue: "because", thier: "their", recieved: "received", diffrent: "different", intrested: "interested", buisness: "business", writting: "writing", mantain: "maintain", commitee: "committee", apartement: "apartment", oppinion: "opinion" };
  var GRAMMAR = [
    [/\bcould of\b|\bshould of\b|\bwould of\b/i, "Use “could have / should have / would have”, not “of”."],
    [/\bmore (better|worse|easier|cheaper|faster|bigger)\b/i, "Don’t use “more” with a comparative adjective (e.g. “better”, not “more better”)."],
    [/\b(informations|advices|furnitures|equipments|homeworks|feedbacks|knowledges|luggages)\b/i, "Uncountable nouns (information, advice, furniture…) have no plural “s”."],
    [/\bpeoples\b/i, "“People” is already plural."],
    [/\b(he|she|it) (have|do|go|want|need|make|say)\b/i, "Subject–verb agreement: he/she/it takes “has / does / goes / wants…”."],
    [/\b(they|we|i|you) (has|does|goes|wants|needs|makes|says)\b/i, "Subject–verb agreement: I/you/we/they take the base verb (“have”, “do”, “go”…)."],
    [/\b(\w+) \1\b/i, "Repeated word."],
    [/\ba (?!one|once|uni|use|usu|eu)([aeio]\w+)/i, "Use “an” before a vowel sound (e.g. “an apartment”)."],
    [/\bi\b/, "Capitalize the pronoun “I”."],
    [/\bdepend of\b|\bdiscuss about\b|\bmarried with\b|\breturn back\b|\bexplain me\b/i, "Common preposition/collocation error (depend on, discuss [something], married to, return, explain to me)."]
  ];

  function tokens(text) { return (String(text || "").toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []); }
  function sentences(text) { return String(text || "").split(/(?<=[.!?])\s+(?=["“(]?[A-Z0-9])|\n+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 1; }); }
  function stem(w) {
    w = w.replace(/'s$/, "").replace(/ies$/, "y").replace(/(sses|xes|ches|shes)$/, function (m) { return m.slice(0, -2); }).replace(/([^s])s$/, "$1");
    w = w.replace(/(ing|ed|ly)$/, "");
    return w.slice(0, 6);
  }
  function mattr(toks, win) {
    win = win || 40;
    if (toks.length < 5) return 0;
    if (toks.length <= win) return new Set(toks).size / toks.length;
    var sum = 0, n = 0;
    for (var i = 0; i + win <= toks.length; i += 5) { sum += new Set(toks.slice(i, i + win)).size / win; n++; }
    return sum / n;
  }
  function countPhrases(text, list) {
    var t = " " + String(text || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var found = {}, total = 0;
    list.forEach(function (p) {
      var re = new RegExp(" " + p.replace(/ /g, " ") + " ", "g");
      var m = t.match(re);
      if (m) { found[p] = m.length; total += m.length; }
    });
    return { total: total, found: found };
  }
  function keywords(text) {
    var seen = {}, out = [];
    tokens(text).forEach(function (w) {
      if (w.length < 4 || STOP_SET[w] || COMMON_SET[w]) return;
      var s = stem(w);
      if (!seen[s]) { seen[s] = 1; out.push({ word: w, stem: s }); }
    });
    return out;
  }
  function coverage(kws, respStems) {
    if (!kws.length) return 1;
    var hit = kws.filter(function (k) { return respStems[k.stem]; }).length;
    return hit / kws.length;
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function scale(x, lo, hi) { return clamp(1 + ((x - lo) / (hi - lo)) * 11, 1, 12); } // map lo..hi -> 1..12
  function round(x) { return Math.round(x); }

  /* Shared analysis for writing + speaking. */
  function analyse(text) {
    var toks = tokens(text);
    var sents = sentences(text);
    var lens = sents.map(function (s) { return tokens(s).length; }).filter(Boolean);
    var avg = lens.length ? lens.reduce(function (a, b) { return a + b; }, 0) / lens.length : 0;
    var sd = lens.length > 1 ? Math.sqrt(lens.reduce(function (a, b) { return a + (b - avg) * (b - avg); }, 0) / lens.length) : 0;
    var adv = toks.filter(function (w) { return w.length > 3 && !COMMON_SET[w] && !STOP_SET[w]; });
    var advUnique = new Set(adv).size;
    var conn = countPhrases(text, CONNECTORS);
    var spelling = [];
    toks.forEach(function (w) { if (MISSPELL[w] && spelling.indexOf(w) < 0) spelling.push(w); });
    var grammar = [];
    GRAMMAR.forEach(function (g) {
      var m = String(text || "").match(g[0]);
      if (m && !(g[1].indexOf("Repeated") === 0 && /^(that|had|very|so)$/i.test(m[1] || ""))) grammar.push({ msg: g[1], example: m[0] });
    });
    var long = lens.filter(function (n) { return n > 40; }).length;
    var stems = {};
    toks.forEach(function (w) { stems[stem(w)] = 1; });
    return { toks: toks, words: toks.length, sents: sents, nSents: sents.length, avgLen: avg, sdLen: sd, mattr: mattr(toks), advRatio: toks.length ? adv.length / toks.length : 0, advUnique: advUnique,
      conn: conn, spelling: spelling, grammar: grammar, longSents: long, stems: stems };
  }

  function dimension(name, score, notes, tips) { return { name: name, score: clamp(round(score), 1, 12), notes: notes, tips: tips }; }

  /* ---------- WRITING ---------- */
  function scoreWriting(task, text) {
    var a = analyse(text);
    var res = { module: "writing", task: task.task, words: a.words, dims: [], tips: [] };
    if (a.words < 20) {
      res.dims = [dimension("Content/Coherence", 1, ["Response is too short to assess."], []), dimension("Vocabulary", 1, [], []), dimension("Readability", 1, [], []), dimension("Task Fulfillment", 1, [], [])];
      res.level = a.words === 0 ? 0 : 2;
      res.tips = ["Write at least 150 words. A blank or very short response cannot score above level 3."];
      return res;
    }
    var paras = String(text).split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;

    // Task fulfillment: coverage of each required point + word count + format/tone
    var tfNotes = [], tfTips = [];
    var parts = task.type === "email" ? (task.bullets || []) : [task.optionA, task.optionB];
    var cov = parts.map(function (b) { return { text: b, c: coverage(keywords(b), a.stems) }; });
    var covered = 0;
    if (task.type === "email") {
      cov.forEach(function (c) {
        if (c.c >= 0.25 || keywords(c.text).length < 2) { covered++; tfNotes.push("✓ Covered: " + c.text); }
        else { tfNotes.push("✗ Possibly missing: " + c.text); tfTips.push("Address this point directly in its own paragraph: “" + c.text + "”."); }
      });
    } else {
      var lower = String(text).toLowerCase();
      var chose = /option a|option b|first option|second option|my (choice|vote|preference)|better (choice|option)|\bi(?:'d| would| do| really| strongly| definitely| firmly| certainly)* (prefer|choose|support|vote|favou?r|pick|go with|recommend|believe|think)|in favou?r of/.test(lower);
      var mentionsBoth = cov.filter(function (c) { return c.c >= 0.25; }).length;
      if (chose) { covered += 1; tfNotes.push("✓ States a clear choice."); } else { tfNotes.push("✗ No clear choice stated."); tfTips.push("State your choice clearly in the first sentence: “I believe Option A is the better choice because…”."); }
      if (mentionsBoth >= 1) { covered += 1; tfNotes.push("✓ Discusses the options."); }
      if (mentionsBoth >= 2) { tfNotes.push("✓ Refers to the other option too (good for persuasion)."); covered += 0.5; }
      else tfTips.push("Briefly explain why the OTHER option is weaker — it shows balanced reasoning.");
    }
    var need = task.type === "email" ? Math.max(1, parts.length) : 2.5;
    var covRatio = clamp(covered / need, 0, 1);
    var wcScore;
    if (a.words < 150) { wcScore = scale(a.words, 40, 150) - 1; tfNotes.push("Word count " + a.words + " — below the 150–200 target."); tfTips.push("Reach at least 150 words; under-length responses lose Task Fulfillment marks."); }
    else if (a.words > 200) { wcScore = a.words > 240 ? 9 : 11; tfNotes.push("Word count " + a.words + " — above 200. Over-length is penalized less than under-length, but stay close to 200."); }
    else { wcScore = 12; tfNotes.push("Word count " + a.words + " — within 150–200. ✓"); }
    var fmt = 12;
    if (task.type === "email") {
      var hasGreet = /^\s*(dear|hi|hello|good (morning|afternoon|evening)|to whom)/i.test(text);
      var hasClose = /(sincerely|regards|best wishes|yours truly|thank you|thanks|cheers|warm(ly)?|best,|take care|talk soon)/i.test(String(text).slice(-200));
      if (!hasGreet) { fmt -= 3; tfTips.push("Start with a greeting (Dear Mr. Lee, / Hi Sam,)."); }
      if (!hasClose) { fmt -= 3; tfTips.push("End with a closing line and your name (Sincerely, / Best regards,)."); }
      var formal = /manager|principal|landlord|company|director|council|supervisor|customer service|officer|department/i.test(task.prompt);
      var contractions = (String(text).match(/\b\w+'(t|re|ll|ve|m|d)\b/gi) || []).length;
      if (formal && /\b(hey|gonna|wanna|guys|yeah|stuff)\b/i.test(text)) { fmt -= 3; tfTips.push("The reader is in a formal role — avoid slang (hey, gonna, stuff, guys)."); }
      if (formal && contractions > 6) tfTips.push("For a formal email, use fewer contractions (I am / do not)." );
      tfNotes.push((hasGreet ? "✓" : "✗") + " Greeting   " + (hasClose ? "✓" : "✗") + " Closing");
    }
    var tf = 0.5 * scale(covRatio, 0, 1) + 0.3 * wcScore + 0.2 * fmt;
    // Hard caps: raters cannot give a high level to an incomplete or off-topic response.
    var cap = 10; // the built-in estimator never awards above 10 (11-12 need AI or human confirmation)
    var capWhy = [];
    var wk = keywords([task.prompt].concat(parts).join(" ")).slice(0, 25);
    var promptRel = coverage(wk, a.stems);
    if (wk.length >= 6 && promptRel < 0.12) { cap = Math.min(cap, 4); capWhy.push("The response seems off-topic — it uses very few ideas or words from the task."); }
    if (task.type === "email") {
      var missing = parts.length - covered;
      if (missing >= 2 && promptRel < 0.3) { cap = Math.min(cap, 8); capWhy.push("Two or more required points may be missing — check each bullet is answered."); }
    } else {
      if (!chose && mentionsBoth === 0) { cap = Math.min(cap, 4); capWhy.push("No option was chosen or discussed."); }
      else if (!chose) { cap = Math.min(cap, 7); capWhy.push("You did not clearly state which option you prefer."); }
    }
    if (a.words < 80) { cap = Math.min(cap, 4); capWhy.push("Far below the minimum length."); }
    else if (a.words < 120) { cap = Math.min(cap, 6); capWhy.push("Well below 150 words."); }
    else if (a.words < 150) { cap = Math.min(cap, 8); capWhy.push("Below 150 words."); }
    if (capWhy.length) { tf = Math.min(tf, cap); capWhy.forEach(function (w) { tfNotes.push("⚠ " + w); }); }

    // Content / coherence
    var ccNotes = [], ccTips = [];
    var paraScore = paras >= 4 ? 12 : paras === 3 ? 10.5 : paras === 2 ? 7 : 4;
    var connScore = scale(Math.min(a.conn.total, 10), 0, 9);
    var ideaScore = scale(Math.min(a.nSents, 14), 3, 12);
    var exampleHit = /for example|for instance|such as|last (year|month|week)|when i|in my experience|\$\d|\d+%|\d+ (minutes|hours|days|years|people)/i.test(text);
    if (exampleHit) ccNotes.push("✓ Uses examples or specific details."); else ccTips.push("Support each main idea with a specific example, number or personal detail.");
    ccNotes.push("Paragraphs: " + paras + ".  Sentences: " + a.nSents + ".  Linking expressions: " + a.conn.total + ".");
    if (paras < 3) ccTips.push("Organize into 3–5 paragraphs: opening (purpose) → one paragraph per point → closing.");
    if (a.conn.total < 4) ccTips.push("Link ideas with transitions: “First of all…”, “In addition…”, “As a result…”, “For these reasons…”.");
    var cc = 0.35 * paraScore + 0.25 * connScore + 0.25 * ideaScore + 0.15 * (exampleHit ? 12 : 6);

    // Vocabulary
    var vNotes = [], vTips = [];
    var div = scale(a.mattr, 0.62, 0.92);
    var advS = scale(a.advRatio, 0.12, 0.45);
    var range = scale(Math.min(a.advUnique, 60), 8, 55);
    vNotes.push("Lexical diversity " + Math.round(a.mattr * 100) + "%, less-common words " + Math.round(a.advRatio * 100) + "% (" + a.advUnique + " unique).");
    if (a.mattr < 0.68) vTips.push("You repeat words often. Use synonyms (e.g. good → beneficial, convenient, worthwhile).");
    if (a.advRatio < 0.15) vTips.push("Use more precise, topic-specific words instead of general ones (thing, stuff, good, bad, nice).");
    var vague = (String(text).match(/\b(thing|things|stuff|nice|good|bad|very|really|a lot)\b/gi) || []).length;
    if (vague > 5) vTips.push("Reduce vague words (“very good”, “things”, “stuff”) — they keep Vocabulary at level 7 or below.");
    var voc = 0.4 * div + 0.35 * advS + 0.25 * range - Math.min(2, vague * 0.2);

    // Readability (grammar, spelling, punctuation, sentence variety)
    var rNotes = [], rTips = [];
    var errs = a.spelling.length + a.grammar.length;
    a.spelling.forEach(function (w) { rNotes.push("Spelling: “" + w + "” → “" + MISSPELL[w] + "”"); });
    a.grammar.forEach(function (g) { rNotes.push("Grammar: “" + g.example + "” — " + g.msg); });
    var capsFail = (String(text).replace(/\b(a\.m|p\.m|e\.g|i\.e|etc|approx|vs|St|Mr|Mrs|Ms|Dr)\./gi, "$1").match(/(^|[.!?]\s+|\n\s*)[a-z]/g) || []).length;
    if (capsFail) { rNotes.push(capsFail + " sentence(s) start with a lowercase letter."); }
    var variety = scale(Math.min(a.sdLen, 9), 1.5, 8);
    var lenOK = a.avgLen >= 10 && a.avgLen <= 24 ? 12 : a.avgLen < 10 ? 7 : 8;
    if (a.avgLen < 10) rTips.push("Sentences are short. Combine ideas with because / although / which / so that.");
    if (a.longSents) rTips.push(a.longSents + " very long sentence(s) (>40 words) — split them to improve readability.");
    if (a.sdLen < 3) rTips.push("Vary sentence length and structure (mix short sentences with complex ones).");
    if (errs) rTips.push("Proofread for the errors listed above — leave 3 minutes at the end to check spelling and grammar.");
    var read = 12 - Math.min(7, errs * 1.2 + capsFail * 0.7) ;
    read = 0.55 * read + 0.25 * variety + 0.2 * lenOK;

    res.dims = [dimension("Content/Coherence", cc, ccNotes, ccTips), dimension("Vocabulary", voc, vNotes, vTips), dimension("Readability", read, rNotes, rTips), dimension("Task Fulfillment", tf, tfNotes, tfTips)];
    finish(res, cap);
    return res;
  }

  /* ---------- SPEAKING ---------- */
  function scoreSpeaking(task, text, meta) {
    meta = meta || {};
    var a = analyse(text);
    var res = { module: "speaking", task: task.task, words: a.words, dims: [], tips: [] };
    var secs = task.speakSec || 60;
    var wpm = a.words / (secs / 60);
    if (a.words < 10) {
      res.dims = [dimension("Content/Coherence", 1, ["Little or no speech was captured."], []), dimension("Vocabulary", 1, [], []), dimension("Listenability", 1, [], []), dimension("Task Fulfillment", 1, [], [])];
      res.level = a.words === 0 ? 0 : 2;
      res.tips = ["No usable transcript. Check your microphone, speak clearly, and keep talking until the timer ends. If your browser cannot transcribe, type what you said in the transcript box and re-score."];
      return res;
    }
    var fill = countPhrases(text, FILLERS);
    var fillerRate = fill.total / Math.max(1, a.words);
    var ccNotes = [], ccTips = [], vNotes = [], vTips = [], lNotes = [], lTips = [], tNotes = [], tTips = [];

    // Content / coherence
    var connScore = scale(Math.min(a.conn.total, 8), 0, 7);
    var amount = scale(Math.min(a.words, secs * 2.3), secs * 0.6, secs * 2.1);
    var exampleHit = /for example|for instance|such as|when i was|last (year|month|week|summer|winter)|i remember|once,|one time/i.test(text);
    ccNotes.push("Words spoken: " + a.words + " (~" + Math.round(wpm) + " words/minute).  Linking expressions: " + a.conn.total + ".");
    if (a.conn.total < 3) ccTips.push("Signpost your ideas: “First…”, “Another reason is…”, “For example…”, “So, overall…”.");
    if (!exampleHit) ccTips.push("Add a concrete example or short personal story — it lifts Content/Coherence.");
    var cc = 0.4 * amount + 0.35 * connScore + 0.25 * (exampleHit ? 12 : 6);

    // Vocabulary
    var div = scale(a.mattr, 0.55, 0.88);
    var advS = scale(a.advRatio, 0.08, 0.35);
    vNotes.push("Lexical diversity " + Math.round(a.mattr * 100) + "%, less-common words " + Math.round(a.advRatio * 100) + "%.");
    if (a.advRatio < 0.12) vTips.push("Use more precise vocabulary (e.g. “convenient”, “affordable”, “spacious”, “reliable”) instead of “good / nice”.");
    if (a.mattr < 0.62) vTips.push("Avoid repeating the same words — paraphrase.");
    var voc = 0.5 * div + 0.5 * advS;

    // Listenability (fluency proxy + grammar)
    var rateScore = wpm < 60 ? 4 : wpm < 85 ? 7 : wpm < 105 ? 9.5 : wpm <= 170 ? 12 : 9;
    var fillScore = 12 - clamp(fillerRate * 100, 0, 9);
    var gErr = a.grammar.filter(function (g) { return g.msg.indexOf("Capitalize") < 0; });
    gErr.forEach(function (g) { lNotes.push("Grammar: “" + g.example + "” — " + g.msg); });
    var gScore = 12 - Math.min(6, gErr.length * 1.5);
    var conf = typeof meta.confidence === "number" && meta.confidence > 0 ? scale(meta.confidence, 0.55, 0.95) : null;
    var pauseScore = 12;
    if (meta.longestPause) { pauseScore = meta.longestPause > 8 ? 5 : meta.longestPause > 5 ? 8 : 12; lNotes.push("Longest silence ≈ " + Math.round(meta.longestPause) + " s."); }
    lNotes.push("Speaking rate ~" + Math.round(wpm) + " wpm.  Filler words: " + fill.total + (fill.total ? " (" + Object.keys(fill.found).join(", ") + ")" : "") + ".");
    if (conf !== null) lNotes.push("Speech-recognition clarity: " + Math.round(meta.confidence * 100) + "% (rough pronunciation proxy).");
    if (wpm < 90) lTips.push("Speak more continuously — aim for 110–150 words per minute. Plan 2–3 points during preparation time so you don’t run out of ideas.");
    if (wpm > 175) lTips.push("Slow down slightly so every word is clear.");
    if (fillerRate > 0.04) lTips.push("Reduce fillers (um, like, you know). Pause silently instead, or use a natural bridge: “Let me think…”, “What I mean is…”.");
    if (meta.longestPause > 5) lTips.push("Avoid long silences. If you lose your idea, summarise what you said or add an example.");
    var lis = conf !== null ? 0.3 * rateScore + 0.2 * fillScore + 0.2 * gScore + 0.15 * pauseScore + 0.15 * conf : 0.35 * rateScore + 0.25 * fillScore + 0.25 * gScore + 0.15 * pauseScore;

    // Task fulfillment: relevance to prompt + use of time + task-specific checks
    var promptText = [task.prompt, task.persuadePrompt, (task.choices || []).join(" "), (task.options || []).map(function (o) { return o.title + " " + o.details.join(" "); }).join(" "), meta.chosenText || ""].join(" ");
    var pk = keywords(promptText).slice(0, 30);
    var rel = coverage(pk, a.stems);
    var used = meta.usedSec ? clamp(meta.usedSec / secs, 0, 1) : clamp(a.words / (secs * 1.8), 0, 1);
    tNotes.push("Relevance to the prompt (keyword overlap): " + Math.round(rel * 100) + "%.  Time used: " + Math.round(used * 100) + "%.");
    if (rel < 0.2) tTips.push("Stay closely on topic — refer back to the situation and people in the question.");
    if (used < 0.8) tTips.push("Use the full response time. Stopping early is one of the most common reasons for low Task Fulfillment.");
    var specific = 12;
    var low = String(text).toLowerCase();
    if (task.task === 1 && !/(should|could|recommend|suggest|advise|why don't you|it would be|you might|make sure)/.test(low)) { specific = 7; tTips.push("Giving Advice: use advice language — “I’d recommend…”, “You should…”, “Have you considered…?”."); }
    if (task.task === 2 && !/\b(was|were|had|did|went|felt|happened)\b/.test(low)) { specific = 7; tTips.push("Personal Experience: tell the story in the past tense (what happened, how you felt, what you learned)."); }
    if (task.task === 3 && !/(there is|there are|in the (middle|centre|center|background|foreground|corner)|on the (left|right)|next to|behind|in front of)/.test(low)) { specific = 7; tTips.push("Describing a Scene: use location phrases — “In the foreground…”, “On the left…”, “Behind the…”."); }
    if (task.task === 4 && !/(will|going to|might|probably|likely|may|predict)/.test(low)) { specific = 6; tTips.push("Making Predictions: use future forms — “will”, “is going to”, “might”, “is likely to”."); }
    if (task.task === 5 && !/(better|more|cheaper|less|than|whereas|while|although|compared)/.test(low)) { specific = 7; tTips.push("Comparing & Persuading: compare directly — “Option A is cheaper than…”, “whereas…”, and address the other person’s preference."); }
    if (task.task === 6 && !/(sorry|understand|appreciate|unfortunately|i know|i hope|would you)/.test(low)) { specific = 8; tTips.push("Difficult Situation: be polite and diplomatic — acknowledge feelings (“I understand…”, “I’m afraid…”), then explain and offer a solution."); }
    if (task.task === 7 && !/(i (think|believe|feel)|in my (opinion|view)|personally|i (agree|disagree))/.test(low)) { specific = 7; tTips.push("Expressing Opinions: state your position in the first sentence and restate it at the end."); }
    if (task.task === 8 && !/(it looks like|it's shaped|it is shaped|colou?r|size|made of|on top|at the (bottom|top)|attached)/.test(low)) { specific = 7; tTips.push("Unusual Situation: describe shape, size, colour, material and parts so the listener can picture it."); }
    var tf = 0.35 * scale(rel, 0.05, 0.6) + 0.4 * scale(used, 0.3, 1) + 0.25 * specific;

    res.dims = [dimension("Content/Coherence", cc, ccNotes, ccTips), dimension("Vocabulary", voc, vNotes, vTips), dimension("Listenability", lis, lNotes, lTips), dimension("Task Fulfillment", tf, tNotes, tTips)];
    var scap = 10;
    if (pk.length >= 5 && rel < 0.06) { scap = 5; tNotes.push("⚠ The response may be off-topic — it uses almost none of the key ideas from the task."); }
    if (used < 0.4) scap = Math.min(scap, 5); else if (used < 0.65) scap = Math.min(scap, 7);
    if (wpm < 50) scap = Math.min(scap, 5);
    if (scap < 10) tf = Math.min(tf, scap);
    res.dims[3] = dimension("Task Fulfillment", tf, tNotes, tTips);
    finish(res, scap);
    return res;
  }

  function finish(res, cap) {
    var avg = res.dims.reduce(function (s, d) { return s + d.score; }, 0) / res.dims.length;
    // Weakest dimension pulls the level down a little (raters look at overall performance holistically).
    var min = Math.min.apply(null, res.dims.map(function (d) { return d.score; }));
    var lvl = Math.round(0.7 * avg + 0.3 * min);
    res.level = clamp(Math.min(lvl, cap), 1, 12);
    res.dims.forEach(function (d) { d.tips.forEach(function (t) { res.tips.push(t); }); });
  }

  /* Module level for writing/speaking = rounded mean of task levels (CELPIP reports one level per skill). */
  function combine(levels) {
    var v = levels.filter(function (x) { return typeof x === "number"; });
    if (!v.length) return 0;
    return Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length);
  }

  window.Scoring = { rawToLevel: rawToLevel, levelText: levelText, levelLabel: levelLabel, clb: clb, scoreWriting: scoreWriting, scoreSpeaking: scoreSpeaking, combine: combine, analyse: analyse,
    L_CHART: L_CHART, R_CHART: R_CHART };
})();
