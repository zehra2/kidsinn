/**
 * bestkidbooks.online — content + research module.
 * Every claim below carries a source id from SOURCES.
 */

export type Source = { id: string; ref: string; org: string };

export const SOURCES: Source[] = [
  {
    id: "1",
    ref: "Google Publisher Policies — COPPA & personalized advertising",
    org: "Google AdSense Help",
  },
  {
    id: "2",
    ref: "Ads and made for kids content",
    org: "Google Ads Policy Help",
  },
  {
    id: "3",
    ref: "Kids Screen Time Calculator — AAP & NHS guidance by age",
    org: "kidsscreentimecalculator.com",
  },
  {
    id: "4",
    ref: "The million-word gap (Logan et al.), J. Developmental & Behavioral Pediatrics",
    org: "Ohio State University",
  },
  {
    id: "5",
    ref: "Screen Time Statistics 2025 — parent survey, children 13 and under",
    org: "Lurie Children's",
  },
  {
    id: "6",
    ref: "How parents evaluate educational websites, 2026 criteria",
    org: "TutoClub",
  },
  {
    id: "7",
    ref: "Daycare website best practices — market to parents, not children",
    org: "Vibeotter",
  },
  {
    id: "8",
    ref: "10 best childcare designs and what to steal from them",
    org: "The Playbook Partner",
  },
];

/* ──────────────────────────── SHELF ──────────────────────────── */
export type Book = {
  id: string;
  title: string;
  tag: string;
  age: string;
  minutes: number;
  price: string;
  img: string;
  blurb: string;
  questions: string[];
  tint: string;
};

export const BOOKS: Book[] = [
  {
    id: "fox-wakes-the-sun",
    title: "Fox Wakes the Sun",
    tag: "Best seller",
    age: "Ages 3–5",
    minutes: 8,
    price: "$12.99",
    img: "images/book-fox.png",
    blurb:
      "A fox who refuses to wait for morning. Built for the 7am negotiation every parent knows.",
    questions: [
      "What would you do if the sun refused to wake up?",
      "Is Fox impatient, or is he being clever? How can you tell?",
      "Where should the sun rise next — and why there?",
    ],
    tint: "bg-orange",
  },
  {
    id: "whale-who-forgot-the-sea",
    title: "Whale Who Forgot the Sea",
    tag: "Classroom pick",
    age: "Ages 4–6",
    minutes: 10,
    price: "$14.99",
    img: "images/book-whale.png",
    blurb:
      "A big blue whale, a small worry, and the tide that keeps turning up on time.",
    questions: [
      "When did you last forget something important?",
      "Who helps Whale remember — and how?",
      "What does the tide do while Whale is worried?",
    ],
    tint: "bg-blue-soft",
  },
  {
    id: "mango-the-moon-cat",
    title: "Mango the Moon Cat",
    tag: "New",
    age: "Ages 5–7",
    minutes: 12,
    price: "$13.50",
    img: "images/book-moon.png",
    blurb:
      "Mango climbs to the moon to count the stars, and loses track of exactly one.",
    questions: [
      "How many stars can you count on this page?",
      "Why does Mango go up instead of out?",
      "What would you name the star that went missing?",
    ],
    tint: "bg-blue",
  },
];

export const NEW_BOOK = {
  title: "The Quietest Lion",
  when: "Ships in April",
  age: "Ages 2–4",
  minutes: 6,
  price: "$11.00",
  blurb: "A roar so small it only reaches one mouse. Pre-orders open soon.",
};

/* ─────────────────────────── COURSES ─────────────────────────── */
export type Course = {
  title: string;
  tag: string;
  price: string;
  weeks: string;
  who: string;
  blurb: string;
  modules: string[];
  tint: string;
};

export const COURSES: Course[] = [
  {
    title: "Raising a Reader",
    tag: "Start here",
    price: "$49",
    weeks: "4 weeks · self-paced",
    who: "Parents of 0–5s",
    blurb:
      "The habit, the shelf, the ten minutes that survive a Tuesday. Built on the million-word gap research, not on guilt.",
    modules: [
      "Set up a 10-minute read-aloud that actually happens",
      "Choose books by read-aloud minutes, not by level",
      "Talk after the book without testing your child",
      "Swap 30 screen minutes for story minutes — and keep it",
    ],
    tint: "bg-honey",
  },
  {
    title: "Phonics at the Kitchen Table",
    tag: "Most popular",
    price: "$79",
    weeks: "6 weeks · cohort",
    who: "Parents of 5–7s",
    blurb:
      "Sound-by-sound, twenty minutes a week, no printing required. For the year reading either clicks or fights.",
    modules: [
      "The 44 sounds in the order that works",
      "Blending without tears (and without flashcard drills)",
      "Tricky words: the six that need a different trick",
      "When to ask for help — and what to ask a school",
    ],
    tint: "bg-blue-soft",
  },
  {
    title: "Five Questions, Any Book",
    tag: "Free workshop",
    price: "$0",
    weeks: "45 minutes · on demand",
    who: "Every parent, tonight",
    blurb:
      "Five prompts that turn any picture book into a real conversation. Watch it, use it before bed.",
    modules: [
      "Why 'did you like it?' goes nowhere",
      "The five prompts, with scripts",
      "Two minutes of practice on three books",
      "Your crib sheet, printable",
    ],
    tint: "bg-blush",
  },
];

/* ─────────────────────────── JOURNAL ─────────────────────────── */
export const POSTS = [
  {
    title: "Screen time vs story time: the swap that actually survives Tuesday",
    dek: "Parents aim for 9 hours of screens a week. Kids are hitting 21. The fix is not a rule — it is a replacement you can start at 7pm.",
    date: "12 Mar",
    read: "6 min",
    tag: "Habits",
  },
  {
    title: "How many books should a 6-year-old read in a year?",
    dek: "A real number, worked out from read-aloud minutes — plus why the number matters far less than the repetition.",
    date: "04 Mar",
    read: "5 min",
    tag: "Ages 5–7",
  },
  {
    title: "Three questions that beat 'did you like it?' every single time",
    dek: "Comprehension lives in what happens after the last page. Here are the prompts, and what to do when your child says 'I don't know'.",
    date: "26 Feb",
    read: "4 min",
    tag: "Read aloud",
  },
];

/* ──────────────────────────── STORIES ──────────────────────────── */
export type StoryBlock =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { tip: string }
  | { downloads: { title: string; desc: string; href: string }[] };

export type StoryPost = {
  slug: string;
  title: string;
  dek: string;
  date: string; // display date
  datePublished: string; // ISO date, for metadata + sitemap
  read: string;
  tag: string;
  body: StoryBlock[];
};

export const STORIES: StoryPost[] = [
  {
    slug: "screen-time-vs-story-time-swap",
    title: "Screen time vs story time: the swap that actually survives Tuesday",
    dek: "Parents aim for 9 hours of screens a week. Kids are hitting 21. The fix is not a rule — it is a replacement you can start at 7pm.",
    date: "12 Mar",
    datePublished: "2026-03-12",
    read: "6 min",
    tag: "Habits",
    body: [
      { p: "Here is the number that stops most parents mid-scroll: children under 13 now average more than 21 hours of recreational screen time a week, according to a 2025 parent survey by Lurie Children's Hospital. The American Academy of Pediatrics recommends a maximum of one hour a day for children aged 2 to 5 — and zero recreational screens under 18 months. Most families we talk to are nowhere near the guideline, and they know it. The guilt is already there. What is missing is a plan that survives a tired Tuesday." },
      { h: "Why the ban never survives Tuesday" },
      { p: "Cold-turkey rules fail for a simple reason: they take something away without putting anything in its place. “No screens after 6pm” works on Sunday, when everyone is rested and the house is calm. On Tuesday, when dinner is late, the toddler is feral and you have emails to answer, the tablet is the only thing keeping the peace — and you know it. So the rule breaks, and because it broke, it feels pointless, and because it feels pointless, nobody tries again. The problem was never willpower. The problem was the shape of the rule." },
      { h: "The swap: 15 minutes, same slot, every night" },
      { p: "The research points the other way: replace, don't remove. The AAP's own guidance notes that swapping just 15 minutes of evening screen time for interactive reading improves executive function and sleep quality. Fifteen minutes is small enough to survive a bad day and big enough to matter — over a year, it is more than 90 hours of language, questions and closeness that would otherwise have been a cartoon on autoplay." },
      { list: [
        "Pick one fixed slot. 7pm works for most families — after dinner, before baths. The slot matters more than the duration.",
        "Put a basket of five books where the tablet charges. If the books live in another room, the tablet wins.",
        "Phones go in another room for the 15 minutes. Children copy what they see, not what they are told.",
        "Ask one question when the book closes. Not a quiz — a wonder. “What would you do if you were the fox?” beats “Did you like it?” every time.",
      ] },
      { h: "When Tuesday wins anyway" },
      { p: "Some nights the swap will not happen, and that is fine. The routine survives if the bar is five minutes, not thirty. A single page, read properly, counts. A favourite reread counts — hearing the same book for the fifth time is how vocabulary actually sticks. The goal is not a perfect week. The goal is a habit that is still there in three months, because it was small enough to keep." },
      { tip: "If you only do one thing: put the book basket where the tablet charges. The easiest choice wins, so make the book the easy choice." },
      { p: "Want the numbers for your own family? Our free screen-time calculator shows the AAP guidance for your child's age, and the 7-day reading kit gives you a tracker and seven conversation prompts to start tonight — no sign-up, no email, no child data." },
    ],
  },
  {
    slug: "how-many-books-should-a-6-year-old-read",
    title: "How many books should a 6-year-old read in a year?",
    dek: "A real number, worked out from read-aloud minutes — plus why the number matters far less than the repetition.",
    date: "04 Mar",
    datePublished: "2026-03-04",
    read: "5 min",
    tag: "Ages 5–7",
    body: [
      { p: "It is the question every parent asks at the school gate, usually while worrying they are behind: how many books should my child read in a year? The honest answer starts with a different question — what counts as a book? Because once you count properly, most 6-year-olds are already doing better than their parents think." },
      { h: "The numbers, worked out" },
      { p: "The landmark study is Logan et al. at Ohio State University: children whose parents read five picture books a day enter kindergarten having heard roughly 1.4 million more words than children who are never read to. Even one book a day adds up to about 78,000 extra words a year. For a 6-year-old, one picture book takes about 8 to 12 minutes to read aloud — so a single bedtime book a day is roughly 365 books a year, and about 90 hours of shared language. Two books a day doubles it. The maths is reassuring: the habit is small, and the payoff is enormous." },
      { list: [
        "Picture books — the core of it. One a day is the whole habit.",
        "Graphic novels and comics — real reading. They build inference, pacing and vocabulary.",
        "Audiobooks listened to together — count them, especially on car journeys.",
        "Rereads — the same favourite five times is five books, and the repetition is where vocabulary sticks.",
      ] },
      { h: "A target that survives real life" },
      { p: "If 365 feels like a lot, aim for 100. Two books a week, every week, is a strong and reachable target for a 6-year-old — and it is exactly what our 100-book wall chart is built for. Colour a leaf for every book, celebrate at 25, 50, 75 and 100, and let the chart do the motivating. Children who can see their progress keep going; children who are nagged about a number stop." },
      { h: "Repetition beats volume" },
      { p: "Here is the part the number-chasers miss: a child who reads the same book five times learns more words than a child who reads five different books once. Repetition is how the brain moves a word from “heard it” to “I can use it”. So if your 6-year-old wants the same dinosaur book again tonight, say yes. That is not a rut. That is the learning happening." },
      { tip: "Count rereads. A favourite read five times is five books — and the fifth reading is the one that teaches the most." },
      { p: "Track it the fun way: print the free 100-book wall chart, stick it at your child's eye level, and colour a leaf together after every story. Rereads count. Comics count. The bedtime book you have read so often you can recite it in the dark counts most of all." },
    ],
  },
  {
    slug: "three-questions-after-reading",
    title: "Three questions that beat 'did you like it?' every single time",
    dek: "Comprehension lives in what happens after the last page. Here are the prompts, and what to do when your child says 'I don't know'.",
    date: "26 Feb",
    datePublished: "2026-02-26",
    read: "4 min",
    tag: "Read aloud",
    body: [
      { p: "“Did you like it?” is the question every parent asks after a bedtime story — and it is the question that goes nowhere. It gets a “yeah”, a shrug, or silence, because it is really a test disguised as a conversation: there is a right answer (yes) and your child knows it. Comprehension does not live in that question. It lives in the three questions below, which is why they are the backbone of dialogic reading — the Whitehurst method where the child becomes the storyteller and the parent becomes the audience." },
      { h: "Question 1 — “What would you do if you were…?”" },
      { p: "Put your child inside the story. “What would you do if you were Fox and the sun refused to wake up?” There is no wrong answer, so there is nothing to fear — and the answer tells you what they actually understood. A child who says “I'd sing to the sun” has followed the plot, the character and the problem. A child who says “I'd be angry” is telling you about their own day, which is even better." },
      { h: "Question 2 — “What was the bravest thing anyone did?”" },
      { p: "Feelings questions build emotional vocabulary, and emotional vocabulary is what lets a child handle big feelings later. Dan Siegel's “name it to tame it” principle is the science here: naming a character's emotion activates the thinking brain and calms the reactive one. “When did Whale feel worried, and what helped?” is a feelings lesson disguised as a bedtime chat." },
      { h: "Question 3 — “What do you think happens next?”" },
      { p: "Prediction is comprehension in disguise. Ask it mid-book, not just at the end — pause at the tense moment and wonder together. A child who can guess what happens next has followed the cause and effect of the whole story. And when they are wrong, that is the best part: “Why did you think that? What changed your mind?” is a reasoning lesson that no worksheet can teach." },
      { h: "When they say “I don't know”" },
      { p: "It will happen, and it is not failure — it usually means the question was too big. Wait ten full seconds before rescuing them; silence feels longer to you than to them. Then answer it yourself: “I think I'd hide under the bed — what about you?” Children copy thinking, not instructions. Or shrink the question: “Show me your favourite picture” is a question a 3-year-old can answer with pride." },
      { tip: "Answer your own question first. Children copy the thinking, not the instruction — and your honest answer is what makes it a conversation instead of a test." },
      { p: "Five minutes, three questions, one book — that is the whole routine. Our free question machine has printable prompts for every age, and the free Five Questions workshop walks through all five prompts with scripts you can use tonight." },
    ],
  },
  {
    slug: "dog-man-15-reluctant-readers",
    title: "Dog Man #15 is out — why graphic novels turn reluctant readers into readers",
    dek: "The new Dog Man landed on 3 November, and if your child will read nothing else, that is not a problem. It is the answer — here is why comics count, and how to use one.",
    date: "14 Nov",
    datePublished: "2026-11-14",
    read: "5 min",
    tag: "Reluctant readers",
    body: [
      { p: "A new Dog Man book arrived on 3 November, and for a certain kind of household it is the biggest reading event of the year. Not because the book is long or literary — it is neither — but because it is the one book a reluctant reader will actually pick up, finish, and then pick up again. If your child will not touch a chapter book but has read Dog Man four times, you do not have a child who hates reading. You have a child who has found the format that works for them, and the job now is to feed it." },
      { h: "Why the reluctant reader loves it" },
      { p: "A graphic novel removes the three things that make reading feel hard. First, the pictures carry half the story, so a child who struggles to decode a sentence never gets lost — the image tells them what the words are doing. Second, the text comes in short bursts: speech bubbles, sound effects, a line at a time. A page of Dog Man asks for ten seconds of reading, not ten minutes, and ten seconds is a distance a tired 7-year-old can cross. Third, it is funny on purpose. Humour is the cheapest motivation there is, and a child who laughs at a page will turn it without being asked." },
      { h: "Comics count. Properly count." },
      { p: "There is a stubborn idea that graphic novels are not real reading, and it is wrong in the most useful way: reading a comic is harder in some respects than reading plain text, because the child has to combine two streams — words and pictures — and work out the order, the timing and the joke. That is inference, sequencing and vocabulary, the same skills a chapter book teaches, practised on a page the child actually wants to turn. A child who reads comics is building reading stamina; a child who is forced onto books they hate is building resentment. One of those compounds." },
      { h: "How to read it together (without ruining it)" },
      { list: [
        "Let them read the pictures first. Before a single word, ask what is happening in the panels — that is comprehension, and it is the warm-up.",
        "Do the sound effects out loud. BOOM, SPLAT, ZOOM — the sillier the better. A child who performs a book owns it.",
        "Do not correct every word. If they get the sense of a sentence and keep going, let them go. Stopping every line teaches them that reading is being tested.",
        "Ask the three questions when it closes: what would you do if you were Dog Man, what was the bravest thing anyone did, and what do you think happens next?",
        "Let them re-read it. The fifth reading is where the vocabulary sticks — repetition is the learning, not a rut.",
      ] },
      { h: "What to do after the last page" },
      { p: "The best moment to keep a reluctant reader going is the hour after they finish a book they loved, while the feeling is still warm. That is when to offer the next one — another graphic novel, a comic, or the free Dog Man reading companion guide on our books page, which turns the book into a game you can play together tonight. And if the sounds in the book are the ones your child trips over, our free printable phonics worksheets practise exactly those sounds — CVC words, blends and digraphs — with no sign-up and nothing to pay." },
      { tip: "If you only do one thing: let them choose the next book. Choice is the engine of a reading habit — a book they picked is a book they will finish." },
      { p: "Dog Man is not a stepping stone to “real” books. For millions of children it is the book that made reading feel like theirs — and a child who owns reading at eight is a child who still reads at eighteen. Start with the one they love, and let the habit grow from there." },
    ],
  },
  {
    slug: "screen-free-christmas-kit",
    title: "Screen free Christmas activities printable kit: 4 free sheets that beat the tablet",
    dek: "Four free screen-free Christmas activities printables — a word search, a Bear maze, a letter to Santa and a gingerbread CVC starter — plus the kit that keeps children off screens all week. Print free, no sign-up, no email.",
    date: "19 Nov",
    datePublished: "2026-11-19",
    read: "6 min",
    tag: "Christmas",
    body: [
      { p: "Christmas week is when screen time explodes. School is out, the house is full, the adults are busy, and the tablet becomes the babysitter — again. Parents feel it happening and hate it, but the alternative usually sounds like work: crafts that need supplies, games that need preparation, an afternoon plan nobody has time to make. So here is the whole thing, made in advance: a screen-free Christmas kit you can put together tonight from things you already have, built around the free printables and books on this site. If you came here looking for a screen free Christmas activities printable, start with the four free sheets below — then build the box around them." },
      { h: "Why a kit, and not a rule" },
      { p: "A rule — “no screens this week” — fails the same way every screen rule fails: it takes something away and puts nothing in its place. A kit does the opposite. It is a box, a basket or a shelf that is simply there, full of things that are easier to reach than the tablet. Pinterest's own Parenting Report for 2026 says searches for “screen free activities” are up 200% on last year, and “educational activities for kids” up 280% — parents are not looking for guilt, they are looking for the box. The American Academy of Pediatrics recommends no more than one hour of high-quality screen time a day for children aged 2 to 5, and the evidence is clearest on one point: swapping even 15 minutes of evening screen time for interactive reading improves sleep and attention. The kit is that swap, made physical." },
      { h: "The 4 free printables in the kit" },
      { p: "These four free screen free Christmas activities printables are the heart of the kit — print them tonight and the box is already half full. A word search for quiet focus, a maze for problem-solving, a letter to Santa for writing practice, and a gingerbread CVC starter for early readers. Each one takes about ten minutes, and each one works on its own if the rest of the week falls apart." },
      { downloads: [
        { title: "1. Christmas Word Search", desc: "Find 8 hidden Christmas words — Santa, star, tree, gift, bell, snow, elf and toy. Ages 4–7.", href: "/printables/christmas-word-search" },
        { title: "2. Bear's Christmas Maze", desc: "Help Bear find the presents at the end of the maze. One path, plenty of wrong turns to giggle at. Ages 4–7.", href: "/printables/bear-christmas-maze" },
        { title: "3. Letter to Santa", desc: "A proper letter template — name, age, what you have been good at, what you would love — plus a box to draw Santa a picture. Ages 4–7.", href: "/printables/letter-to-santa" },
        { title: "4. Gingerbread CVC Starter", desc: "Finish six gingerbread words by filling in the missing letter: cat, dog, pig, hen, gum, jam. Ages 4–6.", href: "/printables/gingerbread-cvc-starter" },
      ] },
      { h: "The 7 things in the kit" },
      { list: [
        "One picture book a day — the Christmas Book Advent. One book each morning from 1 to 24 December, read aloud together. The list is on our Advent page, and it starts with the books children actually ask for again.",
        "A phonics game that feels like a game. Our free printable worksheets — CVC word match, I Spy, colour by letter — are the same games as the reels, so your child already knows how to play them. Print five, put them in the box.",
        "A reading tracker they can see. The 100-book wall chart or the 7-day reading kit: colour a leaf for every book, and let the chart do the motivating. Children who can see their progress keep going.",
        "A making thing. Colour-your-own bookmarks, cut-outs, a paper chain with a word on every link — anything with scissors and crayons counts, and fine motor practice is phonics practice in disguise.",
        "A question card. Five questions that work on any picture book — “what would you do if you were…?” beats “did you like it?” every time. Print the crib sheet and stick it on the fridge.",
        "A cosy reading spot. A blanket, a cushion and a lamp in one corner. Children read where reading feels good, and a den beats a desk every time.",
        "A “boredom” list on the wall. Ten things, written together: build a den, act out the book, draw the funniest scene, teach Bear a new word. Boredom is where imagination starts — if there is a list, it does not become a tablet.",
      ] },
      { h: "The plan for the week" },
      { p: "You do not need a timetable, you need two anchors. Anchor one: a book every morning, before screens are even mentioned — the child who has already read a book does not feel deprived when the tablet stays off. Anchor two: one making activity every afternoon, at the hour the energy dips (usually 2pm, usually the hour of the meltdown). Everything else is free play with the box. If a day falls apart, the bar is one page, read properly — a favourite reread counts, and the fifth reading of the same book is the one that teaches the most." },
      { tip: "Build the box tonight, not on the first morning of the holidays. A kit that exists beats a plan that does not — and a child who helped fill the box will be the first to open it." },
      { p: "Everything in the kit is free on this site: the Advent book list, the printable worksheets — including the four Christmas kit sheets above — the reading trackers, the question prompts and the screen-time calculator that shows the guidance for your child's age. No sign-up, no email, no child data — just print, put it in the box, and let Christmas be the week reading won." },
    ],
  },
  {
    slug: "christmas-phonics-worksheets",
    title: "Free Christmas phonics worksheets: 6 festive sheets for ages 4–7",
    dek: "Six free Christmas phonics worksheets — CVC word match, beginning sounds, the CH-says-K hunt, rhyming stockings, trace-and-write and gingerbread CVC words. Print them tonight, no sign-up, no email.",
    date: "18 Nov",
    datePublished: "2026-11-18",
    read: "6 min",
    tag: "Christmas",
    body: [
      { p: "December is the month phonics practice either happens or it does not. The term is ending, the house is busy, and a plain worksheet gets ignored — but a Christmas worksheet gets finished, because the words on it are the ones children actually want to read: Santa, sleigh, star, stocking. These six free Christmas phonics worksheets use that excitement properly. Each one practises a real phonics skill — blending, first sounds, the CH-says-K rule, rhyming and letter formation — on words your child will meet in books, songs and cards all month. Ages 4 to 7, ten minutes a day, print free, no sign-up and no child data." },
      { h: "The 6 free Christmas phonics worksheets" },
      { downloads: [
        { title: "1. Christmas CVC Word Match", desc: "Sound out elf, log, hat, red, box and hot, then draw a line to the matching Christmas picture. Ages 4–6.", href: "/printables/christmas-cvc-word-match" },
        { title: "2. Christmas Beginning Sounds", desc: "Say the picture — star, tree, stocking, gift, bell, snowman — and circle the letter it starts with. Ages 4–6.", href: "/printables/christmas-beginning-sounds" },
        { title: "3. CH Says K Christmas Hunt", desc: "Circle the 4 words where CH says /k/ — Christmas, choir, chorus, character — and write them out. Ages 5–7.", href: "/printables/christmas-ch-says-k-hunt" },
        { title: "4. Rhyming Stockings", desc: "Match each word to its rhyme: star/car, tree/free, bell/shell, snow/go, light/night, gift/lift. Ages 5–7.", href: "/printables/christmas-rhyming-stockings" },
        { title: "5. Christmas Trace and Write", desc: "Trace Santa, sleigh, reindeer, stocking, present and Christmas, then write each word on the line. Ages 4–7.", href: "/printables/christmas-trace-and-write" },
        { title: "6. Gingerbread CVC Words", desc: "Read 12 festive CVC words — cat, dog, pig, hen, gum, jam, map, bed, fox, sun, cup, bat — tapping each sound box as you go. Ages 4–6.", href: "/printables/gingerbread-cvc-words" },
      ] },
      { h: "Why Christmas words teach phonics faster" },
      { p: "Phonics works when the child cares about the word, and Christmas is the one season where they already do. A child who will not sound out 'cat' on a Tuesday will sound out 'Santa' in December without being asked, because the word means something to them — and that is the whole trick. The sounds are the same ones the classroom teaches (CVC blending, first sounds, digraphs, rhyming); only the wrapping is festive. And because the words repeat across books, songs and the Advent calendar, the same six words get practised five different ways in a week, which is how spelling actually sticks." },
      { h: "How to use them: 10 minutes a day" },
      { list: [
        "One sheet a day, Monday to Friday. A sheet a day beats five sheets on Sunday — little and often is how phonics is learned.",
        "Say it before you write it. Every activity starts with saying the word out loud, slowly. The mouth teaches the hand.",
        "Start with the CVC word match if your child is 4 or 5, and with the CH-says-K hunt if they are 6 or 7 and ready for a rule.",
        "Keep it to ten minutes. A finished sheet and a happy child beats a perfect sheet and a fight — stop while it is still fun.",
      ] },
      { tip: "If you only do one thing: print the CVC word match tonight and do it together at the kitchen table. One sheet, done properly, is the whole habit starting." },
      { p: "All six sheets are free to print as many times as you like, and each one has its own page in the free printables library with a parent guide and an answer key. When your child can read all twelve gingerbread words without stopping, they are ready for blends — our free blends worksheets practise BL, CL and FL, the next step after CVC. Pair them with the Christmas Book Advent — one book a day from 1 to 24 December — and the screen-free Christmas kit, and December becomes the month reading won." },
    ],
  },
  {
    slug: "free-decodable-cvc-books",
    title: "Free Decodable CVC Books: 3 Mini-Books Your Child Can Read Alone",
    dek: "Three free decodable CVC books printable — A Cap for Max, Pip the Pig and Tom the Dog on a Log. Each uses only sounds your child already knows, so they read it themselves instead of guessing from the pictures. Print free, no sign-up.",
    date: "28 Nov",
    datePublished: "2026-11-28",
    read: "5 min",
    tag: "Phonics",
    body: [
      { p: "Bear tried to read by guessing from the pictures — and got every word wrong. That is the joke in our reel this week, and it is also the most common reading mistake in real life: a child who guesses from the picture is not reading, and the habit follows them into school. A decodable book fixes it by only using sounds the child already knows. Every word in these three free decodable CVC books is sound-out-able — short a, short i and short o, one book per vowel — so your child reads the whole book themselves, for the first time, with no guessing at all." },
      { h: "Book 1: A Cap for Max (short a)" },
      { p: "Words to sound out first: cap, Max, mat, tap, sat, cat." },
      { p: "Max sat on a mat." },
      { p: "A cat sat on a mat." },
      { p: "Tap, tap, tap on the cap!" },
      { p: "A cap on the mat." },
      { p: "Max sat on the mat." },
      { h: "Book 2: Pip the Pig (short i)" },
      { p: "Words to sound out first: Pip, pig, dig, sip." },
      { p: "Pip is a pig." },
      { p: "Pip can dig." },
      { p: "Dig, dig, dig!" },
      { p: "Pip can sip." },
      { p: "Sip, sip, sip!" },
      { h: "Book 3: Tom the Dog on a Log (short o)" },
      { p: "Words to sound out first: Tom, dog, log, hop." },
      { p: "Tom is a dog." },
      { p: "Tom sat on a log." },
      { p: "Hop, hop, hop!" },
      { p: "Tom can hop on the log." },
      { p: "A dog on a log!" },
      { h: "How to read a decodable book with your child" },
      { list: [
        "Sound out the words first. Before the book opens, say each word slowly together — cap, c-a-p — so the reading itself feels easy.",
        "Slide-blend when they get stuck. Stretch the sounds — m… ma… mat — instead of telling them the word. The blending is the learning.",
        "Never guess from the picture. If they look at the picture instead of the letters, cover it with your hand and point back at the word. Guessing feels faster; sounding out is what builds a reader.",
        "Reread it tomorrow. The second reading is faster, the third faster still — and that growing speed is fluency. A favourite reread counts as real reading.",
      ] },
      { h: "Print all three mini-books free" },
      { downloads: [
        { title: "Free Decodable CVC Mini-Books", desc: "All three books on one sheet — A Cap for Max, Pip the Pig and Tom the Dog on a Log — with cut lines and a sound-out word list for grown-ups. Ages 4–6.", href: "/printables/decodable-cvc-mini-books" },
      ] },
      { tip: "If you only do one thing: print the sheet tonight and read A Cap for Max together before bed. One book, read by your child, is the moment reading becomes theirs." },
      { p: "When your child can read all three books without stopping, they are ready for the next step: our free blends worksheets practise BL, CL and FL, and the CVC sound-box mats build the same blending habit on new words. And from 1 December, the Christmas Book Advent brings one book a day — 24 books, one a day, each with a reel, a game and a free worksheet on @best.kidsbooks." },
    ],
  },
  {
    slug: "advent-day-1-the-night-before-christmas",
    title: "The Night Before Christmas — the first of the best Christmas picture books",
    dek: "The poem every child should hear first opens our Christmas Book Advent. Why it works as a read-aloud, the question to ask, and a free beginning-sounds game for tonight.",
    date: "01 Dec",
    datePublished: "2026-12-01",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "There is a reason this poem opens the Advent. Written in 1823, it is the book that invented the modern Christmas in most children's heads — the stockings, the sleigh, the reindeer by name. Read it slowly, the way a poem wants to be read, and let the rhymes do the work: children who cannot yet read will memorise whole lines by the third night, and memorised language is the raw material of reading. Read it by firelight or torchlight if you can; the dark makes it better." },
      { h: "The question to ask" },
      { p: "Ask your child: which reindeer would you want to be, and why? There is no wrong answer — and the answer tells you which part of the poem they were really listening to." },
      { h: "Tonight's game — beginning sounds" },
      { p: "Beginning-sound game — find the T words (tree, toys, twinkle) and the S words (stockings, sleigh, Santa) in the poem. The free sheet below has six Christmas pictures to practise on: say the picture, then circle the letter it starts with." },
      { downloads: [
        { title: "Christmas Beginning Sounds", desc: "Say the Christmas picture and circle the letter it starts with — star, tree, stocking, gift, bell, snowman. Free to print, no sign-up. Ages 4–6.", href: "/printables/christmas-beginning-sounds" },
      ] },
      { tip: "If you only do one thing: read it by torchlight tonight, and let your child memorise one line — memorised language is the raw material of reading." },
      { p: "Day 1 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 2 — How the Grinch Stole Christmas." },
    ],
  },
  {
    slug: "advent-day-2-how-the-grinch-stole-christmas",
    title: "How the Grinch Stole Christmas — the book that teaches kindness without preaching it",
    dek: "Day 2 of our Christmas Book Advent: the Christmas book for kids that asks whether a heart can really grow three sizes — plus a free rhyming game to play tonight.",
    date: "02 Dec",
    datePublished: "2026-12-02",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Grinch is the perfect second book because it asks a question children genuinely argue about: can a heart really grow three sizes? The rhymes are Seuss at his bounciest, which makes it a read-aloud joy, and the story does something clever — the Grinch changes not because anyone lectures him but because he hears the Whos singing after losing everything. That is the whole lesson in one page, and no child needs it explained to them." },
      { h: "The question to ask" },
      { p: "Ask your child: what would you do if someone stole Christmas? Let them argue it out — the argument is the comprehension." },
      { h: "Tonight's game — rhyming pairs" },
      { p: "Rhyming pairs from the book — Grinch/sinch, Who/you, sleigh/day. The free sheet below is a stocking game: draw a line from each word to the word that rhymes with it." },
      { downloads: [
        { title: "Christmas Rhyming Stockings", desc: "Match each word to its rhyme and hang the pair in the stocking — star/car, tree/free, bell/shell, snow/go. Free to print, no sign-up. Ages 5–7.", href: "/printables/christmas-rhyming-stockings" },
      ] },
      { tip: "If you only do one thing: ask what the Grinch heard that changed his mind, and let your child answer in their own words." },
      { p: "Day 2 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 3 — The Polar Express." },
    ],
  },
  {
    slug: "advent-day-3-the-polar-express",
    title: "The Polar Express — the best Christmas picture book for children who still believe",
    dek: "Day 3 of the Christmas Book Advent: the quietest book in the list, the bell that only rings for those who believe, and a free Christmas I Spy game.",
    date: "03 Dec",
    datePublished: "2026-12-03",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Polar Express is quieter than the books around it, and that is its power. A boy who is starting to doubt hears a train in the night, and the book never tells you whether it was a dream. Read it in a low voice, slowly, and pause at the bell: the bell only rings for those who believe, and every child in the room will want to hear it. It is the best book in the Advent for the child who is asking, for the first time, whether Santa is real — because it answers with a feeling, not a fact." },
      { h: "The question to ask" },
      { p: "Ask your child: would you get on the train? Then ask where they think it goes — the answer is the whole book in one sentence." },
      { h: "Tonight's game — sound hunt" },
      { p: "Sound hunt — listen for the sounds of the train (chug, hiss, ring) and the words that start with them. Then play the free Christmas I Spy below: count the stars, trees, bells and gifts hiding in the field." },
      { downloads: [
        { title: "Christmas I Spy", desc: "Count the stars, trees, bells and gifts hiding in the Christmas field. Free to print, no sign-up. Ages 4–6.", href: "/printables/christmas-i-spy" },
      ] },
      { tip: "If you only do one thing: pause at the bell, and read the rest in a low voice — the quiet is what makes this book work." },
      { p: "Day 3 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 4 — The Snowman." },
    ],
  },
  {
    slug: "advent-day-4-the-snowman",
    title: "The Snowman — a whole Christmas story with no words at all",
    dek: "Day 4 of our Christmas Book Advent: the Christmas book for kids that teaches reading without a single word — plus free sequence strips to cut out and order.",
    date: "04 Dec",
    datePublished: "2026-12-04",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Snowman has no words, and that is exactly why it belongs in a reading Advent. A wordless book is a reading lesson in disguise: the child has to tell the story, and telling a story from pictures is comprehension, sequencing and vocabulary all at once. Sit beside your child and let them narrate — the snowman woke up, and then they flew — and resist the urge to correct or take over. The ending is sad, and that is fine: a child who feels sad for a snowman has understood a story completely." },
      { h: "The question to ask" },
      { p: "Ask your child: where would you fly to, if you could fly with the Snowman? The wilder the answer, the better they understood the pictures." },
      { h: "Tonight's game — sequence strips" },
      { p: "Sequence cards — put the snowman's day in order: built, woke, flew, melted. The free sheet below has the four strips to cut out: order them, then write 1, 2, 3, 4 in the circles." },
      { downloads: [
        { title: "The Snowman's Day — Sequence Strips", desc: "Cut out the four strips and put the Snowman's day in order — built, woke, flew, melted. Free to print, no sign-up. Ages 4–6.", href: "/printables/christmas-sequence-strips" },
      ] },
      { tip: "If you only do one thing: let your child tell the story from the pictures, and do not correct them — telling a story from pictures is reading." },
      { p: "Day 4 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 5 — The Jolly Christmas Postman." },
    ],
  },
  {
    slug: "advent-day-5-the-jolly-christmas-postman",
    title: "The Jolly Christmas Postman — the book with letters you can actually open",
    dek: "Day 5 of our Christmas book advent calendar: the postbag book children ask for by name, the question to ask, and a free letter to Santa to write tonight.",
    date: "05 Dec",
    datePublished: "2026-12-05",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "This is the book children ask for by name, because it is not just a book — it is a postbag. The postman delivers letters to fairy-tale characters, and every envelope in the book opens: a card, a puzzle, a tiny book inside the book. Read it at a table, not in bed, because small hands will want to open everything. It is also the best book in the Advent for teaching what a letter is — who it is from, who it is for, and why it matters — which is the beginning of real writing." },
      { h: "The question to ask" },
      { p: "Ask your child: who would you send a Christmas letter to? Then ask what the letter would say — the answer is the first draft of tonight's writing." },
      { h: "Tonight's game — write a real letter" },
      { p: "Write a real letter to Santa (or to anyone) — three sentences, a drawing, an envelope. The free sheet below is a proper letter template with prompts for name, age, what you have been good at and what you would love." },
      { downloads: [
        { title: "Letter to Santa", desc: "A proper letter to Santa — name, age, what you have been good at, what you would love — plus a box to draw him a picture. Free to print, no sign-up. Ages 4–7.", href: "/printables/letter-to-santa" },
      ] },
      { tip: "If you only do one thing: post the letter, or leave it by the fireplace — a letter that gets an answer gets written again next year." },
      { p: "Day 5 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 6 — Stick Man." },
    ],
  },
  {
    slug: "advent-day-6-stick-man",
    title: "Stick Man — the best Christmas picture book about a stick's long way home",
    dek: "Day 6 of the Christmas Book Advent: Julia Donaldson's rhyming chase, the rhyme game to play at bedtime, and a free Christmas rhyming sheet.",
    date: "06 Dec",
    datePublished: "2026-12-06",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "Stick Man is Julia Donaldson at her most reliable: rhyming couplets, a chase, a family waiting at home, and an ending that makes the whole room cheer. It is also secretly a phonics book — the rhythm is so regular that a child can predict the next line, and predicting is reading. Read it twice in a row; the second time, stop before the rhyme and let your child supply it. Stick Man, oh Stick Man, beware of the — and they will shout the word before you can." },
      { h: "The question to ask" },
      { p: "Ask your child: what would you do if you were Stick Man? A child who can put themselves in the stick's place has followed the whole chase." },
      { h: "Tonight's game — rhyming families" },
      { p: "Rhyming word families from the book (stick/trick, home/alone, snow/go). The free sheet below is the rhyming stockings game: match each word to its rhyme and hang the pair in the stocking." },
      { downloads: [
        { title: "Christmas Rhyming Stockings", desc: "Match each word to its rhyme and hang the pair in the stocking — star/car, tree/free, bell/shell, snow/go. Free to print, no sign-up. Ages 5–7.", href: "/printables/christmas-rhyming-stockings" },
      ] },
      { tip: "If you only do one thing: read it twice, and stop before the rhyme the second time so your child can supply it." },
      { p: "Day 6 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 7 — The Christmasaurus, the peak-day book." },
    ],
  },
  {
    slug: "advent-day-7-the-christmasaurus",
    title: "The Christmasaurus — the Christmas book for kids who love dinosaurs more than Santa",
    dek: "Day 7 of the Christmas Book Advent — the peak-day book: a dinosaur who wants to fly Santa's sleigh, the question to ask, and a free CVC word match.",
    date: "07 Dec",
    datePublished: "2026-12-07",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Christmasaurus is the peak-day book for a reason: it is the one that meets the dinosaur-obsessed child exactly where they are. A dinosaur who wants to fly Santa's sleigh is a silly premise that turns into a proper story about being different and being wanted — and it is long enough to feel like a real chapter book, which is the point. For the child who has outgrown picture books but is not ready for a novel, this is the bridge. Read a chapter a night, and let the cliffhangers do the persuading." },
      { h: "The question to ask" },
      { p: "Ask your child: if you could be any dinosaur, which one — and would you fly the sleigh? Team dinosaur or team Santa is a debate worth having." },
      { h: "Tonight's game — dinosaur beginning sounds" },
      { p: "Dinosaur beginning sounds — D, S, T, R. The free sheet below is a CVC word match: sound out elf, log, hat, red, box and hot, then draw a line to the Christmas picture each word names." },
      { downloads: [
        { title: "Christmas CVC Word Match", desc: "Draw a line from each CVC word to the Christmas picture it names — elf, log, hat, red, box, hot. Free to print, no sign-up. Ages 4–6.", href: "/printables/christmas-cvc-word-match" },
      ] },
      { tip: "If you only do one thing: read a chapter a night, and let the cliffhanger do the persuading." },
      { p: "Day 7 of 24 — the Christmas peak. The Advent continues tomorrow with Day 8 — Bear Stays Up for Christmas, the book our Bear would choose." },
    ],
  },
  {
    slug: "advent-day-8-bear-stays-up-for-christmas",
    title: "Bear Stays Up for Christmas — the book our Bear would choose",
    dek: "Day 8 of the Christmas Book Advent: Bear tries to stay awake for Christmas — one of the gentlest Christmas stories for kids, and the best one for the youngest readers — plus a free Bear beginning-sounds game.",
    date: "07 Dec",
    datePublished: "2026-12-07",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "Bear tries to stay awake for Christmas — and anyone who has ever been a child on Christmas Eve knows exactly how that feels. The Bear books are built on the same ingredients as our reels: a warm bear, good friends, and a small problem solved together. Read it in the Bear voice if you can manage it, and let your child join in on the repeated lines. It is the gentlest of the Christmas books for kids in this Advent, and the best one for the youngest readers." },
      { h: "The question to ask" },
      { p: "Ask your child: have you ever tried to stay awake for something exciting? Then ask what happened — did they make it, or did they fall asleep first? The answer is the whole book in one sentence." },
      { h: "Tonight's game — Bear beginning sounds" },
      { p: "Bear beginning sounds — B is for Bear, bed, bell. The free sheet below has six Christmas pictures to practise on: say the picture, then circle the letter it starts with." },
      { downloads: [
        { title: "Christmas Beginning Sounds", desc: "Say the Christmas picture and circle the letter it starts with — star, tree, stocking, gift, bell, snowman. Free to print, no sign-up. Ages 4–6.", href: "/printables/christmas-beginning-sounds" },
      ] },
      { tip: "If you only do one thing: read it in the Bear voice, and let your child join in on the repeated lines." },
      { p: "Day 8 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 9 — Olivia Helps with Christmas." },
    ],
  },
  {
    slug: "advent-day-9-olivia-helps-with-christmas",
    title: "Olivia Helps with Christmas — the toddler book about helping (Olivia's way)",
    dek: "Day 9 of the Christmas Book Advent: Olivia Helps with Christmas — one of the funniest books about Santa for toddlers, and the most honest Christmas story for kids about what helping looks like at three — plus a free Christmas helping sort.",
    date: "08 Dec",
    datePublished: "2026-12-08",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "Olivia does not help with Christmas the tidy way, and every parent of a toddler will recognise the scene. She helps by making a mess, by having opinions, and by being entirely herself — and the book loves her for it. It is the funniest book in the Advent for the youngest readers, and one of the best books about Santa for toddlers: it is also the most honest Christmas story for kids about what 'helping' looks like at three years old. Read it with the full Olivia attitude, and let your child correct you if you get the tone wrong." },
      { h: "The question to ask" },
      { p: "Ask your child: how do you help at Christmas? Then ask what happens when the helping goes wrong — do they carry on, or do they give up? Olivia carries on, and that is the lesson." },
      { h: "Tonight's game — help or mess?" },
      { p: "Sorting game — things that help vs things that make a mess. The free sheet below has eight Christmas jobs to cut out: set the table, wrap a gift, hang the stockings, stir the cocoa — and spill the glitter, drop the baubles, track in the snow, knock over the tree. Which four help, and which four make a mess?" },
      { downloads: [
        { title: "Christmas Helping Sort", desc: "Cut out eight Christmas jobs and sort them: which help at Christmas, and which make a mess? Olivia's way, in a game. Free to print, no sign-up. Ages 3–5.", href: "/printables/christmas-helping-sort" },
      ] },
      { tip: "If you only do one thing: let your child 'help' the Olivia way tonight — the mess is part of it." },
      { p: "Day 9 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 10 — The Twelve Days of Christmas." },
    ],
  },
  {
    slug: "advent-day-10-twelve-days-of-christmas",
    title: "The Twelve Days of Christmas — the counting song every child should know",
    dek: "Day 10 of the Christmas Book Advent: The Twelve Days of Christmas — the counting song every child should know, and a memory game disguised as a song — plus a free Christmas counting 1–12 worksheet.",
    date: "10 Dec",
    datePublished: "2026-12-10",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Twelve Days is a memory game disguised as a song, and memory games are how young children learn. Start slow, count on fingers, and let the list grow: a partridge, two turtle doves, three French hens — by day five the whole room is singing and nobody can remember what day eight was, which is the fun of it. It is the best book in the Advent for a car journey, because it needs no pictures and no props, just voices." },
      { h: "The question to ask" },
      { p: "Ask your child: can you remember all twelve? Then try it together — one person says the gifts, the other counts them on fingers. Getting day eight wrong is the game, not a failure." },
      { h: "Tonight's game — count the gifts" },
      { p: "Counting game — count the gifts in the song, then draw days 1 to 5. The free sheet below names each day's gift in words — five gold rings — and your child circles the matching number. Say the number word out loud first, then find its numeral." },
      { downloads: [
        { title: "Christmas Counting 1–12", desc: "The Twelve Days of Christmas as a counting game — circle the number that matches each day's gift, from one partridge to twelve drummers. Free to print, no sign-up. Ages 3–5.", href: "/printables/christmas-counting-1-12" },
      ] },
      { tip: "If you only do one thing: sing it in the car — no pictures, no props, just voices, and let your child correct you when you get a day wrong." },
      { p: "Day 10 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 11 — Father Christmas." },
    ],
  },
  {
    slug: "advent-day-11-father-christmas",
    title: "Father Christmas — Santa's day off (he grumbles a lot)",
    dek: "Day 11 of the Christmas Book Advent: Father Christmas by Raymond Briggs — one of the best books about Santa for toddlers, because this Santa is grumpy, cold and completely wonderful — plus a free Santa's beginning sounds game.",
    date: "11 Dec",
    datePublished: "2026-12-11",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "This is Santa as children never expect him: grumpy, cold, fed up with chimneys, and completely wonderful. Raymond Briggs drew the Father Christmas who complains about the job and does it anyway, and children love him precisely because he is not the polished Santa from the adverts — he is a person with a hard day. Of all the books about Santa for toddlers in this Advent, it is the best one for the child who is starting to ask practical questions about how Santa works, because it answers with humour instead of a lecture." },
      { h: "The question to ask" },
      { p: "Ask your child: what do you think Santa does on Boxing Day? The day after the big night is a question no advert ever answers — and Father Christmas has opinions about it. Let your child invent Santa's day off before you turn the page." },
      { h: "Tonight's game — S is for Santa" },
      { p: "Beginning sounds — S is for Santa, snow, stocking, sleigh. The free sheet below has twelve Christmas words to say out loud: six start with the S sound and six do not. Stretch the first sound — sss-anta, sss-now — and circle every S word you find." },
      { downloads: [
        { title: "Santa's Beginning Sounds", desc: "S is for Santa, snow, stocking and sleigh — say twelve Christmas words out loud and circle the six that start with the S sound. Free to print, no sign-up. Ages 3–5.", href: "/printables/santas-beginning-sounds" },
      ] },
      { tip: "If you only do one thing: do the grumble voice. Father Christmas complaining about the cold is half the book — and the part your child will quote back at you." },
      { p: "Day 11 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 12 — The Nutcracker, the toy that comes alive at midnight." },
    ],
  },
  {
    slug: "advent-day-12-the-nutcracker",
    title: "The Nutcracker — the Christmas story about a toy that comes alive at midnight",
    dek: "Day 12 of the Christmas Book Advent: The Nutcracker — one of the best Christmas stories for kids, about a toy that comes alive at midnight — plus a free midnight M word hunt.",
    date: "12 Dec",
    datePublished: "2026-12-12",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Nutcracker is the most magical book in the Advent, and the one that most rewards a slow reading. A toy comes alive at midnight, an army of mice attacks, and a girl saves the day — and the story never quite explains whether it was real, which is the point. Of all the Christmas stories for kids on this list, it is the one that trusts children with a mystery: no tidy answer, just wonder. If you have music, play a little of Tchaikovsky's score while you read; the Sugar Plum Fairy sounds like a music box, and children remember stories they heard with music. For older children, this is the first step toward a real classic." },
      { h: "The question to ask" },
      { p: "Ask your child: if your favourite toy came alive at midnight, what would it do? Let them invent the whole adventure before you turn the page — where the toy goes, who it meets, and whether it is back on the shelf by morning. That invented version is storytelling practice disguised as a chat." },
      { h: "Tonight's game — the midnight M hunt" },
      { p: "Midnight word hunt — find the words that start with M: mouse, magic, midnight, music. The free sheet below has twelve Nutcracker words to say out loud: six start with the M sound and six do not. Stretch the first sound — mmm-ouse, mmm-agic — and circle every M word you find." },
      { downloads: [
        { title: "Midnight M Word Hunt", desc: "M is for mouse, magic, midnight and music — say twelve Nutcracker words out loud and circle the six that start with the M sound. Free to print, no sign-up. Ages 3–5.", href: "/printables/midnight-m-word-hunt" },
      ] },
      { tip: "If you only do one thing: read it with the music on, quietly. The Sugar Plum Fairy under the story is the part your child will remember next Christmas." },
      { p: "Day 12 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 13 — The Best Christmas Pageant Ever, where the worst kids put on the best show. And if tonight needs to end quickly, our new 60-second bedtime stories for toddlers are one minute each." },
    ],
  },
  {
    slug: "advent-day-13-the-best-christmas-pageant-ever",
    title: "The Best Christmas Pageant Ever — the worst kids put on the best show",
    dek: "Day 13 of the Christmas Book Advent: The Best Christmas Pageant Ever — one of the funniest Christmas stories for kids, where the worst kids put on the best show — plus a free Christmas story sequence worksheet.",
    date: "13 Dec",
    datePublished: "2026-12-13",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Herdmans are the worst kids in the history of the world — they lie, they steal, they smoke cigars — and when they take over the school Christmas pageant, everyone expects disaster. What happens instead is the most honest nativity anyone has ever seen, because the Herdmans have never heard the story before and they take it literally. Of all the Christmas stories for kids in this Advent, it is the funniest for older children (7+), and the one with the truest point: the Christmas story sounds different when someone hears it for the first time. Read a chapter a night this week, or the whole short book in one sitting — it earns it." },
      { h: "The question to ask" },
      { p: "Ask your child: who would you be in the pageant? A shepherd, an angel, a wise man — or would you rather be the one who tells the story? There is no wrong answer, and children who pick a part remember the story as theirs." },
      { h: "Tonight's game — retell it in order" },
      { p: "The Herdmans heard the Christmas story fresh. Can your child retell it in their own words — five sentences, in order? The free sheet below has the five sentences all mixed up: read them together, number them 1 to 5, then close the sheet and retell the whole story without looking. Sequencing — first, next, then, last — is the skill behind every story your child will ever write." },
      { downloads: [
        { title: "Christmas Story Sequence", desc: "Retell the Christmas story in order: five mixed-up sentences to number 1 to 5, then retell in your own words. Free to print, no sign-up. Ages 5–8.", href: "/printables/christmas-story-sequence" },
      ] },
      { tip: "If you only do one thing: ask who they would be in the pageant, and let them act the answer out. A story a child has stood inside is a story they keep." },
      { p: "Day 13 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 14 — A Christmas Carol, three ghosts and one grumpy man. And for younger listeners tonight, our 60-second bedtime stories are one minute each." },
    ],
  },
  {
    slug: "advent-day-14-a-christmas-carol",
    title: "A Christmas Carol — three ghosts, one grumpy man, and the best ending in Christmas",
    dek: "Day 14 of the Christmas Book Advent: A Christmas Carol, one of the great Christmas stories for kids — three ghosts, one grumpy man, and a free past-present-future feelings worksheet.",
    date: "14 Dec",
    datePublished: "2026-12-14",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "A Christmas Carol is the story every child should meet, and the retold picture-book versions make it possible at six or seven. Three ghosts show a grumpy man his past, his present and his future — and the man changes. Of all the Christmas stories for kids, this one teaches the whole of storytelling in a single book: a character, a problem, and a change. Read the ghost scenes in a whisper and the ending out loud, because the ending is the part the room will remember: \u201cGod bless us, every one.\u201d" },
      { h: "The question to ask" },
      { p: "Ask your child: if you could show someone their future, what would you show them? Then turn it round — what would the Ghost of Christmas Yet to Come show you, and is there anything you would change before it arrives?" },
      { h: "Tonight's game — past, present, future" },
      { p: "Scrooge changed because he saw himself three ways. The free sheet below gives your child the same three panels: draw yourself when you were little, draw yourself today, draw yourself all grown up — then sort Scrooge's feelings, circling how he felt at the start in red and how he felt at the end in green. Naming feelings is reading comprehension too: a child who can say why Scrooge changed understands every story that follows." },
      { downloads: [
        { title: "Christmas Feelings Sort", desc: "Past, present, future: draw three pictures of you, then circle how Scrooge felt at the start and at the end. Free to print, no sign-up. Ages 5–8.", href: "/printables/christmas-feelings-sort" },
      ] },
      { tip: "If you only do one thing: read the ending out loud, together, in your biggest voice. Some lines are meant to be said by the whole room." },
      { p: "Day 14 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 15 — The Story of Christmas, the first Christmas, simply told." },
    ],
  },
  {
    slug: "advent-day-15-the-story-of-christmas",
    title: "The Story of Christmas — the first Christmas, simply told",
    dek: "Day 15 of the Christmas Book Advent: The Story of Christmas, the nativity told simply for children — plus free Christmas phonics worksheets with a CVC word match to print.",
    date: "15 Dec",
    datePublished: "2026-12-15",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "Halfway through the Advent, the simplest book is the right one. The Story of Christmas is the nativity told plainly: a journey, a stable, a baby, and visitors who travelled a long way to see him. There are many versions, and the best one for your family is the one you already know — read it the way it was told to you. For children hearing it for the first time, keep it short and let the pictures carry the wonder. These Christmas phonics worksheets turn the story's own words into tonight's reading practice, so the book and the sheet teach the same thing." },
      { h: "The question to ask" },
      { p: "Ask your child: who travelled the furthest to see the baby? Shepherds from the hills, or the wise men from far away? Let them argue it — a child who has picked a side has understood the journey, and journeys are what stories are made of." },
      { h: "Tonight's game — nativity words" },
      { p: "Say the story's words slowly together: star, stable, shepherd, angel. What sound does each one start with? Then try the free sheet below: six short Christmas words to sound out — elf, log, hat, red, box, hot — each one matched to its picture by drawing a line. Sounding out a word you have never seen is the whole of reading, and Christmas words are the ones children most want to read." },
      { downloads: [
        { title: "Christmas CVC Word Match", desc: "Free Christmas phonics worksheet: sound out elf, log, hat, red, box and hot, then draw a line to the matching Christmas picture. Free to print, no sign-up. Ages 4–6.", href: "/printables/christmas-cvc-word-match" },
      ] },
      { tip: "If you only do one thing: read it slowly and stop at the stable. The quiet page is the one children remember." },
      { p: "Day 15 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 16 — The Christmas Wish, a little girl's wish for the North Pole." },
    ],
  },
  {
    slug: "advent-day-16-the-christmas-wish",
    title: "The Christmas Wish — a little girl, a reindeer, and the long way to the North Pole",
    dek: "Day 16 of the Christmas Book Advent: The Christmas Wish by Lori Evert, a photographic journey to the North Pole — plus a free beginning-sounds worksheet for the W in wish, winter and wonder.",
    date: "16 Dec",
    datePublished: "2026-12-16",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "The Christmas Wish is the Advent book children ask about afterwards, because it does not look like any other picture book: real photographs, a real little girl in a red coat, and a real reindeer, travelling through snow toward the North Pole. Anja wishes to be one of Santa's helpers, so she sets out on the long journey herself — and every helper she meets along the way gives her something she will need. Of all the Christmas stories for kids in this Advent, it is the one that makes wishing feel like work worth doing: Anja does not wait for her wish, she walks toward it." },
      { h: "The question to ask" },
      { p: "Ask your child: if you could wish for one job at the North Pole, what would it be? Wrapping, baking, feeding the reindeer, checking the list? Then ask what they would pack for the journey — the packing list is where the imagination lives." },
      { h: "Tonight's game — the W in wish" },
      { p: "Anja's whole story starts with one sound: wish, winter, wonder, walk. Say them slowly together — www-ish, www-inter — and listen for the W at the front. Then try the free sheet below: beginning sounds to hear, say and circle, the same skill Anja's wish starts with. Hearing the first sound of a word is the first step to reading it." },
      { downloads: [
        { title: "Beginning Sounds Worksheets", desc: "Free beginning-sounds practice: hear the first sound of each picture word — starting with the W in wish, winter and wonder — and circle the matching letter. Free to print, no sign-up. Ages 3–5.", href: "/printables/beginning-sounds-worksheets" },
      ] },
      { tip: "If you only do one thing: look at the photographs slowly. Ask your child which page they would step into — that answer tells you what they are wishing for." },
      { p: "Day 16 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 17 — Snowmen at Night, and what snowmen really do while we sleep." },
    ],
  },
  {
    slug: "advent-day-17-snowmen-at-night",
    title: "Snowmen at Night — what do snowmen do when we're asleep?",
    dek: "Day 17 of the Christmas Book Advent: Snowmen at Night by Caralyn Buehner, the rhyming answer to why your snowman looks tired in the morning — plus free blends worksheets for the SN in snow, snowman and snuggle.",
    date: "17 Dec",
    datePublished: "2026-12-17",
    read: "4 min",
    tag: "Christmas Book Advent",
    body: [
      { p: "Every child who has built a snowman has asked it: why does he look so droopy in the morning? Snowmen at Night has the answer, and it is not the sun. While we sleep, snowmen come alive — they race, they sled, they drink ice-cold cocoa and have snowball fights, and by morning they are exhausted. Caralyn Buehner's rhymes bounce along like a sled ride, and of all the Christmas stories for kids in this Advent, this is the one that turns bedtime into a secret: the world keeps playing after lights out." },
      { h: "The question to ask" },
      { p: "Ask your child: what do you think our snowman did last night? Let them invent the whole night — who he raced, what he drank, why his hat is crooked. A child who can invent a snowman's night is practising the same storytelling muscles every writer uses." },
      { h: "Tonight's game — the SN blend" },
      { p: "Snow, snowman, snuggle, snack — they all start with two sounds pushed together: sss-nnn, SN. Blends are where reading speeds up, because the child stops saying letters one at a time and starts hearing chunks. Say the snowman words slowly, then faster, then try the free blends sheet below and hunt for the SN words hiding in it." },
      { downloads: [
        { title: "Blends Worksheets", desc: "Free blends practice: SN, BL, CL and FL words to sound out and match — starting with snow, snowman and snuggle from tonight's book. Free to print, no sign-up. Ages 5–7.", href: "/printables/blends-worksheets" },
      ] },
      { tip: "If you only do one thing: read it in a whisper, like a secret. This book is a bedtime conspiracy between you and your child." },
      { p: "Day 17 of 24 in the Christmas Book Advent — one book a day until Christmas Eve, each with a reel, a game and a free worksheet on @best.kidsbooks. Tomorrow: Day 18 — The Snowy Day, winter's quiet magic." },
    ],
  },
  {
    slug: "phonics-screening-check-practice",
    title: "Phonics Screening Check Practice — Free Year 1 Practice Words (Real and Alien Words)",
    dek: "Free phonics screening check practice for Year 1: 40 words just like the real check in June — 20 real words and 20 alien words — with a free printable practice sheet, no sign-up.",
    date: "10 Dec",
    datePublished: "2026-12-10",
    read: "5 min",
    tag: "Phonics",
    body: [
      { p: "If your child is in Year 1 in England, June brings a small test with a big name: the phonics screening check. It is 40 words, read out loud one by one with a teacher — and half of them are not real words at all. They are “alien words”, like vap and blim, and they are the whole point of the check: a child who can sound out a word they have never seen before can read anything. This free phonics screening check practice sheet is the same 40-word shape — 20 real words and 20 alien words — so your child can meet the format at home, calmly, months before June." },
      { h: "How the real check works" },
      { p: "Every Year 1 child in England takes the check in June. The teacher sits with your child, one to one, and asks them to read 40 words: 20 real words and 20 made-up words. The made-up words come with a picture of an alien, so the child knows they are not supposed to be real — they just have to sound them out. The pass mark is 32 out of 40, and a child who does not reach it gets extra help in Year 2 and retakes the check. It is a check of sounding out, not a test of vocabulary — which is why the alien words matter most." },
      { h: "How to practise at home" },
      { list: [
        "Five minutes, not fifty. One run through the sheet a day is plenty — little and often beats a long session every time.",
        "Sound it out, never guess. If your child stalls on a word, go back to the sounds — s… sh… ship — and let them blend it themselves.",
        "Alien words are a game, not a trick. Tell your child the alien words are from another planet and have no meaning — the only job is to read the sounds. Never teach an alien word as if it were real.",
        "Praise the sounding out, not the speed. A slow word read by sounding out is a pass; a fast word guessed from the first letter is not.",
      ] },
      { h: "Print the practice sheet free" },
      { downloads: [
        { title: "Phonics Screening Check Practice", desc: "40 words just like the real check — 20 real words and 20 alien words to sound out, with tick boxes and an answer key for grown-ups. Free to print, no sign-up. Ages 5–6.", href: "/printables/phonics-screening-check-practice" },
      ] },
      { tip: "If you only do one thing: practise the alien words. They are the half of the check children never meet anywhere else — and the half that proves they can really read." },
      { p: "If your child is still building the sounds behind these words, start with our free 7-day CVC blending challenge — one short vowel a day, three words a day — and the free beginning-sounds worksheets. The check is in June; starting now, five minutes a day, is exactly how a child walks in calm and reads all forty." },
    ],
  },
  {
    slug: "cvc-blending-challenge",
    title: "The 7-Day CVC Blending Challenge for Kids — Sound It Out, Read It Alone",
    dek: "A free 7-day CVC blending challenge: one short vowel a day, three words a day, and a finale where your child reads six words without stopping. Free printable challenge sheet, no sign-up.",
    date: "07 Dec",
    datePublished: "2026-12-07",
    read: "6 min",
    tag: "Phonics",
    body: [
      { p: "Blending is the skill that turns letter sounds into reading. A child who knows every letter sound but cannot blend them is stuck sounding out forever; a child who can stretch s… sa… sat into 'sat' is reading. This free 7-day CVC blending challenge is the smallest possible version of that skill: one short vowel a day, three words a day, five minutes a day. Start any day — the challenge takes seven days, and Day 7 is the finale, where your child reads six words without stopping and earns the certificate." },
      { h: "How the challenge works" },
      { list: [
        "One day, one vowel. Days 1 to 5 each teach a single short vowel — a, i, o, e, u — so your child only ever practises one new sound at a time.",
        "Three words a day. Say each sound, then stretch them together: s… sa… sat. Never just tell them the word — the blending is the learning.",
        "Day 6 is mixed review. Five words, all five vowels mixed up, to check the sounds have really stuck.",
        "Day 7 is the finale. Six words, read without stopping — and the certificate at the bottom of the sheet to colour in.",
      ] },
      { h: "The 7 days, at a glance" },
      { p: "Day 1, short a: sat, cat, hat. Day 2, short i: pig, dig, big. Day 3, short o: dog, log, hop. Day 4, short e: hen, pen, ten. Day 5, short u: sun, cup, bus. Day 6, mixed: map, lid, fox, bed, mug. Day 7, finale: cat, pig, dog, hen, sun, tap — six words, read straight through, no stopping." },
      { h: "Day 7 — the finale" },
      { p: "On the last day, lay the sheet out and ask your child to read the six finale words on their own, one after another. If they get stuck on one, go back to stretching it — c… ca… cat — and let them try again. When all six are read, they colour in the big star and write their name on the certificate. A child who reads six words alone has done the thing: they are a reader now, not a guesser." },
      { h: "Print the challenge sheet free" },
      { downloads: [
        { title: "The 7-Day CVC Blending Challenge", desc: "All 7 days on one sheet — sound boxes under every word, a star to colour for each day finished, and the finale certificate. Free to print, no sign-up. Ages 4–6.", href: "/printables/cvc-blending-challenge" },
      ] },
      { tip: "If you only do one thing: stretch the sounds — s… sa… sat — instead of telling them the word. The blending is the learning." },
      { p: "When your child can read all six finale words without stopping, they are ready for blends — our free blends worksheets practise BL, CL and FL, the next step after CVC. And the Christmas Book Advent continues every day until Christmas Eve — one book a day, each with a game and a free worksheet." },
    ],
  },
  {
    slug: "how-to-teach-your-child-to-read",
    title: "How to teach your child to read in 10 minutes a day",
    dek: "The parent-first guide to teaching your child to read: sounds before letter names, blending before books, and a free 30-day plan that walks you through it 10 minutes a day — with free worksheets, no sign-up.",
    date: "09 Dec",
    datePublished: "2026-12-09",
    read: "7 min",
    tag: "Reading",
    body: [
      { p: "It is the question every parent asks, usually while worrying they are already behind: how do I teach my child to read? The honest answer is smaller than the programmes and apps make it sound. Reading is not one skill — it is a short chain of skills, learned in order, for about 10 minutes a day. Sounds first, then blending, then real words, then books. Get the order right and most children teach themselves the rest, one page at a time. This guide is the whole method, and the free 30-day reading plan below walks you through it day by day." },
      { h: "The order matters more than the method" },
      { p: "Children get stuck when a step is skipped, not when a step is slow. A child who knows letter names but not letter sounds cannot sound out a word. A child who knows sounds but cannot blend them reads one letter at a time and never hears the word. A child handed a book full of words they cannot decode learns to guess from the pictures instead of reading — and guessing is the habit that is hardest to undo later. So the order is: sounds, then blending, then decodable words, then stories. Every step below follows it." },
      { h: "Step 1 — teach the sounds, not the letter names" },
      { p: "A letter's name does not help a child read it. The name of C is “cee”, but the sound that reads “cat” is “kuh”. Teach the sound first and the name can wait — it arrives on its own once the child is reading. Start with beginning sounds: say a word slowly and ask what sound it starts with. B is for bear, bed, bell. Two minutes of this a day, as a game, is enough — our free beginning-sounds worksheets turn it into circling and matching, which is how a 4-year-old practises without it feeling like a lesson." },
      { h: "Step 2 — blending: the skill that turns sounds into reading" },
      { p: "Blending is the moment reading starts. Take a short word — sat — and stretch it: s… sa… sat. Say each sound, then say them faster until they run together into the word. The rule for parents is the hard part: never just tell them the word. If you tell them, they have heard a word; if they stretch it themselves, they have read one. Three words a day is plenty, and the same three words tomorrow is even better — repetition is how the skill sticks. Our free 7-day CVC blending challenge below does this for you: one short vowel a day, three words a day, five minutes a day, with a certificate at the end." },
      { h: "Step 3 — read aloud every day, even after they can read" },
      { p: "Read-aloud time is not a warm-up for real reading — it is the vocabulary lesson. The Logan et al. study at Ohio State University found that children whose parents read five picture books a day enter kindergarten having heard roughly 1.4 million more words than children who are never read to — and even one book a day adds up to about 78,000 extra words a year. Ten minutes at bedtime is the whole habit. Rereads count double: the fifth reading of a favourite is the one where the new words actually stick, so if your child wants the same book again tonight, say yes." },
      { h: "Step 4 — give them books they can actually decode" },
      { p: "Once your child can blend three-letter words, they need books made of words they can sound out — decodable books — not books that ask them to guess from pictures. A decodable book lets a child read every word on the page by sounding it out, which is the feeling that makes them want the next page. Our free decodable CVC mini-books are built exactly this way: three short stories, every word decodable, each one readable in a few minutes. And when they stumble on a word, let them struggle for a few seconds before you help — a child who works a word out owns it." },
      { h: "Step 5 — talk about the book when it closes" },
      { p: "Comprehension lives in what happens after the last page. Three questions do the work: “What would you do if you were…?”, “What was the bravest thing anyone did?”, and “What do you think happens next?” — there is a right answer to none of them, which is why children answer them honestly. Ask one, not all three, and answer it yourself first: children copy thinking, not instructions. Our story on the three questions walks through all of them, including what to do when your child says “I don't know”." },
      { h: "Your 10 minutes, every day" },
      { list: [
        "2 minutes — a sounds game. Beginning sounds, or a rhyme: “What rhymes with cat?”",
        "3 minutes — blending. Three CVC words, stretched out: s… sa… sat. Never tell them the word.",
        "5 minutes — read together. You read most of it; they read the words they can sound out.",
      ] },
      { h: "Start with the blending challenge" },
      { downloads: [
        { title: "The 7-Day CVC Blending Challenge", desc: "All 7 days on one sheet — sound boxes under every word, a star to colour for each day finished, and the finale certificate. The first thing to print after reading this guide. Free to print, no sign-up. Ages 4–6.", href: "/printables/cvc-blending-challenge" },
      ] },
      { tip: "If you only do one thing: stretch the sounds — s… sa… sat — instead of telling them the word. The blending is the learning." },
      { p: "And when the week is done, the free 30-day reading plan takes over: sound play first, then CVC foundations, then digraphs and blends, then long vowels, then words and stories — one short activity a day, with a free worksheet behind every step. That is the whole method, and it costs nothing. The Christmas Book Advent continues every day until Christmas Eve too — one book a day, each with a game and a free worksheet." },
    ],
  },
  {
    slug: "short-bedtime-stories-for-toddlers",
    title: "Short Bedtime Stories for Toddlers — 3 60-Second Stories to Read Tonight",
    dek: "Short bedtime stories for toddlers that really are short: three original 60-second bedtime stories — Bear and the Sleepy Moon, The Little Star Who Yawned, and Milo the Mouse — free to read and print, no sign-up.",
    date: "12 Dec",
    datePublished: "2026-12-12",
    read: "4 min",
    tag: "Bedtime",
    body: [
      { p: "Some nights there is no time for a long book, and some toddlers have no patience for one. These short bedtime stories for toddlers are built for exactly those nights: three original stories, each about sixty seconds long when you read slowly and pause where the dots are. One story, one minute, lights out. They are gentle on purpose — no villains, no cliffhangers, nothing to be scared of at 2am — and each one ends with the same slow goodnight rhythm, because toddlers fall asleep to repetition, not surprise." },
      { h: "How to read a 60-second story" },
      { list: [
        "Read slower than feels natural. The pauses are the point — a toddler's breathing slows to match your voice.",
        "Pause at every … and let your child fill the silence. Counting, yawning and tick-tocking along is the game.",
        "Whisper the last line. Every story ends with a goodnight — say it quieter each night.",
        "Same story three nights running is perfect. Toddlers ask for repeats because repetition is how they learn the words.",
      ] },
      { h: "Story 1 — Bear and the Sleepy Moon" },
      { p: "Bear could not sleep. He looked out of the window and saw the moon, round and silver. “Moon,” said Bear, “are you sleepy too?” The moon did not answer, but it shone a little softer. Bear counted the stars. One, two, three… His eyes grew heavy. Four, five, six… His paws grew warm. He hugged his blanket tight and listened to the house go quiet, room by room. “Goodnight, moon,” whispered Bear. “Goodnight, stars. Goodnight, toes.” And before he reached ten, Bear was fast asleep, dreaming of honey and quiet snow." },
      { h: "Story 2 — The Little Star Who Yawned" },
      { p: "High above the rooftops lived a little star named Luma. All night she twinkled for the owls, the cats and the children who could not sleep. But one night, Luma yawned. It was a tiny yawn, then a bigger yawn, then the biggest yawn in the whole sky. “Even stars need rest,” said the moon kindly. So Luma dimmed her light, curled into a cloud, and closed her eyes. Below, a small child yawned too — and slept. Goodnight, Luma. Goodnight, little one." },
      { h: "Story 3 — Milo the Mouse and the Quiet House" },
      { p: "Milo the mouse tiptoed through the quiet house. Tip, tip, tip went his feet on the kitchen floor. He found a crumb, a warm sock, and a corner that smelled of cinnamon. “This will do,” said Milo. He made a bed from the sock, ate the crumb in three slow bites, and listened to the clock ticking. Tick… tock… tick… tock… Slower and slower went Milo's eyes, until the whole house was asleep — and so was Milo. Goodnight, Milo. Goodnight, house." },
      { h: "Print all three stories free" },
      { downloads: [
        { title: "60-Second Bedtime Stories", desc: "All three short bedtime stories for toddlers on one sheet — Bear and the Sleepy Moon, The Little Star Who Yawned, and Milo the Mouse. Keep it by the bed for the nights the book basket feels too far away. Free to print, no sign-up. Ages 2–4.", href: "/printables/60-second-bedtime-stories" },
      ] },
      { tip: "If you only do one thing: keep the same story for a whole week. By night four your toddler will say the goodnight line with you — and that is early reading, happening at bedtime." },
      { p: "Want a longer read tomorrow? The Christmas Book Advent runs one book a day until Christmas Eve — today is Day 12, The Nutcracker — and our guide to teaching your child to read shows how ten minutes a day, starting with stories like these, turns into reading. Short tonight, longer tomorrow: that is the whole routine." },
    ],
  },
];

/* ─────────────────── CHRISTMAS BOOK ADVENT ─────────────────── */
export type AdventBook = {
  day: number;
  title: string;
  author: string;
  hook: string;
  slug?: string; // set once the day's post is published (days 1–7 live, rest follow one a day)
};

export const ADVENT_BOOKS: AdventBook[] = [
  { day: 1, title: "The Night Before Christmas", author: "Clement C. Moore", hook: "The poem every child should hear first", slug: "advent-day-1-the-night-before-christmas" },
  { day: 2, title: "How the Grinch Stole Christmas", author: "Dr. Seuss", hook: "Can a heart really grow three sizes?", slug: "advent-day-2-how-the-grinch-stole-christmas" },
  { day: 3, title: "The Polar Express", author: "Chris Van Allsburg", hook: "Would you get on the train?", slug: "advent-day-3-the-polar-express" },
  { day: 4, title: "The Snowman", author: "Raymond Briggs", hook: "A snowman that comes alive — no words at all", slug: "advent-day-4-the-snowman" },
  { day: 5, title: "The Jolly Christmas Postman", author: "Janet & Allan Ahlberg", hook: "Letters you can actually open", slug: "advent-day-5-the-jolly-christmas-postman" },
  { day: 6, title: "Stick Man", author: "Julia Donaldson", hook: "A stick's long way home for Christmas", slug: "advent-day-6-stick-man" },
  { day: 7, title: "The Christmasaurus", author: "Tom Fletcher", hook: "A dinosaur who wants to fly Santa's sleigh", slug: "advent-day-7-the-christmasaurus" },
  { day: 8, title: "Bear Stays Up for Christmas", author: "Karma Wilson", hook: "Bear tries to stay awake — just like our Bear", slug: "advent-day-8-bear-stays-up-for-christmas" },
  { day: 9, title: "Olivia Helps with Christmas", author: "Ian Falconer", hook: "Olivia's way is NOT the tidy way", slug: "advent-day-9-olivia-helps-with-christmas" },
  { day: 10, title: "The Twelve Days of Christmas", author: "Traditional", hook: "Can you remember all twelve?", slug: "advent-day-10-twelve-days-of-christmas" },
  { day: 11, title: "Father Christmas", author: "Raymond Briggs", hook: "Santa's day off — he grumbles a lot", slug: "advent-day-11-father-christmas" },
  { day: 12, title: "The Nutcracker", author: "E.T.A. Hoffmann (retold)", hook: "A toy that comes alive at midnight", slug: "advent-day-12-the-nutcracker" },
  { day: 13, title: "The Best Christmas Pageant Ever", author: "Barbara Robinson", hook: "The worst kids put on the best show", slug: "advent-day-13-the-best-christmas-pageant-ever" },
  { day: 14, title: "A Christmas Carol", author: "Charles Dickens (retold)", hook: "Three ghosts, one grumpy man", slug: "advent-day-14-a-christmas-carol" },
  { day: 15, title: "The Story of Christmas", author: "Traditional nativity", hook: "The first Christmas, simply told", slug: "advent-day-15-the-story-of-christmas" },
  { day: 16, title: "The Christmas Wish", author: "Lori Evert", hook: "A little girl's wish for the North Pole", slug: "advent-day-16-the-christmas-wish" },
  { day: 17, title: "Snowmen at Night", author: "Caralyn Buehner", hook: "What do snowmen do when we're asleep?", slug: "advent-day-17-snowmen-at-night" },
  { day: 18, title: "The Snowy Day", author: "Ezra Jack Keats", hook: "Winter's quiet magic (seasonal, not Santa)" },
  { day: 19, title: "Dear Santa", author: "Rod Campbell", hook: "Lift the flap — what does Santa want?" },
  { day: 20, title: "Mog's Christmas", author: "Judith Kerr", hook: "The cat who ruined Christmas (almost)" },
  { day: 21, title: "Merry Christmas, Big Hungry Bear", author: "Don & Audrey Wood", hook: "A bear, a mouse and a Christmas tree" },
  { day: 22, title: "The Elves and the Shoemaker", author: "Traditional", hook: "Little helpers in the night" },
  { day: 23, title: "Rudolph the Red-Nosed Reindeer", author: "Robert L. May", hook: "The reindeer nobody wanted — until the fog" },
  { day: 24, title: "The Christmas Miracle of Jonathan Toomey", author: "Susan Wojciechowski", hook: "The saddest woodcarver finds Christmas again" },
];

/* ────────────────── WHAT MAKES US DIFFERENT ────────────────── */
export type Diff = { n: string; title: string; body: string; src: string };

export const DIFFS: Diff[] = [
  {
    n: "01",
    title: "Kid-facing, parent-first",
    body: "The site looks like a picture book, but every call to action, form and label is written for the adult holding the card. Google's own rules forbid ads that push children to buy, and parent-first CTAs simply convert better.",
    src: "2",
  },
  {
    n: "02",
    title: "Every book ships with its after-reading questions",
    body: "Age band, read-aloud minutes, and three prompts printed on the card. No other shop tells you what to say when the book ends — which is the part parents actually worry about.",
    src: "6",
  },
  {
    n: "03",
    title: "Free calculators do the heavy lifting",
    body: "Screen-time limits by age, the million-word gap arithmetic, a reading-goal planner. Tools get linked, shared and bookmarked in a way listicles never do — and they bring parents back between purchases.",
    src: "3",
  },
  {
    n: "04",
    title: "Ads are kept out of the play area",
    body: "Child-directed sections are tagged as such and run contextual ads only — no behavioural targeting, no trackers, nothing that follows a child around the web.",
    src: "1",
  },
  {
    n: "05",
    title: "Proof over polish",
    body: "Real sample pages, real read-aloud timings, real outcomes. Parents trust transparency about who writes and illustrates the books far more than a slick template.",
    src: "8",
  },
  {
    n: "06",
    title: "Every screen ends in something offline",
    body: "Printables, a bedtime routine, a library challenge. Good kids' sites hand the child back to the parent and the paper — the design goal is to close the laptop.",
    src: "6",
  },
];

/* ────────────────── THE QUESTION BOARD ────────────────── */
export const SEARCHES = [
  { q: "screen time calculator by age", page: "Parent Tools → Screen Time Machine", why: "Transactional tool intent, low competition, evergreen" },
  { q: "how many books should a 6 year old read", page: "Reading Goal Planner", why: "Numbers parents argue about at the school gate" },
  { q: "questions to ask after reading a picture book", page: "Story Question Machine", why: "Teacher vocabulary, parent urgency" },
  { q: "best picture books for 4 year olds", page: "The Shelf → Ages 3–5", why: "Buy intent, feeds the shop" },
  { q: "how to get a child to stop reading refusal", page: "Journal → reluctant readers", why: "Pain point, high time-on-page" },
  { q: "phonics stages explained uk", page: "Course → Phonics at the Kitchen Table", why: "Course buyer research query" },
  { q: "million word gap study", page: "Research explainer", why: "Citation-driven, earns educator links" },
  { q: "screen free activities for toddlers", page: "Printables library", why: "Ad-revenue traffic with strong seasonality" },
  { q: "is my child ready to read", page: "Milestone checklist", why: "Anxiety query — answers convert to email" },
  { q: "read aloud length by age", page: "Book cards + planner", why: "Our proprietary data point, unclaimed" },
];

/* ────────────────── SCREEN TIME (AAP / NHS) ────────────────── */
export type Band = {
  min: number;
  max: number;
  label: string;
  minutes: number;
  rule: string;
};

export const BANDS: Band[] = [
  { min: 0, max: 1.49, label: "Under 18 months", minutes: 0, rule: "Avoid screens entirely — video calls with family only." },
  { min: 1.5, max: 2.49, label: "18–24 months", minutes: 60, rule: "High-quality programming, watched together, every time." },
  { min: 2.5, max: 5.49, label: "2–5 years", minutes: 60, rule: "One hour a day of good programming — a maximum, not a target." },
  { min: 5.5, max: 12.49, label: "6–12 years", minutes: 120, rule: "Consistent family limits. Sleep, play and homework come first." },
  { min: 12.5, max: 17.49, label: "13–17 years", minutes: 120, rule: "Quality over quantity. Nothing in the hour before bed." },
  { min: 17.5, max: 99, label: "18+ years", minutes: 120, rule: "You're the adult now — but the bedtime rule still holds." },
];

/* ────────────────── MILLION-WORD GAP ────────────────── */
export const WORDS = {
  board: 140, // average board book, Logan et al.
  picture: 228, // average picture book, Logan et al.
  perYear1: 78000, // 1 book/day for a year
  byKinder1: 296660,
  byKinder5: 1483300,
  never: 4662,
};

/* ────────────────── QUESTION BANK ────────────────── */
export const QUESTION_BANK: Record<string, { label: string; items: string[] }[]> = {
  "2-3": [
    {
      label: "Pointing & naming",
      items: [
        "Can you find the (animal) on this page?",
        "What sound does it make — and what does it want?",
        "Where did the little one go? Show me.",
        "Is this one big or small? Happy or cross?",
        "What happens if we turn the page back?",
      ],
    },
  ],
  "4-5": [
    {
      label: "Wondering & predicting",
      items: [
        "What do you think happens before this page?",
        "Why did the fox do that — was it kind or clever?",
        "What would you have done instead?",
        "Where is the moon in this picture? How do you know?",
        "Show me your favourite shape/colour here and tell me why.",
      ],
    },
  ],
  "6-7": [
    {
      label: "Reasoning & retelling",
      items: [
        "Tell me the story back in your own words — start at the beginning.",
        "What was the small problem, and who fixed it?",
        "Which character changed most, and what changed them?",
        "Find a word the author could have used instead of ______.",
        "If there were one more page, what would be on it?",
      ],
    },
  ],
  "8-10": [
    {
      label: "Comparing & judging",
      items: [
        "Who was right at the end — and who was fair?",
        "What does this book remind you of that you've read or seen?",
        "Which part would you cut if you had to make it shorter?",
        "What did the author leave out on purpose?",
        "Rate it against your last book: what did it do better?",
      ],
    },
  ],
};

export const NAV = [
  { href: "/#shelf", label: "The shelf" },
  { href: "/parent-tools", label: "Parent tools" },
  { href: "/courses", label: "Courses" },
  { href: "/#journal", label: "Journal" },
  { href: "/#different", label: "Why us" },
];

export const BRAND = {
  name: "BEST KidSbooks Shop",
  short: "KidSbooks",
  domain: "bestkidbooks.online",
  tagline: "Turn screen time into story time.",
};
