/* Hot topics and predictions. Markup in models: [o]opening[/o] [p]purpose/opinion[/p] [l]linking[/l] [x]expression[/x] [e]example[/e] [c]closing[/c] */
const HOT={
tags:[['o','Opening'],['p','Purpose / opinion'],['l','Linking words'],['x','Band 8 expression'],['e','Example / detail'],['c','Closing']],
predict:{
 date:`Saturday 27 December 2026 · Brampton, Ontario`,
 why:`IELTS doesn't publish its questions. Prep sites collect what candidates remember and group it into three periods a year: January–April, May–August and September–December. Your test is on 27 December, so the September–December 2026 bank is the most likely source. These are predictions, not guarantees: prepare the TYPES and you'll be ready for any wording.`,
 groups:[
  {t:`Speaking Part 1: most likely`,items:[`Work or study (almost certain)`,`Hometown, or where you live now (Brampton is fine)`,`Home or apartment`,`Daily routine and free time`,`Phones and technology`,`Food, music, films, reading`,`Weather (useful in December: snow, cold, winter)`,`Friends and family`]},
  {t:`Speaking Part 2: prepare these 10 cue cards`,items:[`An older person you admire`,`A time you helped someone`,`An app you use regularly`,`An important decision you changed`,`Successful teamwork`,`A city you'd like to visit again`,`A natural place in your city (for example, a park in Brampton)`,`A gift for a friend`,`Excellent customer service`,`An exciting book, or interesting local news`]},
  {t:`Speaking Part 3: likely themes`,items:[`Role models and generations`,`City life, noise, nature in cities`,`Decisions and teamwork`,`Helping others and customer service`,`Technology, reading and the news`,`Jobs: salary vs satisfaction, skills needed`]},
  {t:`Writing Task 1: letter types to expect`,items:[`Complaint: product, service, accident, neighbour or landlord (very common)`,`Request to a manager: time off, missing training, change of shift`,`Thanks: to a manager, colleague or neighbour`,`Informal: recommend something, invite a friend, share news`]},
  {t:`Writing Task 2: themes to expect`,items:[`Work: salary vs environment, long hours, working from home, AI at work`,`Education: online learning vs teachers, school starting age, studying alone vs in groups`,`Health: self-treatment, government vs personal responsibility`,`Cities and transport: limiting cars, public transport`,`Crime: punishment vs prevention`]}],
 plan:[`Dec 20–22: write one letter + one essay a day from this page (Practise button), get the band, compare with the model`,`Dec 20–24: one Speaking test a day; tell the 3 cue-card stories out loud twice`,`Dec 23–25: full Listening + Reading under exam timing`,`Dec 26: Exam Kit only, plan your route to the Brampton centre, ID ready, sleep early`]},

letters:[
{id:`L1`,tag:`Reported · Australia, Jan 2026`,tone:`Formal`,type:`Complaint + suggestion`,
 prompt:`You recently had an accident in a supermarket.`,write:`Write a letter to the store manager. In your letter`,points:[`describe what happened`,`explain how the staff helped you`,`suggest how the supermarket could prevent similar accidents`],begin:`Dear Sir or Madam,`,
 model:`Dear Sir or Madam,

[o]I am writing to inform you about[/o] an accident I had in your Riverside branch last Saturday, [p]and to suggest how similar incidents could be avoided in future.[/p]

[e]At around 6 p.m., I was walking down the dairy aisle when I slipped on a patch of spilled milk.[/e] There was no warning sign, and the floor was so slippery that I fell heavily and injured my wrist.

[x]I must say that[/x] your staff [x]responded admirably[/x]. [e]A young employee named Daniel immediately brought a chair and a first-aid kit, while the duty supervisor called my husband and stayed with me until he arrived.[/e] Their kindness made a stressful situation [x]far easier to cope with[/x].

[l]That said,[/l] I believe the accident could have been prevented. [x]I would strongly recommend that[/x] staff check the aisles more frequently, particularly at busy times, and that warning signs be placed beside any spill straight away. Non-slip mats near the refrigerators would [l]also[/l] [x]make a real difference[/x].

[c]I hope you will consider these suggestions, and I look forward to hearing from you.[/c]

Yours faithfully,
Maria Lopez`,
 why:`Each bullet gets its own paragraph with specific details; polite but firm tone; "Dear Sir or Madam" matches "Yours faithfully".`},
{id:`L2`,tag:`Reported · Australia, Feb 2026`,tone:`Informal`,type:`Recommendation`,
 prompt:`You have recently started watching a television series that you really enjoy.`,write:`Write a letter to a friend. In your letter`,points:[`tell them about the series`,`explain why you like it`,`say why they should watch it`],begin:`Dear ……………,`,
 model:`Dear Sam,

[o]Sorry I haven't been in touch lately, but[/o] I've been [x]completely hooked on[/x] a new series [p]and I just had to tell you about it![/p]

[e]It's called The Long Shift, and it follows a team of nurses working nights in a busy city hospital.[/e] Each episode tells a few patients' stories, [l]but[/l] there's also an ongoing mystery about a doctor who keeps disappearing.

[x]What I love most is[/x] how realistic it feels. The characters aren't perfect heroes; they get tired, make mistakes and argue, which makes them [x]really easy to relate to[/x]. [l]On top of that,[/l] the writing is so clever that I never manage to guess what's coming next.

I honestly think you'd enjoy it even more than I do. [e]You've always said you like dramas with strong characters, and since you're thinking about studying nursing, it might give you a fascinating glimpse of the job.[/e] The first season has only eight episodes, so it's easy to [x]catch up[/x].

[c]Let me know what you think once you've started![/c]

Lots of love,
Priya`,
 why:`Warm, natural tone throughout; a reason this particular friend would like it; idioms like "hooked on" and "catch up".`},
{id:`L3`,tag:`Reported · IELTS-Blog, Canada`,tone:`Semi-formal`,type:`Apology + request`,
 prompt:`You have been scheduled to take part in a computer training course next month, but you are unable to participate.`,write:`Write a letter to your manager. In your letter`,points:[`explain why you can't attend`,`say how this might affect your work`,`suggest an alternative`],begin:`Dear ……………,`,
 model:`Dear Mr Thompson,

[o]I am writing about[/o] the computer training course I have been booked on from 12 to 14 January. [p]Unfortunately, I will not be able to attend, and I wanted to let you know as early as possible.[/p]

[l]The reason is that[/l] [e]my sister is getting married in India that week, and I booked my flights several months ago, before the training dates were announced.[/e] [x]I am very sorry for any inconvenience this may cause.[/x]

I realise the course is important, [l]as[/l] our team will start using the new accounting software in February. Without the training, I may need more time to adjust, which could [x]slow down[/x] my monthly reports at first.

[x]Would it be possible for me to[/x] join the next session in March? [l]Alternatively,[/l] I could complete the online version of the course before the software goes live, and ask a colleague who attends to share their notes with me.

[c]Thank you for your understanding.[/c]

Kind regards,
Arjun Mehta`,
 why:`Purpose in the first line, a believable reason, honest about the impact, two practical alternatives.`},
{id:`L4`,tag:`Prediction · very common type`,tone:`Formal`,type:`Complaint to landlord`,
 prompt:`The heating in your apartment has stopped working, and the problem has not been fixed.`,write:`Write a letter to your landlord. In your letter`,points:[`describe the problem`,`explain how it is affecting you`,`say what you would like the landlord to do`],begin:`Dear ……………,`,
 model:`Dear Mr Patel,

[o]I am writing to complain about[/o] the heating in my apartment, Unit 4B at 22 Queen Street, [p]which has still not been repaired despite my phone call last week.[/p]

[e]Since 10 December, the radiators in the living room and bedroom have been completely cold,[/e] and the small heater in the bathroom only works for a few minutes at a time. When I reported this on 12 December, I was told a technician would visit within two days, but nobody has come.

[l]As you can imagine,[/l] this is [x]causing serious problems[/x]. [e]With temperatures dropping below minus fifteen at night, the apartment is so cold that my children have been sleeping in their coats,[/e] and I have had to buy two electric heaters, which will [x]significantly increase[/x] my electricity bill.

[x]I would therefore be grateful if you could[/x] arrange for a qualified technician to repair the system by this Friday at the latest. [l]In addition,[/l] I would appreciate it if you could [x]cover the cost[/x] of the heaters, as the problem is clearly your responsibility under our lease.

[c]I look forward to your prompt reply.[/c]

Yours sincerely,
Ravi Sharma`,
 why:`Dates and numbers make it specific; firm but polite requests with a deadline. A named person ("Dear Mr Patel") takes "Yours sincerely".`},
{id:`L5`,tag:`Prediction · common type`,tone:`Semi-formal`,type:`Request to manager`,
 prompt:`You would like to take some time off work.`,write:`Write a letter to your manager. In your letter`,points:[`explain why you need time off`,`say how long you need and when`,`explain how your work will be covered`],begin:`Dear ……………,`,
 model:`Dear Ms Clarke,

[o]I am writing to ask whether[/o] [p]I could take two weeks of unpaid leave next month.[/p]

[l]The main reason is that[/l] [e]my father is having knee surgery in Vancouver on 5 February,[/e] and as I am his only child living in Canada, I would like to help him [x]during his recovery[/x]. His doctor has advised that he will need support at home for at least ten days.

[x]Ideally,[/x] I would be away from 3 to 17 February. I realise this is [x]a busy time of year[/x], so I am happy to be flexible by a day or two if that would help the team.

[l]As for my workload,[/l] I will finish the January sales report before I leave, [l]and[/l] [e]my colleague Jenna has kindly agreed to handle my client emails while I am away.[/e] I will [l]also[/l] prepare a short handover document and remain available by phone for anything urgent.

[c]Thank you for considering my request. Please let me know if you would like to discuss it.[/c]

Kind regards,
Sofia Martins`,
 why:`Clear request first; reason, dates and a cover plan each have their own paragraph; respectful and flexible tone.`},
{id:`L6`,tag:`Prediction · common type`,tone:`Informal`,type:`Invitation`,
 prompt:`You have recently moved to a new home.`,write:`Write a letter to a friend. In your letter`,points:[`describe your new home`,`explain why you moved`,`invite your friend to visit`],begin:`Dear ……………,`,
 model:`Dear Leo,

[o]Guess what?[/o] [p]We've finally moved into our new house, and I'm writing to invite you to come and see it![/p]

[e]It's a three-bedroom townhouse in a quiet part of Brampton, just ten minutes' walk from a lovely park with a lake.[/e] The best part is the kitchen, which is huge, [l]so[/l] I've [x]finally got the space[/x] to cook proper dinners for friends. There's [l]also[/l] a small garden where I'm planning to grow tomatoes next summer.

[l]As you know,[/l] our old apartment was far too small, especially after the baby arrived. [l]On top of that,[/l] my new job is much closer to here, so I've [x]cut my commute in half[/x], which has [x]made a real difference[/x] to my evenings.

Why don't you come and stay with us over the long weekend in February? [e]We could go skating on the lake, and I'll make that spicy curry you loved last time.[/e] We have a spare room, so you're [x]more than welcome[/x] to stay a few nights.

[c]Let me know if you can make it. Can't wait to see you![/c]

Best wishes,
Aman`,
 why:`Chatty openings, contractions and idioms; each bullet developed with personal details; a specific plan for the visit.`}],

essays:[
{id:`E1`,tag:`Reported · Australia GT, Feb 2026`,type:`Discuss both views`,
 prompt:`Some people believe that earning a high salary is the most important factor when choosing an employer, while others think that a positive working environment is more important.`,task:`Discuss both these views and give your own opinion.`,
 model:`[o]When choosing where to work, people tend to weigh pay against the atmosphere of the workplace.[/o] [p]While a generous salary has obvious appeal, I believe a positive working environment matters more in the long run.[/p]

[l]Those who prioritise salary have a strong case.[/l] A well-paid job allows people to support their families, pay off debts and save for the future, which brings [x]a sense of security[/x]. [e]For young workers in expensive cities, where rent alone can take half of their income, a higher wage may be the only way to live independently.[/e] Pay is [l]also[/l] seen as a clear sign that an employer values a person's skills.

[l]On the other hand,[/l] a supportive workplace [x]has a significant impact on[/x] people's health and performance. Employees who feel respected, receive helpful feedback and get along with their colleagues are generally more motivated and less likely to suffer from stress. [l]By contrast,[/l] a toxic culture can make even a high salary feel worthless. [e]A friend of mine left a well-paid banking job after a year because constant pressure from her manager was affecting her sleep, and she is now far happier earning less at a smaller company.[/e]

[p]In my view, a good environment should come first, provided that the salary covers a person's essential needs.[/p] Money can be earned in many places, [l]but[/l] health and job satisfaction are much harder to recover once they are lost.

[c]In conclusion, although a high salary offers security and recognition, I remain convinced that a positive working environment is the more important factor, since it determines both how well and how long people are able to work.[/c]`,
 why:`Both views developed; personal example; clear, qualified opinion in the introduction, body and conclusion.`},
{id:`E2`,tag:`Reported theme · Oct 2026`,type:`Advantages / disadvantages`,
 prompt:`Artificial intelligence is increasingly being used in the workplace.`,task:`Do the advantages of this development outweigh the disadvantages?`,
 model:`[o]Artificial intelligence now [x]plays a key role in[/x] many workplaces, from customer service chatbots to software that writes reports.[/o] [p]Although this trend raises genuine concerns, I believe its benefits are greater, as long as it is introduced responsibly.[/p]

[l]The main drawback is[/l] the threat to certain jobs. Tasks that follow clear rules, [e]such as data entry or answering simple customer enquiries,[/e] can now be done faster and more cheaply by machines. Workers in these roles, often older or less qualified, may find it difficult to retrain. There are [l]also[/l] concerns about privacy and about mistakes made by systems that people trust too readily.

[l]However,[/l] the advantages are [x]considerable[/x]. AI takes over repetitive work, freeing employees to focus on tasks that need creativity, judgement and human contact. [e]A nurse who no longer spends an hour a day on paperwork, for example, has more time for patients.[/e] AI tools can [l]also[/l] reduce errors, help small businesses compete with larger ones, and create entirely new jobs in areas such as data analysis.

[l]On balance,[/l] the disadvantages seem manageable. If governments and employers invest in training, workers can move into roles that use AI rather than compete with it, and clear rules can protect personal data.

[c]In conclusion, while artificial intelligence may replace some routine jobs, its ability to make work more productive and more meaningful clearly outweighs these risks, provided that people are given the skills to adapt.[/c]`,
 why:`Answers the exact question ("outweigh") and states the position in the introduction; one specific example per side.`},
{id:`E3`,tag:`Reported theme · Oct 2026`,type:`Agree / disagree`,
 prompt:`Some people think that because students can now learn almost anything online, teachers are no longer necessary.`,task:`To what extent do you agree or disagree?`,
 model:`[o]With free courses and video lessons available on every subject, some argue that classroom teachers have become unnecessary.[/o] [p]I strongly disagree, because teachers provide guidance and motivation that online resources cannot replace.[/p]

[l]It is true that[/l] the internet has transformed learning. Students can watch lessons at their own pace, replay difficult explanations and access experts from around the world. For adults who already have the discipline to study independently, this flexibility is extremely valuable.

[l]However,[/l] most learners, particularly children, need much more than information. A good teacher notices when a student is confused, adapts the explanation and gives personal feedback. [e]During the pandemic, many pupils fell behind when lessons moved entirely online, not because the content was missing, but because nobody was checking their progress or encouraging them to keep going.[/e]

Teachers [l]also[/l] develop skills that cannot be learnt from a screen. In a classroom, students learn to discuss ideas, work in teams and respect different opinions, which are essential for both work and life. A teacher can [l]also[/l] act as a role model and recognise problems at home that may be affecting a child.

[c]In conclusion, online learning is a powerful tool, but it works best alongside teachers rather than instead of them. The role of the teacher is changing, from someone who delivers information to someone who guides students, but it is no less necessary than before.[/c]`,
 why:`Clear position first, a fair concession ("It is true that…"), two supported reasons, a conclusion with a final insight.`},
{id:`E4`,tag:`Reported theme · Sep 2026`,type:`Causes and effects`,
 prompt:`In many countries, people are working longer hours than ever before.`,task:`Why is this happening? What effects does it have on individuals and society?`,
 model:`[o]In many countries, the traditional eight-hour working day is becoming increasingly rare.[/o] [p]This trend is largely driven by financial pressure and technology, and it has serious consequences for both workers and society.[/p]

[l]The main reason is[/l] the rising cost of living. As housing, food and childcare become more expensive, many people take on overtime or a second job simply to cover their bills. [e]In cities such as Toronto, for instance, it is now common for young professionals to drive for delivery apps in the evenings after a full day at the office.[/e] [l]In addition,[/l] smartphones and laptops mean that work no longer stays in the office; employees are often expected to answer emails late at night or at weekends.

[l]As a result,[/l] individuals [x]pay a heavy price[/x]. Long hours leave little time for exercise, sleep or family, which can lead to stress, burnout and health problems. Parents may miss important moments in their children's lives, and relationships can suffer.

[l]For society,[/l] the effects are equally worrying. Exhausted employees are more likely to make mistakes and take sick leave, which [x]in the long run[/x] reduces productivity rather than increasing it. Health services [l]also[/l] face greater pressure as stress-related illnesses become more common.

[c]In conclusion, people are working longer mainly because of economic pressure and constant connectivity. Unless employers and governments [x]strike a better balance between[/x] work and rest, the damage to people's health and to the economy is likely to grow.[/c]`,
 why:`Answers both questions in separate paragraphs; cause → effect linking ("As a result"); a local Canadian example.`},
{id:`E5`,tag:`Reported theme · Jun 2026`,type:`Positive or negative`,
 prompt:`More and more people are choosing to treat health problems themselves instead of seeking advice from a doctor.`,task:`Why is this happening? Is this a positive or negative development?`,
 model:`[o]Nowadays, many people search online for their symptoms and buy medicine without seeing a doctor.[/o] [p]This is mainly due to long waiting times and easy access to information, and I believe it is a largely negative development.[/p]

[l]There are two main reasons for this trend.[/l] [l]Firstly,[/l] in many countries it has become difficult to see a doctor quickly. [e]In parts of Canada, for example, patients may wait several weeks for an appointment or spend hours in a walk-in clinic.[/e] [l]Secondly,[/l] the internet offers instant answers, so people feel confident that they can understand and treat their own condition.

[l]Admittedly,[/l] self-treatment has some benefits for minor problems. Treating a cold or a headache at home saves time and reduces pressure on busy clinics.

[l]Nevertheless,[/l] the risks are [x]far greater[/x]. Online information is often inaccurate, and symptoms that seem minor can be signs of serious illness. [e]A persistent cough, for instance, might be treated with cough syrup for weeks when it actually requires urgent tests.[/e] People may [l]also[/l] take the wrong dose of medicine or combine drugs that interact dangerously.

[c]In conclusion, while it is understandable that people turn to self-treatment when doctors are hard to reach, I consider it a negative trend. Governments should make medical advice easier to access, so that people are not forced to [x]take such risks[/x].[/c]`,
 why:`Two-part question: reasons paragraph + opinion paragraphs; concession ("Admittedly") then a stronger counter ("Nevertheless").`},
{id:`E6`,tag:`Prediction · common work theme`,type:`Advantages / disadvantages`,
 prompt:`More and more employees are now working from home rather than in an office.`,task:`Do the advantages of this outweigh the disadvantages?`,
 model:`[o]Since the pandemic, working from home has changed from a rare privilege into a normal arrangement for millions of employees.[/o] [p]Although it brings some challenges, I believe the advantages clearly outweigh the drawbacks.[/p]

[l]The most obvious benefit is[/l] the time and money saved on commuting. [e]A worker in Brampton who drives to downtown Toronto can easily spend two hours a day on the road,[/e] time that could be spent with family, exercising or resting. [l]Moreover,[/l] many people find they can concentrate better at home, away from the noise and interruptions of an open-plan office.

[l]That said,[/l] remote work [x]is not without its problems[/x]. Some employees feel isolated and miss the friendships and spontaneous conversations of office life. New staff in particular may find it harder to learn from experienced colleagues, and the line between work and home life can become blurred.

[l]However,[/l] these problems can largely be solved. Many companies now use a hybrid model, [e]where staff come into the office two or three days a week,[/e] which keeps teams connected while preserving flexibility. Clear rules about working hours can [l]also[/l] prevent people from being online all evening.

[c]In conclusion, while working from home can lead to isolation and longer hours if it is badly managed, its benefits for well-being, productivity and the environment make it a positive development overall.[/c]`,
 why:`Position stated early and repeated; disadvantages answered with solutions ("these problems can largely be solved").`}],

sp1:[
 [`Do you work or are you a student?`,`[o]I work full-time as[/o] an accounts assistant for a construction company. [x]It's quite a demanding job[/x], especially at the end of each month, [l]but[/l] I enjoy it [l]because[/l] [x]no two days are exactly the same[/x].`],
 [`Where do you live now?`,`[o]I live in Brampton,[/o] just west of Toronto. [l]What I like about it is[/l] how multicultural it is; [e]within a few streets you can find Indian, Caribbean and Portuguese restaurants.[/e] [l]The only downside is[/l] the traffic at rush hour.`],
 [`Do you live in a house or an apartment?`,`[o]I live in[/o] a two-bedroom apartment on the fourth floor. [x]It's not very spacious[/x], [l]but[/l] it gets plenty of natural light, and [e]it's only a five-minute walk from the bus terminal,[/e] which [x]makes a real difference[/x] to my commute.`],
 [`What do you usually do in your free time?`,`[x]To be honest, it depends on[/x] how busy my week has been. If I'm tired, I just stay in and watch a series, [l]but[/l] if I have some energy left, [e]I go to the gym or play cricket with a couple of friends.[/e]`],
 [`How often do you use your phone?`,`[x]Far more than I'd like to admit![/x] I use it for almost everything, from banking to navigation. [l]Recently, though,[/l] [e]I've started switching it off for an hour before bed,[/e] [l]because[/l] I noticed it was affecting my sleep.`],
 [`Do you like reading?`,`[o]I do,[/o] [l]although[/l] my reading habits are a bit irregular. [e]I tend to read a lot on holiday, mostly crime novels,[/e] [l]but[/l] during busy periods I barely open a book. I'd like to [x]strike a better balance[/x].`],
 [`What kind of weather do you like?`,`[o]I much prefer[/o] cool, crisp weather to hot summers. [l]That said,[/l] [e]the Canadian winter took some getting used to; my first January here was a real shock![/e] [x]There's nothing better than[/x] a sunny, snowy day when you're dressed for it.`],
 [`Do you prefer to eat at home or in restaurants?`,`[o]Mostly at home,[/o] [l]mainly because[/l] it's healthier and cheaper. [l]That said,[/l] I really enjoy going out for a meal with my family on special occasions, [l]since[/l] it [x]gives everyone a break[/x] from cooking.`]],

cards:[
{id:`C1`,tag:`Sep–Dec 2026 bank`,topic:`Describe an older person you admire.`,points:[`who this person is`,`how you know them`,`what qualities they have`],explain:`and explain why you admire them.`,
 model:`[o]I'd like to talk about[/o] my grandmother on my father's side, who is now seventy-eight and still lives in the small town where my dad grew up.

I've known her all my life, of course, [l]but[/l] we became really close when I was about twelve, [l]because[/l] [e]my parents both worked long hours and I spent most summers at her house.[/e] She taught me how to cook, how to grow vegetables and, [x]maybe more importantly[/x], how to be patient.

[l]In terms of her qualities,[/l] [x]the first thing that comes to mind is[/x] her energy. [e]Even now she gets up at six every morning, walks to the market and volunteers twice a week at the local library, reading to young children.[/e] She's [l]also[/l] incredibly generous; if a neighbour is ill, she's usually the first person at their door with a pot of soup.

[p]The main reason I admire her, though, is how she dealt with difficult times.[/p] [e]My grandfather passed away when she was only fifty, and she had to run the family shop on her own while raising three teenagers.[/e] She never complained, and she actually expanded the business.

[c]Looking back, I think she taught me that you can't always control what happens to you, but you can control how you respond.[/c]`},
{id:`C2`,tag:`Sep–Dec 2026 bank`,topic:`Describe an app you use regularly.`,points:[`what it is`,`when you started using it`,`what you use it for`],explain:`and explain why it is useful to you.`,
 model:`[o]The app I'd like to describe is[/o] a budgeting app, which I use almost every day.

[e]I started using it about two years ago, shortly after I moved to Canada.[/e] At that time, I was paying rent for the first time, and I honestly had no idea where my money was going at the end of each month.

[l]Basically,[/l] the app connects to my bank account and automatically sorts my spending into categories, like groceries, transport and eating out. I can set a monthly limit for each category, and it sends me a notification if I'm getting close. [l]I also use it to[/l] save towards specific goals; at the moment I'm saving for a trip home next summer.

[p]It's been useful in a few ways.[/p] [l]First,[/l] [e]it showed me that I was spending far too much on takeaway coffee, which sounds trivial, but it [x]added up to[/x] nearly a hundred dollars a month.[/e] [l]Second,[/l] it's helped me build an emergency fund, which gives me [x]a lot of peace of mind[/x].

[c]Overall, I'd say it has had a significant impact on my habits, and I'd recommend it to anyone who's just starting to live independently.[/c]`},
{id:`C3`,tag:`Sep–Dec 2026 bank`,topic:`Describe a time you helped someone.`,points:[`who you helped`,`what problem they had`,`what you did`],explain:`and explain how you felt afterwards.`,
 model:`[o]I'd like to talk about the time[/o] I helped a new colleague, Tomas, during his first month at my company last year.

[e]Tomas had just arrived from Brazil, and although his English was good, he was struggling with a lot of practical things at once: finding an apartment, opening a bank account and understanding our office systems.[/e] I could see he was [x]quite overwhelmed[/x], [l]because[/l] I'd been through exactly the same thing when I first moved here.

[l]So I did a few things.[/l] During lunch breaks, I showed him the websites I'd used to find rentals. I [l]also[/l] introduced him to people in other departments, so he wouldn't feel so isolated. [l]And[/l] [e]one Saturday, I went with him to view a couple of apartments, mainly to check the contracts.[/e]

[l]In the end,[/l] he found a nice place close to the office, and within a few weeks he seemed much more relaxed.

[c]As for how I felt, I was genuinely happy, partly because I remembered how much a little support meant to me when I arrived. We're good friends now.[/c]`},
{id:`C4`,tag:`Prediction · Sep–Dec bank`,topic:`Describe a natural place in your city.`,points:[`where it is`,`what it looks like`,`what you do there`],explain:`and explain why you enjoy going there.`,
 model:`[o]The place I'd like to describe is[/o] Chinguacousy Park, which is right in the middle of Brampton, about fifteen minutes from my home.

[e]It's a large park with wide lawns, a small lake, walking trails lined with trees, and even a little farm with goats and ponies for children.[/e] [l]What makes it special is[/l] how it changes with the seasons: in autumn the trees turn bright red and orange, and in winter the lake area becomes a skating trail.

[l]As for what I do there,[/l] it really depends on the time of year. [e]In summer, I go for early-morning runs on the trails or have picnics with friends on the weekend.[/e] In winter, I [x]make the most of[/x] the outdoor skating, which I'm still not very good at!

[p]The main reason I enjoy it is[/p] that it's [x]a real escape from[/x] the noise and traffic of the city. After a stressful week at work, just walking around the lake for half an hour [x]clears my head[/x].

[c]So for me, it's the perfect example of why every city needs green spaces.[/c]`},
{id:`C5`,tag:`Prediction · Sep–Dec bank`,topic:`Describe an important decision you changed.`,points:[`what the original decision was`,`why you made it`,`what made you change your mind`],explain:`and explain how you felt about the final choice.`,
 model:`[o]I'd like to talk about[/o] a decision I made about three years ago: I had decided to stay in my home country and accept a promotion at my bank.

[l]At the time,[/l] it seemed like the sensible choice. [e]The new position came with a higher salary and a company car,[/e] and my family was very happy that I would stay close to them.

[l]However,[/l] [x]a few weeks later, something changed my mind.[/x] [e]A close friend who had moved to Canada called me and described how many opportunities there were for people with accounting experience.[/e] I realised that if I didn't take the chance then, I might [x]regret it for the rest of my life[/x]. After many long conversations with my parents, I turned down the promotion and applied for permanent residence.

[l]To be honest,[/l] the first year was tough; I had to start in a junior role and get used to the cold. [p]But looking back, I feel it was absolutely the right decision.[/p]

[c]It taught me that the safe choice isn't always the best one, and I'm proud I was brave enough to change my mind.[/c]`}],

p3:[
 [`Why is it important for young people to have role models?`,`[p]I'd say[/p] role models give young people a picture of what's possible. [e]If a teenager sees someone from a similar background becoming a doctor or starting a business, that goal suddenly feels realistic.[/e] [l]Having said that,[/l] [x]it really depends on[/x] who the role model is; some influencers promote values like instant fame, which can be quite harmful.`],
 [`Are older people more knowledgeable than younger people?`,`[p]In some ways, definitely.[/p] Older people have practical experience, [e]for instance in dealing with money or relationships,[/e] that you simply can't learn from a book. [l]On the other hand,[/l] young people often know far more about technology. [c]So I think it's less about who knows more and more about the two generations learning from each other.[/c]`],
 [`How has city life changed in recent years?`,`[p]The biggest change, I think, is[/p] how crowded and expensive cities have become. [e]In the Toronto area, rents have risen so much that many young people now share apartments or live far from work.[/e] [l]On a positive note, though,[/l] public transport and green spaces have improved a lot.`],
 [`Is it important to protect natural areas inside cities?`,`[p]Absolutely.[/p] Parks and rivers aren't just nice to look at; they reduce pollution, keep cities cooler in summer and give people somewhere to relax for free. [c]Without them, I imagine city life would become far more stressful [x]in the long run[/x].[/c]`],
 [`Why do some people find it hard to make decisions?`,`[p]The main reason is that[/p] we have too many options nowadays. [e]Whether you're choosing a phone or a career, there's endless information online,[/e] and people worry about making the wrong choice. [x]What I mean is,[/x] sometimes more choice actually makes us less happy.`],
 [`Is teamwork more important at work than at school?`,`[p]I'd say it matters in both, but the stakes are higher at work.[/p] [e]At school, if a group project fails, you just get a lower mark. In a company, poor teamwork can cost money or even jobs.[/e] [c]That's why I think schools should do more to teach students how to work with people they don't necessarily like.[/c]`],
 [`Do you think job satisfaction is more important than salary?`,`[p]For me, yes,[/p] [l]as long as[/l] the salary covers your basic needs. A well-paid job you hate will eventually affect your health and relationships. [l]That said,[/l] I understand that for families with young children, financial security often has to come first.`],
 [`What skills do people need to get a good job these days?`,`[p]Apart from qualifications, I'd say communication and adaptability are the most important.[/p] [e]Technology changes so fast that the software someone learns today may be out of date in five years,[/e] so employers want people who can keep learning. [l]On top of that,[/l] being able to work in a diverse team is essential, especially in a country like Canada.`],
 [`How has technology changed the way people get the news?`,`[p]It's completely transformed it.[/p] Most people now get their news from social media rather than television, which means it's faster [l]but[/l] much less reliable. [e]A good example of this is how quickly false stories spread during elections.[/e] [c]Looking ahead, I imagine schools will need to teach students how to check whether a source is trustworthy.[/c]`],
 [`Why do some people prefer to help others without being paid?`,`[p]I think the main reason is the sense of purpose it gives them.[/p] [e]My neighbour volunteers at a food bank every Saturday, and she says it's the most rewarding part of her week.[/e] [l]Moreover,[/l] volunteering helps newcomers build connections and gain local experience, [x]which can play a key role in[/x] finding a job.`]]
};
/* add the hot prompts as practice sets in Writing and Speaking */
HOT.letters.forEach((l,i)=>{const e=HOT.essays[i];WSETS.push({id:`hw${i+1}`,name:`Hot set ${i+1}`,hot:true,t1:{prompt:l.prompt,write:l.write,points:l.points,begin:l.begin},t2:{prompt:e.prompt,task:e.task}});});
HOT.cards.forEach((c,i)=>{const q=HOT.p3.slice((i*2)%HOT.p3.length,(i*2)%HOT.p3.length+3).map(x=>x[0]);const p1=HOT.sp1.slice(i%4,i%4+5).map(x=>x[0]);SSETS.push({id:`hs${i+1}`,name:`Hot speaking ${i+1}`,hot:true,p1,p2:{topic:c.topic,points:c.points,explain:c.explain},p3:q.length===3?q:HOT.p3.slice(0,3).map(x=>x[0])});});
