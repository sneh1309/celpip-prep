/* Practice Test 2 — Listening. Original content for CELPIP-General practice. */
CELPIP_DATA.meta("t2", { title: "Practice Test 2", difficulty: "Standard" });

CELPIP_DATA.add("t2", "listening", {
  parts: [
    {
      part: 1,
      title: "Listening to Problem Solving",
      sections: [
        {
          intro: "You will hear a telephone conversation between a dental receptionist and a patient.",
          script: [
            { speaker: "Receptionist", gender: "f", text: "Good morning, Lakeshore Family Dental, this is Priya. How can I help you?" },
            { speaker: "Man", gender: "m", text: "Hi, um, my name's Daniel Okafor. I've got a cleaning booked this Thursday at two-thirty, but something's come up at work and I really need to move it. Is there anything next week?" },
            { speaker: "Receptionist", gender: "f", text: "Let me have a look. Okay, Dr. Chen has an opening next Tuesday at eight-fifteen in the morning, or Wednesday at four-forty-five." },
            { speaker: "Man", gender: "m", text: "Wednesday would be way better. Mornings are tough because I drop my daughter off at daycare. Oh, and while I've got you, I got a letter saying I owe a hundred and twelve dollars from my last visit. I thought my insurance covered cleanings completely." },
            { speaker: "Receptionist", gender: "f", text: "Sure, I'm looking at your file now. Your plan through work covers cleanings at eighty percent, not a hundred. And at your last visit you also had X-rays, which your plan only pays for once every two years. You'd had X-rays at your previous dentist about a year ago, so the insurance company declined that part." },
            { speaker: "Man", gender: "m", text: "Oh. I had no idea. Nobody mentioned that." },
            { speaker: "Receptionist", gender: "f", text: "I'm sorry about that. Normally we check first, but your old dentist's records hadn't been transferred yet. Here's what I can do. If you get your previous office to send us a copy of those X-rays, I'll ask Dr. Chen about writing off the X-ray charge, since we wouldn't have needed to take them. Then you'd only owe twenty percent of the cleaning, about thirty-one dollars." },
            { speaker: "Man", gender: "m", text: "That'd be great. I'll call them this afternoon. Should I hold off on paying, then?" },
            { speaker: "Receptionist", gender: "f", text: "Yes, hold off for now. I'll put a note on your account so you don't get a reminder. You're booked for Wednesday at four-forty-five. And please bring your new insurance card. The one on file expired in August." }
          ],
          questions: [
            {
              prompt: "Why does the man choose the Wednesday appointment?",
              options: [
                "Dr. Chen is not available on Tuesday.",
                "He prefers to see a different dentist on Wednesday.",
                "Morning appointments conflict with his child care routine.",
                "Wednesday appointments cost less under his plan."
              ],
              answer: 2,
              explanation: "He explains that mornings are difficult because he takes his daughter to daycare, and the Tuesday option is at 8:15 a.m. Dr. Chen is actually available on Tuesday, so the first option is false.",
              evidence: "Wednesday would be way better. Mornings are tough because I drop my daughter off at daycare.",
              tip: "When a speaker states a preference, listen for the reason that follows (because, since, so). The reason is usually what the question tests."
            },
            {
              prompt: "Why was the man charged $112?",
              options: [
                "His plan only partly covers cleanings and it refused to pay for the X-rays.",
                "His insurance card had expired when he had his last cleaning.",
                "He cancelled a previous appointment without notice.",
                "The office accidentally billed him for two cleanings."
              ],
              answer: 0,
              explanation: "The receptionist gives two reasons: cleanings are covered at 80%, and X-rays were declined because he had them a year earlier. The expired card is mentioned, but only as something to bring next time; it did not cause the charge.",
              evidence: "Your plan through work covers cleanings at eighty percent, not a hundred. And at your last visit you also had X-rays, which your plan only pays for once every two years.",
              tip: "Distractors often reuse a real detail from the conversation (the expired card) but attach it to the wrong cause. Check that the detail actually answers the question asked."
            },
            {
              prompt: "What will the man most likely do next?",
              options: [
                "Pay the $112 bill right away.",
                "Call his insurance company to complain.",
                "Bring his new insurance card to the office this afternoon.",
                "Contact his former dental office."
              ],
              answer: 3,
              explanation: "To get the X-ray charge removed, he needs his old dentist to send the X-rays, and he says he'll call them this afternoon. He is told not to pay the bill yet, so the first option is wrong.",
              evidence: "That'd be great. I'll call them this afternoon.",
              tip: "For 'what happens next' questions, focus on the last few lines and work out who 'them' or 'it' refers to."
            }
          ]
        },
        {
          intro: "You will hear a conversation between a couple who are deciding which used car to buy.",
          script: [
            { speaker: "Leah", gender: "f", text: "Okay, so we've narrowed it down to two. The 2018 Civic at the dealership on Kingsway, and the 2016 RAV4 from that private seller in Burnaby." },
            { speaker: "Marco", gender: "m", text: "Right. The Civic's fifteen-five and the RAV4's sixteen-two. So not a huge difference." },
            { speaker: "Leah", gender: "f", text: "The Civic has way fewer kilometres, though. Like sixty-eight thousand versus a hundred and forty. And the dealer's throwing in a three-month warranty." },
            { speaker: "Marco", gender: "m", text: "True, but think about winter. We drive up to your parents' place in Kamloops every Christmas, and the Coquihalla in December is no joke. The RAV4's all-wheel drive." },
            { speaker: "Leah", gender: "f", text: "Good winter tires would do most of the work, honestly. My brother drove a Corolla up there for years and never had a problem." },
            { speaker: "Marco", gender: "m", text: "Hmm, I guess. What bugs me about the Civic is the space. Once the baby comes, we're going to have a car seat and a stroller and all that stuff. The trunk on that thing is tiny." },
            { speaker: "Leah", gender: "f", text: "Okay, that's fair. I hadn't really thought about the stroller. But a hundred and forty thousand kilometres... I just keep picturing us stuck on the side of the highway." },
            { speaker: "Marco", gender: "m", text: "So what if we get the RAV4 inspected before we commit? My buddy Tyler's a mechanic. He'd do it for, like, a hundred bucks. If it comes back clean, we go with that. If there's anything major, we take the Civic." },
            { speaker: "Leah", gender: "f", text: "I can live with that. But we're not paying sixteen-two. The seller said the brakes need doing soon, so I'd offer fifteen and see what he says." },
            { speaker: "Marco", gender: "m", text: "Deal. I'll text Tyler tonight and see if he's free Saturday." }
          ],
          questions: [
            {
              prompt: "What is Leah's main concern about the RAV4?",
              options: [
                "It costs more than the Civic.",
                "Its high mileage could make it unreliable.",
                "It isn't safe on mountain highways in winter.",
                "It has too little room for baby equipment."
              ],
              answer: 1,
              explanation: "Leah keeps returning to the 140,000 km and imagines breaking down on the highway, which shows she fears it is unreliable. Winter safety is Marco's point, and it is an argument for the RAV4, not against it.",
              evidence: "But a hundred and forty thousand kilometres... I just keep picturing us stuck on the side of the highway.",
              tip: "Match each concern to the right speaker. In two-person discussions, a distractor often gives the other person's argument."
            },
            {
              prompt: "Why does Marco mention the baby?",
              options: [
                "To argue that they need all-wheel drive for safety",
                "To explain why they must buy a car quickly",
                "To suggest that they should spend less money",
                "To point out that one car lacks cargo space"
              ],
              answer: 3,
              explanation: "Marco brings up the car seat and stroller to show that the Civic's trunk is too small. His all-wheel-drive argument is a separate point about winter driving.",
              evidence: "Once the baby comes, we're going to have a car seat and a stroller and all that stuff. The trunk on that thing is tiny.",
              tip: "'Why does the speaker mention X' asks about purpose. Ask yourself what argument the detail supports."
            },
            {
              prompt: "What have the couple agreed to do?",
              options: [
                "Have the RAV4 checked by a mechanic before deciding",
                "Buy the Civic because it comes with a warranty",
                "Offer the private seller $16,200 for the RAV4",
                "Ask Leah's brother which car to choose"
              ],
              answer: 0,
              explanation: "Marco suggests an inspection by Tyler, Leah agrees ('I can live with that'), and the result will decide which car they buy. Leah specifically says she will not pay $16,200; she plans to offer $15,000.",
              evidence: "So what if we get the RAV4 inspected before we commit?",
              tip: "Agreements are signalled by phrases like 'I can live with that', 'Deal' or 'Sounds good'. The answer is the proposal right before them."
            }
          ]
        },
        {
          intro: "You will hear a telephone conversation between a university student and her landlord.",
          script: [
            { speaker: "Aisha", gender: "f", text: "Hi Mr. Kowalski, thanks for calling me back. Do you have a couple of minutes?" },
            { speaker: "Mr. Kowalski", gender: "m", text: "Sure, Aisha. You said it was about the unit upstairs?" },
            { speaker: "Aisha", gender: "f", text: "Yeah. So the guy in 3B... I don't want to get anyone in trouble, but it's been really loud almost every night. Music, people walking around, sometimes until two or three in the morning. My exams start next week, and I'm barely sleeping." },
            { speaker: "Mr. Kowalski", gender: "m", text: "Hmm. Have you tried talking to him yourself?" },
            { speaker: "Aisha", gender: "f", text: "I did, about two weeks ago. He was friendly about it and said he'd keep it down. And it was better for maybe three days. Then it started again." },
            { speaker: "Mr. Kowalski", gender: "m", text: "Okay. Well, I appreciate that you tried first. Honestly, you're the second person to mention it. The couple in 2A said something last month too. Here's what I'd suggest. Keep a log: dates, times, what you hear. If I'm going to give him a formal written warning, I need something specific. 'It's loud' isn't enough for the Landlord and Tenant Board if it ever gets that far." },
            { speaker: "Aisha", gender: "f", text: "Sure, I can do that. Is there anything that can happen sooner, though? My first exam's on the eighteenth." },
            { speaker: "Mr. Kowalski", gender: "m", text: "I'll stop by and have a word with him this weekend. Informally, just to remind him about the quiet hours in the lease, eleven p.m. to seven a.m. That sometimes does the trick. And look, if you need somewhere quiet to study, the common room on the main floor is usually empty in the evenings. I can get you a key." },
            { speaker: "Aisha", gender: "f", text: "Oh, that would actually help a lot. Thank you." }
          ],
          questions: [
            {
              prompt: "Why does the landlord ask Aisha to keep a log?",
              options: [
                "He doesn't believe her complaint.",
                "He wants to share it with the couple in 2A.",
                "He needs specific evidence before taking formal action.",
                "He plans to evict the tenant this weekend."
              ],
              answer: 2,
              explanation: "He says a formal written warning requires specific details, and a general complaint wouldn't be enough for the Landlord and Tenant Board. He clearly believes her, since another tenant has complained too.",
              evidence: "If I'm going to give him a formal written warning, I need something specific.",
              tip: "When a speaker gives an instruction, the next sentence usually explains why. Listen for 'if', 'because' or 'so that'."
            },
            {
              prompt: "What can be inferred about the landlord's attitude?",
              options: [
                "He thinks Aisha is overreacting.",
                "He takes the complaint seriously and wants to help.",
                "He is reluctant to get involved in disputes between tenants.",
                "He is annoyed that Aisha didn't come to him sooner."
              ],
              answer: 1,
              explanation: "He praises her for trying first, plans to speak to the tenant this weekend and offers her the common room. These are signs of a cooperative attitude. Nothing suggests he is unwilling to get involved.",
              evidence: "I'll stop by and have a word with him this weekend.",
              tip: "Attitude questions are answered by actions and tone across the whole conversation, not by a single word. Add up what the speaker offers to do."
            }
          ]
        }
      ]
    },
    {
      part: 2,
      title: "Listening to a Daily Life Conversation",
      sections: [
        {
          intro: "You will hear a conversation between two friends who are planning a camping trip.",
          script: [
            { speaker: "Jess", gender: "f", text: "So I finally got on the Ontario Parks site last night. Killbear's basically full for the long weekend. Every single site's gone." },
            { speaker: "Ravi", gender: "m", text: "Seriously? It's only March." },
            { speaker: "Jess", gender: "f", text: "I know. Reservations open five months ahead, and people book the minute they open. But there's good news. There's a site the weekend after, the eighth to the tenth, and it's right by the water. Site 214." },
            { speaker: "Ravi", gender: "m", text: "Hmm. The weekend after's fine for me, actually. Probably less crowded too. How much?" },
            { speaker: "Jess", gender: "f", text: "It's about fifty-two a night with electrical, but I picked the non-electrical one, so forty-three. Plus the reservation fee, which is like thirteen bucks. So around a hundred for two nights, split two ways." },
            { speaker: "Ravi", gender: "m", text: "That's not bad at all. Do we need electrical, though? What about the cooler?" },
            { speaker: "Jess", gender: "f", text: "We'll just bring ice. There's a store by the park gate. Honestly, I'd rather put the money toward a canoe rental. I think they're forty-five a day." },
            { speaker: "Ravi", gender: "m", text: "Oh, I'm in for that. Okay, what about gear? My tent's a two-person, but it's tiny, and it leaked the last time it rained." },
            { speaker: "Jess", gender: "f", text: "Yeah, I remember. You were sleeping in the car by midnight. Let's take mine, it's a four-person. You bring the stove and the cooler, since you've got the good ones." },
            { speaker: "Ravi", gender: "m", text: "Fair. What about bears? Isn't it called Killbear for a reason?" },
            { speaker: "Jess", gender: "f", text: "Ha, it's not about bears killing people. But yeah, there are black bears, so all food stays locked in the car overnight. No snacks in the tent. I'm looking at you." },
            { speaker: "Ravi", gender: "m", text: "Okay, okay. That was one time. Hey, should we invite Mei? She was asking about camping." },
            { speaker: "Jess", gender: "f", text: "I thought about that. The site holds up to six people, so space isn't the issue. It's that she gets back from Vancouver on the ninth, so she'd only get one night. I'll text her anyway. She might want to drive up Saturday." },
            { speaker: "Ravi", gender: "m", text: "Sounds good. Book it before someone else grabs it." },
            { speaker: "Jess", gender: "f", text: "Doing it right now." }
          ],
          questions: [
            {
              prompt: "Why are Jess and Ravi going camping the weekend after the long weekend?",
              options: [
                "Ravi has to work on the long weekend.",
                "Sites are much cheaper after the long weekend.",
                "The weather is expected to be better then.",
                "All the sites for the long weekend were already reserved."
              ],
              answer: 3,
              explanation: "Jess says every site at Killbear is gone for the long weekend, so she found one for the following weekend. Ravi says the later weekend is fine for him, which means work is not the reason.",
              evidence: "Killbear's basically full for the long weekend. Every single site's gone.",
              tip: "The reason for a plan is often given at the start of the conversation, before the plan itself is mentioned. Pay close attention to the opening lines."
            },
            {
              prompt: "Why did Jess choose a site without electricity?",
              options: [
                "She would rather spend the savings on renting a canoe.",
                "All the electrical sites were already booked.",
                "Ravi's cooler doesn't need to be plugged in.",
                "The electrical sites are farther from the water."
              ],
              answer: 0,
              explanation: "Jess says they can buy ice and she would prefer to use the money for a canoe. Ice solves the cooler problem, but saving for the canoe is her actual reason.",
              evidence: "Honestly, I'd rather put the money toward a canoe rental.",
              tip: "Words like 'honestly' or 'I'd rather' often introduce a speaker's real motivation."
            },
            {
              prompt: "What can be inferred about Ravi's last camping trip?",
              options: [
                "He forgot to bring a stove.",
                "A bear came into his campsite.",
                "Rain forced him out of his tent.",
                "He went camping with Mei."
              ],
              answer: 2,
              explanation: "Ravi says his tent leaked in the rain, and Jess remembers him sleeping in the car by midnight. Together, these show the rain drove him out of the tent. Bears are discussed, but not as part of his last trip.",
              evidence: "it leaked the last time it rained.",
              tip: "Inference answers combine two clues, often from different speakers. Here, one speaker mentions the leak and the other says what happened next."
            },
            {
              prompt: "When Jess says \"I'm looking at you,\" she suggests that Ravi",
              options: [
                "is responsible for buying the food.",
                "has kept food in a tent before.",
                "is nervous about bears.",
                "should be the one to drive."
              ],
              answer: 1,
              explanation: "Jess is teasing Ravi for eating snacks in the tent, and he replies 'That was one time', which admits he has done it before. His question about bears is a joke, not a sign of real fear.",
              evidence: "No snacks in the tent. I'm looking at you.",
              tip: "For idioms and teasing remarks, the other speaker's reply often confirms the meaning. Listen to the response."
            },
            {
              prompt: "What might stop Mei from joining for the whole trip?",
              options: [
                "The campsite only holds four people.",
                "She can't afford her share of the cost.",
                "She doesn't enjoy camping.",
                "She will be returning from a trip."
              ],
              answer: 3,
              explanation: "Mei returns from Vancouver on the ninth, the middle of the trip, so she would only get one night. Jess says space is not a problem because the site holds six people, and four is only the size of Jess's tent.",
              evidence: "It's that she gets back from Vancouver on the ninth, so she'd only get one night.",
              tip: "When a speaker says 'X isn't the issue, it's Y', the answer is Y. Distractors are usually built from X."
            }
          ]
        }
      ]
    },
    {
      part: 3,
      title: "Listening for Information",
      sections: [
        {
          intro: "You will hear a conversation between a human resources officer and a new employee about the company's benefits package.",
          script: [
            { speaker: "Denise", gender: "f", text: "Okay, Kevin, now that your paperwork's done, let's go through the benefits package. It's actually new for everyone. It started January first, so even people who've been here ten years are still learning it." },
            { speaker: "Kevin", gender: "m", text: "Great, so I'm not the only one who's confused." },
            { speaker: "Denise", gender: "f", text: "Definitely not. The biggest change is the health spending account. Instead of the company deciding what's covered, every full-time employee gets fifteen hundred dollars a year for things like massage, physio, glasses, that kind of thing. You submit your receipts through the app, and you're usually reimbursed within five business days." },
            { speaker: "Kevin", gender: "m", text: "Does it roll over if I don't use it?" },
            { speaker: "Denise", gender: "f", text: "Up to five hundred dollars carries over into the next year. Anything above that, you lose. So a lot of people book massages in December, which, honestly, the physio clinic down the street loves." },
            { speaker: "Kevin", gender: "m", text: "Ha. Okay. And dental?" },
            { speaker: "Denise", gender: "f", text: "Dental is still eighty percent for basic work, like cleanings and fillings, and fifty percent for major work, like crowns. But for new hires, major dental doesn't start until you've been here six months. Basic dental starts right away." },
            { speaker: "Kevin", gender: "m", text: "Good to know. I've actually been putting off a crown, so I guess I'll wait till the summer." },
            { speaker: "Denise", gender: "f", text: "That's probably smart. Next is the employee assistance program. It's free, confidential counselling, up to eight sessions a year, and it covers your family too. I really want to stress that nobody here finds out who uses it. People sometimes worry it'll go on their record. It won't." },
            { speaker: "Kevin", gender: "m", text: "Okay, that's reassuring." },
            { speaker: "Denise", gender: "f", text: "And the last new thing is RRSP matching. If you put in up to four percent of your salary, the company matches it dollar for dollar. But, and this catches people, you have to enrol yourself. It isn't automatic. You've got thirty days from your start date. Otherwise you wait until the next open enrolment in October." },
            { speaker: "Kevin", gender: "m", text: "So I started on the third... I have until early next month." },
            { speaker: "Denise", gender: "f", text: "Exactly. I'd do it this week so you don't forget. The form's in your welcome folder, the green one. If you have questions later, my extension is 4417, or just drop by. I'm in Mondays, Wednesdays and Fridays." }
          ],
          questions: [
            {
              prompt: "According to Denise, who is still unfamiliar with the benefits package?",
              options: [
                "Only newly hired employees like Kevin",
                "Long-time employees as well, because the plan is new",
                "Only employees whose families are covered",
                "Managers who haven't read the materials"
              ],
              answer: 1,
              explanation: "Denise says the package started on January 1, so even ten-year employees are still learning it. Kevin's comment that he's 'not the only one' confirms it. The first option is the trap, because Kevin is new but he isn't the only one learning.",
              evidence: "It's actually new for everyone. It started January first, so even people who've been here ten years are still learning it.",
              tip: "Words like 'only' in an option are a warning sign. Check whether the speaker includes a wider group."
            },
            {
              prompt: "What happens to money left in the health spending account at the end of the year?",
              options: [
                "All of it is lost.",
                "It is paid to the employee in cash.",
                "Part of it can be used the following year.",
                "It is moved into the dental plan."
              ],
              answer: 2,
              explanation: "Up to $500 carries over, and anything above that is lost. 'All of it is lost' ignores the $500 that carries over.",
              evidence: "Up to five hundred dollars carries over into the next year. Anything above that, you lose.",
              tip: "When a rule has a limit ('up to'), the correct answer usually says 'some' or 'part'. Options with 'all' or 'none' are often wrong."
            },
            {
              prompt: "Why does Kevin say he will wait until the summer?",
              options: [
                "His crown won't be covered until he has worked there for six months.",
                "He can't afford basic dental work at the moment.",
                "His dentist is not available until then.",
                "He wants to use up his health spending account first."
              ],
              answer: 0,
              explanation: "Crowns are major dental work, which new hires can't claim for six months. Kevin started recently, so coverage begins around the summer. Basic dental starts right away, so the second option doesn't fit.",
              evidence: "But for new hires, major dental doesn't start until you've been here six months.",
              tip: "Some answers require you to connect a rule (six-month wait) with a personal situation (a crown). Remember the rules as you hear them."
            },
            {
              prompt: "Why does Denise stress that the counselling program is confidential?",
              options: [
                "Kevin asked whether his manager would find out.",
                "She is required by law to say it.",
                "The program recently changed providers.",
                "Some employees worry that using it will be recorded."
              ],
              answer: 3,
              explanation: "Denise says people sometimes worry it'll go on their record, and she wants to reassure him. Kevin never asked about his manager, so the first option is wrong.",
              evidence: "People sometimes worry it'll go on their record. It won't.",
              tip: "Phrases like 'I really want to stress' signal that an explanation is coming. Listen for the worry or problem the speaker is answering."
            },
            {
              prompt: "What does Denise recommend Kevin do about RRSP matching?",
              options: [
                "Wait for it to start automatically after thirty days",
                "Sign up soon so that he doesn't miss the deadline",
                "Wait until open enrolment in October",
                "Contribute eight percent of his salary"
              ],
              answer: 1,
              explanation: "Enrolment is not automatic and must happen within 30 days, so she advises him to do it this week. October is only for people who miss the deadline.",
              evidence: "Exactly. I'd do it this week so you don't forget.",
              tip: "'I'd do...' is a common way to give advice. Questions with 'recommend' or 'suggest' often point to that phrase."
            },
            {
              prompt: "Where can Kevin find the RRSP enrolment form?",
              options: [
                "In the benefits app",
                "At Denise's desk on Mondays",
                "In his green welcome folder",
                "At extension 4417"
              ],
              answer: 2,
              explanation: "Denise says the form is in his green welcome folder. The app is for submitting health receipts, and the extension is for questions.",
              evidence: "The form's in your welcome folder, the green one.",
              tip: "Near the end, speakers often list several practical details (places, numbers, days). Note which detail goes with which purpose."
            }
          ]
        }
      ]
    },
    {
      part: 4,
      title: "Listening to a News Item",
      sections: [
        {
          intro: "You will hear a news item about air quality.",
          script: [
            { speaker: "Newscaster", gender: "f", text: "Good afternoon. Environment and Climate Change Canada has issued a special air quality statement for Calgary and much of southern Alberta, as smoke from wildfires burning in eastern British Columbia drifts over the Rockies. The Air Quality Health Index in Calgary hit ten-plus this morning, the highest level on the scale, and officials expect poor conditions to last at least until Thursday evening." },
            { speaker: "Newscaster", gender: "f", text: "Residents are being urged to limit their time outdoors, especially young children, seniors and people with heart or lung conditions. Dr. Anita Sharma of Alberta Health Services says even healthy adults should rethink strenuous exercise. Quote: 'If you can see the smoke and smell it, you're breathing it. This isn't the week for a long run along the river.'" },
            { speaker: "Newscaster", gender: "f", text: "The smoke is already disrupting events across the city. The Bow River Half Marathon, scheduled for Saturday, has been postponed to September fourteenth. Organizers say registered runners will be transferred to the new date automatically, and anyone who can't make it can request a full refund until the end of the month. Meanwhile, the city has moved this week's free outdoor concerts at Prince's Island Park into the Jubilee Auditorium. Seating there is limited to two thousand, so people are being asked to reserve a free ticket online." },
            { speaker: "Newscaster", gender: "f", text: "Not everyone is changing plans. Organizers of the weekend farmers' market in Inglewood say it will go ahead as usual, but vendors will hand out N95 masks at the entrance." },
            { speaker: "Newscaster", gender: "f", text: "Rain is in the forecast for Friday night, which meteorologists say should finally help clear the air. Until then, the city recommends keeping windows closed and running air conditioners on recirculate. Residents without air conditioning can visit any public library during regular hours to get a break from the smoke. For CRCW News, I'm Lisa Tremblay." }
          ],
          questions: [
            {
              prompt: "What is causing the poor air quality in Calgary?",
              options: [
                "Wildfires in a neighbouring province",
                "Wildfires burning just outside the city",
                "Traffic pollution during a heat wave",
                "Smoke from fires in Alberta's mountain parks"
              ],
              answer: 0,
              explanation: "The smoke comes from fires in eastern British Columbia, the province next to Alberta, and drifts over the Rockies. The Rockies are only mentioned as what the smoke crosses, not where the fires are.",
              evidence: "smoke from wildfires burning in eastern British Columbia drifts over the Rockies",
              tip: "News items usually give the cause in the first one or two sentences. Note the exact place names."
            },
            {
              prompt: "What does Dr. Sharma's comment suggest?",
              options: [
                "Only people with lung conditions are at risk.",
                "The smoke will clear before the weekend.",
                "Runners should wear masks when they exercise outside.",
                "Even healthy people should avoid hard exercise outdoors."
              ],
              answer: 3,
              explanation: "She says healthy adults should rethink strenuous exercise and that this isn't the week for a long run. The report specifically extends the warning beyond high-risk groups, so the first option is wrong.",
              evidence: "Dr. Anita Sharma of Alberta Health Services says even healthy adults should rethink strenuous exercise.",
              tip: "Quoted experts usually make one main point. Restate the quote in plain words, then match it to an option."
            },
            {
              prompt: "What will happen to people already registered for the half marathon?",
              options: [
                "They will all receive automatic refunds.",
                "They will be moved to the new date unless they ask for a refund.",
                "They will run the race indoors instead.",
                "They must register again online by the end of the month."
              ],
              answer: 1,
              explanation: "Runners are transferred automatically, and refunds are only given if requested. The first option confuses the automatic transfer with the optional refund.",
              evidence: "Organizers say registered runners will be transferred to the new date automatically, and anyone who can't make it can request a full refund until the end of the month.",
              tip: "Watch which action is automatic and which must be requested. Distractors often swap the two."
            },
            {
              prompt: "Why are people asked to reserve tickets for the concerts?",
              options: [
                "The concerts are no longer free.",
                "The concerts have been cancelled.",
                "The indoor venue has limited space.",
                "Ticket holders will receive masks."
              ],
              answer: 2,
              explanation: "The concerts moved indoors, where seating is limited to 2,000. The tickets are still free, and masks are linked to the farmers' market, not the concerts.",
              evidence: "Seating there is limited to two thousand, so people are being asked to reserve a free ticket online.",
              tip: "'So' links a cause to a result. If the question asks about the result, the answer is the clause before 'so'."
            },
            {
              prompt: "According to the report, what is expected to improve the air quality?",
              options: [
                "Rain later in the week",
                "Firefighters putting out the fires",
                "A change in wind direction",
                "Fewer outdoor events in the city"
              ],
              answer: 0,
              explanation: "Meteorologists expect Friday night's rain to help clear the air. Firefighting and wind are never mentioned.",
              evidence: "Rain is in the forecast for Friday night, which meteorologists say should finally help clear the air.",
              tip: "Eliminate options that are never mentioned. Logical-sounding answers (wind, firefighters) are often not in the recording."
            }
          ]
        }
      ]
    },
    {
      part: 5,
      title: "Listening to a Discussion",
      sections: [
        {
          intro: "You will hear three parents on a school council discussing a fundraising event.",
          script: [
            { speaker: "Karen", gender: "f", text: "Okay, let's get started. Thanks for staying after pickup, everyone. The main item tonight is the spring fundraiser. Our goal is eight thousand dollars for the new playground equipment, and we've raised about two thousand so far from the bake sales. So we need a big one." },
            { speaker: "Michael", gender: "m", text: "Right. I know we've done the fun fair the last three years, but honestly, I'm not sure it's worth it anymore. Last year we cleared, what, twenty-four hundred? And it took about forty volunteers and two months of planning. Half of us were exhausted by the end." },
            { speaker: "Sofia", gender: "f", text: "I hear you, Michael, but the kids love the fun fair. My son talks about the dunk tank all year. If we drop it, I think a lot of families will be disappointed." },
            { speaker: "Karen", gender: "f", text: "That's a fair point. What were you thinking instead, Michael?" },
            { speaker: "Michael", gender: "m", text: "A silent auction. We ask local businesses to donate things like restaurant gift cards, a weekend at a cottage, hockey tickets, whatever. Then parents bid online over two weeks. My sister's school in Oakville did one last year and raised almost seven thousand. And it took, like, five volunteers." },
            { speaker: "Sofia", gender: "f", text: "Seven thousand? Wow. Okay, that's hard to argue with. But I'd worry it becomes all about who has money. The fun fair is something every family can come to, even if they only spend ten dollars. An auction feels a bit... exclusive, you know? We've got a lot of families here who are stretched pretty thin." },
            { speaker: "Karen", gender: "f", text: "I've been thinking about that too, actually. A few parents told us last year that even the fun fair tickets added up fast." },
            { speaker: "Michael", gender: "m", text: "Okay, but nobody would be forced to bid. It's just an option." },
            { speaker: "Sofia", gender: "f", text: "Sure, but kids notice. If their friends' parents won a trip and theirs didn't even bid, that can feel lousy." },
            { speaker: "Karen", gender: "f", text: "What if we combine them? We keep a smaller fun fair, just the dunk tank, face painting and the barbecue, and run the silent auction online during the same two weeks, with the winners announced at the fair. The small fair needs fewer volunteers, and the auction brings in the bigger money." },
            { speaker: "Michael", gender: "m", text: "Hmm. I could get behind that, as long as the fair really is smaller. I don't want us signing up for forty volunteers again." },
            { speaker: "Sofia", gender: "f", text: "And maybe we make the fair free to get in, and keep the food and activities cheap, like two dollars each? That way everyone can come." },
            { speaker: "Karen", gender: "f", text: "I love that. Okay, let's divide things up. Michael, since the auction was your idea, could you reach out to your sister for their list of businesses and how they set up the online bidding?" },
            { speaker: "Michael", gender: "m", text: "Yeah, I'll call her this weekend." },
            { speaker: "Sofia", gender: "f", text: "I can handle the fair side. I'll talk to Mr. Patel about using the field, and I'll put out a call for volunteers, but I'm capping it at fifteen." },
            { speaker: "Karen", gender: "f", text: "Perfect. And I'll take it to the principal on Monday. We'll need her sign-off before we contact any businesses. Let's meet again on the twelfth to check in." }
          ],
          questions: [
            {
              prompt: "What is the money from the fundraiser for?",
              options: [
                "A class trip",
                "The cost of running the fun fair",
                "Prizes for the silent auction",
                "New playground equipment"
              ],
              answer: 3,
              explanation: "Karen states the goal at the start: $8,000 for playground equipment. Auction prizes are donated by businesses, not bought.",
              evidence: "Our goal is eight thousand dollars for the new playground equipment",
              tip: "The chair or first speaker usually states the purpose of a meeting in the opening lines. Note it before the debate starts."
            },
            {
              prompt: "What is Michael's main objection to the fun fair?",
              options: [
                "Children no longer enjoy it.",
                "It takes too much work for the money it raises.",
                "It is too expensive for many families.",
                "It has been held in the same place for too long."
              ],
              answer: 1,
              explanation: "Michael compares the modest $2,400 profit with forty volunteers and two months of planning. Cost to families is Sofia's and Karen's concern, not his.",
              evidence: "Last year we cleared, what, twenty-four hundred? And it took about forty volunteers and two months of planning.",
              tip: "With three speakers, make a quick note of each person's main position. Many questions test whether you can match an opinion to the right person."
            },
            {
              prompt: "Why does Michael mention his sister's school?",
              options: [
                "To show that a silent auction can succeed",
                "To suggest the two schools hold a joint event",
                "To complain that other schools raise more money",
                "To explain where the dunk tank idea came from"
              ],
              answer: 0,
              explanation: "He uses the Oakville school's result (almost $7,000 with five volunteers) as proof that his idea works. He isn't complaining; he's giving evidence.",
              evidence: "My sister's school in Oakville did one last year and raised almost seven thousand.",
              tip: "Examples are usually given to support an argument. Ask what claim the example proves."
            },
            {
              prompt: "What is Sofia's main concern about the silent auction?",
              options: [
                "It wouldn't raise enough money.",
                "Local businesses wouldn't want to donate.",
                "It might exclude families with less money.",
                "Online bidding would be too complicated."
              ],
              answer: 2,
              explanation: "Sofia worries the auction focuses on who has money and that families who are 'stretched pretty thin' would feel left out. She is actually impressed by how much it raises, so the first option is wrong.",
              evidence: "But I'd worry it becomes all about who has money.",
              tip: "'But' after a concession ('that's hard to argue with') introduces the speaker's real concern."
            },
            {
              prompt: "How does Karen respond to Sofia's concern?",
              options: [
                "She says it is unlikely to happen.",
                "She shares it and mentions similar feedback from parents.",
                "She suggests cancelling the auction.",
                "She asks Michael to make the auction cheaper."
              ],
              answer: 1,
              explanation: "Karen says she has been thinking about the same issue and mentions parents who found even fun fair tickets expensive. Michael, not Karen, plays down the concern.",
              evidence: "I've been thinking about that too, actually. A few parents told us last year that even the fun fair tickets added up fast.",
              tip: "For 'how does X respond' questions, note whether the reply agrees, disagrees or adds a new idea, and whether it gives support."
            },
            {
              prompt: "On what condition will Michael support Karen's plan?",
              options: [
                "The auction runs for a full month.",
                "His sister helps organize the event.",
                "The dunk tank is included.",
                "The fair is truly smaller than before."
              ],
              answer: 3,
              explanation: "He agrees 'as long as the fair really is smaller' because he doesn't want forty volunteers again. The dunk tank is in Karen's plan, but it isn't his condition.",
              evidence: "I could get behind that, as long as the fair really is smaller.",
              tip: "'As long as', 'only if' and 'provided that' introduce conditions. The answer is the clause after them."
            },
            {
              prompt: "What does Sofia propose to make the fair more accessible?",
              options: [
                "Free admission and low-cost activities",
                "Selling tickets in advance at a discount",
                "Free food for every family",
                "Moving the fair indoors"
              ],
              answer: 0,
              explanation: "Sofia suggests free entry and keeping food and activities around two dollars. The food would be cheap, but not free.",
              evidence: "And maybe we make the fair free to get in, and keep the food and activities cheap, like two dollars each?",
              tip: "Look carefully at what a word like 'free' is attached to. Here it's admission, not food."
            },
            {
              prompt: "What has to happen before the council contacts any businesses?",
              options: [
                "Michael must speak to his sister.",
                "Sofia must recruit fifteen volunteers.",
                "The principal must approve the plan.",
                "The council must meet on the twelfth."
              ],
              answer: 2,
              explanation: "Karen says they need the principal's sign-off before contacting businesses. Michael's call to his sister is planned too, but it isn't described as a requirement.",
              evidence: "We'll need her sign-off before we contact any businesses.",
              tip: "Several next steps are often listed at the end. Match the question's key word ('before contacting businesses') to the exact step."
            }
          ]
        }
      ]
    },
    {
      part: 6,
      title: "Listening to Viewpoints",
      sections: [
        {
          intro: "You will hear a podcast report about whether remote workers should be paid less if they move to cheaper towns.",
          script: [
            { speaker: "Presenter", gender: "m", text: "Welcome back to Work in Progress, the podcast about how Canadians earn a living. I'm Graham Nguyen. Today's question is one that's been popping up in HR departments across the country: if a fully remote employee moves from, say, Toronto to a small town in New Brunswick, should their salary go down?" },
            { speaker: "Presenter", gender: "m", text: "Let's start with the case for adjusting pay. Many large employers already use what's called location-based pay. The argument goes like this: salaries in big cities are high partly because the cost of living is high. Rent, groceries, child care, it all costs more in Toronto or Vancouver. So if you move somewhere a house costs a third as much, the company argues that a lower salary still leaves you just as well off, or even better off." },
            { speaker: "Presenter", gender: "m", text: "Claire Dubois, a compensation consultant in Montreal, told me companies also worry about fairness within teams. Quote: 'If two people work in the same Toronto office and one moves to Moncton and keeps the full Toronto salary, the colleague who stayed is paying far more to live and earning exactly the same. That creates resentment.' She also points out that if companies paid everyone city wages no matter where they lived, they might simply hire fewer people." },
            { speaker: "Presenter", gender: "m", text: "But critics see it very differently. Marcus Bell, a labour economist at the University of Manitoba, argues that pay should reflect the value of the work, not the worker's postal code. 'The code you write in Moncton is the same code you'd write in Toronto,' he told me. 'Your employer isn't getting a cheaper product, so why should you get a cheaper paycheque?' Bell also says location-based pay can quietly punish people who move for family reasons, to look after an aging parent, for example. And he warns it may backfire: the best workers will simply leave for companies that don't cut pay, and there are more of those every year." },
            { speaker: "Presenter", gender: "m", text: "There's also a practical problem. Bell notes that cost-of-living data for small towns is often outdated or incomplete, so pay cuts may be based on assumptions that don't match reality. Housing prices in many smaller communities jumped sharply after 2020, he points out, precisely because so many remote workers moved there." },
            { speaker: "Presenter", gender: "m", text: "So where does that leave us? Dubois admits the system isn't perfect, but she believes clear, transparent rules, announced before anyone moves, are the fairest approach. Bell would rather see companies drop location-based pay altogether. What do you think? Send us a voice message through our website, and we may play it on next week's episode." }
          ],
          questions: [
            {
              prompt: "What is the main purpose of the report?",
              options: [
                "To announce a new government rule about remote work",
                "To present two sides of a debate about remote workers' pay",
                "To encourage listeners to move to smaller towns",
                "To explain how to negotiate a higher salary"
              ],
              answer: 1,
              explanation: "The presenter asks a question, gives the case for location-based pay (Dubois) and the case against it (Bell), and invites listeners to respond. No government rule is mentioned.",
              evidence: "Let's start with the case for adjusting pay.",
              tip: "In viewpoint reports, signposts like 'the case for' and 'critics see it differently' show the structure. The purpose is usually to compare views, not to promote one."
            },
            {
              prompt: "According to Dubois, why can keeping full city pay after moving cause problems?",
              options: [
                "Remote workers tend to be less productive.",
                "Companies would have to close their city offices.",
                "Small towns would become too expensive.",
                "Colleagues who stay in the city may feel it's unfair."
              ],
              answer: 3,
              explanation: "Dubois describes the colleague who stays in Toronto paying more to live for the same salary, which 'creates resentment'. Rising small-town costs is Bell's point, not hers.",
              evidence: "That creates resentment.",
              tip: "Quotes usually end with the key point. Pay attention to the last sentence of a quotation."
            },
            {
              prompt: "What does Dubois say might happen if companies paid city wages everywhere?",
              options: [
                "Workers would refuse to relocate.",
                "Salaries in small towns would fall.",
                "Companies might hire fewer people.",
                "Housing in cities would become cheaper."
              ],
              answer: 2,
              explanation: "She warns that paying everyone city wages could lead companies to hire fewer people. The other options are never mentioned as consequences.",
              evidence: "they might simply hire fewer people",
              tip: "'Points out that if... they might...' introduces a predicted consequence. Note the result after 'might' or 'could'."
            },
            {
              prompt: "What is Marcus Bell's main argument?",
              options: [
                "Pay should be based on the work, not where it is done.",
                "Small-town workers deserve more than city workers.",
                "Companies should stop allowing remote work.",
                "Cost-of-living data should be updated every year."
              ],
              answer: 0,
              explanation: "Bell says pay should reflect the value of the work, not the worker's postal code. Outdated data is a supporting point about a practical problem, not his main argument.",
              evidence: "argues that pay should reflect the value of the work, not the worker's postal code",
              tip: "Separate a speaker's main claim from the supporting points. The main claim usually comes first, right after 'argues that'."
            },
            {
              prompt: "Why does Bell mention housing prices after 2020?",
              options: [
                "To show that small towns are still affordable",
                "To suggest that assumptions about lower costs may be wrong",
                "To encourage remote workers to buy homes now",
                "To explain why companies left big cities"
              ],
              answer: 1,
              explanation: "Bell says pay cuts may rest on assumptions that don't match reality, and rising small-town housing prices are his example. This is the opposite of saying small towns are still affordable.",
              evidence: "so pay cuts may be based on assumptions that don't match reality",
              tip: "When a fact is introduced with 'he points out', link it to the claim right before it. That claim is the purpose."
            },
            {
              prompt: "Which statement best describes Dubois's position at the end of the report?",
              options: [
                "She now opposes location-based pay completely.",
                "She agrees with Bell about outdated data.",
                "She believes employees should set their own pay.",
                "She supports it if the rules are clear and announced in advance."
              ],
              answer: 3,
              explanation: "Dubois admits the system has flaws but supports clear, transparent rules announced before anyone moves. Dropping location-based pay entirely is Bell's position.",
              evidence: "Dubois admits the system isn't perfect, but she believes clear, transparent rules, announced before anyone moves, are the fairest approach.",
              tip: "Summaries at the end of a report restate each person's final position. Expect a question there, and don't mix up the two speakers."
            }
          ]
        }
      ]
    }
  ]
});
