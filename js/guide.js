/* Strategy & format guide (original summaries of publicly available CELPIP format information). */
(function () {
  "use strict";
  window.GUIDE = {
    official: [
      { label: "CELPIP test format (official)", url: "https://www.celpip.ca/take-celpip/test-format/" },
      { label: "Free official online sample tests", url: "https://www.celpip.ca/prepare-for-celpip/free-practice-tests/" },
      { label: "CELPIP Performance Standards (PDF)", url: "https://www.celpip.ca/wp-content/uploads/2023/05/CELPIP-Performance-Standards.pdf" },
      { label: "Score comparison chart (CELPIP ↔ CLB)", url: "https://www.celpip.ca/?p=21861" },
      { label: "CELPIP study pack (free PDF)", url: "https://www.celpip.ca/wp-content/uploads/2026/03/CELPIP-General-Overview-Study-Pack-2026.pdf" }
    ],
    modules: {
      listening: {
        title: "Listening", time: "≈ 47–55 minutes · 6 parts · 38 questions (+ unscored items)",
        structure: [
          ["Part 1", "Listening to Problem Solving", "3 sections · 8 questions"],
          ["Part 2", "Listening to a Daily Life Conversation", "5 questions"],
          ["Part 3", "Listening for Information", "6 questions"],
          ["Part 4", "Listening to a News Item", "5 questions"],
          ["Part 5", "Listening to a Discussion (video)", "8 questions"],
          ["Part 6", "Listening to Viewpoints", "6 questions"]
        ],
        scoring: "One point per correct answer. No penalty for wrong answers — never leave a question blank. Your raw score out of 38 is converted to a CELPIP level (see the chart below).",
        findAnswer: [
          "Read the context line before the audio starts and predict what the speakers will discuss (who, where, problem).",
          "The audio plays ONCE. Take short notes: names, numbers, times, decisions, and each speaker’s opinion.",
          "Questions follow the order of the conversation — if you miss one, move on and listen for the next.",
          "Answers are paraphrased. “I’m not crazy about it” = dislikes; the option with the exact words you heard is often a trap.",
          "Track changes of mind: “Actually…”, “On second thought…”, “Wait, no…” — the final decision is what gets tested.",
          "For attitude questions, listen to tone and qualifiers (I suppose, to be honest, frankly, I guess).",
          "For ‘what will happen next’, the answer usually comes from the last 2–3 lines."
        ],
        traps: ["Options that repeat exact words from the audio but change the meaning", "Something mentioned but rejected", "The right fact attributed to the wrong speaker", "A detail that was true before a change of plan"],
        changing: "You can change your answers for a question group until you click NEXT. After that you cannot go back. Only change an answer when you clearly remember evidence — first instincts on listening questions are usually right."
      },
      reading: {
        title: "Reading", time: "≈ 55–60 minutes · 4 parts · 38 questions (+ unscored items)",
        structure: [
          ["Part 1", "Reading Correspondence", "11 questions · ~11 min"],
          ["Part 2", "Reading to Apply a Diagram", "8 questions · ~9 min"],
          ["Part 3", "Reading for Information", "9 questions · ~10 min"],
          ["Part 4", "Reading for Viewpoints", "10 questions · ~13 min"]
        ],
        scoring: "One point per correct answer, no penalty for guessing. Raw score out of 38 is converted to a CELPIP level.",
        findAnswer: [
          "Read the questions first, then scan the passage for the matching section — don’t read every word twice.",
          "Look for synonyms and paraphrases, not identical words.",
          "Part 1 & 4 response blanks: read the whole sentence AND the one after it; check grammar (verb form, singular/plural) and meaning.",
          "Part 2: the email refers to the diagram — check the exact row/column (price, day, condition, footnote*). Footnotes are often the key.",
          "Part 3: match each statement to the paragraph that contains the SAME idea; choose E only if no paragraph states it. Words appearing in a paragraph are not enough.",
          "Part 4: separate the writer’s view from the views of people quoted; watch for however / but / critics argue.",
          "Use the part timer: don’t spend more than ~1 minute on any single question; guess and move on."
        ],
        traps: ["True statement that doesn’t answer the question", "Too extreme words: always, never, all, only", "Information from the wrong paragraph/person", "Blank options that fit meaning but not grammar"],
        changing: "Within a part you can move between questions and change any answer before clicking NEXT. Use the last minute of each part to check blanks — an unanswered question is always wrong."
      },
      writing: {
        title: "Writing", time: "53 minutes · 2 tasks",
        structure: [
          ["Task 1", "Writing an Email", "27 minutes · 150–200 words"],
          ["Task 2", "Responding to Survey Questions", "26 minutes · 150–200 words"]
        ],
        scoring: "Rated by trained raters on four dimensions — Content/Coherence, Vocabulary, Readability, Task Fulfillment — combined into one Writing level.",
        findAnswer: [
          "Spend 3–4 minutes planning: list one idea + one detail for every bullet point.",
          "Email: Greeting → purpose sentence → one paragraph per bullet → polite closing → name. Match the tone to the reader (friend vs manager).",
          "Survey: State your choice in the first sentence, give 2 strong reasons with examples, mention why the other option is weaker, conclude.",
          "Use transitions (In addition, However, As a result, For example) to connect ideas.",
          "Aim for 180–200 words. Fewer than 150 lowers Task Fulfillment.",
          "Save 3 minutes to proofread spelling, articles (a/an/the), verb tense and punctuation. The test has no spell-checker."
        ],
        traps: ["Missing one of the bullet points", "Wrong tone (too casual for a formal reader)", "Not clearly choosing an option in Task 2", "Memorized templates that don’t fit the task"],
        changing: "You can edit your text freely until time runs out. Use the word counter."
      },
      speaking: {
        title: "Speaking", time: "≈ 15–20 minutes · 8 tasks (+ 1 practice task)",
        structure: [
          ["Task 1", "Giving Advice", "30 s prep · 90 s speak"],
          ["Task 2", "Talking about a Personal Experience", "30 s · 60 s"],
          ["Task 3", "Describing a Scene", "30 s · 60 s"],
          ["Task 4", "Making Predictions", "30 s · 60 s"],
          ["Task 5", "Comparing and Persuading", "60 s choose · 60 s prep · 60 s speak"],
          ["Task 6", "Dealing with a Difficult Situation", "60 s · 60 s"],
          ["Task 7", "Expressing Opinions", "30 s · 90 s"],
          ["Task 8", "Describing an Unusual Situation", "30 s · 60 s"]
        ],
        scoring: "Responses are recorded and rated on Content/Coherence, Vocabulary, Listenability and Task Fulfillment, combined into one Speaking level.",
        findAnswer: [
          "Use the preparation time to plan a 3-part structure: opening sentence → 2–3 points with details → short wrap-up.",
          "Speak until the timer ends. Running out of time mid-sentence is better than stopping early.",
          "Talk to the person in the task (your friend, your neighbour) — use natural, polite tone.",
          "Task 3: describe from big picture to details, using location words (in the foreground, on the left). Task 4: use future forms only.",
          "Task 5: compare with specific numbers from the options and answer the other person’s concern.",
          "Task 6: choose one option, acknowledge the other person’s feelings, explain, and suggest a solution.",
          "Fix a mistake quickly (“I mean…”) and keep going — fluency matters more than perfection."
        ],
        traps: ["Long silences", "Repeating the same idea", "Describing instead of predicting in Task 4", "Forgetting to persuade in Task 5"],
        changing: "There is no going back in Speaking — each task records once. In this app’s Practice mode you can re-record."
      }
    },
    examDay: [
      "The real test is fully computer-delivered in one sitting (~3 hours) in the order Listening → Reading → Writing → Speaking.",
      "Every part has its own timer. When time ends, the test moves on automatically.",
      "You cannot return to a previous part. Within a part you can change answers until you click NEXT.",
      "Listening and Reading include unscored questions you cannot identify — treat every question seriously.",
      "Results are reported as CELPIP levels (M, 3–12) for each skill; levels 4–10 map directly to CLB 4–10."
    ]
  };
})();
