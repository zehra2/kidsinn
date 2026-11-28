/**
 * Generate the 2 Day 7 printables (30-day challenge, Day 7).
 * Follows scripts/generate-day6-printables.js and
 * scripts/generate-christmas-phonics-worksheets.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * The words are verified in code, not by eye:
 * - Beginning sounds: 8 everyday words, each with 3 letter choices. The
 *   correct letter is the word's first letter, the choices are distinct,
 *   and every word is a common picture word a 4-year-old can say.
 * - -CK words: 12 words in the hunt, exactly 8 ending in -CK (back, neck,
 *   sock, rock, duck, kick, lock, pack — all real -ck words after a short
 *   vowel) and 4 distractors (cat, dog, sun, bed — real CVC words from the
 *   site's verified sets, none ending in -CK). No word appears twice.
 *
 * Run: node scripts/generate-day7-printables.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; [ET.parse(f) for f in ['public/downloads/printables/beginning-sounds-worksheets.svg','public/downloads/printables/ck-ending-worksheets.svg']]"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE PHONICS WORKSHEETS") {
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

function answerKey(text) {
  return `<text x="55" y="700" font-size="11" fill="#65718a" font-weight="600">Grown-ups: ${text}</text>`;
}

/* ── Small drawn icons (all centred on 0,0 unless noted) ── */
const ICONS = {
  // sun: yellow circle + 8 rays
  sun: `<g><circle cx="0" cy="0" r="18" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/><g stroke="#ffc531" stroke-width="4" stroke-linecap="round"><line x1="0" y1="-26" x2="0" y2="-32"/><line x1="18" y1="-18" x2="23" y2="-23"/><line x1="26" y1="0" x2="32" y2="0"/><line x1="18" y1="18" x2="23" y2="23"/><line x1="0" y1="26" x2="0" y2="32"/><line x1="-18" y1="18" x2="-23" y2="23"/><line x1="-26" y1="0" x2="-32" y2="0"/><line x1="-18" y1="-18" x2="-23" y2="-23"/></g><circle cx="-6" cy="-4" r="2" fill="#223354"/><circle cx="6" cy="-4" r="2" fill="#223354"/><path d="M -6 6 Q 0 11 6 6" fill="none" stroke="#223354" stroke-width="2" stroke-linecap="round"/></g>`,
  // cat: orange face + triangle ears + whiskers
  cat: `<g><polygon points="-20,-8 -26,-30 -6,-16" fill="#ff8c1a"/><polygon points="20,-8 26,-30 6,-16" fill="#ff8c1a"/><circle cx="0" cy="2" r="22" fill="#ff8c1a"/><circle cx="-8" cy="-2" r="2.2" fill="#223354"/><circle cx="8" cy="-2" r="2.2" fill="#223354"/><polygon points="0,6 -5,12 5,12" fill="#ff8c9a"/><path d="M -22 4 L -32 0 M -22 10 L -32 12 M 22 4 L 32 0 M 22 10 L 32 12" stroke="#223354" stroke-width="1.6" stroke-linecap="round"/></g>`,
  // dog: brown face + floppy ears + snout
  dog: `<g><ellipse cx="-22" cy="0" rx="8" ry="16" fill="#8a5a2b"/><ellipse cx="22" cy="0" rx="8" ry="16" fill="#8a5a2b"/><circle cx="0" cy="0" r="21" fill="#b08050"/><ellipse cx="0" cy="10" rx="11" ry="8" fill="#f4ece1"/><circle cx="-8" cy="-6" r="2.4" fill="#223354"/><circle cx="8" cy="-6" r="2.4" fill="#223354"/><ellipse cx="0" cy="7" rx="4" ry="3" fill="#223354"/></g>`,
  // fish: blue body + tail + eye
  fish: `<g><ellipse cx="0" cy="0" rx="24" ry="15" fill="#196ecc"/><polygon points="-20,0 -34,-13 -34,13" fill="#196ecc"/><circle cx="12" cy="-4" r="3" fill="#fff"/><circle cx="12" cy="-4" r="1.5" fill="#223354"/><path d="M -2 -14 Q 0 -8 -2 -2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`,
  // bird: blue body + wing + beak
  bird: `<g><circle cx="0" cy="0" r="20" fill="#5b8def"/><circle cx="-7" cy="-5" r="2.4" fill="#223354"/><polygon points="18,-2 30,2 18,6" fill="#ff8c1a"/><path d="M -14 4 Q -2 16 12 8" fill="none" stroke="#2d5aa8" stroke-width="3" stroke-linecap="round"/><path d="M -6 -20 Q -2 -30 6 -24" fill="none" stroke="#ff8c1a" stroke-width="2.5" stroke-linecap="round"/></g>`,
  // pig: pink face + snout + ears
  pig: `<g><polygon points="-18,-12 -24,-28 -8,-18" fill="#ff9ebb"/><polygon points="18,-12 24,-28 8,-18" fill="#ff9ebb"/><circle cx="0" cy="2" r="22" fill="#ffb3c6"/><ellipse cx="0" cy="6" rx="9" ry="7" fill="#ff8fab"/><circle cx="-4" cy="6" r="1.8" fill="#223354"/><circle cx="4" cy="6" r="1.8" fill="#223354"/><circle cx="-8" cy="-6" r="2.2" fill="#223354"/><circle cx="8" cy="-6" r="2.2" fill="#223354"/></g>`,
  // moon: gold crescent
  moon: `<g><path d="M 12 -26 A 28 28 0 1 0 12 26 A 22 22 0 1 1 12 -26 Z" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/></g>`,
  // apple: red circle + stem + leaf
  apple: `<g><circle cx="0" cy="4" r="22" fill="#ff3b1f"/><path d="M 0 -16 Q 2 -26 8 -30" fill="none" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><ellipse cx="14" cy="-22" rx="10" ry="5" fill="#2d8a4e" transform="rotate(-30 14 -22)"/><circle cx="-8" cy="-4" r="5" fill="#fff" opacity="0.45"/></g>`,
};

/* ── 1. Beginning Sounds Worksheets (8 everyday pictures) ── */
const beginItems = [
  { icon: "sun", name: "SUN", letters: ["S", "T", "N"] },
  { icon: "cat", name: "CAT", letters: ["C", "K", "T"] },
  { icon: "dog", name: "DOG", letters: ["D", "B", "G"] },
  { icon: "fish", name: "FISH", letters: ["F", "S", "H"] },
  { icon: "bird", name: "BIRD", letters: ["B", "D", "P"] },
  { icon: "pig", name: "PIG", letters: ["P", "G", "B"] },
  { icon: "moon", name: "MOON", letters: ["M", "N", "W"] },
  { icon: "apple", name: "APPLE", letters: ["A", "E", "O"] },
];
// Verify: the correct letter is the word's first letter, it is among the
// choices, and the three choices are distinct.
if (beginItems.length !== 8) throw new Error("Beginning sounds: expected 8 items");
if (new Set(beginItems.map((i) => i.name)).size !== 8) throw new Error("Beginning sounds: words must be distinct");
for (const item of beginItems) {
  if (item.letters.length !== 3) throw new Error(`Beginning sounds: ${item.name} needs exactly 3 letter choices`);
  if (new Set(item.letters).size !== 3) throw new Error(`Beginning sounds: ${item.name} choices must be distinct`);
  if (!item.letters.includes(item.name[0])) throw new Error(`Beginning sounds: ${item.name} choices must include ${item.name[0]}`);
}

const beginCells = beginItems.map((item, i) => {
  const x = 55 + (i % 2) * 530;
  const y = 158 + Math.floor(i / 2) * 132;
  const letters = item.letters.map((L, j) => {
    const cx = 300 + j * 68;
    return `<circle cx="${cx}" cy="61" r="24" fill="#fff" stroke="#196ecc" stroke-width="2.5"/>
      <text x="${cx}" y="69" font-size="22" font-weight="900" fill="#223354" text-anchor="middle">${L}</text>`;
  }).join("\n");
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="500" height="122" rx="14" fill="#e7f0ff" stroke="#a7bee0" stroke-width="2"/>
      <g transform="translate(62, 61) scale(0.85)">${ICONS[item.icon]}</g>
      <text x="130" y="52" font-size="15" font-weight="800" fill="#65718a" letter-spacing="2">${item.name}</text>
      <text x="130" y="78" font-size="12" fill="#65718a">What sound does it start with?</text>
      ${letters}
    </g>`;
}).join("\n");

const beginningSoundsSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Beginning Sounds Worksheets</title>
  ${header("Beginning Sounds Worksheets", "Say the picture, circle the letter it starts with · Ages 4–6")}
  ${beginCells}
  ${answerKey("SUN–S · CAT–C · DOG–D · FISH–F · BIRD–B · PIG–P · MOON–M · APPLE–A")}
  ${footer()}
`;

/* ── 2. -CK Words Worksheets — hunt the -CK ending, then write them ── */
const ckWords = [
  "DUCK", "CAT", "LOCK", "ROCK",
  "BED", "PACK", "SOCK", "DOG",
  "BACK", "NECK", "SUN", "KICK",
];
const VERIFIED_CK = new Set(["BACK", "NECK", "SOCK", "ROCK", "DUCK", "KICK", "LOCK", "PACK"]);
const VERIFIED_CVC = new Set(["CAT", "DOG", "SUN", "BED"]);
// Verify: exactly 8 words end in -CK, all in the verified -ck set; the
// other 4 are real CVC words from the site's verified sets, none ending
// in -CK; no word appears twice.
if (ckWords.length !== 12) throw new Error("-CK words: expected 12 words");
if (new Set(ckWords).size !== 12) throw new Error("-CK words: words must be distinct");
const ckEnders = ckWords.filter((w) => w.endsWith("CK"));
if (ckEnders.length !== 8) throw new Error(`-CK words: expected 8 -CK words, found ${ckEnders.length}`);
for (const w of ckEnders) {
  if (!VERIFIED_CK.has(w)) throw new Error(`-CK words: not a verified -ck word: ${w}`);
}
for (const w of ckWords.filter((w) => !w.endsWith("CK"))) {
  if (!VERIFIED_CVC.has(w)) throw new Error(`-CK words: distractor not a verified CVC word: ${w}`);
}

const ckBoxes = ckWords.map((w, i) => {
  const x = 55 + (i % 4) * 254;
  const y = 195 + Math.floor(i / 4) * 86;
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="244" height="64" rx="12" fill="#fff" stroke="#bc3509" stroke-width="2.5"/>
      <text x="122" y="41" font-size="19" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="1">${w}</text>
    </g>`;
}).join("\n");

const ckLines = [0, 1, 2, 3].map((row) => {
  const y = 585 + row * 30;
  return [0, 1].map((col) => {
    const x = 55 + col * 530;
    const n = row * 2 + col + 1;
    return `<line x1="${x + 25}" y1="${y}" x2="${x + 450}" y2="${y}" stroke="#a7bee0" stroke-width="1.5"/>
    <text x="${x}" y="${y - 6}" font-size="13" font-weight="700" fill="#65718a">${n}.</text>`;
  }).join("\n");
}).join("\n");

const ckSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>-CK Words Worksheets</title>
  ${header("-CK Words Worksheets", "Circle the words that end in -CK, then write them out · Ages 5–7")}
  <text x="55" y="170" font-size="15" font-weight="700" fill="#223354">Circle the 8 words that end in -CK (like in DUCK). The other 4 words end in a different sound — leave them alone!</text>
  ${ckBoxes}
  <g transform="translate(55, 470)">
    <rect width="1013" height="56" rx="12" fill="#fef8e7" stroke="#ebd696" stroke-width="2"/>
    <text x="20" y="36" font-size="15" font-weight="700" fill="#223354">Rule to remember: -CK comes after a short vowel — back, neck, sock, rock. One vowel, then CK.</text>
  </g>
  <text x="55" y="562" font-size="16" font-weight="800" fill="#223354">Write the 8 -CK words here:</text>
  ${ckLines}
  ${answerKey("BACK · NECK · SOCK · ROCK · DUCK · KICK · LOCK · PACK")}
  ${footer()}
`;

const files = {
  "beginning-sounds-worksheets.svg": beginningSoundsSvg,
  "ck-ending-worksheets.svg": ckSvg,
};

for (const [name, svg] of Object.entries(files)) {
  const out = path.join(outDir, name);
  fs.writeFileSync(out, svg.trimStart());
  console.log("wrote", out, `(${svg.length} bytes)`);
}
