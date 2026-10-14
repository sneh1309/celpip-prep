# Test content schema

All test content lives in `data/*.js`. Every file calls `CELPIP_DATA.add(testId, module, payload)`.
Files are plain JavaScript (not JSON) so the site works from `file://` and GitHub Pages with a strict CSP.
All content must be ORIGINAL (never copy official CELPIP / Paragon material). Canadian context, Canadian spelling.

```js
CELPIP_DATA.add("t1", "listening", { ... });   // also "reading", "writing", "speaking"
CELPIP_DATA.meta("t1", { title: "Practice Test 1", difficulty: "Standard" });
```

## Question object (Listening + Reading)

```js
{
  prompt: "What does the woman suggest?",          // for cloze blanks use "Blank 1" etc.
  options: ["...", "...", "...", "..."],            // exactly 4 (Reading Part 3 uses 5 – see below)
  answer: 2,                                        // index into options (0-based)
  explanation: "Why the answer is right AND why the tempting distractor is wrong.",
  evidence: "Exact sentence(s) from the script/passage that prove the answer.",
  tip: "Short, reusable strategy for this question type (how to find the answer faster)."
}
```
Distribute correct answers evenly across positions 0–3. Distractors must be plausible
(mention words from the script, partially true, wrong speaker, wrong time, etc.).

## Listening  — 38 questions total

```js
{
  parts: [
    { part: 1, title: "Listening to Problem Solving",
      sections: [                                  // Part 1 = 3 sections with 3 + 3 + 2 questions
        { intro: "You will hear a conversation between a man and a woman at a car dealership.",
          script: [ { speaker: "Woman", gender: "f", text: "..." }, { speaker: "Man", gender: "m", text: "..." } ],
          questions: [ ...3 questions ] },
        ...
      ] },
    { part: 2, title: "Listening to a Daily Life Conversation", sections: [ {..., 5 questions} ] },
    { part: 3, title: "Listening for Information",            sections: [ {..., 6 questions} ] },
    { part: 4, title: "Listening to a News Item",              sections: [ {..., 5 questions} ] },  // single "Newscaster"
    { part: 5, title: "Listening to a Discussion",             sections: [ {..., 8 questions} ] },  // 3 speakers (video in real test)
    { part: 6, title: "Listening to Viewpoints",               sections: [ {..., 6 questions} ] }   // 1 presenter reporting 2 viewpoints
  ]
}
```
Script length guide (spoken words): P1 sections 200–300 each, P2 300–400, P3 350–450, P4 250–350, P5 450–600, P6 400–500.
`gender` is "f" or "m" (drives text-to-speech voice). Speaker names are role labels ("Woman", "Man", "Newscaster", "Presenter", or first names).

## Reading — 38 questions total

```js
{
  parts: [
    { part: 1, title: "Reading Correspondence", timeMin: 11,
      passage: { title: "Email from ...", text: "Paragraph one.\n\nParagraph two." },
      questions: [ ...6 questions about the letter ],
      cloze: { intro: "Here is a response to the message. Complete the response by choosing the best option to fill in each blank.",
               text: "Hi Sam,\n\nThanks for ... {{1}} ... {{2}} ...",   // {{n}} markers, n = 1..5
               questions: [ ...5 questions, prompt "Blank 1".."Blank 5" ] } },

    { part: 2, title: "Reading to Apply a Diagram", timeMin: 9,
      diagram: { title: "Riverside Community Centre — Fall Programs",
                 columns: ["Program", "Day/Time", "Cost", "Notes"],      // rendered as a table
                 rows: [ ["Pottery", "Tue 6–8 pm", "$120", "Materials included"], ... ],
                 notes: ["* Seniors save 15%", ...] },                  // optional footnotes
      cloze: { intro: "Read the following email message about the diagram. Complete the email by filling in the blanks.",
               text: "... {{1}} ... {{5}} ...", questions: [ ...5 ] },
      questions: [ ...3 questions (require combining email + diagram) ] },

    { part: 3, title: "Reading for Information", timeMin: 10,
      passage: { title: "...", paragraphs: { A: "...", B: "...", C: "...", D: "..." } },
      questions: [ ...9 statements; options exactly
                   ["A", "B", "C", "D", "E — Not given in any of the paragraphs"]; prompt = the statement ] },

    { part: 4, title: "Reading for Viewpoints", timeMin: 13,
      passage: { title: "...", text: "article with two or more opinions, 5–6 paragraphs" },
      questions: [ ...5 questions ],
      cloze: { intro: "The following is a comment by a visitor to the website page. Complete the comment by choosing the best option to fill in each blank.",
               text: "... {{1}} ... {{5}} ...", questions: [ ...5 ] } }
  ]
}
```
Passage lengths: P1 letter 250–350 words; P2 diagram 6–10 rows; P3 4 paragraphs × 90–130 words; P4 article 450–550 words.

## Writing

```js
{
  tasks: [
    { task: 1, type: "email", title: "Writing an Email", timeMin: 27, minWords: 150, maxWords: 200,
      prompt: "Situation paragraph.",
      bullets: ["Point 1 to cover", "Point 2", "Point 3"],
      keyPoints: ["What a high scorer must do", ...],      // shown in review
      sample: "A model answer (180–200 words) at CELPIP level 10+." },
    { task: 2, type: "survey", title: "Responding to Survey Questions", timeMin: 26, minWords: 150, maxWords: 200,
      prompt: "Context of the survey.",
      optionA: "Option A text", optionB: "Option B text",
      keyPoints: [...], sample: "Model answer choosing one option." }
  ]
}
```

## Speaking — 8 tasks

```js
{
  tasks: [
    { task: 1, title: "Giving Advice", prepSec: 30, speakSec: 90, prompt: "...", keyPoints: [...], sample: "..." },
    { task: 2, title: "Talking about a Personal Experience", prepSec: 30, speakSec: 60, ... },
    { task: 3, title: "Describing a Scene", prepSec: 30, speakSec: 60, prompt: "...", image: "<svg ...>...</svg>", ... },
    { task: 4, title: "Making Predictions", prepSec: 30, speakSec: 60, prompt: "...", image: "<svg>(SAME scene as task 3)</svg>", ... },
    { task: 5, title: "Comparing and Persuading", chooseSec: 60, prepSec: 60, speakSec: 60,
      prompt: "Choose the option you prefer ...",
      options: [ { title: "Option A", details: ["Price: $..", "..."] }, { title: "Option B", details: [...] } ],
      persuadePrompt: "Your family member prefers the other option. Persuade them ...", keyPoints, sample },
    { task: 6, title: "Dealing with a Difficult Situation", prepSec: 60, speakSec: 60,
      prompt: "Situation...", choices: ["Talk to X and ...", "Talk to Y and ..."], keyPoints, sample },
    { task: 7, title: "Expressing Opinions", prepSec: 30, speakSec: 90, prompt: "...", keyPoints, sample },
    { task: 8, title: "Describing an Unusual Situation", prepSec: 30, speakSec: 60, prompt: "...", image: "<svg>...</svg>", keyPoints, sample }
  ]
}
```
SVG rules: `viewBox="0 0 640 400"`, no `<script>`, no event attributes, no external refs, no `style` attributes
(use presentation attributes like fill/stroke), simple flat shapes, include 6+ describable people/objects/actions.
Task 3/4 scene must contain things happening that allow predictions. Task 8 = an odd/unusual object or situation.
