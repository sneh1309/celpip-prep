/* Practice Test 4 — Reading. Original content. */
CELPIP_DATA.meta("t4", { title: "Practice Test 4", difficulty: "Standard" });
CELPIP_DATA.add("t4", "reading", {
  "parts": [
    {
      "part": 1,
      "title": "Reading Correspondence",
      "timeMin": 11,
      "passage": {
        "title": "Email from Hannah",
        "text": "Hi Joel,\n\nIt feels like forever since our residence days in Kingston! I finally have a reason to write that isn't just a birthday message, so here goes.\n\nYou know I moved to Quebec City last year for the hospital job. Well, this winter I signed up to volunteer at the Carnaval, and somehow I've ended up as a team leader for the snow sculpture area. I'm in charge of eight volunteers who welcome visitors, hand out maps and keep people from climbing on the sculptures, which, apparently, happens more than you'd think.\n\nHere's the thing: two of my volunteers have just dropped out, and the festival starts on February 6. The organizers say I can recruit replacements myself as long as they complete the online safety training by January 25. I immediately thought of you. You still speak French, you love the cold far more than any sane person should, and you mentioned in the summer that you wanted a break from work.\n\nThe shifts are four hours long, and volunteers must do at least five shifts over the two weekends. In return, you'd get a festival pass, meals on shift and a very warm jacket that you get to keep. I can't offer you a hotel, but my spare room is yours if you don't mind sharing it with my sewing machine.\n\nI know it's short notice, and I understand completely if you can't get the time off. Could you let me know by Friday either way? If you're in, I'll send you the training link right away.\n\nHope to see you soon,\nHannah"
      },
      "questions": [
        { "prompt": "How do Hannah and Joel know each other?", "options": ["They worked together at a hospital.", "They lived in the same student residence.", "They met at a winter festival.", "They grew up together in Quebec City."], "answer": 1,
          "explanation": "Hannah remembers \"our residence days in Kingston\", so they lived in the same residence as students. The hospital is Hannah's current job, not where they met.",
          "evidence": "It feels like forever since our residence days in Kingston!",
          "tip": "Relationship questions are usually answered in the first lines. Look for shared past experiences (school, work, family)." },
        { "prompt": "What is Hannah's role at the festival?", "options": ["She carves snow sculptures.", "She trains new volunteers online.", "She organizes the whole Carnaval.", "She supervises a group of volunteers."], "answer": 3,
          "explanation": "She is a team leader \"in charge of eight volunteers\". She works in the sculpture AREA but doesn't make the sculptures, and the training is done by the organizers.",
          "evidence": "I'm in charge of eight volunteers who welcome visitors, hand out maps and keep people from climbing on the sculptures",
          "tip": "\"In charge of\" = supervises. Match the paraphrase, not the topic word (sculpture)." },
        { "prompt": "Why does Hannah need new volunteers?", "options": ["Some people on her team have quit.", "The festival has grown larger this year.", "Visitors keep damaging the sculptures.", "The organizers asked her to find more people."], "answer": 0,
          "explanation": "\"Two of my volunteers have just dropped out\": dropped out = quit. The organizers only ALLOW her to recruit; they didn't ask her to.",
          "evidence": "two of my volunteers have just dropped out",
          "tip": "Phrasal verbs are common paraphrase targets: drop out = quit, take over = replace, turn down = refuse." },
        { "prompt": "What must replacement volunteers do before January 25?", "options": ["arrive in Quebec City", "work their first shift", "complete a training course", "contact the organizers"], "answer": 2,
          "explanation": "Replacements must \"complete the online safety training by January 25\". February 6 is when the festival starts, so no shifts happen before the 25th.",
          "evidence": "as long as they complete the online safety training by January 25",
          "tip": "When a question gives a date, find that exact date in the text and read the condition attached to it." },
        { "prompt": "Why does Hannah think Joel would be a good volunteer?", "options": ["He has volunteered at festivals before.", "He speaks French and enjoys cold weather.", "He lives close to Quebec City.", "He has experience as a team leader."], "answer": 1,
          "explanation": "She lists his reasons: he still speaks French and loves the cold. Nothing suggests he has festival or leadership experience.",
          "evidence": "You still speak French, you love the cold far more than any sane person should",
          "tip": "When the writer gives a list of reasons, the right option usually combines two of them." },
        { "prompt": "What does Hannah offer Joel?", "options": ["a place to stay in her home", "a hotel room near the festival", "payment for each shift", "her sewing machine"], "answer": 0,
          "explanation": "\"My spare room is yours\" = a place to stay at her home. She says directly she can't offer a hotel, and the sewing machine is only a joke about sharing the room.",
          "evidence": "my spare room is yours if you don't mind sharing it with my sewing machine",
          "tip": "Watch for options built from words the writer says she CAN'T offer (\"I can't offer you a hotel\")." }
      ],
      "cloze": {
        "intro": "Here is a response to the message. Complete the response by choosing the best option to fill in each blank.",
        "text": "Hi Hannah,\n\nWhat a great surprise! I'd love to help, and you're right that I could really use a break. I spoke to my manager this morning, and she has agreed to let me {{1}} the second week of February.\n\nI'll have to miss the first weekend because of my nephew's wedding. Since volunteers must do at least {{2}} shifts, I'm happy to work extra hours on the second weekend if that's allowed.\n\nPlease send me the training link as soon as you can. I want to finish it well before the {{3}} deadline.\n\nAnd thank you for the spare room. Sharing with a {{4}} is no problem at all!\n\nFinally, I hope that jacket is as warm as you say, even though I've always {{5}} the cold, as you know.\n\nSee you soon,\nJoel",
        "questions": [
          { "prompt": "Blank 1", "options": ["work from home during", "switch shifts in", "finish early in", "take time off for"], "answer": 3,
            "explanation": "Hannah worried he couldn't \"get the time off\"; his manager agreeing means he can take time off. The other options don't let him travel to Quebec City.",
            "evidence": "I understand completely if you can't get the time off.",
            "tip": "The reply answers the worries in the original letter. Find the worry, then choose the option that solves it." },
          { "prompt": "Blank 2", "options": ["two", "four", "eight", "five"], "answer": 3,
            "explanation": "Volunteers must do \"at least five shifts\". Four is the shift LENGTH in hours and eight is the size of Hannah's team, both number traps.",
            "evidence": "volunteers must do at least five shifts over the two weekends",
            "tip": "Several numbers appear close together. Match the number to its noun: shifts, hours, volunteers." },
          { "prompt": "Blank 3", "options": ["January 25", "February 6", "Friday", "summer"], "answer": 0,
            "explanation": "The training deadline is January 25. February 6 is the festival start and Friday is the deadline for Joel's answer.",
            "evidence": "as long as they complete the online safety training by January 25",
            "tip": "Link each date to its event: training, festival, reply." },
          { "prompt": "Blank 4", "options": ["roommate", "sewing machine", "cat", "snow sculpture"], "answer": 1,
            "explanation": "Hannah joked that he'd share the spare room with her sewing machine.",
            "evidence": "my spare room is yours if you don't mind sharing it with my sewing machine",
            "tip": "Replies often repeat the writer's joke or detail. Check the paragraph about the same topic." },
          { "prompt": "Blank 5", "options": ["hated", "avoided", "feared", "loved"], "answer": 3,
            "explanation": "Hannah says Joel loves the cold. \"Even though\" sets up the contrast: he hopes the jacket is warm even though he loves the cold.",
            "evidence": "you love the cold far more than any sane person should",
            "tip": "Connectors like \"even though\", \"but\" and \"so\" tell you whether the blank agrees with or contrasts the rest of the sentence." }
        ]
      }
    },
    {
      "part": 2,
      "title": "Reading to Apply a Diagram",
      "timeMin": 9,
      "diagram": {
        "title": "Northway Rentals — Moving Vehicle Options",
        "columns": ["Vehicle", "Best for", "Daily rate", "Per km", "Seats", "Notes"],
        "rows": [
          ["Cargo Van", "Studio apartment", "$59", "$0.39", "2", "Fits in underground parking (2.1 m high)"],
          ["12-ft Truck", "1-bedroom apartment", "$79", "$0.49", "3", "Loading ramp included"],
          ["16-ft Truck", "2-bedroom home", "$99", "$0.59", "3", "Loading ramp included; furniture pads $10"],
          ["20-ft Truck", "3-bedroom home", "$129", "$0.69", "3", "Hand truck included; 2 days' notice required"],
          ["26-ft Truck", "4+ bedroom home", "$159", "$0.79", "3", "Hand truck and pads included; weekdays only"],
          ["Pickup Truck", "Single large items", "$49", "$0.35", "5", "Not available for one-way rentals"]
        ],
        "notes": [
          "* Weekend rates (Fri–Sun) are $20 higher per day for all trucks. Van and pickup rates do not change.",
          "Damage protection: $25 per day (required for drivers under 25).",
          "Return the vehicle with a full tank or pay $3.50 per litre."
        ]
      },
      "cloze": {
        "intro": "Read the following email message about the diagram. Complete the email by filling in the blanks.",
        "text": "Hi Amira,\n\nThanks again for offering to help with my move on Saturday. I've looked at the rental options, and here's the plan. Since my new place is a two-bedroom apartment and I don't own much heavy furniture, the {{1}} should be big enough. I'd have preferred the biggest truck so we could do everything in one trip, but that one isn't available on Saturdays.\n\nThe truck comes with a loading ramp, but I'll pay a little extra for {{2}} so Mom's old dresser doesn't get scratched. Because we're moving on a Saturday, the daily rate will be {{3}}, and since I'm only 23, I'll also have to pay for {{4}}.\n\nMy brother wanted to rent a pickup the same day to take his old sofa to his new place in Ottawa, but pickups can't be used for {{5}}, so he'll have to find another way.\n\nI'll fill up the tank and return the truck Saturday night. Pizza is on me!\n\nLeo",
        "questions": [
          { "prompt": "Blank 1", "options": ["16-ft truck", "20-ft truck", "cargo van", "26-ft truck"], "answer": 0,
            "explanation": "A two-bedroom home matches the 16-ft truck in the \"Best for\" column. The 20-ft is for three bedrooms, and the 26-ft is the biggest truck that he says isn't available on Saturdays.",
            "evidence": "2-bedroom home",
            "tip": "Use the column the email talks about (size of home) to find the row." },
          { "prompt": "Blank 2", "options": ["damage protection", "a hand truck", "furniture pads", "a full tank"], "answer": 2,
            "explanation": "To stop scratches he pays extra for furniture pads ($10) on the 16-ft truck. Damage protection is something he must pay for anyway (blank 4).",
            "evidence": "Loading ramp included; furniture pads $10",
            "tip": "Read the purpose in the email (\"so the dresser doesn't get scratched\") and find the item in the Notes column that does that." },
          { "prompt": "Blank 3", "options": ["$99", "$119", "$79", "$129"], "answer": 1,
            "explanation": "The 16-ft truck is $99, and weekend rates are $20 higher for trucks: $119. $99 is the weekday price, a common trap.",
            "evidence": "* Weekend rates (Fri–Sun) are $20 higher per day for all trucks. Van and pickup rates do not change.",
            "tip": "An asterisk (*) means a footnote changes the number. Always check the notes before choosing a price." },
          { "prompt": "Blank 4", "options": ["a second driver", "furniture pads", "weekend rates", "damage protection"], "answer": 3,
            "explanation": "Damage protection is \"required for drivers under 25\", and Leo is 23.",
            "evidence": "Damage protection: $25 per day (required for drivers under 25).",
            "tip": "Personal details in the email (age, day, distance) usually connect to a rule in the notes." },
          { "prompt": "Blank 5", "options": ["weekend moves", "large items", "one-way rentals", "long distances"], "answer": 2,
            "explanation": "His brother is taking the sofa to a new place in Ottawa (not returning), which is a one-way rental, and pickups are \"Not available for one-way rentals\". Pickups are actually BEST for single large items.",
            "evidence": "Not available for one-way rentals",
            "tip": "The trap option often uses words from the same row (\"Single large items\"). Read the Notes cell." }
        ]
      },
      "questions": [
        { "prompt": "Why can't Leo rent the biggest truck?", "options": ["It costs too much per kilometre.", "It is only available on weekdays.", "It needs two days' notice.", "It doesn't include a loading ramp."], "answer": 1,
          "explanation": "The 26-ft truck is \"weekdays only\", and Leo is moving on Saturday. Two days' notice applies to the 20-ft truck.",
          "evidence": "Hand truck and pads included; weekdays only",
          "tip": "Combine the email (Saturday) with the diagram's conditions for that row." },
        { "prompt": "What will Leo do to avoid an extra fuel charge?", "options": ["fill the gas tank before returning the truck", "return the truck on Sunday", "drive fewer than 100 km", "rent the cargo van instead"], "answer": 0,
          "explanation": "The note charges $3.50 per litre unless the vehicle comes back full, and Leo says he'll fill up the tank.",
          "evidence": "Return the vehicle with a full tank or pay $3.50 per litre.",
          "tip": "Questions 6–8 often need one sentence from the email PLUS one note from the diagram." },
        { "prompt": "If Leo moved on a Wednesday instead, how much less would the daily rate be?", "options": ["$10", "$15", "$25", "$20"], "answer": 3,
          "explanation": "Weekend rates for trucks are $20 higher, so a weekday saves $20. $25 is the damage protection fee.",
          "evidence": "* Weekend rates (Fri–Sun) are $20 higher per day for all trucks. Van and pickup rates do not change.",
          "tip": "\"What if\" questions test a rule. Find the rule and apply it to the new situation." }
      ]
    },
    {
      "part": 3,
      "title": "Reading for Information",
      "timeMin": 10,
      "passage": {
        "title": "Roads Made of Ice",
        "paragraphs": {
          "A": "Every winter, when temperatures in Canada's North fall low enough, a temporary network of roads appears across frozen lakes and muskeg. The best known, the Tibbitt to Contwoyto Winter Road in the Northwest Territories, stretches about 400 kilometres, and more than 80 percent of its length crosses frozen lakes. For a few weeks each year, it allows trucks to deliver fuel, building materials and heavy equipment to remote mines that would otherwise depend entirely on expensive air transport. Some communities rely on similar roads for groceries and other supplies, which cost far less to bring in by truck.",
          "B": "Building an ice road is a careful process. Crews begin by flooding the surface with lake water pumped from holes drilled through the ice, letting each thin layer freeze before adding the next. This thickens the ice much faster than nature alone would. Before heavy trucks are allowed on the road, engineers use ground-penetrating radar to measure the thickness of the ice along the entire route. A fully loaded truck may need ice that is more than a metre thick.",
          "C": "Driving on an ice road follows strict rules. Speed limits are often as low as 25 kilometres per hour, because a heavy truck moving too quickly pushes a wave of water under the ice that can crack it from below. Drivers must also keep a set distance between vehicles so that their combined weight does not stress one section of ice. Most drivers are paid by the trip, and a single round trip can take more than two days.",
          "D": "The future of ice roads is uncertain. Warmer winters have shortened the season in several regions, and in some recent years roads have opened weeks late or closed early, leaving supplies stranded. Several territories are now studying all-season gravel roads to replace the most important routes. These are far more expensive to build, but supporters argue that they would lower the cost of living in isolated communities all year round."
        }
      },
      "questions": [
        { "prompt": "Workers speed up the natural freezing process.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 1,
          "explanation": "Paragraph B: flooding the surface layer by layer \"thickens the ice much faster than nature alone would\".",
          "evidence": "This thickens the ice much faster than nature alone would.",
          "tip": "\"Speed up the natural process\" = \"faster than nature alone\". Match the idea." },
        { "prompt": "Higher temperatures have interfered with the delivery of goods.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 3,
          "explanation": "Paragraph D: warmer winters made roads open late or close early, \"leaving supplies stranded\".",
          "evidence": "Warmer winters have shortened the season in several regions, and in some recent years roads have opened weeks late or closed early, leaving supplies stranded.",
          "tip": "Higher temperatures = warmer winters. Interfered with delivery = supplies stranded." },
        { "prompt": "Most of one road's route goes over water.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 0,
          "explanation": "Paragraph A: \"more than 80 percent of its length crosses frozen lakes\". Most = more than 80 percent.",
          "evidence": "more than 80 percent of its length crosses frozen lakes",
          "tip": "Percentages are often paraphrased as \"most\", \"a majority\" or \"nearly all\"." },
        { "prompt": "Ice road drivers earn more than other truck drivers.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 4,
          "explanation": "Paragraph C says drivers are paid by the trip, but nothing compares their pay with other drivers'. A comparison that isn't in the text = E.",
          "evidence": "Most drivers are paid by the trip, and a single round trip can take more than two days.",
          "tip": "E is correct when the paragraph mentions the TOPIC (pay) but not the specific FACT (earning more)." },
        { "prompt": "Driving too fast can damage the ice.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 2,
          "explanation": "Paragraph C: a fast truck \"pushes a wave of water under the ice that can crack it from below\".",
          "evidence": "a heavy truck moving too quickly pushes a wave of water under the ice that can crack it from below",
          "tip": "Cause and effect statements match sentences with \"because\" or \"so that\"." },
        { "prompt": "A more permanent type of road is being considered.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 3,
          "explanation": "Paragraph D: territories are \"studying all-season gravel roads\". All-season = permanent; studying = considering.",
          "evidence": "Several territories are now studying all-season gravel roads to replace the most important routes.",
          "tip": "Two different paragraphs can be the answer to several statements. D is used three times here." },
        { "prompt": "The roads make it cheaper to transport some supplies than by plane.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 0,
          "explanation": "Paragraph A: without the road, mines would depend on \"expensive air transport\", and supplies \"cost far less to bring in by truck\". Paragraph D talks about cost of living, but for future gravel roads.",
          "evidence": "would otherwise depend entirely on expensive air transport",
          "tip": "When two paragraphs mention cost, check WHICH road and WHAT comparison each one makes." },
        { "prompt": "Most ice roads are built by mining companies.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 4,
          "explanation": "Mines appear in Paragraph A as users of the road, and Paragraph B mentions \"crews\", but no paragraph says who builds most ice roads.",
          "evidence": "it allows trucks to deliver fuel, building materials and heavy equipment to remote mines",
          "tip": "A word from the statement (mines) appearing in a paragraph is not enough. The full claim must be there." },
        { "prompt": "The ice is checked with special equipment before trucks may use it.", "options": ["A", "B", "C", "D", "E — Not given in any of the paragraphs"], "answer": 1,
          "explanation": "Paragraph B: engineers use \"ground-penetrating radar to measure the thickness\" before trucks are allowed.",
          "evidence": "engineers use ground-penetrating radar to measure the thickness of the ice along the entire route",
          "tip": "Special equipment = radar. Before trucks may use it = before heavy trucks are allowed." }
      ]
    },
    {
      "part": 4,
      "title": "Reading for Viewpoints",
      "timeMin": 13,
      "passage": {
        "title": "Should Dogs Come to the Office?",
        "text": "When Northpoint Analytics moved into its new Calgary office last spring, the company added something unusual to the floor plan: water bowls. Employees at the software firm are now allowed to bring their dogs to work three days a week, and on a typical Wednesday, about a dozen dogs can be found sleeping under desks.\n\nRachel Kim, the company's director of human resources, says the policy was designed to help with hiring. \"We were losing candidates to bigger firms that could pay more,\" she explains. \"We can't always match their salaries, but we can offer a workplace people actually enjoy.\" Since the policy began, she says, the number of applications for each job has nearly doubled. Kim also credits the dogs with getting people out of their chairs: \"You can't sit at a screen for eight hours when someone needs a walk.\"\n\nNot everyone is convinced that the benefits are as clear as they seem. Dr. Samuel Osei, who studies workplace health at a university in Toronto, points out that most research on office pets is based on small surveys of people who already own dogs. \"Of course dog owners report feeling happier when their dog is with them,\" he says. \"That tells us very little about the effect on the rest of the team.\" He believes companies should measure stress and productivity across all employees before and after introducing a policy.\n\nFor some of those employees, the issue is personal. Tanya Brooks, a project coordinator at a Vancouver marketing agency that allows dogs, has a mild allergy and was bitten as a child. She doesn't want the policy cancelled, but she argues that workers like her should not have to explain their medical history to colleagues to be left alone. Her suggestion is simple: clearly marked dog-free areas, including at least one meeting room on every floor.\n\nSmall businesses face a different set of challenges. Greg Lafleur, who runs a twelve-person accounting firm in Winnipeg, tried a dog-friendly policy for six months before ending it. The problem, he says, was not the dogs themselves but the insurance. After a client tripped over a leash in the reception area, his insurer raised his premium significantly. \"A large company can absorb that,\" Lafleur says. \"A firm my size can't.\"\n\nExperts generally agree that a successful policy depends on clear rules. Common examples include limits on the number of dogs per day, proof of vaccinations, and a requirement that owners take their pets home if they become disruptive. Northpoint, for its part, now requires every dog to pass a short behaviour assessment before its first visit."
      },
      "questions": [
        { "prompt": "Why did Northpoint Analytics introduce its dog policy?", "options": ["to reduce employee stress", "to save money on office space", "to attract more job applicants", "to encourage employees to exercise"], "answer": 2,
          "explanation": "Kim says the policy \"was designed to help with hiring\", and applications nearly doubled. Exercise is a side benefit she mentions later, not the reason.",
          "evidence": "Rachel Kim, the company's director of human resources, says the policy was designed to help with hiring.",
          "tip": "\"Why was X introduced\" asks for the ORIGINAL purpose. Look for \"designed to\", \"in order to\" or \"the goal was\"." },
        { "prompt": "What is Dr. Osei's main criticism of existing research?", "options": ["It mostly reflects the views of dog owners.", "It was done in too few countries.", "It ignores the cost to employers.", "It shows that dogs increase stress."], "answer": 0,
          "explanation": "He says research is based on \"small surveys of people who already own dogs\", which tells us little about the rest of the team.",
          "evidence": "most research on office pets is based on small surveys of people who already own dogs",
          "tip": "For each expert, write one line: name + main point. Most questions ask about that one point." },
        { "prompt": "What does Tanya Brooks want?", "options": ["the dog policy to be cancelled", "to work from home on dog days", "dogs to be tested for behaviour", "spaces where dogs are not allowed"], "answer": 3,
          "explanation": "She suggests \"clearly marked dog-free areas\". She says directly she doesn't want the policy cancelled, and the behaviour test is Northpoint's rule.",
          "evidence": "Her suggestion is simple: clearly marked dog-free areas, including at least one meeting room on every floor.",
          "tip": "Wrong-person traps: an idea from one paragraph (behaviour test) offered as another person's view." },
        { "prompt": "Why did Greg Lafleur end his firm's policy?", "options": ["The dogs disturbed his clients.", "His insurance became more expensive.", "His employees complained about noise.", "A dog bit one of his clients."], "answer": 1,
          "explanation": "\"The problem… was not the dogs themselves but the insurance\": his premium went up. A client tripped over a leash; no one was bitten.",
          "evidence": "The problem, he says, was not the dogs themselves but the insurance.",
          "tip": "\"Not X but Y\" sentences hand you the answer: choose Y." },
        { "prompt": "What rule has Northpoint added?", "options": ["a limit of twelve dogs per day", "proof that dogs have been vaccinated", "a behaviour check before a dog's first visit", "dog-free meeting rooms"], "answer": 2,
          "explanation": "\"Northpoint… now requires every dog to pass a short behaviour assessment.\" Vaccinations and limits are general examples from experts; a dozen dogs is just a typical number.",
          "evidence": "Northpoint, for its part, now requires every dog to pass a short behaviour assessment before its first visit.",
          "tip": "\"For its part\" signals the specific company, after general examples." }
      ],
      "cloze": {
        "intro": "The following is a comment by a visitor to the website page. Complete the comment by choosing the best option to fill in each blank.",
        "text": "I work in an office that allowed dogs for a year, and this article brought back memories. Like Ms. Kim, our managers hoped the policy would {{1}}, and at first it worked. However, I agree with Dr. Osei that the people who were most enthusiastic were {{2}}. Several of my colleagues felt uncomfortable but didn't want to say so, which is exactly the situation Ms. Brooks describes: nobody should have to {{3}} just to get some peace. I also understand Mr. Lafleur's decision; for a small firm, one accident can lead to {{4}}. In the end, I think the most sensible idea in the article is {{5}}, because it protects everyone without banning dogs entirely.",
        "questions": [
          { "prompt": "Blank 1", "options": ["reduce costs", "help with recruiting", "improve sales", "replace salary increases"], "answer": 1,
            "explanation": "\"Like Ms. Kim\" points to her reason: help with hiring. She says they can't match salaries, but not that the dogs replace raises.",
            "evidence": "Rachel Kim, the company's director of human resources, says the policy was designed to help with hiring.",
            "tip": "\"Like Mr./Ms. X\" or \"I agree with X\" tells you exactly whose paragraph to reread." },
          { "prompt": "Blank 2", "options": ["new employees", "managers", "people with allergies", "dog owners themselves"], "answer": 3,
            "explanation": "Dr. Osei's point is that the happy reports come from dog owners.",
            "evidence": "\"Of course dog owners report feeling happier when their dog is with them,\" he says.",
            "tip": "The comment repeats each person's point in new words. Predict the point before reading the options." },
          { "prompt": "Blank 3", "options": ["share their medical history", "move to another floor", "take a dog home", "pass a behaviour test"], "answer": 0,
            "explanation": "Brooks argues workers \"should not have to explain their medical history\" to be left alone.",
            "evidence": "she argues that workers like her should not have to explain their medical history to colleagues to be left alone",
            "tip": "Match the paraphrase: explain medical history = share medical history." },
          { "prompt": "Blank 4", "options": ["fewer clients", "lower productivity", "much higher insurance costs", "staff leaving"], "answer": 2,
            "explanation": "After one accident (a client tripping), Lafleur's insurer \"raised his premium significantly\".",
            "evidence": "After a client tripped over a leash in the reception area, his insurer raised his premium significantly.",
            "tip": "\"Premium\" is the price of insurance, a useful word for this question type." },
          { "prompt": "Blank 5", "options": ["cancelling all dog policies", "creating areas where dogs are not allowed", "allowing dogs every day", "measuring stress before a policy"], "answer": 1,
            "explanation": "Dog-free areas protect people like Brooks \"without banning dogs entirely\". Measuring stress (Osei) studies the problem but doesn't protect anyone.",
            "evidence": "Her suggestion is simple: clearly marked dog-free areas, including at least one meeting room on every floor.",
            "tip": "Check the reason the commenter gives (\"because it protects everyone without banning dogs\") against each option." }
        ]
      }
    }
  ]
});
