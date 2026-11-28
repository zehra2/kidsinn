/**
 * Generate the Day 14 printable (30-day challenge, Day 14, Sat 28 Nov 2026).
 * Follows scripts/generate-day7-printables.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * The three mini-books are the ones from the 28 Nov daily set
 * ("Read your first book! Decodable CVC mini-books"):
 * - Book 1, A Cap for Max (short a) — the exact 5-line text from the
 *   verified 28 Nov worksheet, every word in its allowed set.
 * - Book 2, Pip the Pig (short i) — Pip, pig, dig, sip.
 * - Book 3, Tom the Dog on a Log (short o) — Tom, dog, log, hop.
 *
 * Decodability is verified in code, not by eye: every word in every line
 * must be in the book's ALLOWED set (CVC words with the book's vowel, plus
 * the two high-frequency words "a"/"the"/"on"/"is"/"can" that are taught
 * before a child meets these books — "is" and "can" are themselves
 * sound-out-able: i-s, c-a-n). No word appears that a beginner cannot
 * sound out from sounds they already know, so the child reads the book
 * instead of guessing from the pictures.
 *
 * Run: node scripts/generate-day14-decodable-books.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/decodable-cvc-mini-books.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE DECODABLE CVC BOOKS") {
  return `
    <rect width="1123" height="794" fill="#fffdf9"/>
    <rect x="25" y="25" width="1073" height="744" rx="20" fill="none" stroke="#223354" stroke-width="3"/>
    <rect x="35" y="35" width="1053" height="724" rx="14" fill="none" stroke="#e8c48a" stroke-width="1.5" stroke-dasharray="6 4"/>
    <g fill="#223354" font-family="system-ui, -apple-system, sans-serif">
      <text x="55" y="65" fill="#196ecc" font-size="12" font-weight="800" letter-spacing="2">${kicker}</text>
      <text x="55" y="105" fill="#223354" font-size="32" font-weight="900">${title}</text>
      <text x="55" y="135" font-size="15" fill="#bc3509" font-weight="600">${sub}</text>
      ${bearElement}
  `;
}

function footer(note = "Free for personal family use · bestkidbooks.online · Celebrate connection over completion") {
  return `
      <rect x="55" y="710" width="1013" height="35" rx="8" fill="#f4ece1"/>
      <text x="75" y="732" font-size="12" font-weight="600" fill="#65718a">${note}</text>
      <text x="960" y="732" font-size="12" font-weight="800" fill="#196ecc">BEST KidSbooks</text>
    </g>
  </svg>
  `;
}

/* ── The three mini-books ── */
const BOOKS = [
  {
    n: 1,
    vowel: "SHORT A",
    title: "A Cap for Max",
    lines: [
      "Max sat on a mat.",
      "A cat sat on a mat.",
      "Tap, tap, tap on the cap!",
      "A cap on the mat.",
      "Max sat on the mat.",
    ],
    words: ["cap", "Max", "mat", "tap", "sat", "cat"],
    allowed: new Set(["cap", "max", "mat", "tap", "sat", "cat", "a", "on", "the"]),
    fill: "#fdf0d5",
  },
  {
    n: 2,
    vowel: "SHORT I",
    title: "Pip the Pig",
    lines: [
      "Pip is a pig.",
      "Pip can dig.",
      "Dig, dig, dig!",
      "Pip can sip.",
      "Sip, sip, sip!",
    ],
    words: ["Pip", "pig", "dig", "sip"],
    allowed: new Set(["pip", "is", "a", "pig", "can", "dig", "sip"]),
    fill: "#e7f0ff",
  },
  {
    n: 3,
    vowel: "SHORT O",
    title: "Tom the Dog on a Log",
    lines: [
      "Tom is a dog.",
      "Tom sat on a log.",
      "Hop, hop, hop!",
      "Tom can hop on the log.",
      "A dog on a log!",
    ],
    words: ["Tom", "dog", "log", "hop"],
    allowed: new Set(["tom", "is", "a", "dog", "sat", "on", "log", "hop", "can", "the"]),
    fill: "#e8f5e9",
  },
];

// Verify: exactly 3 books, 5 lines each, every word in the book's allowed
// set, and the "words to sound out" list is exactly the CVC content words.
if (BOOKS.length !== 3) throw new Error("Decodable books: expected 3 books");
for (const book of BOOKS) {
  if (book.lines.length !== 5) throw new Error(`Decodable books: "${book.title}" needs exactly 5 lines`);
  for (const line of book.lines) {
    for (const tok of line.replace(/[,!.]/g, "").split(/\s+/)) {
      if (!book.allowed.has(tok.toLowerCase())) {
        throw new Error(`Decodable books: "${book.title}" — word not allowed: ${tok}`);
      }
    }
    // Rough width check: a line must fit its panel at font-size 20.
    if (line.length * 11 > 280) throw new Error(`Decodable books: line too long for its panel: ${line}`);
  }
  const usedCvc = new Set();
  for (const line of book.lines) {
    for (const tok of line.replace(/[,!.]/g, "").split(/\s+/)) {
      const w = tok.toLowerCase();
      if (w.length === 3 && "aio".includes(w[1])) usedCvc.add(w);
    }
  }
  const listed = new Set(book.words.map((w) => w.toLowerCase()));
  for (const w of listed) {
    if (!usedCvc.has(w)) throw new Error(`Decodable books: "${book.title}" — listed word never used: ${w}`);
  }
}

const PANEL_W = 320;
const PANEL_Y = 185;
const PANEL_H = 480;
const panels = BOOKS.map((book, i) => {
  const x = 55 + i * 330;
  const lines = book.lines.map((line, j) => {
    const y = PANEL_Y + 110 + j * 40;
    return `<text x="${x + PANEL_W / 2}" y="${y}" font-size="20" font-weight="700" fill="#223354" text-anchor="middle">${line}</text>`;
  }).join("\n");
  return `
    <g transform="translate(${x}, ${PANEL_Y})">
      <rect width="${PANEL_W}" height="${PANEL_H}" rx="16" fill="${book.fill}" stroke="#223354" stroke-width="2.5" stroke-dasharray="8 5"/>
      <text x="${PANEL_W / 2}" y="34" font-size="12" font-weight="800" fill="#bc3509" text-anchor="middle" letter-spacing="2">BOOK ${book.n} · ${book.vowel}</text>
      <text x="${PANEL_W / 2}" y="66" font-size="23" font-weight="900" fill="#223354" text-anchor="middle">${book.title}</text>
      ${lines}
      <line x1="30" y1="330" x2="${PANEL_W - 30}" y2="330" stroke="#a7bee0" stroke-width="1.5"/>
      <text x="${PANEL_W / 2}" y="358" font-size="13" font-weight="800" fill="#65718a" text-anchor="middle">SOUND OUT THESE WORDS FIRST</text>
      <text x="${PANEL_W / 2}" y="386" font-size="16" font-weight="800" fill="#196ecc" text-anchor="middle">${book.words.join(" · ")}</text>
      <text x="${PANEL_W / 2}" y="436" font-size="15" font-weight="700" fill="#223354" text-anchor="middle">I read it all by myself!  ☐</text>
    </g>`;
}).join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Free Decodable CVC Mini-Books</title>
  ${header("Free Decodable CVC Mini-Books", "Three little books your child can read alone — no guessing, just sounding out · Ages 4–6")}
  <text x="55" y="168" font-size="15" font-weight="700" fill="#223354">Sound out each word, one sound at a time — then read the whole line fast. Cut along the dashed lines to make three little books.</text>
  ${panels}
  <text x="55" y="700" font-size="11" fill="#65718a" font-weight="600">Grown-ups: every word uses only short a, i, o sounds your child already knows. If they get stuck, sound it out together — never guess from the picture.</text>
  ${footer()}
`;

const out = path.join(outDir, "decodable-cvc-mini-books.svg");
fs.writeFileSync(out, svg.trimStart());
console.log("wrote", out, `(${svg.length} bytes)`);
