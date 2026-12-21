const WSETS=[
{id:`ws1`,name:`Writing Set 1`,
t1:{prompt:`You recently started a new job. A colleague helped you a lot during your first week.`,write:`Write a letter to your colleague. In your letter`,points:[`say how your colleague helped you`,`explain why this help was important to you`,`invite your colleague to an event to say thank you`],begin:`Dear ……………,`},
t2:{prompt:`In many countries, people are living and staying healthy for longer. Some people think older workers should retire to make room for younger people, while others believe they should be allowed to keep working for as long as they want.`,task:`Discuss both these views and give your own opinion.`}},
{id:`ws2`,name:`Writing Set 2`,
t1:{prompt:`You have seen an advertisement for an evening course at a local college, but you need more information before you can enrol.`,write:`Write a letter to the college. In your letter`,points:[`say which course you are interested in`,`explain why you want to take this course`,`ask for some specific information about the course`],begin:`Dear Sir or Madam,`},
t2:{prompt:`More and more people now buy everyday items online rather than in local shops.`,task:`Do the advantages of this development outweigh the disadvantages?`}}];

const SSETS=[
{id:`ss1`,name:`Speaking Test 1`,
p1:[`Let's talk about where you live. Do you live in a house or an apartment?`,`What do you like most about your neighbourhood?`,`Is there anything you would like to change about the area where you live?`,`Now let's talk about weekends. What did you do last weekend?`,`Do you prefer to relax or to be active at weekends? Why?`],
p2:{topic:`Describe a skill you learned that has been useful to you.`,points:[`what the skill is`,`when and how you learned it`,`how often you use it`],explain:`and explain why it has been useful to you.`},
p3:[`What skills do you think young people need most today?`,`Should schools teach practical skills such as cooking and managing money?`,`How has technology changed the way people learn new skills?`]},
{id:`ss2`,name:`Speaking Test 2`,
p1:[`Let's talk about your work or studies. What do you do?`,`What do you enjoy most about it?`,`Now let's talk about music. What kind of music do you like?`,`Did you learn to play a musical instrument as a child?`,`Do you think music is important in people's lives?`],
p2:{topic:`Describe a memorable journey you have taken.`,points:[`where you went`,`who you went with`,`what happened during the journey`],explain:`and explain why it was memorable.`},
p3:[`Why do you think people enjoy travelling to other countries?`,`Do you think tourism has more benefits or problems for local communities?`,`How might the way people travel change in the future?`]}];

const KIT={
speak:[
{part:`Part 1 (short answers, 2–3 sentences)`,frame:`Answer → reason → small example.`,ex:`"Yes, I really do, mainly because it's so quiet. For example, on Sunday mornings I can walk to the park without seeing a single car."`},
{part:`Part 2 (2-minute talk)`,frame:`Opening line → the 3 bullet points in order → the "explain" part (longest) → closing line.`,ex:`"I'd like to talk about… / So that's the main reason it's stayed with me."`},
{part:`Part 3 (discussion)`,frame:`Opinion → reason → example → other side.`,ex:`"I'd say… That's largely because… Take… for example. Having said that, …"`}],
phrases:[
[`Buying time naturally`,`That's an interesting question. I've never really thought about it, but I'd say…`],
[`Giving a reason`,`The main reason is that…`],
[`Giving an example`,`A good example of this is…`],
[`Showing the other side`,`Having said that, …`],
[`It depends`,`It really depends on…. For instance, …`],
[`Explaining your point another way`,`What I mean is…`],
[`Talking about the past`,`Looking back, …`],
[`Speculating about the future`,`I imagine that in the future… / It's quite likely that…`]],
words:[[`make a real difference`,`works for people, policy, technology, help`],[`in the long run`,`any future result`],[`strike a balance between X and Y`,`work, money, family, freedom`],[`have a significant impact on`,`any cause and effect`],[`play a key role in`,`any person, tool or factor`],[`a wide range of`,`options, people, skills, problems`]],
write:[
[`Letter: purpose`,`I am writing to… (formal) / I just wanted to let you know… (informal)`],
[`Letter: request`,`I would be grateful if you could… / Could you possibly…?`],
[`Letter: closing`,`I look forward to hearing from you. / Can't wait to hear from you!`],
[`Essay: position`,`In my view, … clearly outweigh… / I partly agree: while…, I would argue that…`],
[`Essay: develop`,`This is largely because… As a result, … For instance, …`],
[`Essay: balance`,`Admittedly, … Even so, …`],
[`Essay: conclude`,`In conclusion, although…, I remain convinced that…`]],
read:[`Read the question first, underline 1–2 keywords, then scan the text for SYNONYMS, not the same words.`,`TRUE = same meaning · FALSE = opposite · NOT GIVEN = the topic is there but the fact isn't.`,`Copy gap answers exactly from the text and obey the word limit. Spelling counts.`],
listen:[`Read the questions BEFORE the audio starts and predict the type of answer (number, name, noun).`,`Wait for the final answer: speakers often correct themselves ("the 7th… no, the 14th").`,`Spell names letter by letter; check plurals and spelling at the end.`]};

const PLANI=[
{t:`Every day until the exam`,items:[`One Listening part, then read the transcript of every mistake`,`One Reading section (about 20 minutes)`,`One Writing task, rated`,`One Speaking part out loud, rated`,`Say the 8 speaking phrases out loud twice`]},
{t:`Two days before`,items:[`Full Listening and full Reading test under exam timing`,`Full Writing set (60 minutes)`,`Full Speaking test`]},
{t:`The day before`,items:[`Read the Exam Kit only, no new tests`,`Prepare ID and directions to the test centre`,`Sleep early`]}];
