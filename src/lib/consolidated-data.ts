export type Book = {
  id: string;
  title: string;
  author?: string;
  tag: string;
  age: string;
  ageCategory: "0-2" | "2-4" | "5-7" | "8-10";
  minutes: number;
  price: string;
  blurb: string;
  questions: string[];
  goals: string[];
  interests: string[];
  format: string;
  tint: string;
  parentNote?: string;
  downloadUrl: string;
  printableSvgPath: string;
  pedagogicalFocus: string;
  vocabularyWords: string[];
  dialogicGuide: { before: string; during: string; after: string };
};

export const ALL_BOOKS: Book[] = [
  {
    id: "fox-wakes-the-sun",
    title: "Fox Wakes the Sun",
    author: "Eliza Thorn",
    tag: "Bestseller",
    age: "Ages 3–5",
    ageCategory: "2-4",
    minutes: 8,
    price: "$12.99",
    blurb: "A fox who refuses to wait for morning. Built for the 7am negotiation every parent knows.",
    downloadUrl: "/downloads/books/fox-wakes-the-sun-guide-v2.svg",
    printableSvgPath: "/downloads/books/fox-wakes-the-sun-guide-v2.svg",
    pedagogicalFocus: "Routines, morning negotiations, patient waiting, and humor during transitions.",
    vocabularyWords: ["impatient", "horizon", "glisten"],
    dialogicGuide: {
      before: "Look at the cover: Why do you think Fox is awake when the sky is still dark blue?",
      during: "What do you think the sun is going to say when Fox roars his wake-up call?",
      after: "If you were Fox, what bedtime snack would you offer the sun so it rises happily?"
    },
    questions: [
      "What would you do if the sun refused to wake up?",
      "Is Fox impatient, or is he being clever? How can you tell?",
      "Where should the sun rise next — and why there?",
    ],
    goals: ["laugh together", "bedtime routine"],
    interests: ["animals", "adventure"],
    format: "read together",
    tint: "bg-[#ff3b1f]",
    parentNote: "Great for reluctant sleepers and morning snuggles.",
  },
  {
    id: "whale-who-forgot-the-sea",
    title: "Whale Who Forgot the Sea",
    author: "Calum Morris",
    tag: "Classroom Pick",
    age: "Ages 4–6",
    ageCategory: "2-4",
    minutes: 10,
    price: "$14.99",
    blurb: "A big blue whale, a small worry, and the tide that keeps turning up on time.",
    downloadUrl: "/downloads/books/whale-who-forgot-the-sea-guide-v2.svg",
    printableSvgPath: "/downloads/books/whale-who-forgot-the-sea-guide-v2.svg",
    pedagogicalFocus: "Emotional regulation, grounding techniques, easing bedtime worry, and trusting life's rhythms.",
    vocabularyWords: ["current", "tide", "reassure"],
    dialogicGuide: {
      before: "How do you think a gigantic creature like a whale can feel small inside?",
      during: "Look at Whale's eyes when the water recedes. How can we tell he feels worried?",
      after: "What is something that always comes back, just like the evening tide?"
    },
    questions: [
      "When did you last forget something important?",
      "Who helps Whale remember — and how?",
      "What does the tide do while Whale is worried?",
    ],
    goals: ["big feelings", "calm down"],
    interests: ["animals", "feelings"],
    format: "read together",
    tint: "bg-[#5b8def]",
    parentNote: "Gentle pacing eases bedtime anxiety and big worries.",
  },
  {
    id: "mango-the-moon-cat",
    title: "Mango the Moon Cat",
    author: "Sora Kim",
    tag: "Staff Favorite",
    age: "Ages 5–7",
    ageCategory: "5-7",
    minutes: 12,
    price: "$13.50",
    blurb: "Mango climbs to the moon to count the stars, and loses track of exactly one.",
    downloadUrl: "/downloads/books/mango-the-moon-cat-guide-v2.svg",
    printableSvgPath: "/downloads/books/mango-the-moon-cat-guide-v2.svg",
    pedagogicalFocus: "Astronomy curiosity, counting volume, observational persistence, and cozy nighttime wonder.",
    vocabularyWords: ["constellation", "luminous", "prowl"],
    dialogicGuide: {
      before: "If you could climb a ladder to the moon like Mango, what would you pack in your backpack?",
      during: "Can you help Mango count the bright stars in the Big Dipper on this page?",
      after: "Why did the last star feel special even though it was tiny?"
    },
    questions: [
      "How many stars can you count on this page?",
      "Why does Mango go up instead of out?",
      "What would you name the star that went missing?",
    ],
    goals: ["love reading", "spark curiosity"],
    interests: ["animals", "science"],
    format: "read together",
    tint: "bg-[#3b6fe8]",
    parentNote: "Rich vocabulary that naturally introduces wonder and astronomy.",
  },
  {
    id: "the-rabbit-listened",
    title: "The Rabbit Listened",
    author: "Cori Doerrfeld",
    tag: "Emotional Literacy",
    age: "Ages 2–5",
    ageCategory: "2-4",
    minutes: 6,
    price: "$15.99",
    blurb: "When something sad happens, all the animals offer advice, but only the rabbit simply sits and listens.",
    downloadUrl: "/downloads/books/the-rabbit-listened-guide-v2.svg",
    printableSvgPath: "/downloads/books/the-rabbit-listened-guide-v2.svg",
    pedagogicalFocus: "Active listening, companion empathy, holding space for grief, and emotional co-regulation.",
    vocabularyWords: ["shattered", "sympathy", "companion"],
    dialogicGuide: {
      before: "Have you ever built something tall that accidentally fell down? How did it feel?",
      during: "Bear wanted to roar and Snake wanted to knock things down. Did that help Taylor?",
      after: "How did Rabbit make Taylor feel safe without saying a single word?"
    },
    questions: [
      "Which animal tried to make Taylor feel better first?",
      "What did the rabbit do that made Taylor feel safe?",
      "Who is someone you can sit with when you are upset?",
    ],
    goals: ["big feelings", "calm down", "build empathy"],
    interests: ["feelings", "animals"],
    format: "read together",
    tint: "bg-[#ff8fb1]",
    parentNote: "Opens the door to discussing grief, frustration, and quiet companionship.",
  },
  {
    id: "the-book-with-no-pictures",
    title: "The Book With No Pictures",
    author: "B. J. Novak",
    tag: "Laughter Champion",
    age: "Ages 4–8",
    ageCategory: "5-7",
    minutes: 9,
    price: "$13.99",
    blurb: "Turns the grown-up into the entertainment! Every single word must be read out loud, no matter how ridiculous.",
    downloadUrl: "/downloads/books/the-book-with-no-pictures-guide-v2.svg",
    printableSvgPath: "/downloads/books/the-book-with-no-pictures-guide-v2.svg",
    pedagogicalFocus: "Orthographic-to-phonological decoding joy, linguistic absurdism, and parent-child bonding through shared laughter.",
    vocabularyWords: ["ridiculous", "obligation", "preposterous"],
    dialogicGuide: {
      before: "Can a book without any pictures still be funny? Let's make a bet!",
      during: "Listen closely — what silly sound do you want me to read with an opera singer voice?",
      after: "Which made-up word was your absolute favorite to hear?"
    },
    questions: [
      "Which silly sound was the hardest for me to say?",
      "Why does a book without pictures still make us laugh?",
      "What crazy word can you invent right now?",
    ],
    goals: ["love reading", "laugh together"],
    interests: ["silly", "wordplay"],
    format: "read together",
    tint: "bg-[#ffc531]",
    parentNote: "The ultimate weapon for reluctant readers who think books are boring.",
  },
  {
    id: "jabari-jumps",
    title: "Jabari Jumps",
    author: "Gaia Cornwall",
    tag: "Courage Builder",
    age: "Ages 4–7",
    ageCategory: "5-7",
    minutes: 7,
    price: "$14.99",
    blurb: "Jabari is definitely ready to jump off the high diving board... or is he? A gentle story about being brave.",
    downloadUrl: "/downloads/books/jabari-jumps-guide-v2.svg",
    printableSvgPath: "/downloads/books/jabari-jumps-guide-v2.svg",
    pedagogicalFocus: "Somatic anxiety awareness, father-son emotional support, deep breathing, and self-paced courage.",
    vocabularyWords: ["determined", "anticipation", "exhilarating"],
    dialogicGuide: {
      before: "Look how tall that ladder is! Have you ever stood at the top of something very high?",
      during: "What did Jabari's dad squeeze into his hand to remind him it's okay to feel nervous?",
      after: "When is a time you felt scared first, but proud after trying?"
    },
    questions: [
      "How did Jabari's tummy feel before he climbed up?",
      "What did his dad whisper to him?",
      "What is something you want to try when you are ready?",
    ],
    goals: ["build confidence", "big feelings"],
    interests: ["sports", "feelings"],
    format: "read together",
    tint: "bg-[#6ecf9b]",
    parentNote: "Perfect before starting school, swim lessons, or trying anything new.",
  },
  {
    id: "ada-twist-scientist",
    title: "Ada Twist, Scientist",
    author: "Andrea Beaty",
    tag: "STEM Pioneer",
    age: "Ages 5–8",
    ageCategory: "5-7",
    minutes: 12,
    price: "$16.99",
    blurb: "Curious Ada has all the questions. Why does it tick? Why does it smell? A rhythmic celebration of curiosity.",
    downloadUrl: "/downloads/books/ada-twist-scientist-guide-v2.svg",
    printableSvgPath: "/downloads/books/ada-twist-scientist-guide-v2.svg",
    pedagogicalFocus: "The scientific method, hypothesis generation, persistence through failure, and rich rhyming cadence.",
    vocabularyWords: ["hypothesis", "investigate", "chaos"],
    dialogicGuide: {
      before: "Why do you think Ada fills entire walls with question marks?",
      during: "What is Ada's plan to figure out where that pungent mystery smell came from?",
      after: "What is a mystery around our house you want to investigate tomorrow?"
    },
    questions: [
      "What mystery was Ada trying to solve?",
      "What does Ada do when an experiment fails?",
      "What question about the world would you love to investigate?",
    ],
    goals: ["spark curiosity", "build stamina"],
    interests: ["science", "inventing"],
    format: "read together",
    tint: "bg-[#a8c4ff]",
    parentNote: "Rhyming text and detailed illustrations encourage perseverance.",
  },
  {
    id: "magic-tree-house-dinosaurs",
    title: "Magic Tree House: Dinosaurs Before Dark",
    author: "Mary Pope Osborne",
    tag: "Early Chapter Book",
    age: "Ages 6–9",
    ageCategory: "5-7",
    minutes: 20,
    price: "$6.99",
    blurb: "Jack and Annie discover a tree house filled with books that whisks them back to prehistoric times.",
    downloadUrl: "/downloads/books/magic-tree-house-dinosaurs-guide-v2.svg",
    printableSvgPath: "/downloads/books/magic-tree-house-dinosaurs-guide-v2.svg",
    pedagogicalFocus: "Transitioning to early chapter books, dual protagonist dynamics, and taking observational notes.",
    vocabularyWords: ["prehistoric", "crest", "fossil"],
    dialogicGuide: {
      before: "If you found a secret tree house with magical books, which era would you wish to visit?",
      during: "How did Jack use his notebook to stay safe when the Pteranodon flew over?",
      after: "Would you rather be cautious like Jack or brave and impulsive like Annie?"
    },
    questions: [
      "Which dinosaur did Jack and Annie meet first?",
      "How did Jack use his notebook to stay safe?",
      "If our tree house could travel anywhere, where would we go?",
    ],
    goals: ["build stamina", "independent reading"],
    interests: ["dinosaurs", "adventure"],
    format: "take turns",
    tint: "bg-[#e8b87a]",
    parentNote: "Short chapters with illustrations make the leap to chapter books exciting.",
  },
  {
    id: "dog-man",
    title: "Dog Man: A Tale of Two Kitties",
    author: "Dav Pilkey",
    tag: "Graphic Novel",
    age: "Ages 7–11",
    ageCategory: "8-10",
    minutes: 25,
    price: "$12.99",
    blurb: "Part dog, part policeman, all hero! Visual storytelling packed with empathy, humor, and flip-o-ramas.",
    downloadUrl: "/downloads/books/dog-man-guide-v2.svg",
    printableSvgPath: "/downloads/books/dog-man-guide-v2.svg",
    pedagogicalFocus: "Visual literacy, multimodal inference, redemption arcs, and comic book creation.",
    vocabularyWords: ["redemption", "clone", "villainous"],
    dialogicGuide: {
      before: "Look at the comic panels. How do the sound bubbles make the action feel fast?",
      during: "How does Li'l Petey's sweet kindness start to change Petey's grumpy heart?",
      after: "Why is graphic novel reading so good for exercising our imagination muscles?"
    },
    questions: [
      "How does Li'l Petey help Petey become a better dad?",
      "What visual clue told you what Dog Man was feeling?",
      "Why is doing good even harder than being mischievous?",
    ],
    goals: ["love reading", "build stamina"],
    interests: ["comics", "silly", "adventure"],
    format: "read alone",
    tint: "bg-[#ff8fb1]",
    parentNote: "Graphic novels are real reading — they boost inference, pacing, and vocabulary volume.",
  },
];

/* ──────────────────────── 30 DAYS OF TINY TRIUMPHS ──────────────────────── */
export type ChallengeDay = {
  day: number;
  phase: string;
  skill: string;
  title: string;
  action: string;
  cta: string;
  asset: string;
  question: string;
};

export const REELS_DAYS: ChallengeDay[] = [
  { day: 1, phase: "Sound play", skill: "Intro Routine", title: "Can the bear read this tiny word?", action: "Host introduces the 3-step sound-and-blend routine; bear guesses, then blends c-a-t.", cta: "Follow for 30 days of micro-phonics", asset: "Start Here Roadmap", question: "What is your child's favorite word right now?" },
  { day: 2, phase: "Sound play", skill: "First sound", title: "What sound starts sun?", action: "Host stretches the word (/sss-un/); bear chooses the /s/ picture card.", cta: "Comment the first sound in your child's name", asset: "Beginning-sounds card", question: "Can you find two things in this room starting with /s/?" },
  { day: 3, phase: "CVC foundations", skill: "Blend m-a-t", title: "Don’t say letter names — listen to the sounds", action: "Host taps /m/ /ă/ /t/; bear slides cards together to read mat.", cta: "Save and practice 3 times", asset: "CVC sound-box mat", question: "What rhymes with mat that you can wear on your head?" },
  { day: 4, phase: "CVC foundations", skill: "Short a", title: "Which word belongs with cat: map or sit?", action: "Bear sorts map, fan, sit into short-a and not-short-a baskets.", cta: "Comment the short-a word", asset: "Short-a word family page", question: "Does 'hat' belong in the cat family?" },
  { day: 5, phase: "CVC foundations", skill: "-at family", title: "How many -at words can you make?", action: "Host changes the first letter: cat, bat, hat, sat.", cta: "Comment one more -at word", asset: "Word-family slider cards", question: "Can a bear fit in a flat hat?" },
  { day: 6, phase: "CVC foundations", skill: "Short i", title: "Bear keeps mixing up sit and sat!", action: "Contrast mouth shape for /ĭ/ and /ă/; bear points to the correct picture.", cta: "Share with a parent friend", asset: "Short-vowel mouth guide", question: "Show me your smile when you say /ĭ/!" },
  { day: 7, phase: "Weekly challenge", skill: "Mixed CVC", title: "Beat the bear: read these 5 CVC words", action: "Fast quiz: pig, log, sun, bed, cup.", cta: "Comment your score out of 5", asset: "CVC speed challenge", question: "Which word was the quickest to read?" },
  { day: 8, phase: "CVC foundations", skill: "Short e", title: "Can you hear the middle sound in bed?", action: "Host uses three sound boxes; bear taps the middle box for /ĕ/.", cta: "Save for sound-box practice", asset: "Phoneme mapping sheet", question: "What color starts with /ĕ/?" },
  { day: 9, phase: "CVC foundations", skill: "Short o", title: "Bear says dig when the word is dog!", action: "Contrast dig/dog with mouth position and animal sound clues.", cta: "Comment the correct vowel", asset: "Short-o worksheet", question: "Does a frog hop or dig?" },
  { day: 10, phase: "CVC foundations", skill: "Short u", title: "Which word matches the picture: sun or sin?", action: "Bear chooses; host models the middle sound with joyful reinforcement.", cta: "Download the short-u page", asset: "Short-u activity sheet", question: "What is warmer: the sun or a cup of cocoa?" },
  { day: 11, phase: "CVC foundations", skill: "Word building", title: "One letter changes the whole word", action: "Build can → cat → hat → hot with magnetic letters.", cta: "Comment the word chain you want next", asset: "Word-building mat", question: "Can you change 'hot' into 'pot'?" },
  { day: 12, phase: "CVC foundations", skill: "Segmenting", title: "Can the bear spell fish with sound boxes?", action: "Host says the word; bear taps each phoneme and places letter tiles.", cta: "Save for spelling practice", asset: "Encoding worksheet", question: "How many sounds are in f-i-sh? (3 sounds, 4 letters!)" },
  { day: 13, phase: "Weekly challenge", skill: "Mixed CVC", title: "Three seconds per word — ready?", action: "Reveal map, hen, lip, fox, sun; bear reads along with the audience.", cta: "Comment the trickiest word", asset: "Mixed CVC mini-book", question: "Can you read all five before the timer rings?" },
  { day: 14, phase: "Parent practice", skill: "60-second routine", title: "A reading game for busy family evenings", action: "Say it, tap it, blend it, use it in a silly sentence.", cta: "Share with a caregiver", asset: "One-minute routine card", question: "What is the funniest sentence you made today?" },
  { day: 15, phase: "Digraphs", skill: "sh sound", title: "Two letters, one sound: can you find sh?", action: "Bear searches for ship, shop, fish; host demonstrates the quiet /sh/ gesture.", cta: "Comment a sh-word", asset: "Digraph picture sort", question: "Put your finger to your lips: what sound does that make?" },
  { day: 16, phase: "Digraphs", skill: "ch sound", title: "Is it ship or chip?", action: "Contrast sh and ch with two illustrated cards and train sounds.", cta: "Save the contrast", asset: "sh/ch sound chart", question: "Chugga-chugga-choo-choo starts with which letters?" },
  { day: 17, phase: "Digraphs", skill: "th sound", title: "Put your tongue gently between your teeth", action: "Host demonstrates this/thumb; bear repeats the voiced and unvoiced sounds.", cta: "Comment a th-word", asset: "Tongue placement card", question: "Can you feel the air when you say 'thumb'?" },
  { day: 18, phase: "Blends", skill: "st / sl", title: "Can you keep both sounds in the blend?", action: "Bear stretches stop and slip; host shows both consonants keep their voice.", cta: "Follow for the next blend", asset: "Blend list printable", question: "What does a snail do: stop or slide?" },
  { day: 19, phase: "Weekly challenge", skill: "Word hunt", title: "Find 5 digraphs before the bear does", action: "Bear points to sh, ch, th, wh words on a friendly illustrated word wall.", cta: "Pause and comment your score", asset: "Printable word hunt", question: "How many wh- words did you spot?" },
  { day: 20, phase: "Long vowels", skill: "Silent e", title: "Why does the e stay quiet in cake?", action: "Compare cap and cape with a magic wand visual; e taps the vowel to say its name.", cta: "Save the magic rule", asset: "Silent-e mini poster", question: "What does a tap become with magic e?" },
  { day: 21, phase: "Long vowels", skill: "Long a", title: "Turn tap into tape!", action: "Add final e and read tap/tape, cap/cape, mad/made.", cta: "Comment your own pair", asset: "Long-a word slider", question: "Are you mad, or did you make something?" },
  { day: 22, phase: "Long vowels", skill: "Long i", title: "Can one quiet letter change kit?", action: "Transform kit → kite and rid → ride.", cta: "Share with a learner", asset: "Long-i transformation sheet", question: "Would you rather fly a kite or ride a bike?" },
  { day: 23, phase: "Long vowels", skill: "Long o", title: "Which one flies: hop or hope?", action: "Use picture context, then contrast the vowel sound.", cta: "Comment the answer", asset: "Long-o printable", question: "Can a bunny hop or hope?" },
  { day: 24, phase: "Long vowels", skill: "Long e", title: "Can you spot the long-e team?", action: "Introduce see, feet, tree; bear highlights the double ee team.", cta: "Save the pattern", asset: "Long-e word cards", question: "Look at your shoes: what is inside them?" },
  { day: 25, phase: "Weekly challenge", skill: "Vowel sort", title: "Short vowel, silent-e, or vowel team?", action: "Bear sorts words into three labeled color baskets.", cta: "Comment one word in each basket", asset: "Vowel sort challenge pack", question: "Which basket gets 'boat'?" },
  { day: 26, phase: "Sight words", skill: "from", title: "Don’t just memorize it — use from", action: "Host models the sentence; bear acts out the meaning with a gift box and map.", cta: "Write a sentence with from", asset: "Sight-word sentence builder", question: "Where is a letter from a friend sent from?" },
  { day: 27, phase: "Sight words", skill: "for", title: "Who is this special story for?", action: "Bear gives a book for the learner; host models two short joyful sentences.", cta: "Comment who your book is for", asset: "Sight-word story card", question: "Who did you read for today?" },
  { day: 28, phase: "Book connection", skill: "Read-aloud", title: "What happens next?", action: "Host reads an original mini-story; bear makes a prediction from the illustration.", cta: "Comment your prediction", asset: "Read-aloud prompt cards", question: "Did the bear guess right?" },
  { day: 29, phase: "Free resources", skill: "Printables", title: "Turn 5 minutes into reading confidence", action: "Host shows the worksheet; bear completes one item and cheers.", cta: "Download the free printable library", asset: "Printable library collection", question: "Which sheet will you print first?" },
  { day: 30, phase: "Finale", skill: "Celebration", title: "Reading Champion: 30 days complete!", action: "Celebration montage; bear presents the official Printable Reading Champion Certificate.", cta: "Download your certificate", asset: "Official Champion Certificate", question: "What is your child's favorite reading memory this month?" },
];

export const PHASES = [
  { label: "Sound play", range: "Days 1–2", color: "bg-[#6ecf9b]", note: "Hear it before you see it" },
  { label: "CVC foundations", range: "Days 3–14", color: "bg-[#ffc531]", note: "Blend, segment, and read" },
  { label: "Digraphs + blends", range: "Days 15–19", color: "bg-[#ff3b1f]", note: "Keep the sounds moving" },
  { label: "Long vowels", range: "Days 20–25", color: "bg-[#a8c4ff]", note: "Make the silent e visible" },
  { label: "Words + stories", range: "Days 26–30", color: "bg-[#ff8fb1]", note: "Put reading into context" },
];

/* ──────────────────────── PRINTABLES CATALOG ──────────────────────── */
export type PrintableItem = {
  id: string;
  title: string;
  category: "Phonics & CVC" | "Games & Activities" | "Reading Trackers" | "Coloring & Bookmarks" | "Classroom Packs";
  age: string;
  pages: number;
  description: string;
  color: string;
  downloadUrl: string;
  printableSvgPath: string;
  features: string[];
  pedagogyReason: string;
  parentGuideSteps: { step: string; title: string; desc: string }[];
  classroomTips: string;
  materialsNeeded: string[];
  targetWords?: string[];
};

export const PRINTABLES: PrintableItem[] = [
  {
    id: "7-day-reading-kit",
    title: "The 7-Day Reading Joy Kit & Conversation Prompts",
    category: "Reading Trackers",
    age: "All Ages",
    pages: 1,
    description: "Customizable 7-day family tracker with 7 thoughtful conversation prompts to ask after bedtime stories.",
    color: "bg-[#ffc531]",
    downloadUrl: "/downloads/printables/7-day-reading-kit-v2.svg",
    printableSvgPath: "/downloads/printables/7-day-reading-kit-v2.svg",
    features: ["A4 Printable SVG ready", "Zero guilt / no scorekeeping", "Bedtime prompt cards included", "Mascot sticker stamps"],
    pedagogyReason: "Habit formation research (Fogg Behavior Model) proves that tying a tiny reading session to an existing bedtime routine builds lifelong reader identity faster than high-pressure page quotas.",
    parentGuideSteps: [
      { step: "Step 1", title: "Tape to the Bedside or Fridge", desc: "Keep the tracker visible at eye level for your child so they anticipate story time." },
      { step: "Step 2", title: "Read for 5 to 10 Focused Minutes", desc: "Put phones in another room. Focus purely on connection, tone of voice, and laughter." },
      { step: "Step 3", title: "Ask the Daily Joy Spark", desc: "Use the prompt on the sheet (e.g. 'What made you smile?') instead of quizzing comprehension." },
      { step: "Step 4", title: "Color the Day's Mascot Badge", desc: "Let your child color or stamp the mascot box to celebrate the micro-win." }
    ],
    classroomTips: "Distribute on Monday for a home-school reading bridge. Instruct parents that rereading the same favorite picture book 7 times is celebrated.",
    materialsNeeded: ["Crayons or markers", "Tape or fridge magnet", "A cozy book"]
  },
  {
    id: "cvc-sound-box-mats",
    title: "CVC Words Worksheets — Sound-Box Mapping Mats",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free CVC words worksheets: multi-sensory Elkonin sound boxes for tap-and-blend phonics practice with short a, e, i, o, u words (cat, bed, pig, dog, sun). Print free, no sign-up.",
    color: "bg-[#5b8def]",
    downloadUrl: "/downloads/printables/cvc-sound-box-mats.svg",
    printableSvgPath: "/downloads/printables/cvc-sound-box-mats.svg",
    features: ["Visual 3-part phoneme boxes", "Word lists included for all 5 short vowels", "Reusable with dry-erase sleeves", "Official Mascot Reading Bear logo"],
    pedagogyReason: "Elkonin sound-box research indicates that physically moving counters into segment boxes before writing letters accelerates phonemic awareness and orthographic mapping by up to 2.4x.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Word Slowly", desc: "Pronounce 'c-a-t' stretching each sound: /k/ ... /ă/ ... /t/." },
      { step: "Step 2", title: "Push the Counters", desc: "Have your child push a coin, button, or finger into each box as they voice each sound." },
      { step: "Step 3", title: "Sweep & Blend", desc: "Slide a finger along the bottom arrow from left to right to blend the word smoothly together: 'cat!'" },
      { step: "Step 4", title: "Write the Letters", desc: "If ready, have child write the grapheme letter inside each box using a dry-erase marker." }
    ],
    classroomTips: "Use during small-group Tier 1 and Tier 2 phonics interventions. Provide tactile counters like playdough balls that kids squash for each phoneme.",
    materialsNeeded: ["Printable mat", "3 counters (coins, buttons, or playdough balls)", "Dry erase pocket sleeve", "Dry erase marker"],
    targetWords: ["cat", "map", "bed", "hen", "pig", "sit", "dog", "fox", "sun", "cup", "bat", "hot"]
  },
  {
    id: "silent-e-magic-wands",
    title: "Silent E Worksheets — Magic Wand & Transformation Cards",
    category: "Phonics & CVC",
    age: "Ages 5–7",
    pages: 1,
    description: "Free silent e worksheets: cut-out magic e wands children slide over CVC words to reveal the long-vowel word (cap → cape). 24 transformation pairs, print free, no sign-up.",
    color: "bg-[#ff8fb1]",
    downloadUrl: "/downloads/printables/silent-e-magic-wands.svg",
    printableSvgPath: "/downloads/printables/silent-e-magic-wands.svg",
    features: ["Hands-on tactile magic wand cut-outs", "24 transformation pairs included", "Illustrated visual hints", "Standard Letter / A4 format"],
    pedagogyReason: "Kinesthetic manipulation of final 'e' turns an abstract spelling rule into a concrete visual cause-and-effect action, cementing the long vowel rule.",
    parentGuideSteps: [
      { step: "Step 1", title: "Cut Out the Magic Wand", desc: "Cut along the dotted line on the star wand. Glue onto a popsicle stick or pencil." },
      { step: "Step 2", title: "Read the Short Vowel Word", desc: "Show 'CAP'. Have your child read the short-a sound." },
      { step: "Step 3", title: "Wave the Magic Wand", desc: "Tap the end of the word with the wand 'E'! Explain that magic 'e' stays quiet and tells 'a' to say its own name." },
      { step: "Step 4", title: "Read the Long Vowel Word", desc: "Read the newly transformed word: 'CAPE'!" }
    ],
    classroomTips: "Have students take turns acting as the 'Vowel Magician' in pairs. Great for centers and phonics workstations.",
    materialsNeeded: ["Scissors", "Popsicle stick or straw (optional)", "Glue stick", "Printable cards"],
    targetWords: ["cap → cape", "tap → tape", "pin → pine", "kit → kite", "hop → hope", "rob → robe", "cub → cube", "tub → tube"]
  },
  {
    id: "100-book-reading-tree",
    title: "100-Book Wall Chart & Reading Tree",
    category: "Reading Trackers",
    age: "Ages 2–8",
    pages: 1,
    description: "Color a leaf or apple for every book read aloud. Celebrates volume and rereads without pressure.",
    color: "bg-[#6ecf9b]",
    downloadUrl: "/downloads/printables/100-book-reading-tree.svg",
    printableSvgPath: "/downloads/printables/100-book-reading-tree.svg",
    features: ["Poster size ready (8.5x11, 11x17, A4, A3)", "100 leaf milestones with numbered badges", "Celebration star canopy", "Zero competition / intrinsic pride"],
    pedagogyReason: "According to Ohio State University literacy studies, reading 100 books introduces over 300,000 spoken words. Visual trackers provide positive dopamine reinforcement for persistent habits.",
    parentGuideSteps: [
      { step: "Step 1", title: "Hang in Reading Nook", desc: "Place on the wall where your child sits for bedtime reading." },
      { step: "Step 2", title: "Color After Every Story", desc: "Let child choose their favorite color for tonight's leaf." },
      { step: "Step 3", title: "Rereads Count!", desc: "Remind child that reading their favorite story 5 times fills 5 leaves." },
      { step: "Step 4", title: "Milestone High Fives", desc: "Celebrate at 25, 50, 75, and 100 books with a special bedtime dance or library trip." }
    ],
    classroomTips: "Print one large tree for the classroom door or individual mini-trees for student take-home reading folders.",
    materialsNeeded: ["Crayons, colored pencils, or star stickers", "Poster wall putty or tape"]
  },
  {
    id: "animal-friend-bookmarks",
    title: "Color-Your-Own Animal Reading Bookmarks",
    category: "Coloring & Bookmarks",
    age: "Ages 3–10",
    pages: 1,
    description: "Four printable bookmarks featuring Fox, Whale, Moon Cat, and Reading Bear with reading tips.",
    color: "bg-[#ff3b1f]",
    downloadUrl: "/downloads/printables/animal-friend-bookmarks.svg",
    printableSvgPath: "/downloads/printables/animal-friend-bookmarks.svg",
    features: ["Heavy cardstock friendly", "Includes 'I finished this book!' back panel", "Fine motor skill coloring borders", "Ribbon tassel punch hole"],
    pedagogyReason: "Allowing children to personalize their reading artifacts creates emotional ownership over their books and encourages independent bookmarking.",
    parentGuideSteps: [
      { step: "Step 1", title: "Color the Animal Friend", desc: "Let child color Fox, Whale, Moon Cat, or Reading Bear." },
      { step: "Step 2", title: "Cut Along Dotted Lines", desc: "Practice fine motor scissor skills cutting out the rectangular strips." },
      { step: "Step 3", title: "Punch Hole & Thread Ribbon", desc: "Punch the top circle and tie a scrap piece of yarn or ribbon." },
      { step: "Step 4", title: "Mark Tonight's Page", desc: "Place inside tonight's bedtime book to mark the adventure." }
    ],
    classroomTips: "Laminate after coloring for long-lasting student rewards during library checkout day.",
    materialsNeeded: ["Cardstock paper", "Markers or crayons", "Scissors", "Single hole punch and yarn (optional)"]
  },
  {
    id: "digraph-detective-hunt",
    title: "Digraph Worksheets — Detective Hunt (sh, ch, th, wh)",
    category: "Phonics & CVC",
    age: "Ages 5–7",
    pages: 1,
    description: "Free digraph worksheets: an I-Spy detective hunt where children search for objects hiding sh, ch, th and wh sounds. Print free, no sign-up.",
    color: "bg-[#a8c4ff]",
    downloadUrl: "/downloads/printables/digraph-detective-hunt-v2.svg",
    printableSvgPath: "/downloads/printables/digraph-detective-hunt-v2.svg",
    features: ["I-Spy style visual detective hunt", "Covers sh, ch, th, wh sounds", "Detective magnifying glass badges", "Clear answer keys included"],
    pedagogyReason: "Phoneme isolation through contextual imagery helps young brains differentiate digraphs (two letters making one brand new phoneme) from consonant blends.",
    parentGuideSteps: [
      { step: "Step 1", title: "Put on the Detective Hat", desc: "Tell your child they are a Sound Detective hunting for hidden digraph clues." },
      { step: "Step 2", title: "Review the 4 Clue Sounds", desc: "/sh/ quiet sound, /ch/ train sound, /th/ tongue-tap sound, /wh/ breeze sound." },
      { step: "Step 3", title: "Find & Circle", desc: "Locate the ship, chin, thumb, and whale in the detective scene." },
      { step: "Step 4", title: "Write the Clue Letters", desc: "Write the corresponding digraph under each found clue." }
    ],
    classroomTips: "Pair students up with clipboards and pretend magnifying glasses for an engaging literacy station.",
    materialsNeeded: ["Highlighter or colored pencil", "Printable detective sheet"],
    targetWords: ["ship", "shoe", "fish", "chip", "chair", "thumb", "three", "whale", "wheel", "whistle"]
  },
  {
    id: "reading-champion-certificate",
    title: "Official 30-Day Reading Champion Certificate",
    category: "Classroom Packs",
    age: "All Ages",
    pages: 1,
    description: "A keepsake certificate honoring your child's curiosity, listening, and 30 days of reading moments.",
    color: "bg-[#ffc531]",
    downloadUrl: "/downloads/printables/reading-champion-certificate.svg",
    printableSvgPath: "/downloads/printables/reading-champion-certificate.svg",
    features: ["Official BEST KidSbooks seal & signature line", "Keepsake quality border", "Promotes intrinsic growth mindset", "Fillable recipient and date lines"],
    pedagogyReason: "Celebrating effort, consistency, and curiosity over test scores reinforces Carol Dweck's growth mindset and solidifies long-term intrinsic motivation.",
    parentGuideSteps: [
      { step: "Step 1", title: "Write Child's Name Proudly", desc: "Use a nice pen to write your child's name in the banner." },
      { step: "Step 2", title: "Host a Bedtime Ceremony", desc: "Present the certificate after reading story #30 with family applause." },
      { step: "Step 3", title: "Sign Together", desc: "Have parent and child both sign the reader pledge." },
      { step: "Step 4", title: "Frame or Display", desc: "Mount on the bedroom wall or refrigerator as an enduring badge of achievement." }
    ],
    classroomTips: "Present during classroom end-of-month reading circles to celebrate every student's growth.",
    materialsNeeded: ["Heavy paper or cardstock", "Gold or colored pen for personalization"]
  },
  {
    id: "christmas-cvc-word-match",
    title: "Christmas CVC Word Match",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free Christmas phonics worksheets: match CVC words (elf, log, hat, red, box, hot) to their Christmas pictures. Print free, no sign-up.",
    color: "bg-[#ff3b1f]",
    downloadUrl: "/downloads/printables/christmas-cvc-word-match.svg",
    printableSvgPath: "/downloads/printables/christmas-cvc-word-match.svg",
    features: ["6 Christmas CVC words to match", "Draw-a-line matching, no writing needed", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Matching a sounded-out word to a picture forces the child to blend before they guess — the picture confirms the blend, which is exactly how orthographic mapping forms.",
    parentGuideSteps: [
      { step: "Step 1", title: "Sound It Out", desc: "Point at ELF and stretch the sounds together: /e/ ... /l/ ... /f/. Then blend fast: 'elf!'" },
      { step: "Step 2", title: "Find the Picture", desc: "Ask which picture the word names. Let your child hunt — do not point first." },
      { step: "Step 3", title: "Draw the Line", desc: "Draw a line from the word to its picture. Wobbly lines count." },
      { step: "Step 4", title: "Read Them Back", desc: "Read all six words again, fast. Celebrate the ones they now read without sounding out." }
    ],
    classroomTips: "Cut the word boxes and picture circles apart for a table-top matching game, or laminate and reuse with dry-erase markers.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["elf", "log", "hat", "red", "box", "hot"]
  },
  {
    id: "christmas-beginning-sounds",
    title: "Christmas Beginning Sounds",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free Christmas phonics worksheets: say the Christmas picture and circle the letter it starts with — star, tree, stocking, gift, bell, snowman. Print free, no sign-up.",
    color: "bg-[#2d8a4e]",
    downloadUrl: "/downloads/printables/christmas-beginning-sounds.svg",
    printableSvgPath: "/downloads/printables/christmas-beginning-sounds.svg",
    features: ["6 Christmas pictures with letter choices", "Isolates the first sound — the first phonics skill", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Hearing the first sound in a word (phoneme isolation) is the earliest phonemic-awareness skill and the strongest predictor of early reading success.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Picture", desc: "Point at the star and say it slowly together: 'ssss-tar'. Stretch the first sound." },
      { step: "Step 2", title: "Say the Three Letters", desc: "Read the three letter choices out loud: S, T, R. Which one makes the /s/ sound?" },
      { step: "Step 3", title: "Circle It", desc: "Circle the matching letter. If they pick the wrong one, say the sound again — never just correct it." },
      { step: "Step 4", title: "Play It Backwards", desc: "Say a letter sound and ask your child to find a Christmas thing that starts with it." }
    ],
    classroomTips: "Use as a morning warm-up: one picture a day for a week, then the whole sheet as a Friday check.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["star", "tree", "stocking", "gift", "bell", "snowman"]
  },
  {
    id: "christmas-ch-says-k-hunt",
    title: "CH Says K Christmas Hunt",
    category: "Phonics & CVC",
    age: "Ages 5–7",
    pages: 1,
    description: "Free Christmas phonics worksheets: hunt the words where CH says /k/ — Christmas, choir, chorus, character — and leave the /ch/ words alone. Print free, no sign-up.",
    color: "bg-[#196ecc]",
    downloadUrl: "/downloads/printables/christmas-ch-says-k-hunt.svg",
    printableSvgPath: "/downloads/printables/christmas-ch-says-k-hunt.svg",
    features: ["10-word Christmas word hunt", "Teaches the CH-says-K rule with a memorable example", "Writing lines for the 4 K words", "Answer key for grown-ups included"],
    pedagogyReason: "English reuses letter patterns for different sounds, and children who learn the exceptions as a pattern — CH says K in Greek-origin words like Christmas and school — stop guessing and start checking.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Rule", desc: "CH usually says /ch/ like a train — but in Christmas it says /k/. Say 'Christmas' and 'chimney' back to back so they hear it." },
      { step: "Step 2", title: "Hunt the K Words", desc: "Read each word aloud and circle the ones where CH says K. There are exactly 4." },
      { step: "Step 3", title: "Write Them Down", desc: "Copy the 4 K words onto the lines. Saying the letters while writing cements the spelling." },
      { step: "Step 4", title: "Test the Rule", desc: "Ask: does CH say K in 'school'? In 'chair'? The rule travels — that is the point." }
    ],
    classroomTips: "Follow with a class brainstorm: how many other CH-says-K words can they find (school, anchor, chemist, echo)?",
    materialsNeeded: ["Printable sheet", "Pencil", "Highlighter for circling (optional)"],
    targetWords: ["Christmas", "choir", "chorus", "character", "chimney", "chocolate"]
  },
  {
    id: "christmas-rhyming-stockings",
    title: "Christmas Rhyming Stockings",
    category: "Phonics & CVC",
    age: "Ages 5–7",
    pages: 1,
    description: "Free Christmas phonics worksheets: match each word to its rhyme and hang the pair in the stocking — star/car, tree/free, bell/shell, snow/go. Print free, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/christmas-rhyming-stockings.svg",
    printableSvgPath: "/downloads/printables/christmas-rhyming-stockings.svg",
    features: ["6 rhyming pairs to match", "Draw-a-line matching with Christmas words", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Rhyming trains the ear to hear the rime — the vowel-plus-ending chunk of a word — which is the unit children actually use when they start decoding new words.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the First Word", desc: "Read STAR slowly, then stretch the ending: 'st-AR'. Rhymes live at the end of the word." },
      { step: "Step 2", title: "Hunt the Rhyme", desc: "Read the right-hand words one by one. Which one ends with the same sound? Say both together to check." },
      { step: "Step 3", title: "Draw the Line", desc: "Connect the pair. Silly voices allowed — rhymes are supposed to sound funny." },
      { step: "Step 4", title: "Make Up One More", desc: "Ask for a new rhyme for one of the words, real or made up. 'Tree' rhymes with 'bee' — and with 'zree', too." }
    ],
    classroomTips: "Cut the pairs apart and play rhyming snap, or hang the matched pairs on a washing line as a display.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["star", "car", "tree", "free", "bell", "shell", "snow", "go", "light", "night", "gift", "lift"]
  },
  {
    id: "christmas-trace-and-write",
    title: "Christmas Trace and Write",
    category: "Phonics & CVC",
    age: "Ages 4–7",
    pages: 1,
    description: "Free Christmas phonics worksheets: trace Santa, sleigh, reindeer, stocking, present and Christmas, then write each word on the line. Print free, no sign-up.",
    color: "bg-[#a8c4ff]",
    downloadUrl: "/downloads/printables/christmas-trace-and-write.svg",
    printableSvgPath: "/downloads/printables/christmas-trace-and-write.svg",
    features: ["6 Christmas words to trace and write", "Dotted trace letters with writing lines", "Builds letter formation and spelling together", "Standard Letter / A4 format"],
    pedagogyReason: "Tracing a word while saying its sounds links the hand to the ear: the motor memory of forming each letter reinforces the spelling far better than copying silently.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say It, Then Trace", desc: "Say the word first — 'SANTA' — then trace each dotted letter slowly, top to bottom." },
      { step: "Step 2", title: "Name the Letters", desc: "Say each letter as you trace it: S-A-N-T-A. Naming while writing is the memory trick." },
      { step: "Step 3", title: "Write It Yourself", desc: "Cover the traced word with your hand and write it on the line from memory. Wobbly is fine." },
      { step: "Step 4", title: "Read It Back", desc: "Read the word you wrote. If a letter is missing, trace that word once more." }
    ],
    classroomTips: "Slide the sheet into a dry-erase pocket for daily handwriting practice, or use a thick crayon for younger hands.",
    materialsNeeded: ["Printable sheet", "Pencil or thick crayon", "Dry-erase pocket (optional)"],
    targetWords: ["Santa", "sleigh", "reindeer", "stocking", "present", "Christmas"]
  },
  {
    id: "christmas-word-search",
    title: "Christmas Word Search",
    category: "Games & Activities",
    age: "Ages 4–7",
    pages: 1,
    description: "Free screen-free Christmas activities printable: find 8 hidden Christmas words — Santa, star, tree, gift, bell, snow, elf and toy — in the word search grid. Print free, no sign-up.",
    color: "bg-[#7c5cbf]",
    downloadUrl: "/downloads/printables/christmas-word-search.svg",
    printableSvgPath: "/downloads/printables/christmas-word-search.svg",
    features: ["8 hidden Christmas words to find", "Words go across or down — no diagonals", "Tick-off word list with checkbox squares", "Answer key for grown-ups included"],
    pedagogyReason: "A word search makes a child scan letter by letter instead of guessing from the first sound — that slow visual discrimination is the same skill they use to tell 'was' from 'saw' when reading.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the First Word", desc: "Read the first word on the list together — SANTA. Say it slowly, then find its first letter, S, in the grid." },
      { step: "Step 2", title: "Look Across and Down", desc: "From the S, look across the row and down the column for A-N-T-A. Words only go across or down on this sheet." },
      { step: "Step 3", title: "Circle and Tick", desc: "Circle the word in the grid, then tick it off the list. The tick is the reward — let them do it." },
      { step: "Step 4", title: "Race the Last Word", desc: "When one word is left, race to find it first. Losing gracefully to a 5-year-old is optional." }
    ],
    classroomTips: "Laminate and reuse with dry-erase markers, or time the class and chart the fastest finders on the wall.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon", "Highlighter for circling (optional)"],
    targetWords: ["Santa", "star", "tree", "gift", "bell", "snow", "elf", "toy"]
  },
  {
    id: "christmas-i-spy",
    title: "Christmas I Spy",
    category: "Games & Activities",
    age: "Ages 4–6",
    pages: 1,
    description: "Free Christmas games printable: count the stars, trees, bells and gifts hiding in the Christmas I Spy field. Print free, no sign-up.",
    color: "bg-[#196ecc]",
    downloadUrl: "/downloads/printables/christmas-i-spy.svg",
    printableSvgPath: "/downloads/printables/christmas-i-spy.svg",
    features: ["32 Christmas pictures to search", "Count stars, trees, bells and gifts", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Counting a scattered field forces slow visual scanning and one-to-one counting — the same attention control children need to track words across a line of text.",
    parentGuideSteps: [
      { step: "Step 1", title: "Scan Slowly", desc: "Point at one picture at a time and count out loud. Rushing is how pictures get missed twice." },
      { step: "Step 2", title: "Count One Kind", desc: "Count all the stars first, then all the trees. One kind at a time keeps the count honest." },
      { step: "Step 3", title: "Write the Number", desc: "Write the total in the box. A wrong count is fine — count again together and find the one that was missed." },
      { step: "Step 4", title: "Race the Field", desc: "Once the four counts are done, race to find the reindeer, the sleigh and the cocoa — one of each is hiding." }
    ],
    classroomTips: "Laminate and reuse with dry-erase markers, or split the class into four teams, one counting team per picture.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["star", "tree", "bell", "gift"]
  },
  {
    id: "christmas-sequence-strips",
    title: "The Snowman's Day — Sequence Strips",
    category: "Games & Activities",
    age: "Ages 4–6",
    pages: 1,
    description: "Free Christmas games printable: cut out the four strips and put the Snowman's day in order — built, woke, flew, melted. Print free, no sign-up.",
    color: "bg-[#2d8a4e]",
    downloadUrl: "/downloads/printables/christmas-sequence-strips.svg",
    printableSvgPath: "/downloads/printables/christmas-sequence-strips.svg",
    features: ["4 cut-out strips to order", "Retells The Snowman in sequence", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Putting events in order is sequencing — the comprehension skill behind every retell. A child who can order a story can summarise it, and summarising is what reading tests actually measure.",
    parentGuideSteps: [
      { step: "Step 1", title: "Cut the Strips", desc: "Cut along the dashed lines. Scissors are a grown-up's job for little hands." },
      { step: "Step 2", title: "Tell the Story", desc: "Ask your child to tell the Snowman's day in their own words before touching the strips — the story comes first." },
      { step: "Step 3", title: "Order Them", desc: "Lay the strips out in story order: built, woke, flew, melted. Ask 'what happened next?' after each one." },
      { step: "Step 4", title: "Number Them", desc: "Write 1, 2, 3, 4 in the circles. Then retell the whole day using the numbers as prompts." }
    ],
    classroomTips: "Use after reading The Snowman together — the strips double as a comprehension check for the whole class.",
    materialsNeeded: ["Printable sheet", "Scissors", "Pencil or crayon"],
    targetWords: ["built", "woke", "flew", "melted"]
  },
  {
    id: "bear-christmas-maze",
    title: "Bear's Christmas Maze",
    category: "Games & Activities",
    age: "Ages 4–7",
    pages: 1,
    description: "Free screen-free Christmas activities printable: help Bear find his way through the maze to the presents. One real path, plenty of wrong turns. Print free, no sign-up.",
    color: "bg-[#2d8a4e]",
    downloadUrl: "/downloads/printables/bear-christmas-maze.svg",
    printableSvgPath: "/downloads/printables/bear-christmas-maze.svg",
    features: ["One solvable maze, drawn fresh by code", "Bear at the start, presents at the finish", "Dead ends that teach backtracking", "Full solution path in the grown-ups' answer key"],
    pedagogyReason: "A maze is planning practice: the child has to hold a goal in mind, try a route, notice it fails, and go back — the same stop-and-rethink loop that fixes a misread word instead of guessing on.",
    parentGuideSteps: [
      { step: "Step 1", title: "Find Bear and the Presents", desc: "Point at Bear (top left) and the presents (bottom right). The job is to join them." },
      { step: "Step 2", title: "Trace With a Finger First", desc: "Trace the route with a finger before any pencil touches the paper. Fingers forgive dead ends." },
      { step: "Step 3", title: "Draw the Path", desc: "Draw the route in pencil. When they hit a dead end, celebrate the discovery — a dead end found is a route ruled out." },
      { step: "Step 4", title: "Check the Answer Key", desc: "Compare with the grown-ups' key. If their path differs, trace it together and find where it went wrong." }
    ],
    classroomTips: "Use as a calm-down activity after lunch, or race in pairs with one child calling directions and the other drawing.",
    materialsNeeded: ["Printable sheet", "Pencil"],
    targetWords: ["Bear", "presents", "maze", "Christmas"]
  },
  {
    id: "letter-to-santa",
    title: "Letter to Santa",
    category: "Games & Activities",
    age: "Ages 4–7",
    pages: 1,
    description: "Free screen-free Christmas activities printable: a proper letter to Santa — name, age, what you have been good at, what you would love — plus a box to draw him a picture. Print free, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/letter-to-santa.svg",
    printableSvgPath: "/downloads/printables/letter-to-santa.svg",
    features: ["Real letter format with prompts", "Writing lines for name, age and wishes", "Drawing box for a picture for Santa", "A keepsake to post or keep"],
    pedagogyReason: "Writing for a real reader — Santa — is the strongest motivation a young writer gets. The prompts carry the structure, so the child supplies the thinking, which is exactly how writing confidence starts.",
    parentGuideSteps: [
      { step: "Step 1", title: "Talk First, Write Second", desc: "Ask the questions out loud before writing: what have you been good at this year? What would you love? Talk is the draft." },
      { step: "Step 2", title: "Write It Together", desc: "Let your child write what they can and help with the rest. Sounding out 'Santa' together is phonics, not cheating." },
      { step: "Step 3", title: "Draw the Picture", desc: "The drawing box is the best part — a picture for Santa is worth a paragraph, and it is theirs." },
      { step: "Step 4", title: "Post It or Keep It", desc: "Post it, leave it by the fireplace, or keep it in the Christmas box. A letter that gets an answer — even a wink — gets written again next year." }
    ],
    classroomTips: "Set up a North Pole post box in the classroom and 'deliver' replies overnight for the morning.",
    materialsNeeded: ["Printable sheet", "Pencil or pen", "Crayons for the drawing box", "Envelope (optional)"],
    targetWords: ["Santa", "Christmas", "wish", "thank you"]
  },
  {
    id: "gingerbread-cvc-starter",
    title: "Gingerbread CVC Starter",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free screen-free Christmas activities printable: finish six gingerbread CVC words — cat, dog, pig, hen, gum, jam — by circling the missing letter. Print free, no sign-up.",
    color: "bg-[#8a5a2b]",
    downloadUrl: "/downloads/printables/gingerbread-cvc-starter.svg",
    printableSvgPath: "/downloads/printables/gingerbread-cvc-starter.svg",
    features: ["6 real CVC words, one missing letter each", "Three letter choices per word", "Missing letter in every position — start, middle and end", "Answer key for grown-ups included"],
    pedagogyReason: "A word with one letter missing forces the child to blend what is there and listen for what is not — the missing sound is found by the ear, not by guessing, which is the core of segmenting.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Word With a Gap", desc: "Point at C _ T and say it with the gap: 'cuh — tuh'. Ask what sound belongs in the middle." },
      { step: "Step 2", title: "Try Each Choice", desc: "Say all three choices in the gap — CET, CAT, CIT — and let the ear pick the real word. Nonsense words are funny, and funny is memorable." },
      { step: "Step 3", title: "Circle and Read", desc: "Circle the missing letter, then read the whole word fast. The read-back is the payoff." },
      { step: "Step 4", title: "Make One More", desc: "Ask for a new CVC word with a missing letter for you to solve. Teaching it back is the deepest learning." }
    ],
    classroomTips: "Cut the rows apart for a table-top game, or use as a five-minute starter before the main phonics lesson.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["cat", "dog", "pig", "hen", "gum", "jam"]
  },
  {
    id: "gingerbread-cvc-words",
    title: "Gingerbread CVC Words — 12 Festive Words to Read and Blend",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free gingerbread CVC words worksheet: read 12 festive CVC words — cat, dog, pig, hen, gum, jam, map, bed, fox, sun, cup, bat — tapping each sound box as you go. Print free, no sign-up.",
    color: "bg-[#8a5a2b]",
    downloadUrl: "/downloads/printables/gingerbread-cvc-words.svg",
    printableSvgPath: "/downloads/printables/gingerbread-cvc-words.svg",
    features: ["12 real CVC words with sound boxes", "Gingerbread man on every card", "Tap-blend-read routine built in", "Answer key for grown-ups included"],
    pedagogyReason: "Sound boxes make blending visible: the child taps one sound at a time, then sweeps across to read the whole word — the same routine the classroom uses, on words they already want to read.",
    parentGuideSteps: [
      { step: "Step 1", title: "Tap the Boxes", desc: "Point at the first card and tap each sound box: /k/ ... /ă/ ... /t/." },
      { step: "Step 2", title: "Blend It Fast", desc: "Sweep a finger across the boxes and say the word fast: 'cat!'" },
      { step: "Step 3", title: "Read All Twelve", desc: "Work through the whole sheet. The words get easier as the pattern clicks — celebrate the ones read without tapping." },
      { step: "Step 4", title: "Make One More", desc: "Ask your child to invent a new CVC word for a thirteenth gingerbread man. Teaching it back is the deepest learning." }
    ],
    classroomTips: "Use as a December warm-up: one row a day for three days, then the whole sheet as a Friday check. Pairs with the gingerbread CVC starter for children who need the missing-letter step first.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["cat", "dog", "pig", "hen", "gum", "jam", "map", "bed", "fox", "sun", "cup", "bat"]
  },
  {
    id: "blends-worksheets",
    title: "Blends Worksheets — Beginning Blends BL, CL, FL",
    category: "Phonics & CVC",
    age: "Ages 5–7",
    pages: 1,
    description: "Free blends worksheets: match beginning blends BL, CL and FL to their word endings and read 9 real words — blue, black, block, clap, cloud, clip, flag, flower, fly. Print free, no sign-up.",
    color: "bg-[#196ecc]",
    downloadUrl: "/downloads/printables/blends-worksheets.svg",
    printableSvgPath: "/downloads/printables/blends-worksheets.svg",
    features: ["9 real words from the BL, CL, FL set", "Draw-a-line matching — no writing needed to start", "Write-the-word line on every row", "Answer key for grown-ups included"],
    pedagogyReason: "A blend is two consonants keeping their own sounds while sharing one breath — children who can hear both sounds in 'bl' stop guessing the first letter and start reading the whole word.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Ending", desc: "Read the ending out loud — '_UE'. What sound does it need at the front to make a real word?" },
      { step: "Step 2", title: "Try Each Blend", desc: "Try all three blends in front of it: BL-AG, CL-AG, FL-AG. Only one makes a real word — FLAG. Let the ear decide." },
      { step: "Step 3", title: "Draw the Line", desc: "Draw a line from the ending to its blend, then write the whole word on the line." },
      { step: "Step 4", title: "Read Them Back", desc: "Read all nine words fast, with no stopping between the blend and the rest. That smooth read is the goal." }
    ],
    classroomTips: "Follow with a class brainstorm: how many more BL, CL and FL words can they find in the room (blue, black, block, clap, clip, flag, fly)?",
    materialsNeeded: ["Printable sheet", "Pencil"],
    targetWords: ["blue", "black", "block", "clap", "cloud", "clip", "flag", "flower", "fly"]
  },
  {
    id: "beginning-sounds-worksheets",
    title: "Beginning Sounds Worksheets — Say the Picture, Circle the First Letter",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free beginning sounds worksheets: say the picture — sun, cat, dog, fish, bird, pig, moon, apple — and circle the letter it starts with. Print free, no sign-up.",
    color: "bg-[#ff8c1a]",
    downloadUrl: "/downloads/printables/beginning-sounds-worksheets.svg",
    printableSvgPath: "/downloads/printables/beginning-sounds-worksheets.svg",
    features: ["8 everyday pictures with letter choices", "Isolates the first sound — the first phonics skill", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Hearing the first sound in a word (phoneme isolation) is the earliest phonemic-awareness skill and the strongest predictor of early reading success — and doing it with pictures children can name keeps the focus on the sound, not the spelling.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Picture", desc: "Point at the sun and say it slowly together: 'ssss-un'. Stretch the first sound so your child can hear it." },
      { step: "Step 2", title: "Say the Three Letters", desc: "Read the three letter choices out loud: S, T, N. Which one makes the /s/ sound?" },
      { step: "Step 3", title: "Circle It", desc: "Circle the matching letter. If they pick the wrong one, say the sound again — never just correct it." },
      { step: "Step 4", title: "Play It Backwards", desc: "Say a letter sound and ask your child to find a picture on the sheet that starts with it — or something in the room." }
    ],
    classroomTips: "Use as a morning warm-up: one row a day for a week, then the whole sheet as a Friday check. Pairs with the Christmas beginning sounds sheet for children who know the routine.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["sun", "cat", "dog", "fish", "bird", "pig", "moon", "apple"]
  },
  {
    id: "ck-ending-worksheets",
    title: "-CK Words Worksheets — Circle the -CK Words and Write Them",
    category: "Phonics & CVC",
    age: "Ages 5–7",
    pages: 1,
    description: "Free -ck words worksheets: circle the 8 words that end in -CK — back, neck, sock, rock, duck, kick, lock, pack — then write them out. Print free, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/ck-ending-worksheets.svg",
    printableSvgPath: "/downloads/printables/ck-ending-worksheets.svg",
    features: ["12-word hunt — 8 end in -CK, 4 do not", "Teaches the -CK-after-a-short-vowel rule", "Writing lines for all 8 -CK words", "Answer key for grown-ups included"],
    pedagogyReason: "English spells the /k/ sound after a short vowel as -CK, not -K — and children who learn it as a rule stop guessing and start checking. Hunting the pattern in a mixed list forces the eye to read to the end of the word, which is exactly the habit that fixes careless misreading.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say the Rule", desc: "After a short vowel, /k/ is spelled CK — back, neck, sock. Say 'back' and 'bake' back to back so they hear the short vowel." },
      { step: "Step 2", title: "Hunt the -CK Words", desc: "Read each word aloud and circle the ones that end in CK. There are exactly 8 — count them as you go." },
      { step: "Step 3", title: "Write Them Down", desc: "Copy the 8 -CK words onto the lines. Saying the letters while writing cements the spelling." },
      { step: "Step 4", title: "Test the Rule", desc: "Ask: does 'cat' end in CK? Does 'duck'? The rule travels — that is the point." }
    ],
    classroomTips: "Follow with a class brainstorm: how many more -CK words can they find (sick, luck, clock, truck, brick, snack)?",
    materialsNeeded: ["Printable sheet", "Pencil"],
    targetWords: ["back", "neck", "sock", "rock", "duck", "kick", "lock", "pack"]
  },
  {
    id: "decodable-cvc-mini-books",
    title: "Free Decodable CVC Books — 3 Foldable Mini-Books to Print",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free decodable CVC books printable: three foldable mini-books — A Cap for Max (short a), Pip the Pig (short i) and Tom the Dog on a Log (short o). Every word is sound-out-able from sounds your child already knows, so they read the whole book alone instead of guessing. Print free, no sign-up.",
    color: "bg-[#2e7d32]",
    downloadUrl: "/downloads/printables/decodable-cvc-mini-books.svg",
    printableSvgPath: "/downloads/printables/decodable-cvc-mini-books.svg",
    features: ["3 mini-books, one per vowel (a, i, o)", "Every word verified decodable — no guessing from pictures", "Cut-and-fold lines printed on the sheet", "Sound-out word list for grown-ups included"],
    pedagogyReason: "A decodable book only uses sounds the child has already been taught, so the child reads it by sounding out instead of guessing from the pictures — and guessing is the habit that stalls early readers. Three five-line books, one vowel each, is the smallest possible first-book win: a child who finishes one asks for the next.",
    parentGuideSteps: [
      { step: "Step 1", title: "Print and Cut", desc: "Print the sheet and cut along the dashed lines to make three little books. Let your child hold one — a book they can hold is a book they want to read." },
      { step: "Step 2", title: "Sound Out the Words First", desc: "Before reading, sound out the words at the bottom of the book together: cap — c-a-p, Max — M-a-x. If your child can say the words, they can read the book." },
      { step: "Step 3", title: "Read It Together, Then Alone", desc: "Read the first line together, then let your child read the next one alone. Slide-blend if they get stuck — m… ma… mat — instead of telling them the word." },
      { step: "Step 4", title: "Reread and Celebrate", desc: "Tick the 'I read it all by myself!' box and read the book again tomorrow. The second reading is faster, and that speed is fluency growing." }
    ],
    classroomTips: "Start with A Cap for Max (short a is taught first), then Pip, then Tom. Use as a Friday check: a child who reads all three without stopping is ready for blends.",
    materialsNeeded: ["Printable sheet", "Scissors", "Pencil or crayon"],
    targetWords: ["cap", "max", "mat", "tap", "sat", "cat", "pip", "pig", "dig", "sip", "tom", "dog", "log", "hop"]
  },
  {
    id: "cvc-blending-challenge",
    title: "The 7-Day CVC Blending Challenge",
    category: "Phonics & CVC",
    age: "Ages 4–6",
    pages: 1,
    description: "Free CVC blending worksheets: a 7-day CVC blending challenge — one short vowel a day, three words a day, and a finale certificate when your child reads six words without stopping. Print free, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/cvc-blending-challenge.svg",
    printableSvgPath: "/downloads/printables/cvc-blending-challenge.svg",
    features: ["7 days of CVC blending — 3 words a day", "Sound boxes under every word for stretch-blending", "Finale certificate to colour in", "Answer key for grown-ups included"],
    pedagogyReason: "Blending — stretching sounds together into a word — is the single skill that turns letter knowledge into reading. Three words a day, one vowel at a time, keeps the load small enough to succeed.",
    parentGuideSteps: [
      { step: "Step 1", title: "Say Each Sound", desc: "Point at the first word and say each sound slowly together: s… a… t. The dots under the letters show where to stop." },
      { step: "Step 2", title: "Stretch Them Together", desc: "Blend the sounds into the word: s… sa… sat. If they get stuck, stretch it slower — never just tell them the word." },
      { step: "Step 3", title: "Read It Fast", desc: "Once the word is blended, read it fast, like a real word. Then read all three of the day's words again, faster." },
      { step: "Step 4", title: "Colour the Star", desc: "Colour in the day's star when the three words are read. On Day 7, read the six finale words without stopping, then colour the big star and write their name." }
    ],
    classroomTips: "Run it as a week-long class challenge: one day per morning, finale on Friday with certificates. A child who reads all six finale words without stopping is ready for blends.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["sat", "cat", "hat", "pig", "dig", "big", "dog", "log", "hop", "hen", "pen", "ten", "sun", "cup", "bus", "map", "lid", "fox", "bed", "mug", "tap"]
  },
  {
    id: "christmas-helping-sort",
    title: "Christmas Helping Sort",
    category: "Games & Activities",
    age: "Ages 3–5",
    pages: 1,
    description: "Free Christmas sorting game: cut out eight Christmas jobs and sort them into helps at Christmas or makes a mess — set the table, wrap a gift, hang the stockings, stir the cocoa. Olivia Helps with Christmas activity, free to print, no sign-up.",
    color: "bg-[#2d8a4e]",
    downloadUrl: "/downloads/printables/christmas-helping-sort.svg",
    printableSvgPath: "/downloads/printables/christmas-helping-sort.svg",
    features: ["8 Christmas jobs to cut out and sort", "Help vs mess — early sorting and reasoning", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Sorting into two groups is one of the earliest maths skills: the child has to hold a rule in mind and test each item against it. Doing it with Christmas jobs they know makes the rule stick.",
    parentGuideSteps: [
      { step: "Step 1", title: "Cut Out the Cards", desc: "Cut along the solid lines to free the eight job cards. Keep the two columns on the sheet — that is the sorting board." },
      { step: "Step 2", title: "Read Each Job Together", desc: "Read each card out loud: 'set the table', 'spill the glitter'. Ask your child what happens after each job." },
      { step: "Step 3", title: "Sort Them", desc: "Stick or place each card under HELPS AT CHRISTMAS or MAKES A MESS. There is no trick — four in each column." },
      { step: "Step 4", title: "Talk About Olivia", desc: "Olivia helps the messy way and the family loves her for it. Ask your child how they help at Christmas — mess included." }
    ],
    classroomTips: "Use as a circle-time game: hold up one card at a time and let the class vote helps or mess before it goes on the board.",
    materialsNeeded: ["Printable sheet", "Scissors", "Glue stick or tape", "Pencil or crayon"],
    targetWords: ["table", "gift", "stockings", "cocoa", "glitter", "baubles", "snow", "tree"]
  },
  {
    id: "christmas-counting-1-12",
    title: "Christmas Counting 1–12",
    category: "Games & Activities",
    age: "Ages 3–5",
    pages: 1,
    description: "Free Christmas counting worksheet: The Twelve Days of Christmas as a counting game — circle the number that matches each day's gift, from one partridge to twelve drummers. Free to print, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/christmas-counting-1-12.svg",
    printableSvgPath: "/downloads/printables/christmas-counting-1-12.svg",
    features: ["All twelve days of the song, as a number-matching game", "Number words matched to numerals — one to twelve", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Matching a number word to its numeral is the step between counting and reading numbers. Doing it inside a song the child already knows means the numbers arrive attached to a tune, which is how they stick.",
    parentGuideSteps: [
      { step: "Step 1", title: "Sing the Song First", desc: "Sing The Twelve Days of Christmas together, counting on fingers as the list grows. Getting day eight wrong is the game, not a failure." },
      { step: "Step 2", title: "Say the Number Word", desc: "For each day, read the gift out loud: 'five gold rings'. Say the number word first — five — then look for its numeral." },
      { step: "Step 3", title: "Circle the Numeral", desc: "Circle the number that matches. Three choices each time, so the child has to choose, not copy." },
      { step: "Step 4", title: "Draw Days 1 to 5", desc: "On the back of the sheet, draw the first five days: a partridge, two turtle doves, three French hens, four calling birds, five gold rings." }
    ],
    classroomTips: "Use as a morning counting circle: sing one verse, then let the class vote on the number before anyone circles it.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]
  },
  {
    id: "phonics-screening-check-practice",
    title: "Phonics Screening Check Practice",
    category: "Phonics & CVC",
    age: "Ages 5–6",
    pages: 1,
    description: "Free phonics screening check practice for Year 1: 40 words just like the real check in June — 20 real words and 20 alien words to sound out — with tick boxes and an answer key for grown-ups. Free to print, no sign-up.",
    color: "bg-[#196ecc]",
    downloadUrl: "/downloads/printables/phonics-screening-check-practice.svg",
    printableSvgPath: "/downloads/printables/phonics-screening-check-practice.svg",
    features: ["40 words — the same shape as the real Year 1 check", "20 real words and 20 decodable alien words", "Tick boxes for a one-to-one read-through", "Answer key for grown-ups included"],
    pedagogyReason: "The screening check tests sounding out, not memory — and the alien words are the half that proves it. Practising the exact 40-word format at home means the June check holds no surprises, and a child who sounds out a made-up word has shown they can read any word.",
    parentGuideSteps: [
      { step: "Step 1", title: "Read One by One", desc: "Sit one to one, like the real check. Your child reads each word out loud; tick the box when it is read. Five minutes a day is plenty." },
      { step: "Step 2", title: "Sound It Out", desc: "If your child stalls, go back to the sounds — s… sh… ship — and let them blend it themselves. Never just tell them the word." },
      { step: "Step 3", title: "Play the Alien Words", desc: "The alien words are from another planet and have no meaning — the only job is to read the sounds. Never teach an alien word as if it were real." },
      { step: "Step 4", title: "Praise the Sounding Out", desc: "A slow word read by sounding out is a pass; a fast word guessed from the first letter is not. Praise the effort, not the speed." }
    ],
    classroomTips: "Use as a Year 1 mock check in the spring term: one child at a time, 40 words, tick boxes. A child scoring under 32 needs extra blending practice before June.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["cat", "ship", "chin", "rain", "goat", "moon", "book", "fish", "king", "duck", "vap", "blim", "splog", "zot", "queep", "thag", "snorp", "drep"]
  },
  {
    id: "santas-beginning-sounds",
    title: "Santa's Beginning Sounds",
    category: "Phonics & CVC",
    age: "Ages 3–5",
    pages: 1,
    description: "Free Christmas beginning sounds worksheet: S is for Santa, snow, stocking and sleigh — say twelve Christmas words out loud and circle the six that start with the S sound. Father Christmas activity, free to print, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/santas-beginning-sounds.svg",
    printableSvgPath: "/downloads/printables/santas-beginning-sounds.svg",
    features: ["12 Christmas word cards — six start with the S sound", "Beginning-sound listening, the first phonics skill", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Hearing the first sound in a word is where phonics starts: a child who can hear that Santa and snow both begin with sss is ready to match sounds to letters. Sorting S words from non-S words makes the child listen, not guess.",
    parentGuideSteps: [
      { step: "Step 1", title: "Read Father Christmas First", desc: "Read the book together, grumble voice included. Then ask: what does Santa do on Boxing Day?" },
      { step: "Step 2", title: "Stretch the First Sound", desc: "Say each word slowly and stretch the first sound: sss-anta, sss-now, rrr-eindeer. Let your child say it back." },
      { step: "Step 3", title: "Circle the S Words", desc: "Circle every card that starts with the S sound. There are six to find — Santa is the first one." },
      { step: "Step 4", title: "Hunt for More", desc: "Look around the room for more S words: sock, spoon, sofa. Beginning sounds are everywhere once a child starts listening for them." }
    ],
    classroomTips: "Use as a listening game: read one card at a time and let the class put thumbs up for S words, thumbs down for the rest, before anyone circles.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["Santa", "snow", "stocking", "sleigh", "star", "sack"]
  },
  {
    id: "midnight-m-word-hunt",
    title: "Midnight M Word Hunt",
    category: "Phonics & CVC",
    age: "Ages 3–5",
    pages: 1,
    description: "Free Christmas beginning sounds worksheet: M is for mouse, magic, midnight and music — say twelve Nutcracker words out loud and circle the six that start with the M sound. The Nutcracker activity, free to print, no sign-up.",
    color: "bg-[#223354]",
    downloadUrl: "/downloads/printables/midnight-m-word-hunt.svg",
    printableSvgPath: "/downloads/printables/midnight-m-word-hunt.svg",
    features: ["12 Nutcracker word cards — six start with the M sound", "Beginning-sound listening, the first phonics skill", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Hearing the first sound in a word is where phonics starts: a child who can hear that mouse and magic both begin with mmm is ready to match sounds to letters. Sorting M words from non-M words makes the child listen, not guess.",
    parentGuideSteps: [
      { step: "Step 1", title: "Read The Nutcracker First", desc: "Read the book together, music on quietly if you can. Then ask: if your favourite toy came alive at midnight, what would it do?" },
      { step: "Step 2", title: "Stretch the First Sound", desc: "Say each word slowly and stretch the first sound: mmm-ouse, mmm-agic, ttt-oy. Let your child say it back." },
      { step: "Step 3", title: "Circle the M Words", desc: "Circle every card that starts with the M sound. There are six to find — mouse is the first one." },
      { step: "Step 4", title: "Hunt for More", desc: "Look around the room for more M words: mug, mat, mirror. Beginning sounds are everywhere once a child starts listening for them." }
    ],
    classroomTips: "Use as a listening game: read one card at a time and let the class put thumbs up for M words, thumbs down for the rest, before anyone circles.",
    materialsNeeded: ["Printable sheet", "Pencil or crayon"],
    targetWords: ["mouse", "magic", "midnight", "music", "moon", "merry"]
  },
  {
    id: "60-second-bedtime-stories",
    title: "60-Second Bedtime Stories",
    category: "Games & Activities",
    age: "Ages 2–4",
    pages: 1,
    description: "Free short bedtime stories for toddlers: three original 60-second bedtime stories on one sheet — Bear and the Sleepy Moon, The Little Star Who Yawned, and Milo the Mouse and the Quiet House. Free to print, no sign-up.",
    color: "bg-[#196ecc]",
    downloadUrl: "/downloads/printables/60-second-bedtime-stories.svg",
    printableSvgPath: "/downloads/printables/60-second-bedtime-stories.svg",
    features: ["3 original bedtime stories — about one minute each", "Gentle goodnight rhythm, nothing scary", "Keep by the bed for tired nights", "Standard Letter / A4 format"],
    pedagogyReason: "Short, repetitive bedtime stories build vocabulary and listening stamina without overtiring a toddler. The same goodnight ending every night turns the story into a sleep cue, and hearing the same words repeated is how toddlers learn them.",
    parentGuideSteps: [
      { step: "Step 1", title: "Pick One Story", desc: "One story a night is enough. Let your toddler choose — Bear, the star, or Milo the mouse." },
      { step: "Step 2", title: "Read Slowly", desc: "Slower than feels natural. Pause at every … and let your child count, yawn or tick-tock along." },
      { step: "Step 3", title: "Whisper the Goodnight", desc: "Every story ends with a goodnight line. Whisper it, quieter each night." },
      { step: "Step 4", title: "Repeat All Week", desc: "Same story three nights running is perfect. By night four your toddler will say the goodnight line with you." }
    ],
    classroomTips: "Use at nap time: read one story to the whole room, slower each day, and let the children whisper the goodnight line together.",
    materialsNeeded: ["Printable sheet"],
    targetWords: ["moon", "star", "sleep", "goodnight", "quiet", "dream"]
  },
  {
    id: "christmas-story-sequence",
    title: "Christmas Story Sequence",
    category: "Games & Activities",
    age: "Ages 5–8",
    pages: 1,
    description: "Free Christmas story sequencing worksheet: retell the Christmas story in order — five mixed-up nativity sentences to number 1 to 5, then retell in your own words. The Best Christmas Pageant Ever activity, free to print, no sign-up.",
    color: "bg-[#bc3509]",
    downloadUrl: "/downloads/printables/christmas-story-sequence.svg",
    printableSvgPath: "/downloads/printables/christmas-story-sequence.svg",
    features: ["5 mixed-up sentences to number in order", "First, next, then, last — sequencing practice", "Answer key for grown-ups included", "Standard Letter / A4 format"],
    pedagogyReason: "Sequencing is the backbone of comprehension and writing: a child who can order five events and retell them in their own words understands the story, not just the words. Retelling after numbering turns a worksheet into oral storytelling practice.",
    parentGuideSteps: [
      { step: "Step 1", title: "Read the Book First", desc: "Read The Best Christmas Pageant Ever together, then ask: who would you be in the pageant?" },
      { step: "Step 2", title: "Read All Five Sentences", desc: "Read every sentence on the sheet out loud before numbering any of them." },
      { step: "Step 3", title: "Number Them 1 to 5", desc: "Which happened first? Which came last? Talk through the clues together." },
      { step: "Step 4", title: "Retell Without Looking", desc: "Cover the sheet and let your child retell the story in five sentences of their own, in order." }
    ],
    classroomTips: "Cut the five sentences into strips and let pairs order them on the table before anyone writes numbers — discussion first, answer second.",
    materialsNeeded: ["Printable sheet", "Pencil"],
    targetWords: ["angel", "Bethlehem", "stable", "manger", "shepherds"]
  },
  {
    id: "christmas-feelings-sort",
    title: "Christmas Feelings Sort — Past, Present, Future",
    category: "Games & Activities",
    age: "Ages 5–8",
    pages: 1,
    description: "Free Christmas feelings worksheet for A Christmas Carol: draw yourself in the past, present and future, then circle how Scrooge felt at the start and at the end. Free to print, no sign-up.",
    color: "bg-[#196ecc]",
    downloadUrl: "/downloads/printables/christmas-feelings-sort.svg",
    printableSvgPath: "/downloads/printables/christmas-feelings-sort.svg",
    features: ["Three drawing panels: past, present, future", "8 feelings words to sort — start vs end", "Story comprehension through feelings", "Standard Letter / A4 format"],
    pedagogyReason: "Naming a character's feelings at the start and end of a story is early inference: the child has to track how and why Scrooge changed, not just what happened. Drawing their own past, present and future makes that change personal and memorable.",
    parentGuideSteps: [
      { step: "Step 1", title: "Read the Book First", desc: "Read a retold A Christmas Carol together — ghost scenes in a whisper, ending out loud." },
      { step: "Step 2", title: "Draw Three Yous", desc: "Little you, today you, grown-up you. Talk about what makes each one smile." },
      { step: "Step 3", title: "Sort Scrooge's Feelings", desc: "Red circle for how he felt at the start, green for the end. Some words may earn both." },
      { step: "Step 4", title: "Ask the Big Question", desc: "If you could show someone their future, what would you show them?" }
    ],
    classroomTips: "Read the feelings words aloud first and let children mime each one — grumpy and joyful faces make the sort a game, not a test.",
    materialsNeeded: ["Printable sheet", "Pencils or crayons", "Red and green pencils"],
    targetWords: ["grumpy", "lonely", "sorry", "kind", "joyful", "generous"]
  }
];


/* ──────────────────────── JOURNALS COLLECTION ──────────────────────── */
export type JournalItem = {
  id: string;
  title: string;
  subtitle: string;
  age: string;
  color: string;
  tag: string;
  description: string;
  downloadUrl: string;
  printableSvgPath: string;
  highlights: string[];
  samplePrompts: string[];
  researchInsight: string;
  dailyRoutine: { step: string; title: string; desc: string }[];
  journalSections: string[];
};

export const JOURNALS: JournalItem[] = [
  {
    id: "bedtime-connection-journal",
    title: "The Bedtime Connection Journal",
    subtitle: "A 5-minute memory keeper for tired parents and curious kids",
    age: "Ages 3–7",
    color: "bg-[#5b8def]",
    tag: "Parent Favorite",
    downloadUrl: "/downloads/bedtime-connection-journal.pdf",
    printableSvgPath: "/downloads/bedtime-connection-journal.pdf",
    description: "Rather than asking 'What was the story about?', this journal asks questions that connect the book's heart to your child's real day.",
    highlights: [
      "Guided after-reading prompts that spark real conversations",
      "Space for a child's doodle or favorite character rating",
      "Creates a cherished family keepsake of their early years",
      "Zero prep — takes just 3 to 5 minutes before lights out"
    ],
    samplePrompts: [
      "“If you could jump into the book tonight, which page would you sleep on?”",
      "“What was the bravest thing anyone did in tonight's story?”",
      "“Did anyone in the story feel like you felt earlier today?”",
      "“If we could invite one character to breakfast tomorrow, who would you pick?”"
    ],
    researchInsight: "Child psychology research at Harvard Center on the Developing Child shows that interactive 'serve-and-return' conversations after bedtime stories lower cortisol levels and dramatically improve emotional co-regulation.",
    dailyRoutine: [
      { step: "Minute 1-5", title: "Read Story Together", desc: "Snuggle up and read without phone distractions." },
      { step: "Minute 6", title: "Ask Tonight's Connection Spark", desc: "Pick one prompt from the journal entry." },
      { step: "Minute 7-8", title: "Doodle & Star Rating", desc: "Let child color the sleeping bear rating and add a tiny doodle." }
    ],
    journalSections: ["Tonight's Story Title & Author", "Curiosity Spark Question", "Child's Doodle Box", "5-Bear Giggle Rating", "Parent's 1-Line Memory Note"]
  },
  {
    id: "100-book-milestone-explorer-log",
    title: "The 100-Book Milestone Explorer Log",
    subtitle: "Track, rate, and celebrate your child's first 100 books",
    age: "Ages 4–9",
    color: "bg-[#ffc531]",
    tag: "Milestone Tracker",
    downloadUrl: "/downloads/100-book-milestone-explorer-log.pdf",
    printableSvgPath: "/downloads/100-book-milestone-explorer-log.pdf",
    description: "A vibrant, illustrated book tracker that turns every completed story into a proud badge of honor. Built for rereads, graphic novels, and bedtime favorites.",
    highlights: [
      "100 numbered story passport stamps to color in",
      "5-star smiling bear rating scale for little critics",
      "Quote bubbles for the funniest line from the book",
      "Milestone badges at 10, 25, 50, 75, and 100 books"
    ],
    samplePrompts: [
      "“Draw the funniest face from this book.”",
      "“Rate this story: 1 to 5 sleeping bears!”",
      "“Which word was the coolest new word we learned?”",
      "“Would you recommend this book to your best friend? Why?”"
    ],
    researchInsight: "Tracking milestone progress without punitive grading triggers intrinsic dopamine feedback loops, building strong reader self-efficacy (Bandura Social Cognitive Theory).",
    dailyRoutine: [
      { step: "Step 1", title: "Log the Title", desc: "Child or parent writes the book title and author." },
      { step: "Step 2", title: "Rate with Bear Stars", desc: "Color 1 to 5 smiling bears depending on how much they loved it." },
      { step: "Step 3", title: "Passport Stamp", desc: "Color in the numbered badge stamp to advance on the 100-book map." }
    ],
    journalSections: ["Story Passport Number #1-100", "5-Star Critical Rating", "Best Quote or Silly Sound", "Favorite Character Portrait"]
  },
  {
    id: "feelings-character-journal",
    title: "Feelings & Friendships Social-Emotional Journal",
    subtitle: "Help children name big feelings through story characters",
    age: "Ages 5–10",
    color: "bg-[#ff8fb1]",
    tag: "Emotional Literacy",
    downloadUrl: "/downloads/feelings-friendships-journal.pdf",
    printableSvgPath: "/downloads/feelings-friendships-journal.pdf",
    description: "Developed with child psychologists, this journal uses book characters as gentle mirrors for worry, anger, jealousy, and bravery.",
    highlights: [
      "Feelings wheel with kid-friendly animal expressions",
      "Empathy prompts: 'How would you help Whale feel calm?'",
      "Reduces emotional outbursts by building vocabulary for feelings",
      "Safe, private reflection space between parent and child"
    ],
    samplePrompts: [
      "“When Fox got impatient, what helped him wait?”",
      "“Have you ever felt a small worry grow big like Whale's tide?”",
      "“What kind words can we give someone who made a mistake?”",
      "“Draw what bravery looked like in tonight's chapter.”"
    ],
    researchInsight: "Dan Siegel's 'Name It to Tame It' neuroscience principle demonstrates that labeling character emotions activates the prefrontal cortex, reducing amygdala reactivity in children facing big emotions.",
    dailyRoutine: [
      { step: "Step 1", title: "Identify Character's Emotion", desc: "Find the animal feeling icon that matches how the character felt." },
      { step: "Step 2", title: "Personal Bridge", desc: "Ask: 'When is a time you felt that same way?'" },
      { step: "Step 3", title: "Empathy Toolkit", desc: "Write or draw one helpful action to soothe that emotion." }
    ],
    journalSections: ["Character Feelings Wheel", "The Conflict & Resolution", "Child's Empathy Bridge", "My Calming Strategy Box"]
  },
  {
    id: "tiny-triumphs-habit-diary",
    title: "Tiny Triumphs 30-Day Reading Habit Diary",
    subtitle: "Build the daily reading habit, one joyful micro-win at a time",
    age: "Ages 3–8",
    color: "bg-[#6ecf9b]",
    tag: "Habit Builder",
    downloadUrl: "/downloads/tiny-triumphs-habit-diary.pdf",
    printableSvgPath: "/downloads/tiny-triumphs-habit-diary.pdf",
    description: "Designed to accompany the 30-Day Reading Challenge, this daily diary lets kids record sound games, favorite blends, and silly host moments.",
    highlights: [
      "Day-by-day stickers and streak trackers",
      "Sound-of-the-day doodle box",
      "Weekly challenge scorecards",
      "Official certificate pocket inside the back cover"
    ],
    samplePrompts: [
      "“What sound did the bear find today?”",
      "“Draw a picture of a word that rhymes with cat!”",
      "“Today's reading win: we read for ___ minutes!”",
      "“What was the funniest word we blended today?”"
    ],
    researchInsight: "Micro-habit tracking reduces friction and eliminates overwhelm. 5 minutes daily produces 36.5 hours of dedicated 1-on-1 language exposure per year.",
    dailyRoutine: [
      { step: "Day Challenge", title: "Play 60-Second Sound Game", desc: "Tap and blend today's phoneme or short vowel." },
      { step: "Record Win", title: "Check Off Day Badge", desc: "Fill in today's day number from 1 to 30." },
      { step: "Sound Doodle", title: "Draw the Sound Object", desc: "Draw a quick sketch of the target word." }
    ],
    journalSections: ["30-Day Streak Ladder", "Daily Sound Focus Box", "Word Family Tree", "30-Day Victory Wall"]
  }
];

/* ──────────────────────── E-E-A-T EXPERT CITATIONS ──────────────────────── */
export const EEAT_CREDENTIALS = [
  {
    org: "American Academy of Pediatrics (AAP)",
    finding: "Recommends limiting recreational screen time to 1 hour daily for children aged 2–5, and zero screen time under 18 months. Daily interactive reading builds emotional regulation and executive function.",
    metric: "1 hr/day limit",
  },
  {
    org: "Ohio State University (Logan et al.)",
    finding: "Children whose parents read 5 picture books a day enter kindergarten having heard ~1.4 million more words than children who are never read to. Even 1 book a day equates to a 290,000-word advantage.",
    metric: "1.4M word gap",
  },
  {
    org: "Lurie Children's Hospital Study",
    finding: "Surveys indicate children under 13 now average over 21 hours of recreational screen time per week. A targeted 15-minute bedtime reading routine directly displaces screen stimulation before sleep.",
    metric: "21 hrs screen/wk",
  },
  {
    org: "National Literacy Trust",
    finding: "Children who maintain a daily reading routine are 3x more likely to have above-average mental wellbeing and significantly higher vocabulary confidence by age 8.",
    metric: "3x wellbeing",
  },
];
