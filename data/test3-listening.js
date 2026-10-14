/* Practice Test 3 — Listening (Challenging). Original content. */
CELPIP_DATA.meta("t3", { title: "Practice Test 3", difficulty: "Challenging" });

CELPIP_DATA.add("t3", "listening", {
  parts: [
    {
      part: 1,
      title: "Listening to Problem Solving",
      sections: [
        {
          intro: "You will hear a conversation between a traveller and an airline agent at a baggage service desk.",
          script: [
            { speaker: "Woman", gender: "f", text: "Hi, I flew in from Halifax on the two-fifteen flight, and my suitcase never came out on the carousel. I waited until the belt stopped." },
            { speaker: "Man", gender: "m", text: "I'm sorry about that. Can I see your boarding pass and the baggage tag sticker? It's usually stuck on the back of the boarding pass." },
            { speaker: "Woman", gender: "f", text: "Here it is. It's a navy blue hard-shell case with a yellow ribbon on the handle. This has never happened to me before." },
            { speaker: "Man", gender: "m", text: "Okay, let me look it up. Right, so the system shows your bag was scanned in Halifax but it was never loaded in Montreal, where you connected. Your connection was only forty minutes, which is tight. It's most likely sitting in Montreal right now." },
            { speaker: "Woman", gender: "f", text: "Forty minutes is what your website sold me! Anyway, what happens now? I'm only in Calgary for four days for a conference, and my presentation clothes are in that bag." },
            { speaker: "Man", gender: "m", text: "There's a flight from Montreal that lands at nine tonight. If the bag makes it onto that one, we can courier it to your hotel by tomorrow morning, no charge. I can't promise it'll be on that flight, though." },
            { speaker: "Woman", gender: "f", text: "And if it isn't?" },
            { speaker: "Man", gender: "m", text: "Then it would come on the first flight tomorrow, and you'd have it by late afternoon. In the meantime, you can buy essentials, and we'll reimburse reasonable expenses up to one hundred and fifty dollars a day. Just keep every receipt." },
            { speaker: "Woman", gender: "f", text: "My presentation is at ten tomorrow morning. I suppose I can't gamble on maybe. I'll go buy a blazer tonight, then. Does that count as an essential?" },
            { speaker: "Man", gender: "m", text: "Business clothing for a work trip generally does, yes. I'd keep it simple, though; claims for designer items do get questioned. Here's your file reference number. Please call us if you change hotels." },
            { speaker: "Woman", gender: "f", text: "I'm not changing anything. I just want my suitcase." }
          ],
          questions: [
            {
              prompt: "According to the agent, why did the woman's suitcase not arrive?",
              options: ["It was mislabelled when she checked in at Halifax.", "It was sent on to the wrong destination city.", "It was not transferred during her connection.", "It was held back for a security inspection."],
              answer: 2,
              explanation: "The agent says the bag was scanned in Halifax but never loaded in Montreal, where she connected, so it missed the transfer. The Halifax option is tempting because Halifax is mentioned, but the bag was scanned correctly there.",
              evidence: "the system shows your bag was scanned in Halifax but it was never loaded in Montreal, where you connected.",
              tip: "When a question asks 'why', listen for the cause the speaker gives after 'the system shows' or 'because' — places mentioned in passing are often used as distractors."
            },
            {
              prompt: "What does the woman decide to do?",
              options: ["Buy a work outfit before her presentation", "Wait for the courier to deliver her bag in the morning", "Book a later flight so she can collect her bag", "Borrow clothes from a colleague at the conference"],
              answer: 0,
              explanation: "Because the agent cannot promise the bag will arrive in time for her 10 a.m. presentation, she decides not to 'gamble' and to buy a blazer tonight. Waiting for the courier is the tempting option, but she rejects it as too risky.",
              evidence: "I suppose I can't gamble on maybe. I'll go buy a blazer tonight, then.",
              tip: "Decisions often come after the speaker weighs a risk. Listen for 'I suppose', 'then', or 'I'll' near the end of the exchange."
            },
            {
              prompt: "How does the woman most likely feel at the end of the conversation?",
              options: ["Relieved that the airline will cover designer clothing", "Worried that she will have to move to another hotel", "Grateful for the agent's flexible reimbursement policy", "Frustrated and eager just to get her bag back"],
              answer: 3,
              explanation: "Her short, curt reply shows impatience — she does not want more instructions, only her suitcase. The hotel option is a distractor: the agent mentions changing hotels, but she says she is not changing anything.",
              evidence: "I'm not changing anything. I just want my suitcase.",
              tip: "For attitude questions, pay attention to tone and short, clipped final lines. What a speaker refuses or dismisses often reveals the feeling."
            }
          ]
        },
        {
          intro: "You will hear a conversation between a homeowner and a contractor about a kitchen renovation quote.",
          script: [
            { speaker: "Woman", gender: "f", text: "Dave, thanks for coming back out. I'll be honest, the quote you emailed is almost nine thousand dollars higher than the number you gave me when you first walked through." },
            { speaker: "Man", gender: "m", text: "I understand it's a jump. The first time, I gave you a ballpark, and I did say it was rough. Once we opened the wall behind the sink to check the plumbing, we found the old galvanized pipes are corroded. They have to be replaced before we close anything up." },
            { speaker: "Woman", gender: "f", text: "Okay, the pipes I get. But there's also a line here for an electrical upgrade, thirty-two hundred dollars. Nobody mentioned electrical." },
            { speaker: "Man", gender: "m", text: "That's a code requirement. With the induction cooktop you picked, the panel needs a dedicated circuit, and the inspector won't sign off without it. I'm not padding the bill. I can show you the inspector's checklist if you'd like." },
            { speaker: "Woman", gender: "f", text: "I'd like that, actually. My neighbour had her kitchen done last year, and she said contractors always find surprises once the job's started." },
            { speaker: "Man", gender: "m", text: "Fair enough. Look, here's what I can do. The custom cabinets are the biggest single cost. If you went with semi-custom from the supplier in Mississauga, you'd save roughly four thousand, and most people can't tell the difference once they're installed." },
            { speaker: "Woman", gender: "f", text: "I really had my heart set on the custom ones, though. The whole point was to fit that awkward corner." },
            { speaker: "Man", gender: "m", text: "Then the other option is to hold off on the backsplash and the under-cabinet lighting. Those can easily be added later without tearing anything out." },
            { speaker: "Woman", gender: "f", text: "That I could live with. Can you send me a revised quote without those two items, plus the inspector's list?" },
            { speaker: "Man", gender: "m", text: "I'll have it to you by Thursday." }
          ],
          questions: [
            {
              prompt: "Why is the new quote higher than the first estimate?",
              options: ["The contractor raised his hourly rate.", "Problems were found once a wall was opened.", "The homeowner added custom cabinets to the plan.", "The supplier in Mississauga increased its prices."],
              answer: 1,
              explanation: "Dave explains that opening the wall revealed corroded pipes that must be replaced, plus a required electrical circuit. The custom cabinets are expensive, but they were part of the plan all along, not a new addition.",
              evidence: "Once we opened the wall behind the sink to check the plumbing, we found the old galvanized pipes are corroded.",
              tip: "When a price or plan changes, listen for words like 'once', 'when we', or 'found' that signal new information that caused the change."
            },
            {
              prompt: "What does the contractor imply when he offers to show the inspector's checklist?",
              options: ["The homeowner should hire a separate electrician.", "The inspector is being unreasonably strict.", "He would prefer to delay the electrical work.", "The extra electrical charge is genuinely required."],
              answer: 3,
              explanation: "By saying he is 'not padding the bill' and offering proof, Dave implies the charge is a real requirement, not an invented cost. The 'strict inspector' option is tempting, but he never complains about the inspector; he uses the inspector as evidence.",
              evidence: "I'm not padding the bill. I can show you the inspector's checklist if you'd like.",
              tip: "For 'imply' questions, ask yourself why the speaker says something. Offering proof usually means the speaker wants to show they are being honest."
            },
            {
              prompt: "What will most likely be removed from the revised quote?",
              options: ["The backsplash and under-cabinet lighting", "The custom cabinets for the corner", "The electrical panel upgrade", "The replacement of the corroded pipes"],
              answer: 0,
              explanation: "The homeowner rejects switching to semi-custom cabinets but accepts postponing the backsplash and lighting, asking for a quote 'without those two items'. The cabinets are the main distractor because Dave suggested changing them first.",
              evidence: "Then the other option is to hold off on the backsplash and the under-cabinet lighting. ... That I could live with. Can you send me a revised quote without those two items, plus the inspector's list?",
              tip: "When two solutions are offered, track which one the speaker accepts. Phrases like 'I could live with that' signal agreement; 'I had my heart set on' signals rejection."
            }
          ]
        },
        {
          intro: "You will hear a conversation between two roommates about their utility bills.",
          script: [
            { speaker: "Mei", gender: "f", text: "Jordan, do you have a minute? The hydro bill came in, and it's two hundred and forty dollars for the last two months." },
            { speaker: "Jordan", gender: "m", text: "Wow. That's way more than last year. So, a hundred and twenty each?" },
            { speaker: "Mei", gender: "f", text: "Well, that's kind of what I wanted to talk about. Since September you've been working from home full-time, right? Your space heater and two monitors run all day while I'm at the hospital on twelve-hour shifts." },
            { speaker: "Jordan", gender: "m", text: "Sure, but you do laundry like three times a week. That dryer isn't exactly cheap to run either." },
            { speaker: "Mei", gender: "f", text: "That's fair. I'm not saying you should pay for everything. I just think an even split doesn't really reflect who's using what anymore." },
            { speaker: "Jordan", gender: "m", text: "Okay. What did you have in mind?" },
            { speaker: "Mei", gender: "f", text: "I looked at last year's bills from the same months, before you started working from home. They averaged about a hundred and sixty. So what if we split that part evenly, and you cover the extra eighty?" },
            { speaker: "Jordan", gender: "m", text: "Hmm. The whole extra eighty seems like a lot. It's been a cold fall. Some of that increase is just the weather, and that would have happened anyway." },
            { speaker: "Mei", gender: "f", text: "I guess I didn't think about that. Split the difference, then? You pay forty of the extra, and we split the rest down the middle?" },
            { speaker: "Jordan", gender: "m", text: "Yeah, that seems reasonable. And for internet and water we just keep doing fifty-fifty, since that hasn't changed." },
            { speaker: "Mei", gender: "f", text: "Deal. I'll send you an e-transfer request tonight." }
          ],
          questions: [
            {
              prompt: "How much of the hydro bill will Jordan pay?",
              options: ["$120", "$160", "$140", "$100"],
              answer: 2,
              explanation: "Jordan pays $40 of the extra on his own, and the remaining $200 is split evenly ($100 each), so he pays $140. $120 is tempting because it was Jordan's first suggestion (an even split), but they agreed on a different arrangement.",
              evidence: "You pay forty of the extra, and we split the rest down the middle?",
              tip: "For number questions, write down figures as you hear them and do the calculation only after you hear the FINAL agreement, not the first proposal."
            },
            {
              prompt: "Why does Jordan object to paying the entire increase?",
              options: ["Mei's dryer uses more power than his heater.", "Part of the increase was caused by the weather.", "Last year's bills covered different months.", "He has recently stopped working from home."],
              answer: 1,
              explanation: "Jordan argues that some of the increase is due to the cold fall and would have happened anyway. He does mention the dryer, but earlier and only to show Mei also uses power, not to compare the two directly.",
              evidence: "It's been a cold fall. Some of that increase is just the weather, and that would have happened anyway.",
              tip: "A speaker may make several points. Match the question to the point made at the exact moment described (here, right after the 'extra eighty' proposal)."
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
          intro: "You will hear a conversation between a new employee and a coworker at an office.",
          script: [
            { speaker: "Amara", gender: "f", text: "Hi, Kevin? Sorry to bother you. I'm Amara. I started on Monday in accounts payable. Rachel said you'd be the person to ask about how things actually work around here." },
            { speaker: "Kevin", gender: "m", text: "Ha, that sounds like Rachel. Sure, grab a seat. What do you want to know?" },
            { speaker: "Amara", gender: "f", text: "Well, first, the kitchen. There's a sign-up sheet on the fridge with names and days. Is that for buying coffee?" },
            { speaker: "Kevin", gender: "m", text: "No, that's the dish rotation. Each week two people are responsible for unloading the dishwasher in the morning and wiping down the counters before they leave. You'll probably get added next month. Coffee's covered by the company, thankfully." },
            { speaker: "Amara", gender: "f", text: "Good to know. What about meetings? I got an invitation for something called the Tuesday huddle." },
            { speaker: "Kevin", gender: "m", text: "Yeah, that's at nine-fifteen sharp in the big boardroom. It's supposed to be fifteen minutes. Officially, attendance is optional for new staff during their first month, but..." },
            { speaker: "Amara", gender: "f", text: "But?" },
            { speaker: "Kevin", gender: "m", text: "Let's just say Martin notices who shows up. I'd go." },
            { speaker: "Amara", gender: "f", text: "Got it. And what about working from home? My offer letter said hybrid, but nobody's explained what that means in practice." },
            { speaker: "Kevin", gender: "m", text: "Technically you can pick any two days a week. In practice, most of our team stays home Mondays and Fridays, so if you want quiet, those are actually the best days to come in. Just put your remote days in the shared calendar by the Thursday before." },
            { speaker: "Amara", gender: "f", text: "That's helpful. One more thing. I noticed people leaving around four-thirty yesterday. Is that normal?" },
            { speaker: "Kevin", gender: "m", text: "In the summer, yes. From June through August we have flex hours, so if you start at eight you can leave at four-thirty. But once September hits, it's back to the regular eight-thirty to five. Oh, and don't park in the visitor spots out front. Building security tickets them, even for employees, and it's forty dollars." },
            { speaker: "Amara", gender: "f", text: "Yikes. Okay, I'll park on the street, then." },
            { speaker: "Kevin", gender: "m", text: "Actually, I'd get a transit pass instead. The company covers half if you sign up through HR, and street parking around here fills up by eight. I learned that the hard way." },
            { speaker: "Amara", gender: "f", text: "This is so much more useful than the orientation binder they gave me." },
            { speaker: "Kevin", gender: "m", text: "The binder's from 2019. Half of it isn't true anymore." }
          ],
          questions: [
            {
              prompt: "What is the sign-up sheet on the fridge used for?",
              options: ["Assigning kitchen cleaning duties", "Collecting money for coffee", "Booking the large boardroom", "Recording remote-work days"],
              answer: 0,
              explanation: "Kevin explains the sheet is the dish rotation: unloading the dishwasher and wiping counters. Coffee is the tempting option because Amara guesses it, but Kevin corrects her and says the company pays for coffee.",
              evidence: "No, that's the dish rotation.",
              tip: "When one speaker guesses and the other says 'No', the correct answer comes right after the correction."
            },
            {
              prompt: "What does Kevin suggest about the Tuesday huddle?",
              options: ["It usually runs much longer than planned.", "New staff are officially required to attend.", "Amara should skip it during her first month.", "Attending is wiser than the official rule suggests."],
              answer: 3,
              explanation: "Kevin says attendance is officially optional, but hints that the manager notices who comes, and advises Amara to go. 'Required' is a close distractor, but Kevin clearly says it is officially optional — the pressure is unofficial.",
              evidence: "Let's just say Martin notices who shows up. I'd go.",
              tip: "Watch for 'Officially..., but' or 'Let's just say'. These phrases signal that the real situation differs from the official rule."
            },
            {
              prompt: "Why might Amara choose to work in the office on Mondays and Fridays?",
              options: ["Those are the required in-office days.", "Fewer coworkers will be there.", "Martin holds team meetings then.", "The shared calendar is updated on those days."],
              answer: 1,
              explanation: "Most of the team works from home on Mondays and Fridays, so the office is quiet. The 'required days' option is wrong because Kevin says staff can technically pick any two days.",
              evidence: "In practice, most of our team stays home Mondays and Fridays, so if you want quiet, those are actually the best days to come in.",
              tip: "Contrast words like 'Technically' and 'In practice' often frame the key detail; the answer usually follows 'in practice'."
            },
            {
              prompt: "What can be inferred about when this conversation takes place?",
              options: ["It is in September.", "It is in early spring.", "It is during the summer.", "It is at the end of the year."],
              answer: 2,
              explanation: "People leaving at 4:30 is described as normal 'in the summer' because of June-to-August flex hours, so the conversation must be in summer. September is the distractor; it is mentioned only as when regular hours return.",
              evidence: "In the summer, yes. From June through August we have flex hours, so if you start at eight you can leave at four-thirty.",
              tip: "Inference questions require you to connect two details: here, what Amara observed 'yesterday' and Kevin's explanation of when that happens."
            },
            {
              prompt: "What does Kevin recommend for getting to work?",
              options: ["Arriving before eight to use the visitor spots", "Parking on a nearby street", "Carpooling with other team members", "Using a transit pass partly paid by the company"],
              answer: 3,
              explanation: "Kevin advises a transit pass because the company covers half and street parking fills up early. Street parking is tempting because Amara suggests it, but Kevin says 'Actually' and recommends something else.",
              evidence: "Actually, I'd get a transit pass instead. The company covers half if you sign up through HR",
              tip: "'Actually' and 'instead' usually introduce a correction. Don't choose the first idea mentioned; choose the one the advisor finally recommends."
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
          intro: "You will hear a park ranger giving a safety orientation to hikers before they start a trail.",
          script: [
            { speaker: "Ranger", gender: "f", text: "Good morning, everyone, and welcome to Kettle Ridge Provincial Park. My name is Danielle, and I'm one of the rangers here. Before you head out on the Ridgeback Trail, I need to go over a few safety rules. I know some of you are experienced hikers, but this trail catches a lot of experienced people off guard, so please bear with me." },
            { speaker: "Ranger", gender: "f", text: "First, timing. The full loop is fourteen kilometres, and most groups take between five and six hours. The trailhead gate closes to new hikers at eleven a.m. That's not because we want to spoil your fun. It's because sunset in October is just after six-thirty, and the last three kilometres run along a cliff edge that you do not want to be walking in the dark." },
            { speaker: "Ranger", gender: "f", text: "Second, registration. Before you start, sign the logbook at the trailhead kiosk with your group size and your expected return time. When you come back, sign out. If your name is still in that book at eight p.m., we start a search. So if you change your plans and leave by the north exit instead, please call the park office. Every year we send staff out looking for people who are actually sitting at home eating dinner." },
            { speaker: "Ranger", gender: "f", text: "Third, wildlife. Black bears are very active right now as they fatten up for winter. Carry bear spray on your belt or chest strap, not at the bottom of your backpack, where it's useless. If you see a bear, don't run. Speak calmly, back away slowly, and give it room. We had two sightings near the Birch Lake lookout this week, so be especially alert in that section." },
            { speaker: "Ranger", gender: "f", text: "Fourth, water. There are no taps past the trailhead. The streams look clean, but they're not safe to drink untreated, so either bring at least two litres per person or bring a filter." },
            { speaker: "Ranger", gender: "f", text: "Finally, cell coverage. You'll get a signal at the summit and at the lookout, but almost nowhere else. Don't count on your phone for navigation. We have free paper maps at the kiosk, and they're more reliable than any app out here." },
            { speaker: "Ranger", gender: "f", text: "Any questions? No? Great. Have a wonderful hike, and remember, the mountain will still be here next weekend, so if the weather turns, it's okay to turn back." }
          ],
          questions: [
            {
              prompt: "Why does the trailhead gate close to new hikers at 11 a.m.?",
              options: ["To reduce crowding at the Birch Lake lookout", "So hikers can finish the cliff section before dark", "Because rangers go off duty in the afternoon", "Because the trail closes for the season in October"],
              answer: 1,
              explanation: "The ranger links the 11 a.m. closing time to the early October sunset and the dangerous cliff section at the end of the loop. October is mentioned, but only to explain the sunset time, not a seasonal closure.",
              evidence: "It's because sunset in October is just after six-thirty, and the last three kilometres run along a cliff edge that you do not want to be walking in the dark.",
              tip: "Rules are often followed by a reason. Listen for 'It's because' or 'That's not because..., it's because' to find the real explanation."
            },
            {
              prompt: "What should hikers do if they finish at the north exit?",
              options: ["Phone the park office", "Sign out at the trailhead kiosk", "Wait at the exit for a ranger", "Update their return time in the logbook"],
              answer: 0,
              explanation: "The ranger asks hikers who leave by the north exit to call the park office. Signing out at the kiosk is the normal procedure, which is why it is tempting, but those hikers won't be back at the kiosk.",
              evidence: "So if you change your plans and leave by the north exit instead, please call the park office.",
              tip: "Questions about exceptions ('if they...') usually match a sentence that starts with 'if' or 'instead'. Don't confuse the normal rule with the exception."
            },
            {
              prompt: "What does the ranger imply when she mentions people 'sitting at home eating dinner'?",
              options: ["Some hikers go home for dinner and return later.", "Searches usually take place around dinnertime.", "Hikers who forget to sign out waste rescuers' time.", "Many hikers give false names in the logbook."],
              answer: 2,
              explanation: "She is pointing out that people who leave without signing out or calling cause unnecessary searches. The 'dinnertime' option takes the words literally, but her point is about wasted rescue effort, not timing.",
              evidence: "Every year we send staff out looking for people who are actually sitting at home eating dinner.",
              tip: "When a speaker gives a vivid or humorous example, ask what lesson it is meant to teach, rather than taking it literally."
            },
            {
              prompt: "Where does the ranger say bear spray should be carried?",
              options: ["At the bottom of a backpack", "Next to the water bottles", "In a side pocket of a daypack", "Somewhere it can be reached quickly"],
              answer: 3,
              explanation: "She says to carry it on a belt or chest strap, because the bottom of a backpack makes it useless — in other words, it must be quickly accessible. The backpack option is directly mentioned, but as the wrong place.",
              evidence: "Carry bear spray on your belt or chest strap, not at the bottom of your backpack, where it's useless.",
              tip: "Correct answers are often paraphrased. 'Belt or chest strap' becomes 'somewhere it can be reached quickly'. Be careful with options that repeat exact words from a 'not' clause."
            },
            {
              prompt: "What does the ranger say about drinking water on the trail?",
              options: ["Hikers must carry enough water or a way to treat it.", "Taps are available at the summit and the lookout.", "Stream water is safe as long as it looks clear.", "Filters can be borrowed from the trailhead kiosk."],
              answer: 0,
              explanation: "There are no taps past the trailhead and stream water must be treated, so hikers need two litres each or a filter. The 'clear water' option reflects that the streams 'look clean', but she says they are not safe untreated.",
              evidence: "The streams look clean, but they're not safe to drink untreated, so either bring at least two litres per person or bring a filter.",
              tip: "Listen for 'but' after a description — 'look clean, but' tells you the appearance is misleading."
            },
            {
              prompt: "What is the ranger's attitude toward turning back on the trail?",
              options: ["She sees it as a sign of inexperience.", "She requires it whenever it starts to rain.", "She considers it a sensible decision.", "She discourages it once hikers pass the summit."],
              answer: 2,
              explanation: "By saying the mountain will still be there next weekend, she reassures hikers that turning back in bad weather is a reasonable choice. She does not require it, so the 'requires' option overstates her position.",
              evidence: "the mountain will still be here next weekend, so if the weather turns, it's okay to turn back.",
              tip: "Closing remarks often reveal the speaker's attitude. Watch out for options that make a gentle suggestion sound like a strict rule."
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
          intro: "You will hear a news item about a local bakery.",
          script: [
            { speaker: "Newscaster", gender: "m", text: "Good evening. A small bakery in Sudbury's Flour Mill neighbourhood is celebrating tonight after taking top honours at a national competition. Rise and Crumb, which opened just four years ago in a former shoe repair shop, won Best Artisan Loaf at the Canadian Baking Awards in Toronto on Saturday, beating more than three hundred entries from across the country." },
            { speaker: "Newscaster", gender: "m", text: "The winning entry was a sourdough rye made with wild blueberries and flour milled from grain grown near New Liskeard. Owner Marisol Huang says the recipe took nearly two years to perfect. 'Honestly, we almost didn't enter,' Huang told us. 'The application deadline was the same week our oven broke down, and my partner had to talk me into it.'" },
            { speaker: "Newscaster", gender: "m", text: "The award comes with a ten-thousand-dollar prize, but Huang says the real impact has been the attention. Since Saturday, the bakery's phone hasn't stopped ringing, and the line outside stretched around the block this morning, well before the seven a.m. opening." },
            { speaker: "Newscaster", gender: "m", text: "Now the bakery is planning to grow. Huang has signed a lease on a second location in the south end, set to open next spring. That site will include a production kitchen large enough to supply local grocery stores, something customers have been requesting for years. The expansion is expected to create twelve new jobs, and Huang plans to hire through a local program that trains newcomers to Canada in commercial baking." },
            { speaker: "Newscaster", gender: "m", text: "Not everyone is thrilled, however. A few long-time customers have expressed concern on social media that growing too fast could change the quality of the bread. Huang says she understands the worry. 'Every loaf will still be shaped by hand,' she said. 'If that ever changes, we've grown too big.' The original Flour Mill location will remain open, with no changes to its hours." }
          ],
          questions: [
            {
              prompt: "What is surprising about the bakery's entry into the competition?",
              options: ["It was the bakery's first year in business.", "The loaf was baked in a borrowed oven.", "It was submitted after the official deadline.", "The owner was reluctant to enter at first."],
              answer: 3,
              explanation: "Huang says they almost didn't enter and her partner had to persuade her. The oven and deadline are mentioned, which makes those options tempting, but nothing says the oven was borrowed or the deadline was missed.",
              evidence: "Honestly, we almost didn't enter,' Huang told us. 'The application deadline was the same week our oven broke down, and my partner had to talk me into it.",
              tip: "News items often include quotes with extra details. Separate what actually happened from details that only provide background."
            },
            {
              prompt: "According to Huang, what has been the biggest benefit of winning?",
              options: ["The ten-thousand-dollar cash prize", "The increased public attention", "A new contract with grocery stores", "The ability to open earlier each day"],
              answer: 1,
              explanation: "The newscaster reports that Huang sees the attention as the 'real impact'. The prize is the main distractor: it is mentioned first, but the word 'but' shows it is less important to her.",
              evidence: "The award comes with a ten-thousand-dollar prize, but Huang says the real impact has been the attention.",
              tip: "In 'X, but Y' sentences, the speaker's emphasis is usually on Y. Words like 'real' or 'main' highlight what matters most."
            },
            {
              prompt: "What will the new location have that the original one does not?",
              options: ["A kitchen able to supply grocery stores", "A school for training newcomers", "Longer opening hours", "A larger seating area for customers"],
              answer: 0,
              explanation: "The south-end site will include a production kitchen big enough for grocery store supply. The training option is a distractor: Huang will hire through an outside training program, but the bakery itself won't run a school.",
              evidence: "That site will include a production kitchen large enough to supply local grocery stores, something customers have been requesting for years.",
              tip: "Be careful with options that combine real details incorrectly. A program being used is not the same as a program being located on site."
            },
            {
              prompt: "Why are some long-time customers concerned?",
              options: ["The original bakery will close.", "Prices will rise to fund the expansion.", "The bread may not be as good if the bakery grows quickly.", "New staff may not receive proper training."],
              answer: 2,
              explanation: "Customers worry that rapid growth could affect the bread's quality. The 'original bakery will close' option is contradicted: the report says it will stay open with the same hours.",
              evidence: "A few long-time customers have expressed concern on social media that growing too fast could change the quality of the bread.",
              tip: "'However' and 'Not everyone is thrilled' signal an opposing view is coming. The answer follows immediately."
            },
            {
              prompt: "What does Huang's final comment suggest?",
              options: ["She plans to automate some production next year.", "She sees handmade bread as a limit on how far to expand.", "She thinks her customers' concerns are unfounded.", "She expects to open several more locations soon."],
              answer: 1,
              explanation: "Huang says if loaves stop being shaped by hand, the bakery has grown too big — so hand-shaping sets a boundary for growth. The 'concerns are unfounded' option is wrong because she says she understands the worry.",
              evidence: "'Every loaf will still be shaped by hand,' she said. 'If that ever changes, we've grown too big.'",
              tip: "For 'suggest' questions about a quote, restate the quote in your own words, then find the option that matches that meaning."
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
          intro: "You will hear three city planners discussing a proposal to add bike lanes to a busy street.",
          script: [
            { speaker: "Lena", gender: "f", text: "Okay, let's get started. Council wants our recommendation on the Dundas Avenue bike lane proposal by the end of the month. Marcus, you've had the traffic counts for a week now. What are we looking at?" },
            { speaker: "Marcus", gender: "m", text: "Well, the numbers are interesting. Dundas carries about twenty-two thousand vehicles a day between Pine and Wellington. Taking out one lane in each direction would definitely slow rush-hour traffic. My model says by roughly four minutes for the full stretch. But here's the thing: cycling counts on the parallel side streets have tripled since 2022. People are already riding through this area; they're just avoiding Dundas because it feels dangerous." },
            { speaker: "Lena", gender: "f", text: "So the demand is there, it's just hidden." },
            { speaker: "Marcus", gender: "m", text: "Exactly. And there were fourteen collisions involving cyclists on Dundas last year. That's the highest of any street in the city." },
            { speaker: "Nadia", gender: "f", text: "I don't dispute any of that. But I've spent the last two weeks talking to the business improvement association, and they're not happy. The proposal removes ninety-one on-street parking spaces. A lot of those shops are small: a bakery, a pharmacy, a hardware store that's been there since the sixties. The owners are convinced their customers will just drive to the big-box stores on the highway instead." },
            { speaker: "Marcus", gender: "m", text: "That's a common fear, but studies from Toronto's Bloor Street pilot found that customer spending actually went up after the bike lanes went in. Cyclists tend to visit more often, even if they buy less each time." },
            { speaker: "Nadia", gender: "f", text: "Sure, but Bloor Street isn't Dundas Avenue. A lot of the customers here are seniors from the retirement residences nearby. They're not going to start cycling to the pharmacy at eighty-five." },
            { speaker: "Lena", gender: "f", text: "That's a fair point, and I don't think we should dismiss it. Nadia, did the business owners suggest anything they could accept?" },
            { speaker: "Nadia", gender: "f", text: "Actually, yes. A couple of them said they'd be more comfortable if we kept parking on one side and turned the municipal lot on Elm Street into free two-hour parking. It's half empty most days anyway." },
            { speaker: "Marcus", gender: "m", text: "That could work, technically. If we keep parking on the north side only, we'd still have room for a protected lane in each direction. It just means the lanes would be a bit narrower than the ideal standard, about one point eight metres instead of two." },
            { speaker: "Lena", gender: "f", text: "I'd rather have a slightly narrower lane that actually gets built than a perfect design that council rejects. The last proposal died because nobody talked to the businesses until the public meeting." },
            { speaker: "Nadia", gender: "f", text: "And they still remember that, believe me." },
            { speaker: "Lena", gender: "f", text: "Then here's what I suggest. We go to council with the modified design, parking on the north side and the Elm Street lot converted, and we propose it as an eighteen-month pilot with clear measures: collision rates, cycling counts, and sales data from the businesses that agree to share it." },
            { speaker: "Marcus", gender: "m", text: "I'd want to collect baseline data before construction starts, otherwise we'll have nothing to compare against." },
            { speaker: "Nadia", gender: "f", text: "I can ask the association whether members would share their sales figures. I'm not promising they'll say yes, though." },
            { speaker: "Lena", gender: "f", text: "That's all I'm asking. Let's meet again next Thursday with a draft." }
          ],
          questions: [
            {
              prompt: "What does Marcus's data about the side streets suggest?",
              options: ["Many cyclists avoid Dundas because it seems unsafe.", "Cycling in the area has declined since 2022.", "The side streets are more dangerous than Dundas.", "Most drivers already use the side streets at rush hour."],
              answer: 0,
              explanation: "Cycling on side streets has tripled, which Marcus says shows people are riding in the area but avoiding Dundas because it feels dangerous. The 'side streets are more dangerous' option reverses the point: Dundas has the most collisions.",
              evidence: "People are already riding through this area; they're just avoiding Dundas because it feels dangerous.",
              tip: "When a speaker presents statistics, listen for the interpretation that follows ('But here's the thing', 'So'). Questions usually test the interpretation, not the raw number."
            },
            {
              prompt: "What is the business owners' main concern?",
              options: ["Construction will block their store entrances.", "Cyclists spend less money than drivers.", "Losing parking will drive customers elsewhere.", "Traffic delays will discourage deliveries."],
              answer: 2,
              explanation: "Nadia reports that the owners fear customers will go to big-box stores on the highway once 91 parking spaces are removed. 'Cyclists spend less' is a close distractor based on Marcus's comment that they buy less each time, but that is not the owners' stated worry.",
              evidence: "The owners are convinced their customers will just drive to the big-box stores on the highway instead.",
              tip: "Make sure the answer belongs to the right person or group. A detail mentioned by another speaker is a common trap in discussions."
            },
            {
              prompt: "Why does Nadia say that 'Bloor Street isn't Dundas Avenue'?",
              options: ["To point out that Dundas has more collisions", "To argue that Dundas businesses are larger", "To claim that the Toronto study was inaccurate", "To suggest that local customers are less likely to cycle"],
              answer: 3,
              explanation: "Nadia means the Toronto results may not apply because many Dundas customers are elderly and unlikely to cycle. She doesn't challenge the accuracy of the Toronto study itself, only whether it applies here.",
              evidence: "A lot of the customers here are seniors from the retirement residences nearby. They're not going to start cycling to the pharmacy at eighty-five.",
              tip: "When a speaker says 'X isn't Y', they are usually arguing that an example doesn't apply. Listen to the next sentence for the specific difference."
            },
            {
              prompt: "According to Marcus, what is the drawback of the modified design?",
              options: ["It removes all parking from Dundas.", "The bike lanes would be narrower than recommended.", "It protects cyclists in only one direction.", "The Elm Street lot would need to be expanded."],
              answer: 1,
              explanation: "Marcus says keeping parking on one side leaves room for protected lanes, but they would be 1.8 metres instead of the ideal 2. The 'one direction' option is wrong; he says there would still be a lane in each direction.",
              evidence: "It just means the lanes would be a bit narrower than the ideal standard, about one point eight metres instead of two.",
              tip: "'It just means' or 'the only thing is' often introduces a drawback or trade-off."
            },
            {
              prompt: "What can be inferred about the previous bike lane proposal?",
              options: ["Business owners felt left out of the process.", "It was rejected mainly for safety reasons.", "It already included the Elm Street parking lot.", "It was designed without any traffic data."],
              answer: 0,
              explanation: "Lena says it failed because businesses were not consulted until the public meeting, and Nadia adds that they still remember, implying lingering resentment. Nothing suggests it was rejected for safety reasons.",
              evidence: "The last proposal died because nobody talked to the businesses until the public meeting. ... And they still remember that, believe me.",
              tip: "Inferences often come from combining two speakers' lines. A short reaction like 'believe me' adds emotional meaning to the previous statement."
            },
            {
              prompt: "What is Lena's attitude toward compromising on the design?",
              options: ["She thinks it reduces the safety benefits too much.", "She will accept it only if council insists.", "She prefers to wait for better data first.", "She sees it as practical if it gets the project approved."],
              answer: 3,
              explanation: "Lena prefers a slightly imperfect lane that gets built over a perfect one that is rejected, showing a pragmatic attitude. The 'safety' option is tempting because the lanes are narrower, but Lena accepts that trade-off.",
              evidence: "I'd rather have a slightly narrower lane that actually gets built than a perfect design that council rejects.",
              tip: "'I'd rather A than B' clearly shows a speaker's priority. Use it to identify attitude."
            },
            {
              prompt: "Why does Marcus want to collect data before construction begins?",
              options: ["To satisfy the business association's demands", "To meet council's end-of-month deadline", "To measure the pilot's results accurately", "To decide which side of the street keeps parking"],
              answer: 2,
              explanation: "Marcus says without baseline data there will be nothing to compare against, so the pilot's effects couldn't be measured. The deadline option uses a detail from the start of the meeting that is unrelated to this reason.",
              evidence: "I'd want to collect baseline data before construction starts, otherwise we'll have nothing to compare against.",
              tip: "'Otherwise' introduces the consequence of not doing something, which reveals the reason for doing it."
            },
            {
              prompt: "How does Nadia feel about obtaining the businesses' sales figures?",
              options: ["Confident that the owners will cooperate", "Uncertain whether the owners will agree", "Opposed to asking for private information", "Annoyed at having to contact the association again"],
              answer: 1,
              explanation: "Nadia agrees to ask but warns she can't promise a yes, showing uncertainty. She is not opposed — she volunteers to ask — so the 'opposed' option is incorrect.",
              evidence: "I'm not promising they'll say yes, though.",
              tip: "Hedging phrases like 'I'm not promising' or 'though' at the end of a sentence signal doubt, not refusal."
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
          intro: "You will hear a report about whether tipping in Canada should be replaced with higher wages. The presenter describes two viewpoints.",
          script: [
            { speaker: "Presenter", gender: "m", text: "Tipping has become one of the most debated topics in Canadian restaurants. Payment terminals now suggest eighteen, twenty, even twenty-five percent, and they've started appearing at coffee counters and self-serve kiosks. So should Canada replace tipping with higher wages? Today I'll present two perspectives." },
            { speaker: "Presenter", gender: "m", text: "The first comes from Daniel Okafor, an economist who studies the hospitality sector. Okafor argues that tipping is an unreliable and unfair way to pay workers. He points out that a server on a busy Friday night might earn three hundred dollars in tips, while the same server working a quiet Tuesday lunch might make thirty. Kitchen staff, who often work just as hard, usually receive only a small share, if any. Okafor also cites research showing that tip amounts are influenced by factors that have nothing to do with service quality, such as the server's appearance or even the weather. His solution is a service-included model, similar to what many restaurants in Japan and parts of Europe use, where menu prices rise by roughly fifteen to twenty percent and staff receive a stable, higher hourly wage. He admits customers would experience sticker shock at first, but he believes they would adjust within a year or two, because the total cost of a meal would be about the same." },
            { speaker: "Presenter", gender: "m", text: "The second perspective comes from Sylvie Tremblay, who has owned a bistro in Quebec City for over twenty years and has tried both systems. In 2019, Tremblay eliminated tipping and raised her prices by eighteen percent. Within six months, she had reversed the decision. Her experienced servers, she explained, were earning less than before, because their best nights had been subsidizing their slow ones, and three of them left for restaurants that still allowed tips. Meanwhile, some customers saw the higher menu prices online and chose competitors without realizing the final bill would be similar." },
            { speaker: "Presenter", gender: "m", text: "Tremblay doesn't defend the current system entirely. She agrees that tip prompts at coffee shops have gone too far. But she argues that if Canada is going to move away from tipping, it has to happen across the whole industry at once, perhaps through legislation, so that no single restaurant is punished for going first." },
            { speaker: "Presenter", gender: "m", text: "Interestingly, both speakers agree on one point: the current system is creating frustration for customers and workers alike. Where they differ is on how a change should happen, and whether individual businesses can manage it on their own." }
          ],
          questions: [
            {
              prompt: "What point does Okafor make with the Friday night and Tuesday lunch example?",
              options: ["Servers should be scheduled for more weekend shifts.", "Kitchen staff deserve a larger share of tips.", "Income from tips varies widely and unpredictably.", "Customers tip more generously at dinner than at lunch."],
              answer: 2,
              explanation: "The example illustrates that tipping is 'unreliable': the same server's income swings from $300 to $30. The dinner-versus-lunch option describes the example literally but misses its purpose, which is to show instability.",
              evidence: "He points out that a server on a busy Friday night might earn three hundred dollars in tips, while the same server working a quiet Tuesday lunch might make thirty.",
              tip: "Examples support a claim made just before them. Connect the example to the speaker's main argument ('unreliable and unfair')."
            },
            {
              prompt: "According to Okafor, how would customers respond to a service-included model over time?",
              options: ["They would get used to it.", "They would eat out less often.", "They would pay much more per meal.", "They would continue tipping anyway."],
              answer: 0,
              explanation: "Okafor expects initial sticker shock but believes customers would adjust within a year or two. 'Pay much more' is wrong because he says the total cost of a meal would be about the same.",
              evidence: "He admits customers would experience sticker shock at first, but he believes they would adjust within a year or two, because the total cost of a meal would be about the same.",
              tip: "Notice time markers like 'at first' versus 'within a year or two'. Questions about 'over time' focus on the later result."
            },
            {
              prompt: "Why did Tremblay's experienced servers earn less after tipping was eliminated?",
              options: ["Their hourly wage was reduced.", "Their busy nights no longer raised their overall income.", "They were given fewer shifts each week.", "The price increase went mostly to kitchen staff."],
              answer: 1,
              explanation: "Without tips, the high earnings from busy nights no longer made up for slow ones, so their total pay fell. Kitchen staff are mentioned only in Okafor's viewpoint, not as the reason in Tremblay's restaurant.",
              evidence: "Her experienced servers, she explained, were earning less than before, because their best nights had been subsidizing their slow ones",
              tip: "Keep track of which speaker each detail belongs to. In Part 6, distractors often borrow details from the other viewpoint."
            },
            {
              prompt: "What does Tremblay suggest about customers who saw her higher menu prices online?",
              options: ["They complained about a hidden service charge.", "They were willing to pay more for better quality.", "They preferred to tip their servers directly.", "They misjudged how much a meal would really cost."],
              answer: 3,
              explanation: "Customers went to competitors without realizing the final bill would be similar, meaning they misunderstood the true cost. Nothing indicates they complained about a hidden charge — the prices were openly displayed.",
              evidence: "some customers saw the higher menu prices online and chose competitors without realizing the final bill would be similar.",
              tip: "'Without realizing' signals a misunderstanding. Look for an option about mistaken beliefs."
            },
            {
              prompt: "What is Tremblay's attitude toward the current tipping system?",
              options: ["She has reservations about parts of it.", "She thinks it should be abolished immediately.", "She believes it works perfectly as it is.", "She feels it only benefits restaurant owners."],
              answer: 0,
              explanation: "She doesn't defend it 'entirely' and agrees tip prompts at coffee shops have gone too far, showing partial criticism. She does not want immediate abolition; she wants an industry-wide change, perhaps through legislation.",
              evidence: "Tremblay doesn't defend the current system entirely. She agrees that tip prompts at coffee shops have gone too far.",
              tip: "Words like 'entirely', 'completely' or 'partly' are key to mixed attitudes. Avoid extreme options when the speaker's view is balanced."
            },
            {
              prompt: "On which issue do Okafor and Tremblay mainly disagree?",
              options: ["Whether customers are frustrated by tipping", "Whether kitchen staff are underpaid", "Whether Canadian menu prices are too high", "Whether change can be made by individual restaurants"],
              answer: 3,
              explanation: "Okafor supports restaurants adopting a service-included model, while Tremblay says change must happen across the whole industry at once. Customer frustration is the main distractor: the presenter says both speakers agree on that.",
              evidence: "Where they differ is on how a change should happen, and whether individual businesses can manage it on their own.",
              tip: "Presenters often summarize agreement and disagreement at the end. Listen carefully to 'both agree' versus 'where they differ'."
            }
          ]
        }
      ]
    }
  ]
});
