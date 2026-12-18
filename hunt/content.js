// Bias Detectives: content for the three Fridays. Plain data, edit freely.
export const SORT_QS = [
  { q: "In a group project, you're usually the…", opts: ["Planner", "Ideas person", "Talker", "Quiet finisher"] },
  { q: "Your phone's screen time is mostly…", opts: ["Social media", "Games", "Music and video", "Messages"] },
  { q: "Which Port Verity resident would you go for chips with?", opts: ["Gerald (techno pensioner)", "Destiny (physicist)", "Big Dave (ballet)", "Margaret (hacker gran)"] }
];

export const TEAM_NAMES = ["The Croissant Cartel", "Pier Pressure", "Gerald's Night Shift", "The Biscuit Tin Bandits", "Clive's Ferret Squad", "The Techno Nans", "The Crocs Collective", "Dave's Tutu Club", "The Chip Thieves", "The Righto Rangers", "Brian's Lawyers", "The Suspicious Seagulls", "The Quixotic Scrabblers", "The Night Bakers"];
export const TEAM_COLOURS = ["#ff3d7f", "#2bb673", "#ffb000", "#3b6fd1", "#8e44ad", "#e8501a", "#00a6a6", "#c0392b", "#6d8c00", "#d35fb7", "#1b2733", "#7a5c3e", "#0078d4", "#b8860b"];

const F = (a, b) => [a, b];
const ASSUME = F("What does it assume about people?", "Who gets left out, and how would you fix it?");

export const FRIS = [
{ id: "f1", name: "Friday 1 · The Shortcut Hunt", lesson: "Lesson 1 · Snap",
  intro: "Our brains take shortcuts. So do buildings. Find the places where the school assumes something about who you are.",
  missions: [
    { id: "m1", t: "The Default Person", brief: "Find something designed for an 'average' person that doesn't fit everyone: a counter, mirror, shelf, hand dryer, seat or sign at the wrong height.", hint: "Try toilets, the canteen, reception desks, lifts.", f: ASSUME },
    { id: "m2", t: "Right-Handed World", brief: "Find something that's harder to use if you're left-handed.", hint: "Desks with a side flap, scissors, card readers, door handles, mouse set-ups.", f: ASSUME },
    { id: "m3", t: "First Impressions", brief: "Photograph the first thing a visitor sees when they walk in. What does it tell them about who belongs here?", hint: "Main entrance, reception, the first poster or screen.", f: F("What snap judgement would a visitor make?", "Who might feel this isn't for them?") },
    { id: "m4", t: "Who's on the Sign?", brief: "Find a sign or icon with a person on it (toilets, exits, staff only). Who does it picture? Who doesn't it picture?", hint: "Toilet doors, lifts, fire exits, parking.", f: ASSUME },
    { id: "m5", t: "The Vivid Warning", brief: "Find a warning sign. Is it about something likely, or something dramatic? What's a more likely risk that has no sign?", hint: "Remember sharks vs mosquitoes.", f: F("What is it warning about?", "What more likely risk has no sign at all?") },
    { id: "m6", t: "Judge a Book by Its Cover", brief: "Find a poster, advert or screen in the building that assumes what kind of student you are.", hint: "Notice boards, screens, flyers, the canteen.", f: ASSUME },
    { id: "m7", t: "Our Own Snap", brief: "Photograph an OBJECT your team judged wrongly at first glance today. Not a person. Something that surprised you.", hint: "A room, a machine, a door, a sign that wasn't what you thought.", f: F("What did we assume at first?", "What was actually true?") }
  ],
  cards: [
    { w: "CROCS", t: "Lost property at the pier", story: "Found on the pier: one Croc (size 46) and a techno record. Half of Port Verity says: 'Obviously Gerald's.'", q: "Whose is it?", opts: ["Gerald's", "Big Dave's", "Destiny's", "Not enough evidence to say"], c: 3, why: "Two clues and a stereotype don't make a fact. That's a snap judgement wearing a detective hat." },
    { w: "GULL", t: "The Gazette's favourite story", story: "This year the Port Verity Gazette printed 12 stories about seagull attacks and none about cycling accidents.", q: "What probably injures more people in Port Verity?", opts: ["Seagulls", "Bikes"], c: 1, why: "Availability bias: what's dramatic and in the news feels more common than it is. Brian is offended but correct." },
    { w: "TWEED", t: "The suspicious neighbour", story: "Margaret's neighbour is sure she's 'up to something'. He's seen her typing at 3am and now notices every late-night light.", q: "What is the neighbour doing?", opts: ["Confirmation bias", "Availability bias", "Being a good neighbour", "Perspective-taking"], c: 0, why: "Once he decided, he only noticed what fits. Margaret's an ethical hacker with a client in Tokyo." },
    { w: "PIER", t: "The eye-level cake", story: "The pier café puts its most expensive cake at eye level. It sells the most, every week.", q: "Why does it sell the most?", opts: ["It's the best cake", "Shortcut: we pick what's easiest to see", "Seagulls recommend it", "It's the cheapest"], c: 1, why: "A heuristic: easy to see feels like the obvious choice. Shops design for your shortcuts on purpose." }
  ],
  debrief: ["Which find surprised you most? Why hadn't you noticed it before?", "Who designed these things? Who did they imagine using them?", "Which of your finds would cost almost nothing to fix?"],
  portfolio: ["What did I do? One thing our team found and what it assumed", "What did I learn? Name the shortcut: heuristic, availability, confirmation bias, stereotype", "What will I do next time? Where will I look differently?"]
},
{ id: "f2", name: "Friday 2 · The Missing Stories", lesson: "Lesson 2 · Single story",
  intro: "Every building tells a story about who it's for. Find the stories that are missing.",
  missions: [
    { id: "m1", t: "Whose Faces?", brief: "Find a poster or display with people on it (photograph the poster, not real people). Who is shown? Who is missing?", hint: "Open-day posters, screens, notice boards, the website on a screen.", f: F("Who is shown?", "Whose story is missing?") },
    { id: "m2", t: "Lost in Translation", brief: "Find a sign or notice in only one language. Who can't read it?", hint: "Fire instructions, printers, canteen, toilets.", f: ASSUME },
    { id: "m3", t: "The Default Menu", brief: "Check the canteen or a vending machine. Who is it catering for, and who isn't it?", hint: "Vegan? Halal? Budget? Allergies? Hot food after 2pm?", f: ASSUME },
    { id: "m4", t: "The Invisible Story", brief: "Find evidence of work that keeps the school running but that most people never see or think about.", hint: "Cleaning trolleys, maintenance cupboards, delivery doors. Photograph the thing, not the person.", f: F("Whose work is this?", "What single story do people have about this job?") },
    { id: "m5", t: "The Long Way Round", brief: "Find the route a wheelchair user would take from the entrance to this room. Photograph the trickiest point.", hint: "Lifts, ramps, heavy doors, steps with no alternative.", f: F("What's the barrier?", "How would you fix it?") },
    { id: "m6", t: "Whose Calendar?", brief: "Find a notice, event or decoration. Whose celebrations and holidays are visible here? Whose aren't?", hint: "Notice boards, screens, the canteen, reception.", f: F("Whose story does it tell?", "Whose story is missing?") },
    { id: "m7", t: "Out of Place", brief: "Find a space in the building where someone might feel they don't belong. Photograph the space, explain why.", hint: "Think about the role-swap characters from Lesson 2.", f: F("Who might feel out of place here?", "What would make it welcoming?") }
  ],
  cards: [
    { w: "BAKERY", t: "Kofi's boss", story: "At 5am, Kofi's boss says: 'Students are unreliable.' Kofi has not missed a single shift in two years.", q: "What is the boss doing?", opts: ["Fair judgement from experience", "A single story about students", "Perspective-taking", "Being careful"], c: 1, why: "One story about 'students' replaced the actual person in front of him." },
    { w: "CAFE", t: "Lena's café", story: "Lena's class now meets at a café every other week instead of always at a bar. Six more people come along.", q: "Why did more people come?", opts: ["Free cake", "The default changed, so more people were included", "Lena paid them", "Coincidence"], c: 1, why: "Inclusion by default: nobody banned those six people before. The bar just quietly left them out." },
    { w: "MICROPHONE", t: "The student problem", story: "The Gazette writes about 'the student problem' every week. In ten years it has never interviewed a student.", q: "What's missing?", opts: ["More statistics", "The students' own story", "A bigger headline", "Nothing"], c: 1, why: "The power of the storyteller: whoever holds the microphone decides which story gets told." },
    { w: "PASSPORT", t: "The football club", story: "Port Verity FC only signs players 'who fit in'. Every single player went to the same school as the manager.", q: "What is this?", opts: ["Teamwork", "Merit", "In-group bias", "Bad luck"], c: 2, why: "'Fits in' usually means 'is like us'. In-group bias dressed up as team spirit." }
  ],
  debrief: ["Which missing story surprised you most?", "Who decides what goes on the walls of this building?", "If you could add one story to the building, what would it be?"],
  portfolio: ["What did I do? One missing story our team found", "What did I learn? Name it: single story, in-group, inclusion by default, power of the storyteller", "What will I do next time? Whose story will I look for?"]
},
{ id: "f3", name: "Friday 3 · The Final Verdict", lesson: "Lesson 3 · The jury",
  intro: "Two jobs today. Hunt the building for decisions with consequences, and crack the case of the missing trophy.",
  missions: [
    { id: "m1", t: "Good Intent, Bad Impact", brief: "Find a rule or sign with a good intention that might be unfair to some people.", hint: "Opening hours, 'no food' signs, dress rules, printing limits, booking systems.", f: F("What's the intent?", "What's the impact, and on whom?") },
    { id: "m2", t: "Everyone Walks Past", brief: "Find something broken, wrong or annoying that clearly everyone walks past and nobody reports.", hint: "Broken lights, wobbly doors, dead plugs, an old sign.", f: F("Why does nobody act?", "Who could fix it, and how?") },
    { id: "m3", t: "The Machine Decides", brief: "Find a machine or system that makes a decision about people: a door, card reader, printer, vending machine, booking screen.", hint: "Anything that says yes or no to you.", f: F("What does it decide?", "Who might it fail?") },
    { id: "m4", t: "Fact or Assumption?", brief: "Photograph anything at all. Write one FACT about it and one ASSUMPTION people might make.", hint: "Use the F and A from FAIR.", f: F("Fact:", "Assumption:") },
    { id: "m5", t: "Everyone Does It", brief: "Find a place where everyone behaves the same way without being told (a queue, a seat, a route).", hint: "Conformity hides in plain sight.", f: F("What does everyone do?", "Who might it not work for?") },
    { id: "m6", t: "Fix It", brief: "Of everything you've found on all three Fridays, photograph the bias you'd most like to fix.", hint: "Your one-minute pitch starts here.", f: F("What's the bias?", "Our fix, in one sentence:") },
    { id: "m7", t: "The Trophy Verdict", photo: false, brief: "Find all four evidence cards first. Then give your team's FAIR verdict on the missing trophy.", hint: "Facts, Assumptions, Impact, Reason.", f: ["F · Facts: what do we actually know?", "A · Assumptions: what did people fill in?", "I · Impact: who was affected, and how?", "R · Reason: our verdict and why"] }
  ],
  cards: [
    { w: "TROPHY", t: "Evidence A", story: "The pier talent show trophy has vanished. Tobias (black clothes, eyeliner, death metal T-shirt) was seen near the trophy cabinet at 9pm. Half of Port Verity has already decided.", q: "'Tobias stole it.' Fact or assumption?", opts: ["Fact", "Assumption"], c: 1, why: "Being near something isn't taking it. Notice how fast the town filled the gap with a stereotype." },
    { w: "GUITAR", t: "Evidence B", story: "Tobias was at the hall to collect his guitar after rehearsal. The caretaker confirms it and saw him leave with only the guitar.", q: "Does this change the picture?", opts: ["Yes: it explains why he was there", "No: he still looks guilty"], c: 0, why: "New evidence should move you. 'Still looks guilty' is the stereotype talking." },
    { w: "CCTV", t: "Evidence C", story: "The camera by the trophy cabinet was switched off in October 'to save energy'. Twenty people walked past the dead red light every day. Nobody said anything.", q: "Which concept is this?", opts: ["Bystander effect", "Algorithmic bias", "Confirmation bias"], c: 0, why: "Everyone assumed someone else would report it. That's the bystander effect." },
    { w: "POLISH", t: "Evidence D", story: "The trophy turns up at the engraver's. The council sent it for polishing and forgot to tell anyone. Tobias has been ignored in town for a week.", q: "Who was harmed by the assumption?", opts: ["Nobody, the trophy was found", "Tobias", "The council"], c: 1, why: "Intent vs impact: nobody meant harm, but Tobias lived with the impact all week." }
  ],
  debrief: ["Who changed their mind about the trophy, and at which card?", "Which find from all three Fridays matters most? Why?", "Pitch time: one minute per team on your Fix It."],
  portfolio: ["What did I do? Our trophy verdict and our Fix It", "What did I learn? Explain a choice using FAIR", "What will I do next time? One bias I'll now notice in buildings, systems or people"]
}];

const WHO = ["A student", "A teacher", "Someone who works here (not a teacher)", "A visitor", "Someone else"];
const IV = ["Who did you talk to? (no names)", "What did they say? In their words", "What single story did this break, or show?", "They agreed we can share this with our class, without their name"];
const IVT = ["who", "text", "text", "consent"];
const IVT2 = ["who", "guess", "said", "story", "headline", "consent", "dare"];
const iv = (guessQ, dare) => ["Who are you going to ask? (no names)", guessQ || "Our guess, BEFORE we ask: what will they say?", "What did they actually say? In their words", "The single story in our guess, in one line", "Your Christmas Gazette headline (tabloid style, CAPITALS welcome)", "They agreed we can share this with our class, without their name", `Elf Dare: ${dare}. Tick if you did it (+5 if your teacher believes you)`];

FRIS.push({ id: "f4", name: "Christmas Special · The Second Story", lesson: "Lesson 2 · Single story", theme: "xmas", gazette: true, jumper: true, mins: 25,
  intro: "Everyone has a single story about Christmas: the advert one. Guess what people will say, then go and interview them and find the second story. The best finds make the front page of the Christmas Gazette.",
  teamNames: ["The Sprout Squad", "Rudolph's Reckoners", "The Tinsel Tribunal", "Brian and the Mince Pies", "Elf Assessment", "The Naughty List", "Jingle Bell Rockers", "Silent Nightshift", "The Cracker Jokers", "The Mistletoe Mob", "Pigs in Blankets", "Gerald's Grotto", "The Bauble Bureau", "Sleigh Queens"],
  rules: ["<b>Guess first, always.</b> Lock in your guess on the phone before you ask. No peeking, no changing it.", "<b>Ask first.</b> Say it's for a class game, it's anonymous, and they can say no.", "<b>No names, no photos, no recordings of people.</b> Type what they said. Tip: use the microphone on your phone keyboard.", "Don't interrupt lessons or meetings. Two minutes per interview, max.", "Silly is good. Mean isn't. Laugh <i>with</i> people, never at them."],
  extra: [
    `<div class="big">Guess first, then ask</div><p class="lead">Before every interview, your team types what you think the person will say, and <b>locks it in</b>. Then you go and ask.</p><p class="lead">The gap between your guess and their answer is your single story, written down by you. Big gap, big story.</p><p class="lead" style="color:var(--pink);font-weight:700">We guessed: "She wanted to be a teacher, obviously."<br>She said: "A stunt driver."</p>`,
    `<div class="big">🧝 Elf Dares</div><ul class="hlist"><li>Every mission comes with a silly dare. Pull it off during the interview: <b>+5</b></li><li>Honour system: tick it on the phone, and your teacher decides whether to believe you</li><li>Ask nicely. If someone doesn't want to play along, skip the dare, not the interview</li></ul><div class="big" style="margin-top:24px">The Worst Christmas Advert</div><p class="lead">Mission 6 is written on the phone and <b>performed live</b> at the end. 20 seconds. Rehearse it on the way back.</p>`
  ],
  score: ["<b>6 missions:</b> approved = 10 pts, Gazette front page ★ = 15 pts", "<b>🧝 Elf Dares:</b> +5 each, if your teacher believes you", "<b>🎄 Christmas jumper</b> in your team: +5. Show your teacher now", "<b>4 cracker cards</b> hidden in the building: 5 pts to find one, 5 more for the right answer", "<b>🏆 Gazette Awards:</b> the class votes at the end. Each award is +10"],
  ready: "Pick an interviewer, a typist and a dare-doer. Swap jobs every mission.",
  listNote: "Guess before you ask. Ask first. No names, no photos of people.",
  missions: [
    { id: "x1", photo: false, ft: IVT2, f: iv(null, "open the interview with 'Breaking news from the North Pole…'"), tag: "Interview · guess first", t: "Teacher Unwrapped", brief: "Find a teacher who doesn't teach you. Guess first, then ask: 'What did you want to be when you were 12?'", hint: "Your guess is your single story about teachers. Write it honestly. Then let them ruin it." },
    { id: "x2", photo: false, ft: IVT2, f: iv(null, "ask the question while holding a sprout, a bauble or a stapler"), tag: "Interview · guess first", t: "Worst Present Ever", brief: "Ask anyone: 'What's the worst present you've ever been given?' Follow-up: 'What did the giver assume about you?'", hint: "A bad present is just a single story with wrapping paper." },
    { id: "x3", photo: false, ft: IVT2, f: iv(null, "get them to rate their own answer out of 5 sleigh bells"), tag: "Interview · guess first", t: "The Invisible Elf", brief: "Interview someone whose work keeps the school running: reception, cleaning, the canteen, IT, the caretaker. Ask: 'What's one thing people don't know about your job?'", hint: "Lesson 2: whose story usually goes untold? Say thank you." },
    { id: "x4", photo: false, ft: IVT2, f: iv(null, "you both speak like a Christmas advert voiceover ('This… Christmas…')"), tag: "Interview · guess first", t: "Tradition Swap", brief: "Ask someone: 'What's a family tradition of yours that would surprise people?' It doesn't have to be Christmas.", hint: "Pickles on trees, KFC dinners, shoes by the fire: it's all out there." },
    { id: "x5", photo: false, ft: IVT2, f: ["Who are you going to ask? (no names)", "Our guess, BEFORE we ask: which song will they pick?", "The song they told us about, and where it's from", "What does the usual Christmas playlist leave out?", "Your Christmas Gazette headline (tabloid style, CAPITALS welcome)", "They agreed we can share this with our class, without their name", "Elf Dare: get them to hum along with you. Tick if you did it (+5 if your teacher believes you)"], tag: "Interview + hum it back", t: "Carol Karaoke Swap", brief: "Ask someone: 'What's a festive or winter song from your childhood?' Any culture, any language. Guess their song first. Then your team hums one line of it back to them. Badly is fine.", hint: "No recording. The humming is a gift, not evidence." },
    { id: "x6", photo: false, kind: "advert", ft: ["headline", "text", "text", "dare"], f: ["Your advert's title (it becomes your Gazette headline)", "Who's in it that Christmas adverts usually leave out?", "The 20-second script: who says or does what", "Elf Dare: Brian the seagull has a starring role. Tick if he does (+5)"], tag: "Write it, perform it live", t: "The Worst Christmas Advert", brief: "Write a 20-second advert for 'Christmas in Port Verity' starring the people the usual adverts leave out. Who works on Christmas Day? Who celebrates something else? Who's on their own? The best ones get performed live at the end.", hint: "Silly is good. Mean isn't: laugh with people, not at them." }
  ],
  awards: [
    { id: "a1", t: "Biggest Single Story Busted", q: "Whose guess was the most wrong? The bigger the gap, the bigger the bust.", from: ["x1", "x2", "x3", "x4", "x5"] },
    { id: "a2", t: "Worst Present in Port Verity", q: "The worst present the class heard about today.", from: ["x2"] },
    { id: "a3", t: "Best Headline", q: "The front page you'd actually buy.", from: ["x1", "x2", "x3", "x4", "x5", "x6"] },
    { id: "a4", t: "Best Christmas Advert", q: "Only vote for one you saw performed.", from: ["x6"] }
  ],
  cards: [
    { w: "TINSEL", t: "Christmas cracker", story: "Joke: What does Brian the seagull want for Christmas? Your chips. All of them. Merry Christmas.\n\nEvery Christmas advert shows one big family round one big table, laughing at a turkey.", q: "What is that advert?", opts: ["A fact about Christmas", "A single story about Christmas", "A tradition", "Good marketing, nothing more"], c: 1, why: "Lots of people spend December working, alone, travelling or celebrating something else. The advert is one story told so often it feels like the only one." },
    { w: "SPROUT", t: "Christmas cracker", story: "Joke: Why did Gerald's Christmas tree get a residency at the pier? Because of its sick drops. (Needles. Drops. Ask Gerald.)\n\nGerald gives Margaret a book called 'Knitting for Beginners'. Margaret has knitted for 60 years and hacks banks for a living.", q: "What did Gerald do?", opts: ["A thoughtful present", "He bought from a single story about grandmas", "Perspective-taking", "In-group bias"], c: 1, why: "He bought for 'a gran', not for Margaret. A bad present is a single story with wrapping paper." },
    { w: "CRACKER", t: "Christmas cracker", story: "Joke: Why was Kofi first to finish his Christmas dinner? He works nights. For him it was breakfast.\n\nThe class Christmas party is in a bar, late on a Friday night. Lena, Noor and Kofi don't come.", q: "What's most likely going on?", opts: ["They're antisocial", "Inclusion by default: the plan only suits some people", "They forgot", "They don't like Christmas"], c: 1, why: "Nobody banned them. The default (a bar, late, Friday) quietly left out people who don't drink, have caring duties or work nights." },
    { w: "REINDEER", t: "Christmas cracker", story: "Joke: What's Margaret's favourite carol? 'Silent Night'. Because she's already in your system.\n\nThe other reindeer wouldn't let Rudolph join in any games. Then one foggy night Santa needed his nose, and suddenly everyone loved him.", q: "What's the real lesson?", opts: ["Red noses are bad", "In-group/out-group: he was only accepted once he was useful to them", "Santa is a great manager", "Fog is dangerous"], c: 1, why: "The group only let him in when it suited them. Worth noticing who gets included only when they're useful." }
  ],
  debrief: ["Whose guess was most wrong? What was the guess based on?", "Where did our guesses come from: experience, adverts, films, or nothing at all?", "Whose story did your advert add? Who is still missing?"],
  portfolio: ["What did I do? One interview: our guess, and what they really said", "What did I learn? The single story behind our guess (use the Lesson 2 concepts)", "What will I do next time? How I'll ask instead of assume"]
});

export const POINTS = { ok: 10, star: 15, cardFound: 5, cardRight: 5, dare: 5, jumper: 5, award: 10 };
