/* Practice Test 1 — Listening (original content) */
CELPIP_DATA.meta("t1", { title: "Practice Test 1", difficulty: "Standard" });

CELPIP_DATA.add("t1", "listening", {
  parts: [
    {
      part: 1,
      title: "Listening to Problem Solving",
      sections: [
        {
          intro: "You will hear a conversation between a tenant and her building manager about a problem in her apartment.",
          script: [
            { speaker: "Woman", gender: "f", text: "Hi Doug, it's Priya from unit 408. Sorry to bother you on a Sunday, but my dishwasher's been leaking. There's water pooling in front of it, and it's starting to soak into the floor near the fridge." },
            { speaker: "Man", gender: "m", text: "Oh, that's not good. When did you first notice it?" },
            { speaker: "Woman", gender: "f", text: "Well, I ran it last night around ten, and this morning the floor was wet. I mopped it up, but I ran a rinse cycle just now to check, and it's leaking again. I've already turned off the water valve under the sink, like the welcome package said." },
            { speaker: "Man", gender: "m", text: "Good, that was the right call. Hmm, the thing is, our regular plumber, Gary, doesn't do weekends unless it's a burst pipe. Since the water's off, it can probably wait until tomorrow. Can you just hold off on using the dishwasher until then?" },
            { speaker: "Woman", gender: "f", text: "Sure, I can wash dishes by hand. But I'm a little worried about the floor. The laminate near the fridge is already lifting at the edges. And the unit below me, 308, has a new tenant. I'd hate for water to drip through their ceiling." },
            { speaker: "Man", gender: "m", text: "Right, fair enough. Tell you what. I'll come up myself in about twenty minutes with the wet vac and a couple of fans to dry things out. And I'll pop down to 308 and check their ceiling while I'm at it." },
            { speaker: "Woman", gender: "f", text: "That would be great, thanks. Will Gary be able to come tomorrow while I'm at work? I leave at seven-thirty and don't get back until after five." },
            { speaker: "Man", gender: "m", text: "That's no problem. As long as you sign the entry permission form, he can let himself in with the master key. And if the floor needs replacing, that's on the building, not you, since it's an appliance we supplied." },
            { speaker: "Woman", gender: "f", text: "Oh, that's a relief. Okay, I'll see you in twenty minutes." }
          ],
          questions: [
            {
              prompt: "Why did Priya run the dishwasher again this morning?",
              options: [
                "To finish washing the dishes from the night before",
                "To show the building manager where the water comes from",
                "To find out whether the leak was still happening",
                "To test whether turning off the valve had worked"
              ],
              answer: 2,
              explanation: "She ran a short rinse cycle specifically \"to check\" and found it was \"leaking again\", so her purpose was to confirm the leak. Option D is tempting because she mentions the valve, but she turned the valve off after the test, not to test it.",
              evidence: "I mopped it up, but I ran a rinse cycle just now to check, and it's leaking again.",
              tip: "For 'why' questions, listen for purpose signals such as \"to check\", \"so that\" or \"because\" right after the action is mentioned."
            },
            {
              prompt: "What will the building manager do next?",
              options: [
                "Bring equipment up to dry out Priya's floor",
                "Call Gary in for an emergency weekend repair",
                "Replace the damaged laminate near the fridge",
                "Shut off the water supply for the whole building"
              ],
              answer: 0,
              explanation: "Doug changes his mind after hearing about the floor and the unit below, and says he will come up with a wet vac and fans. Option B is wrong because he says Gary does not work weekends unless there is a burst pipe; the plumber is coming tomorrow.",
              evidence: "I'll come up myself in about twenty minutes with the wet vac and a couple of fans to dry things out.",
              tip: "Part 1 often asks what happens next. Focus on the final agreed plan, not on earlier suggestions a speaker later changes (\"Tell you what...\" often signals the new plan)."
            },
            {
              prompt: "What does Priya need to do so the plumber can fix the dishwasher while she is at work?",
              options: [
                "Leave a spare key with the building manager",
                "Take the morning off and wait for Gary",
                "Phone Gary before she leaves at seven-thirty",
                "Sign a form that allows him to enter her unit"
              ],
              answer: 3,
              explanation: "Doug says Gary can use the master key as long as Priya signs the entry permission form. Option A is tempting, but no spare key is needed because the building already has a master key.",
              evidence: "As long as you sign the entry permission form, he can let himself in with the master key.",
              tip: "Conditions are often introduced with \"as long as\", \"only if\" or \"provided that\". The requirement follows these words."
            }
          ]
        },
        {
          intro: "You will hear a conversation between two coworkers who are planning an event.",
          script: [
            { speaker: "Kevin", gender: "m", text: "Nadia, got a minute? I wanted to talk about Linda's retirement party. Her last day is Friday the twenty-eighth, so we're running out of time." },
            { speaker: "Nadia", gender: "f", text: "Yeah, I've been meaning to bring it up. I was thinking we could book the back room at Marcello's. They do a set menu for about thirty-five dollars a person." },
            { speaker: "Kevin", gender: "m", text: "Hmm, that's a bit steep. There are close to forty people on the list, and the company's only giving us five hundred dollars. People would have to chip in quite a lot on top of that." },
            { speaker: "Nadia", gender: "f", text: "True. What did you have in mind?" },
            { speaker: "Kevin", gender: "m", text: "Well, what about doing it here, in the boardroom, right after work? We could order platters from that deli on King Street and get a cake. That way, people from the warehouse can come too. A lot of them start at six in the morning, so a late dinner downtown really isn't going to work for them." },
            { speaker: "Nadia", gender: "f", text: "That's a good point. Linda's always been close with the warehouse crew. Honestly, she'd probably rather have everyone there than a fancy meal. But the boardroom's so corporate. It doesn't feel like a celebration." },
            { speaker: "Kevin", gender: "m", text: "We could decorate. Maybe put up photos from her thirty-one years here. I bet HR has some old pictures from the company picnics." },
            { speaker: "Nadia", gender: "f", text: "Oh, I love that. I'll ask Marjorie in HR this afternoon. And I can put together a card for people to sign. Should we get her a gift as well?" },
            { speaker: "Kevin", gender: "m", text: "Definitely. She keeps talking about the garden she wants to plant once she retires. Maybe a gift card for a garden centre?" },
            { speaker: "Nadia", gender: "f", text: "Perfect. Okay, I'll handle the photos and the card. Can you book the boardroom and sort out the food?" },
            { speaker: "Kevin", gender: "m", text: "Will do. I'll send out a calendar invite once the room is confirmed." }
          ],
          questions: [
            {
              prompt: "What is Kevin's first concern about holding the party at Marcello's?",
              options: [
                "The back room is too small for forty guests",
                "The total cost would go well beyond the company's contribution",
                "Warehouse staff would have trouble finding the restaurant",
                "The set menu does not offer enough choice"
              ],
              answer: 1,
              explanation: "Kevin calls the price \"a bit steep\" and compares about $35 x 40 people with the $500 the company is giving. Option C is tempting because he mentions the warehouse staff later, but their problem is the late dinner after an early start, not finding the restaurant, and it is not his first concern.",
              evidence: "Hmm, that's a bit steep. There are close to forty people on the list, and the company's only giving us five hundred dollars.",
              tip: "When a question says \"first\", note the order of reasons. Speakers often give several objections; match the one that comes first."
            },
            {
              prompt: "How does Nadia initially feel about using the boardroom?",
              options: [
                "Enthusiastic, because it is convenient for everyone",
                "Worried that the warehouse staff won't attend",
                "Doubtful that Linda would agree to it",
                "Concerned that it lacks a festive atmosphere"
              ],
              answer: 3,
              explanation: "Nadia agrees with Kevin's reasoning but objects that the room feels \"corporate\" and not like a celebration. Option A is partly true because she accepts his point about the warehouse crew, but the word \"But\" signals her reservation.",
              evidence: "But the boardroom's so corporate. It doesn't feel like a celebration.",
              tip: "Attitude often hides after \"but\" or \"though\". The speaker may agree first and then reveal the real feeling."
            },
            {
              prompt: "What will Kevin take care of?",
              options: [
                "Reserving the room and arranging the catering",
                "Getting old photographs from Human Resources",
                "Buying a gift card for Linda",
                "Collecting signatures on a card"
              ],
              answer: 0,
              explanation: "Nadia asks Kevin to book the boardroom and sort out the food, and he agrees. Option B is a task Nadia takes on herself (\"I'll handle the photos and the card\").",
              evidence: "Okay, I'll handle the photos and the card. Can you book the boardroom and sort out the food?",
              tip: "When tasks are divided at the end, write a quick note of who does what. Distractors usually assign the other person's task."
            }
          ]
        },
        {
          intro: "You will hear a conversation between a customer and a sales clerk at a clothing store.",
          script: [
            { speaker: "Man", gender: "m", text: "Hi there. I bought this jacket here about three weeks ago, and the zipper's already broken. See, the pull came right off, and now the teeth won't line up at the bottom." },
            { speaker: "Woman", gender: "f", text: "Oh, I'm sorry about that. Do you have your receipt?" },
            { speaker: "Man", gender: "m", text: "I've got it on my phone. It was the Northline parka, the navy one. I paid two hundred and eighty-nine dollars, plus tax." },
            { speaker: "Woman", gender: "f", text: "Okay, let me take a look. Hmm, yes, that's definitely a manufacturing defect. Now, our usual return window is thirty days, so you're still covered. I can give you a full refund, or I can exchange it for the same jacket." },
            { speaker: "Man", gender: "m", text: "Well, I actually like the jacket. It's really warm. I just don't want the same thing to happen again in January when it's minus thirty out there." },
            { speaker: "Woman", gender: "f", text: "That's fair. To be honest, we've had a few of these zippers come back this season. The company changed suppliers last year. What a lot of customers have done is switch to the Ridgeline model. It's very similar, but it has a heavier two-way zipper. It's three hundred and nineteen, though." },
            { speaker: "Man", gender: "m", text: "So I'd have to pay the thirty-dollar difference?" },
            { speaker: "Woman", gender: "f", text: "Normally, yes. But since this is a defect, I can ask my manager to waive it. She's on her lunch break until one, though. That's about fifteen minutes." },
            { speaker: "Man", gender: "m", text: "Hmm. I've got a parking meter running out front, but fifteen minutes is fine. I'll go add some time and try the Ridgeline on while I wait." },
            { speaker: "Woman", gender: "f", text: "Sounds good. I'll set one aside in your size. Large, right?" },
            { speaker: "Man", gender: "m", text: "Large, yeah. Thanks." }
          ],
          questions: [
            {
              prompt: "What does the clerk suggest about the Northline parka?",
              options: [
                "The customer probably damaged the zipper himself",
                "Its zipper can be repaired in the store",
                "Its zipper problem is not an isolated case",
                "It is only guaranteed for thirty days"
              ],
              answer: 2,
              explanation: "The clerk admits several of these zippers have been returned this season and links it to a new supplier, implying a common problem. Option D is tempting because she mentions thirty days, but that is the store's return window, not what she suggests about the jacket's quality.",
              evidence: "To be honest, we've had a few of these zippers come back this season.",
              tip: "Phrases like \"to be honest\" or \"between you and me\" often introduce an implied message. Ask yourself what the speaker is hinting at."
            },
            {
              prompt: "What will the customer most likely do next?",
              options: [
                "Pay the thirty-dollar price difference right away",
                "Step outside to put more money in the parking meter",
                "Ask for a full refund instead of an exchange",
                "Wait for the manager in the store's office"
              ],
              answer: 1,
              explanation: "He says he'll \"go add some time\" to his parking meter before trying on the Ridgeline. Option A is wrong because the clerk plans to ask the manager to waive the difference.",
              evidence: "I'll go add some time and try the Ridgeline on while I wait.",
              tip: "\"Add some time\" refers back to the parking meter mentioned just before. Track what pronouns and short phrases refer to."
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
          intro: "You will hear a conversation between two neighbours.",
          script: [
            { speaker: "Raj", gender: "m", text: "Morning, Helen! I see you're out early with the watering can again." },
            { speaker: "Helen", gender: "f", text: "Oh, hi Raj. Yes, I like to get it done before it gets hot. Say, I've been meaning to ask you something. Did you get the email from the Maple Street community garden?" },
            { speaker: "Raj", gender: "m", text: "The one about the plot lottery? Yeah, I saw it, but I haven't really looked at it yet. Why?" },
            { speaker: "Helen", gender: "f", text: "Well, I've had plot fourteen for six years now, but my knees just aren't what they used to be. All that kneeling and weeding. I'm thinking of giving it up. But I'd hate for it to go to someone who lets it get overgrown. Members can transfer a plot to a neighbour, so I wondered if you might want it." },
            { speaker: "Raj", gender: "m", text: "Wow, that's really kind of you. Hmm. I'd love to grow my own vegetables. Our balcony pots didn't do much last summer. The tomatoes got maybe a foot tall and then the squirrels got them. But honestly, I'm worried about the time. With the new baby, weekends are kind of a blur." },
            { speaker: "Helen", gender: "f", text: "I understand. But it's not as much work as people think once things are established. Maybe an hour, two or three times a week in the summer. And there's a watering schedule, so members cover for each other when someone's away." },
            { speaker: "Raj", gender: "m", text: "That does help. What does it cost?" },
            { speaker: "Helen", gender: "f", text: "Forty-five dollars for the season, plus you're expected to do four volunteer hours, things like turning the compost or helping at the spring cleanup." },
            { speaker: "Raj", gender: "m", text: "That's pretty reasonable. Actually, what if we shared it? You could keep the herbs and the strawberry patch, the raised beds you don't have to kneel for, and I'd take on the vegetable rows. Anjali could bring the baby down in the stroller, too. She'd like getting out of the apartment." },
            { speaker: "Helen", gender: "f", text: "Oh, now that's an idea. I wouldn't have to give it up completely. I'd have to check whether the committee allows shared plots, though. And the deadline for the transfer form is the end of the month." },
            { speaker: "Raj", gender: "m", text: "Why don't you ask them, and if it's allowed, I'll fill out the form this weekend? I'll even cover the fee this year, since I'll be doing most of the digging." },
            { speaker: "Helen", gender: "f", text: "Deal. I'll call Margaret, the coordinator, this afternoon." }
          ],
          questions: [
            {
              prompt: "Why is Helen thinking about giving up her garden plot?",
              options: [
                "The physical work has become hard for her",
                "She is planning to move out of the neighbourhood",
                "The fee for the plot has increased",
                "She has lost interest in growing vegetables"
              ],
              answer: 0,
              explanation: "Helen says her knees aren't what they used to be and mentions the kneeling and weeding. Option D is wrong: she still cares about the plot and does not want it to become overgrown.",
              evidence: "Well, I've had plot fourteen for six years now, but my knees just aren't what they used to be.",
              tip: "Real reasons are often expressed indirectly (\"my knees aren't what they used to be\" = physical difficulty). Choose the option that paraphrases the idea, not the one that repeats words."
            },
            {
              prompt: "What is Raj's main hesitation about taking the plot?",
              options: [
                "Squirrels might eat his vegetables again",
                "The cost of the plot for the season",
                "The required volunteer hours",
                "Whether he has enough free time"
              ],
              answer: 3,
              explanation: "Raj says \"honestly, I'm worried about the time\" because of the new baby. Option A is tempting since he mentions squirrels, but that was about his balcony pots last summer, not his worry about the plot.",
              evidence: "But honestly, I'm worried about the time. With the new baby, weekends are kind of a blur.",
              tip: "Words like \"honestly\" or \"the thing is\" often introduce a speaker's main concern. Earlier details can be distractors."
            },
            {
              prompt: "How does Helen try to reassure Raj?",
              options: [
                "She promises the committee will help with weeding",
                "She explains that members water each other's plots when needed",
                "She says the plants need attention only in spring",
                "She suggests that his wife could look after the plot"
              ],
              answer: 1,
              explanation: "Helen says the work is lighter than people think and mentions a watering schedule where members cover for one another. Option D is wrong because it is Raj, later, who mentions Anjali coming to the garden.",
              evidence: "And there's a watering schedule, so members cover for each other when someone's away.",
              tip: "When one speaker raises a worry, the other's next turn usually answers it. Listen closely right after a concern is expressed."
            },
            {
              prompt: "How does Helen react to Raj's suggestion to share the plot?",
              options: [
                "She refuses because shared plots break the rules",
                "She agrees but insists on paying the fee herself",
                "She likes the idea but needs to confirm it is permitted",
                "She hesitates because she wants to keep the vegetable rows"
              ],
              answer: 2,
              explanation: "Helen calls it \"an idea\" and is pleased she wouldn't have to give the plot up completely, but she needs to check with the committee. Option A is wrong because she doesn't know the rule yet; she only says she has to check.",
              evidence: "Oh, now that's an idea. I wouldn't have to give it up completely. I'd have to check whether the committee allows shared plots, though.",
              tip: "Separate a speaker's feeling (positive here) from any condition they add (\"though\", \"I'd have to check\"). The best answer often includes both."
            },
            {
              prompt: "What will Raj do if the committee approves the arrangement?",
              options: [
                "Complete the transfer form this weekend",
                "Ask Helen to pay half of the season fee",
                "Call Margaret to arrange a new plot",
                "Start his volunteer hours at the spring cleanup"
              ],
              answer: 0,
              explanation: "Raj says that if sharing is allowed, he'll fill out the form this weekend. Option C is wrong because Helen, not Raj, is going to call Margaret, and she is not asking for a new plot.",
              evidence: "Why don't you ask them, and if it's allowed, I'll fill out the form this weekend?",
              tip: "For conditional plans, listen for \"if\" + result. Make sure you match the action to the correct speaker."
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
          intro: "You will hear a conversation between a librarian and a man who has recently moved to Canada.",
          script: [
            { speaker: "Man", gender: "m", text: "Hello. I'm new to Canada. I came from Colombia two months ago. A friend told me I can borrow books here for free. Is that true?" },
            { speaker: "Woman", gender: "f", text: "It is, and welcome! Library cards are free for anyone who lives, works, or goes to school in the city. All I need is one piece of photo ID and something that shows your current address, like a lease, a utility bill, or a letter from the government." },
            { speaker: "Man", gender: "m", text: "I have my passport and my apartment lease. Is that enough?" },
            { speaker: "Woman", gender: "f", text: "That's perfect. Now, I should mention, we've just changed our system this month. We used to give out plastic cards, but now the card is digital. Once I register you, you'll get an email with a fourteen-digit card number and a link to download our app, called Shelf. You just show the barcode in the app when you check out books at the desk or at the self-checkout machines." },
            { speaker: "Man", gender: "m", text: "Oh, okay. But what if my phone battery is dead?" },
            { speaker: "Woman", gender: "f", text: "Good question. You can also just tell staff your card number, or we can print a paper card for you at no charge. A lot of people keep one in their wallet as a backup." },
            { speaker: "Man", gender: "m", text: "I think I will take the paper one too. And what about e-books? My English is still improving, so I like reading on my tablet. I can make the words bigger and look up words I don't know." },
            { speaker: "Woman", gender: "f", text: "That's a great way to practise. With the Shelf app you can borrow up to ten e-books at a time, and each loan lasts twenty-one days. When the loan ends, the book just disappears from your device, so there are never any late fees for e-books. Popular titles usually have a waiting list, though. You can place a hold, and the app will let you know when it's your turn." },
            { speaker: "Man", gender: "m", text: "And are there books in Spanish? Sometimes I want to read something easy, to relax." },
            { speaker: "Woman", gender: "f", text: "Absolutely. We have a world languages collection, both printed and digital. In the app, just tap the filter button and choose Spanish. Oh, and one more thing. If you're working on your English, we run a free conversation circle every Wednesday evening at six-thirty in Room B. No registration needed. Many newcomers find it really helpful for meeting people, too." },
            { speaker: "Man", gender: "m", text: "That sounds wonderful. My wife will want to come as well." },
            { speaker: "Woman", gender: "f", text: "She's more than welcome. She'll need her own card, though, so ask her to bring ID and proof of address when she comes in. All right, let me see your passport and lease, and we'll get you set up." }
          ],
          questions: [
            {
              prompt: "What has recently changed at the library?",
              options: [
                "Library cards now have a small fee",
                "Proof of address is no longer required",
                "Late fees now apply to e-books",
                "Library cards are now issued in digital form"
              ],
              answer: 3,
              explanation: "The librarian says the system changed this month: plastic cards have been replaced by a digital card in an app. Option C is the opposite of what she says later: there are never late fees for e-books.",
              evidence: "We used to give out plastic cards, but now the card is digital.",
              tip: "\"We used to... but now...\" is a classic signal of change. Note what comes after \"now\"."
            },
            {
              prompt: "Why does the man decide to get a paper card as well?",
              options: [
                "The app does not work at the self-checkout machines",
                "He wants a backup in case he cannot use his phone",
                "He does not have an email address",
                "Paper cards allow him to borrow more e-books"
              ],
              answer: 1,
              explanation: "He worries about his phone battery dying, and the librarian says many people keep a paper card as a backup. Option A is wrong: she says the app barcode works at the desk or the self-checkout machines.",
              evidence: "You can also just tell staff your card number, or we can print a paper card for you at no charge. A lot of people keep one in their wallet as a backup.",
              tip: "Connect a speaker's decision to the worry they raised just before it. The question \"what if my phone battery is dead?\" explains his choice."
            },
            {
              prompt: "Why does the man prefer reading e-books?",
              options: [
                "E-books are free but printed books are not",
                "He has little time to visit the library in person",
                "He can enlarge the text and look up unfamiliar words",
                "E-books never have a waiting list"
              ],
              answer: 2,
              explanation: "He says that on his tablet he can make the words bigger and look up words he doesn't know, which helps his English. Option D is wrong because the librarian says popular e-books usually have a waiting list.",
              evidence: "I can make the words bigger and look up words I don't know.",
              tip: "Eliminate options the other speaker contradicts later. Here, the waiting-list detail rules out option D."
            },
            {
              prompt: "What happens when an e-book loan period is over?",
              options: [
                "The book is automatically removed from the device",
                "A small late fee is charged to the account",
                "The loan is renewed for another twenty-one days",
                "The borrower must return it at the front desk"
              ],
              answer: 0,
              explanation: "The librarian explains the book simply disappears from the device, so there are no late fees. Option C is tempting because twenty-one days is mentioned, but that is the length of the loan, not a renewal.",
              evidence: "When the loan ends, the book just disappears from your device, so there are never any late fees for e-books.",
              tip: "Numbers in the script are often reused in distractors. Check what each number actually refers to."
            },
            {
              prompt: "Why does the librarian mention the conversation circle?",
              options: [
                "All new cardholders are required to attend it",
                "It replaces the need to borrow books in English",
                "It could help him with his English and social connections",
                "He must register for it before Wednesday"
              ],
              answer: 2,
              explanation: "She brings it up because he is working on his English and adds that newcomers find it helpful for meeting people. Option D is wrong because she says no registration is needed.",
              evidence: "If you're working on your English, we run a free conversation circle every Wednesday evening at six-thirty in Room B. No registration needed. Many newcomers find it really helpful for meeting people, too.",
              tip: "For 'why does the speaker mention...' questions, think about the purpose: how does the information connect to the listener's needs?"
            },
            {
              prompt: "What does the librarian say about the man's wife?",
              options: [
                "She can borrow items using her husband's card",
                "She needs to bring her own documents to get a card",
                "She must sign up separately for the conversation circle",
                "She can only borrow printed books at first"
              ],
              answer: 1,
              explanation: "The librarian says his wife will need her own card and should bring ID and proof of address. Option A is the opposite of this.",
              evidence: "She'll need her own card, though, so ask her to bring ID and proof of address when she comes in.",
              tip: "Final comments in Part 3 often contain a useful condition or requirement. Keep listening until the very end."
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
          intro: "You will hear a news item about public transit.",
          script: [
            { speaker: "Newscaster", gender: "f", text: "City council has voted to make public transit free on weekends for a six-month pilot period, starting the first Saturday in May. Under the plan, riders won't need to tap a fare card or pay cash on any city bus, streetcar or light rail train from Friday at seven p.m. until the end of service on Sunday night." },
            { speaker: "Newscaster", gender: "f", text: "The vote passed nine to four after more than three hours of debate on Tuesday. Mayor Diane Okafor, who championed the idea, said the goal is to get more people out of their cars and back into the downtown core, where many shops and restaurants are still struggling. 'If you can bring your family downtown on a Saturday without paying twenty dollars in fares and another twenty for parking, you're far more likely to come,' she said." },
            { speaker: "Newscaster", gender: "f", text: "The pilot is expected to cost about four point two million dollars in lost fare revenue. Roughly half of that will be covered by a provincial climate grant, with the rest coming from the city's parking reserve fund. Councillor Bruce Lindqvist, who voted against the plan, called it 'a nice gesture aimed at the wrong people.' He argued that weekday commuters, especially shift workers and students, are the ones who struggle most with fare costs, and that the money would be better spent on reduced monthly passes." },
            { speaker: "Newscaster", gender: "f", text: "Transit officials say they'll add extra buses on the busiest routes, but they've warned riders to expect crowding, especially on the first few weekends. The transit union has also raised concerns about driver safety and is asking for more security staff on board." },
            { speaker: "Newscaster", gender: "f", text: "The city will track ridership, downtown spending and traffic volumes throughout the pilot. Council will then decide in November whether to make the program permanent, modify it, or drop it altogether." }
          ],
          questions: [
            {
              prompt: "When does free service begin each weekend during the pilot?",
              options: [
                "Saturday morning at the start of service",
                "Friday evening at seven o'clock",
                "Friday morning at the start of service",
                "Sunday night at the end of service"
              ],
              answer: 1,
              explanation: "Fares are waived from Friday at 7 p.m. Option A is tempting because the pilot starts on \"the first Saturday in May\", but that is the start date of the whole program, not the weekly start time.",
              evidence: "from Friday at seven p.m. until the end of service on Sunday night.",
              tip: "Distinguish between two kinds of time: when a program starts overall and when something happens each week."
            },
            {
              prompt: "According to the mayor, what is the main purpose of the pilot?",
              options: [
                "To qualify the city for a provincial climate grant",
                "To reduce fare costs for shift workers and students",
                "To ease crowding on weekday buses",
                "To bring more visitors to downtown businesses"
              ],
              answer: 3,
              explanation: "The mayor says the goal is to get people back downtown where shops and restaurants are struggling. Option B is the councillor's opposing argument about who really needs help, not the mayor's goal.",
              evidence: "the goal is to get more people out of their cars and back into the downtown core, where many shops and restaurants are still struggling.",
              tip: "News items present several people's views. Check WHO the question asks about and match the view to that person."
            },
            {
              prompt: "How will the cost of the pilot be covered?",
              options: [
                "Through a provincial grant and a city parking fund",
                "Entirely by the provincial government",
                "By raising weekday transit fares",
                "By cutting service on less busy routes"
              ],
              answer: 0,
              explanation: "About half comes from a provincial climate grant and the rest from the city's parking reserve fund. Option B is wrong because the province pays only \"roughly half\".",
              evidence: "Roughly half of that will be covered by a provincial climate grant, with the rest coming from the city's parking reserve fund.",
              tip: "Watch for quantity words like \"roughly half\", \"most\" or \"the rest\". Options using \"entirely\" or \"only\" are often too strong."
            },
            {
              prompt: "What is Councillor Lindqvist's view of the plan?",
              options: [
                "He supports it but worries about driver safety",
                "He thinks a six-month pilot is too short",
                "He believes it fails to help the riders who need fare relief most",
                "He fears it will hurt downtown businesses"
              ],
              answer: 2,
              explanation: "He calls it \"a nice gesture aimed at the wrong people\" and says weekday commuters struggle most with fares. Option A mixes him up with the transit union, which raised the safety concern.",
              evidence: "He argued that weekday commuters, especially shift workers and students, are the ones who struggle most with fare costs, and that the money would be better spent on reduced monthly passes.",
              tip: "A quoted phrase like \"aimed at the wrong people\" sums up an attitude. Listen for the explanation that follows it."
            },
            {
              prompt: "What will happen in November?",
              options: [
                "Free service will be extended to weekdays",
                "The transit union will vote on new security measures",
                "The pilot program will officially begin",
                "Council will decide the future of the program"
              ],
              answer: 3,
              explanation: "Council will decide whether to make the program permanent, change it, or end it. Option C is wrong because the pilot begins in May.",
              evidence: "Council will then decide in November whether to make the program permanent, modify it, or drop it altogether.",
              tip: "The last sentence of a news item usually describes next steps. It is a frequent source of the final question."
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
          intro: "You will hear a discussion between three colleagues at work. Mei is the team leader.",
          script: [
            { speaker: "Mei", gender: "f", text: "Okay, so the reason I wanted the three of us to meet is that head office has said each team can apply to try a four-day work week starting in January. Same pay, but we'd work four ten-hour days instead of five eight-hour days. I need to send our answer to Gordon by Friday, so I'd like to hear what you both think." },
            { speaker: "Daniel", gender: "m", text: "Honestly? I'm all for it. I spend almost an hour and a half commuting every day. Cutting one day out means about seven fewer hours a week on the highway. And I could finally take my daughter to her Friday swimming lessons." },
            { speaker: "Sophie", gender: "f", text: "I get that, Daniel, and I'm not against it in principle. But ten-hour days are long. By four o'clock I'm already pretty fried. I'm worried the last two hours would just be us staring at our screens, not getting much done." },
            { speaker: "Daniel", gender: "m", text: "Sure, but there's research showing productivity often goes up. People waste less time when they know they've got a long weekend coming." },
            { speaker: "Sophie", gender: "f", text: "Maybe in some jobs. But we're a client support team. Our clients don't stop calling on Fridays." },
            { speaker: "Mei", gender: "f", text: "That's actually the biggest issue for me too. The proposal says we'd have to keep coverage five days a week. So we wouldn't all take Friday off. We'd stagger it. Some people would take Mondays, some Fridays." },
            { speaker: "Sophie", gender: "f", text: "Which means handovers. If I start a ticket on Thursday and I'm off Friday, someone else has to pick it up, and clients hate repeating their story. Our satisfaction scores are the best in the division right now. I'd hate to see them drop." },
            { speaker: "Daniel", gender: "m", text: "We could fix that with better notes in the system, though. We're already supposed to be writing them. Half the time we just don't." },
            { speaker: "Mei", gender: "f", text: "Hmm, that's fair. We do have a documentation problem, and that's on me as much as anyone." },
            { speaker: "Sophie", gender: "f", text: "And what about people with kids in daycare? Mine closes at six. If I'm working until six-thirty, that's a real problem. A ten-hour day doesn't work for everyone." },
            { speaker: "Daniel", gender: "m", text: "Okay, I didn't think about that. Could people choose? Like, those who want the four-day schedule take it, and others stay on five days?" },
            { speaker: "Mei", gender: "f", text: "Actually, the policy does allow that. It's opt-in at the individual level, as long as the team keeps coverage. So Sophie, you could keep your current hours." },
            { speaker: "Sophie", gender: "f", text: "Then I'm a lot less worried. As long as nobody's pushed into it. But I still think we should try it for a limited time first and measure the satisfaction scores before we commit." },
            { speaker: "Mei", gender: "f", text: "I like that. Here's what I'm thinking. We apply for a three-month trial, voluntary for each person. Daniel, could you draft a shared handover template so tickets don't fall through the cracks? And Sophie, would you track the satisfaction scores each week so we can compare them to last quarter?" },
            { speaker: "Daniel", gender: "m", text: "Happy to. I'll have something by Wednesday." },
            { speaker: "Sophie", gender: "f", text: "Sure, I can do that. If the numbers hold up, I might even try it myself in the spring." },
            { speaker: "Mei", gender: "f", text: "Great. I'll let Gordon know we're in, with conditions." }
          ],
          questions: [
            {
              prompt: "Why did Mei call the meeting?",
              options: [
                "To gather her colleagues' opinions before replying to head office",
                "To announce that the team will switch to a four-day week",
                "To discuss a recent drop in client satisfaction",
                "To create a schedule for Friday coverage"
              ],
              answer: 0,
              explanation: "Mei explains that teams can apply, she must answer Gordon by Friday, and she wants to hear their views. Option B is wrong because no decision has been made yet; applying is optional.",
              evidence: "I need to send our answer to Gordon by Friday, so I'd like to hear what you both think.",
              tip: "The purpose of a meeting is usually stated in the opening lines. Listen for \"the reason I wanted...\" or \"I'd like to...\"."
            },
            {
              prompt: "Which reason does Daniel give for supporting the change?",
              options: [
                "He would prefer to work longer hours each day",
                "Clients have asked for longer service hours",
                "He would spend less time travelling to work",
                "He could avoid handling calls on Fridays"
              ],
              answer: 2,
              explanation: "Daniel says cutting a day would mean about seven fewer hours a week on the highway. Option D is tempting because he mentions Fridays, but that is about his daughter's swimming lessons, not avoiding client calls.",
              evidence: "Cutting one day out means about seven fewer hours a week on the highway.",
              tip: "Paraphrase is key: \"fewer hours on the highway\" = less commuting time. Expect the correct option to use different words."
            },
            {
              prompt: "What is Sophie's first concern about ten-hour days?",
              options: [
                "Employees would be paid less",
                "People would be less productive near the end of the day",
                "Clients would not notice any difference",
                "Mei would have to supervise more closely"
              ],
              answer: 1,
              explanation: "Sophie says she is tired by four o'clock and worries the last two hours would be unproductive. Option A is wrong because Mei said pay would stay the same.",
              evidence: "I'm worried the last two hours would just be us staring at our screens, not getting much done.",
              tip: "\"I'm worried\" or \"my concern is\" directly introduces a speaker's objection. Match its meaning, not its exact words."
            },
            {
              prompt: "Why is Sophie concerned about staggering days off?",
              options: [
                "She would have to work every Friday",
                "Gordon would be unlikely to approve it",
                "The team could no longer have long weekends",
                "Clients might get worse service when work is passed between staff"
              ],
              answer: 3,
              explanation: "Sophie points out that handovers force clients to repeat their story and could lower the team's high satisfaction scores. Option C is wrong; staggering still gives each person a three-day weekend, just on different days.",
              evidence: "If I start a ticket on Thursday and I'm off Friday, someone else has to pick it up, and clients hate repeating their story.",
              tip: "Follow cause and effect: staggered days lead to handovers, which lead to unhappy clients. The answer is often the end of the chain."
            },
            {
              prompt: "What does Mei's response to Daniel's comment about notes show?",
              options: [
                "She thinks his idea is unrealistic",
                "She blames Daniel for the team's poor records",
                "She admits a team weakness and accepts part of the responsibility",
                "She believes detailed notes are unnecessary"
              ],
              answer: 2,
              explanation: "Mei agrees (\"that's fair\"), admits there is a documentation problem, and says it is \"on me as much as anyone\". Option B is wrong because she takes responsibility herself rather than blaming him.",
              evidence: "Hmm, that's fair. We do have a documentation problem, and that's on me as much as anyone.",
              tip: "Idioms such as \"that's on me\" reveal attitude. Ask what the expression means for the speaker's feelings."
            },
            {
              prompt: "What information makes Sophie feel less worried?",
              options: [
                "Each person can choose whether to take part",
                "Her daycare has extended its hours",
                "Satisfaction scores will be checked every week",
                "The team will hire extra support staff"
              ],
              answer: 0,
              explanation: "After Mei explains that the schedule is opt-in for each person, Sophie says she's a lot less worried. Option C is tempting, but tracking scores comes later and is Sophie's own suggestion, not the information that relieved her.",
              evidence: "Actually, the policy does allow that. It's opt-in at the individual level, as long as the team keeps coverage.",
              tip: "When a speaker's attitude changes, look at the turn just before the change for the cause."
            },
            {
              prompt: "What has Daniel agreed to do by Wednesday?",
              options: [
                "Track the team's satisfaction scores",
                "Prepare a template for passing tickets between colleagues",
                "Send the team's application to Gordon",
                "Rearrange his daughter's swimming schedule"
              ],
              answer: 1,
              explanation: "Mei asks Daniel to draft a shared handover template and he says he'll have it by Wednesday. Option A is Sophie's task.",
              evidence: "Daniel, could you draft a shared handover template so tickets don't fall through the cracks?",
              tip: "In three-person discussions, keep a mental list of names and tasks. Distractors usually swap them."
            },
            {
              prompt: "What can be inferred about Sophie at the end of the discussion?",
              options: [
                "She will never work a four-day week",
                "She will start the new schedule in January",
                "She still opposes the trial",
                "She may try the schedule if the trial goes well"
              ],
              answer: 3,
              explanation: "Sophie says that if the numbers hold up she might try it herself in the spring. Option C is wrong because she agrees to help with the trial by tracking the scores.",
              evidence: "If the numbers hold up, I might even try it myself in the spring.",
              tip: "Inference questions test hedged language such as \"might\", \"if\" and \"even\". Choose the option with the same level of certainty."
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
          intro: "You will hear a radio report about whether cellphones should be banned in school classrooms.",
          script: [
            { speaker: "Presenter", gender: "m", text: "Should cellphones be banned from classrooms? It's a question many provinces have been wrestling with, and several have already introduced some form of restriction. This week, we spoke to two people who've thought a lot about the issue, and they see it quite differently." },
            { speaker: "Presenter", gender: "m", text: "Dr. Ellen Brooks is a child psychologist in Halifax who has studied attention in teenagers for nearly twenty years. She supports a full ban during class time, and she doesn't think it goes far enough. In her view, the problem isn't just that students text in class. It's that the phone is always pulling at their attention, even when it's face down on the desk. She points to studies showing that students perform worse on tests when their phone is simply within reach, compared with when it's in another room. Dr. Brooks also argues that a clear rule actually takes pressure off teenagers. When no one has their phone, no one feels left out of the group chat, and students start talking to each other again at lunch. She'd like to see schools collect phones at the start of the day, not just during lessons." },
            { speaker: "Presenter", gender: "m", text: "Marcus Tremblay sees things differently. He teaches grade ten science in Winnipeg and has also helped design his school board's digital learning program. Tremblay agrees that phones can be a distraction, but he calls a blanket ban 'a simple answer to a complicated problem.' His main concern is that it treats every student the same. Some students rely on their phones for things like translation apps, or to manage medical conditions such as diabetes. Others, especially in lower-income families, may not have a laptop at home, so the phone is their main learning tool. Tremblay also worries that bans just push the problem out of sight. Students will still be on their phones at recess and at home, he says, but they won't have learned how to manage them. He'd rather see teachers set clear expectations, with phones put away by default, but brought out when they're useful for a lesson, like recording an experiment or looking up data." },
            { speaker: "Presenter", gender: "m", text: "Interestingly, both experts agree on one point: whatever rule a school chooses, it has to be enforced consistently. Dr. Brooks says a ban that's applied in one classroom and ignored in the next is worse than no rule at all. And Tremblay admits that his approach only works if teachers have the time and training to manage it, which, he says, many don't have right now." }
          ],
          questions: [
            {
              prompt: "What is Dr. Brooks's main argument about phones in class?",
              options: [
                "Students mainly use their phones to send texts",
                "Phones should be allowed only at lunchtime",
                "A nearby phone reduces focus even when it is not being used",
                "Teachers need more training to manage phones"
              ],
              answer: 2,
              explanation: "She says the problem isn't just texting; the phone pulls at attention even face down, and test results drop when a phone is within reach. Option A is what she says the problem is NOT limited to.",
              evidence: "It's that the phone is always pulling at their attention, even when it's face down on the desk.",
              tip: "\"The problem isn't just X. It's Y\" means the speaker's main point is Y. Don't choose the option that repeats X."
            },
            {
              prompt: "According to Dr. Brooks, how does a clear phone rule help teenagers socially?",
              options: [
                "It reduces feelings of exclusion and encourages face-to-face conversation",
                "It allows parents to monitor their children more easily",
                "It gives students more time to finish homework at school",
                "It improves relationships between students and teachers"
              ],
              answer: 0,
              explanation: "Brooks says that when nobody has a phone, nobody feels left out of the group chat and students talk to each other at lunch. Option D is not mentioned; she talks about relationships among students, not with teachers.",
              evidence: "When no one has their phone, no one feels left out of the group chat, and students start talking to each other again at lunch.",
              tip: "\"Takes pressure off\" is a signal that a benefit is coming. Listen to the example that follows to identify it."
            },
            {
              prompt: "What would Dr. Brooks most likely think of a ban that applies only during lessons?",
              options: [
                "It is the ideal solution for schools",
                "It is unnecessary for most students",
                "It is worse than having no rule at all",
                "It is a step forward but does not go far enough"
              ],
              answer: 3,
              explanation: "She supports a class-time ban but says it doesn't go far enough and wants phones collected for the whole day. Option C is tempting because she uses those words, but she says that about a ban enforced inconsistently, not about a lessons-only ban.",
              evidence: "She'd like to see schools collect phones at the start of the day, not just during lessons.",
              tip: "Beware of options that copy a speaker's exact words from a different context. Check what the phrase was originally describing."
            },
            {
              prompt: "Why does Mr. Tremblay call a ban \"a simple answer to a complicated problem\"?",
              options: [
                "He doesn't believe phones are a distraction",
                "He thinks it ignores students' different needs and situations",
                "He believes a ban would be too expensive to enforce",
                "He wants students to use phones in every lesson"
              ],
              answer: 1,
              explanation: "His main concern is that a ban treats every student the same, though some need phones for translation, medical reasons or as their main learning tool. Option A is wrong: he agrees phones can be a distraction.",
              evidence: "His main concern is that it treats every student the same.",
              tip: "\"His main concern is...\" directly answers why a speaker objects. Use it to confirm your choice."
            },
            {
              prompt: "What approach does Mr. Tremblay prefer?",
              options: [
                "Phones are put away by default but used when they help a lesson",
                "Phones are collected at the start of each school day",
                "Students use school laptops instead of phones",
                "Phones are allowed only during recess"
              ],
              answer: 0,
              explanation: "Tremblay wants clear expectations, phones away by default, and brought out for useful tasks like recording experiments. Option B is Dr. Brooks's preferred approach.",
              evidence: "He'd rather see teachers set clear expectations, with phones put away by default, but brought out when they're useful for a lesson, like recording an experiment or looking up data.",
              tip: "In viewpoint questions, the two experts' solutions often appear as each other's distractors. Link each solution to its speaker."
            },
            {
              prompt: "What weakness does Mr. Tremblay admit about his own approach?",
              options: [
                "It might increase phone use at home",
                "It costs more than a full ban",
                "It depends on teachers having enough time and training",
                "It doesn't help students with medical conditions"
              ],
              answer: 2,
              explanation: "Tremblay admits his approach only works if teachers have the time and training, which many lack. Option A is tempting, but he says students use phones at home under a ban, as a criticism of bans, not of his own idea.",
              evidence: "And Tremblay admits that his approach only works if teachers have the time and training to manage it, which, he says, many don't have right now.",
              tip: "Words like \"admits\" or \"concedes\" introduce a speaker's acknowledgement of a weakness in their own position."
            }
          ]
        }
      ]
    }
  ]
});
