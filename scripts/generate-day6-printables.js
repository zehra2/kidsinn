/**
 * Generate the 2 Day 6 printables (30-day challenge, Day 6).
 * Follows scripts/generate-christmas-phonics-worksheets.js and
 * scripts/generate-screen-free-christmas-kit.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * The words are verified in code, not by eye:
 * - Gingerbread CVC words: all 12 are real CVC words, each one already
 *   verified in the site's existing sets (gingerbread CVC starter +
 *   CVC sound-box mats target words), distinct, consonant-vowel-consonant.
 * - Blends: 8 of the 9 words come from the verified 2026-11-13 BL/CL/FL set
 *   (BLUE, CLAP, FLAG, BLACK, CLOUD, FLOWER, BLOCK, FLY); CLOCK is swapped
 *   for CLIP because CLOCK and BLOCK share the ending OCK, which would make
 *   the matching ambiguous — CLIP keeps every ending unique. Each word
 *   starts with its blend, each blend starts exactly 3 words, and the
 *   scrambled right-hand column never shows the correct blend directly
 *   across from its own ending.
 *
 * Run: node scripts/generate-day6-printables.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; [ET.parse(f) for f in ['public/downloads/printables/gingerbread-cvc-words.svg','public/downloads/printables/blends-worksheets.svg']]"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CHRISTMAS PHONICS WORKSHEETS") {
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

/* Gingerbread man: head + body + arms + legs + buttons (matches the Day 5 icon). */
const gingerbreadIcon = `<g><circle cx="0" cy="-22" r="11" fill="#b08050"/><circle cx="-4" cy="-24" r="1.6" fill="#223354"/><circle cx="4" cy="-24" r="1.6" fill="#223354"/><path d="M -4 -18 Q 0 -15 4 -18" fill="none" stroke="#223354" stroke-width="1.8" stroke-linecap="round"/><rect x="-12" y="-12" width="24" height="26" rx="9" fill="#b08050"/><circle cx="0" cy="-4" r="2.2" fill="#ff3b1f"/><circle cx="0" cy="4" r="2.2" fill="#ff3b1f"/><circle cx="0" cy="12" r="2.2" fill="#ff3b1f"/><line x1="-11" y1="-6" x2="-24" y2="2" stroke="#b08050" stroke-width="5" stroke-linecap="round"/><line x1="11" y1="-6" x2="24" y2="2" stroke="#b08050" stroke-width="5" stroke-linecap="round"/><line x1="-6" y1="12" x2="-10" y2="28" stroke="#b08050" stroke-width="5" stroke-linecap="round"/><line x1="6" y1="12" x2="10" y2="28" stroke="#b08050" stroke-width="5" stroke-linecap="round"/></g>`;

/* ── 1. Gingerbread CVC Words (12 words) ── */
const VERIFIED_CVC = new Set([
  // gingerbread CVC starter (Day 5)
  "cat", "dog", "pig", "hen", "gum", "jam",
  // CVC sound-box mats target words
  "map", "bed", "sit", "fox", "sun", "cup", "bat", "hot",
]);
const VOWELS = new Set(["a", "e", "i", "o", "u"]);
const gingerbreadWords = ["cat", "dog", "pig", "hen", "gum", "jam", "map", "bed", "fox", "sun", "cup", "bat"];
// Verify: 12 distinct real CVC words, every one already verified in an existing site set.
if (gingerbreadWords.length !== 12) throw new Error("Gingerbread CVC: expected 12 words");
if (new Set(gingerbreadWords).size !== 12) throw new Error("Gingerbread CVC: words must be distinct");
for (const w of gingerbreadWords) {
  if (w.length !== 3 || VOWELS.has(w[0]) || !VOWELS.has(w[1]) || VOWELS.has(w[2])) {
    throw new Error(`Gingerbread CVC: not a CVC word: ${w}`);
  }
  if (!VERIFIED_CVC.has(w)) throw new Error(`Gingerbread CVC: word not in a verified site set: ${w}`);
}

const CARD_W = 240, CARD_H = 160, COL_GAP = 17, ROW_GAP = 12;
const gingerbreadCards = gingerbreadWords.map((word, i) => {
  const col = i % 4, row = Math.floor(i / 4);
  const x = 55 + col * (CARD_W + COL_GAP);
  const y = 170 + row * (CARD_H + ROW_GAP);
  const letters = word.toUpperCase().split("");
  const boxes = letters.map((L, j) => {
    const bx = x + 48 + j * 53;
    return `<rect x="${bx}" y="${y + 96}" width="38" height="38" rx="7" fill="#fff" stroke="#8a5a2b" stroke-width="2.5"/>
      <text x="${bx + 19}" y="${y + 124}" font-size="24" font-weight="900" fill="#223354" text-anchor="middle">${L}</text>`;
  }).join("\n");
  return `
    <g>
      <rect x="${x}" y="${y}" width="${CARD_W}" height="${CARD_H}" rx="16" fill="#fff" stroke="#223354" stroke-width="2.5"/>
      <circle cx="${x + CARD_W - 22}" cy="${y + 22}" r="14" fill="#8a5a2b"/>
      <text x="${x + CARD_W - 22}" y="${y + 27}" font-size="15" font-weight="900" fill="#fff" text-anchor="middle">${i + 1}</text>
      <g transform="translate(${x + 42}, ${y + 58}) scale(0.9)">${gingerbreadIcon}</g>
      <text x="${x + 82}" y="${y + 72}" font-size="36" font-weight="900" fill="#223354" letter-spacing="5">${letters.join("")}</text>
      <text x="${x + 48}" y="${y + 90}" font-size="11" font-weight="800" fill="#65718a">TAP EACH SOUND:</text>
      ${boxes}
    </g>`;
}).join("\n");

const gingerbreadSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Gingerbread CVC Words</title>
  ${header("Gingerbread CVC Words", "Tap each sound box, say the sound, then read the whole word fast · Ages 4–6")}
  <text x="55" y="156" font-size="13" font-weight="700" fill="#65718a">Twelve festive CVC words. Sound out each one in its boxes — then read it to Bear without stopping.</text>
  ${gingerbreadCards}
  ${answerKey("CAT · DOG · PIG · HEN · GUM · JAM · MAP · BED · FOX · SUN · CUP · BAT")}
  ${footer()}
`;

/* ── 2. Blends Worksheets — BL, CL, FL ── */
const blendPairs = [
  { blend: "BL", rest: "UE", word: "BLUE" },
  { blend: "BL", rest: "ACK", word: "BLACK" },
  { blend: "BL", rest: "OCK", word: "BLOCK" },
  { blend: "CL", rest: "AP", word: "CLAP" },
  { blend: "CL", rest: "OUD", word: "CLOUD" },
  { blend: "CL", rest: "IP", word: "CLIP" },
  { blend: "FL", rest: "AG", word: "FLAG" },
  { blend: "FL", rest: "OWER", word: "FLOWER" },
  { blend: "FL", rest: "Y", word: "FLY" },
];
// Verify: 9 real words from the verified 2026-11-13 BL/CL/FL set, each blend
// starts exactly 3 words, blend + ending = the word.
const VERIFIED_BLEND_WORDS = new Set(["BLUE", "CLAP", "FLAG", "BLACK", "CLOUD", "FLOWER", "BLOCK", "CLIP", "FLY"]);
if (blendPairs.length !== 9) throw new Error("Blends: expected 9 words");
if (new Set(blendPairs.map((p) => p.word)).size !== 9) throw new Error("Blends: words must be distinct");
for (const p of blendPairs) {
  if (!VERIFIED_BLEND_WORDS.has(p.word)) throw new Error(`Blends: word not in the verified Nov 13 set: ${p.word}`);
  if (p.blend + p.rest !== p.word) throw new Error(`Blends: ${p.blend} + ${p.rest} != ${p.word}`);
}
for (const b of ["BL", "CL", "FL"]) {
  if (blendPairs.filter((p) => p.blend === b).length !== 3) throw new Error(`Blends: ${b} must start exactly 3 words`);
}
// Scrambled right-hand column: each blend appears 3 times, and no row shows
// the correct blend directly across from its own ending.
const scrambledBlends = ["FL", "CL", "FL", "BL", "FL", "BL", "CL", "BL", "CL"];
for (const b of ["BL", "CL", "FL"]) {
  if (scrambledBlends.filter((x) => x === b).length !== 3) throw new Error(`Blends: scrambled column must show ${b} exactly 3 times`);
}
blendPairs.forEach((p, i) => {
  if (scrambledBlends[i] === p.blend) throw new Error(`Blends: row ${i + 1} shows its own blend across (${p.word})`);
});

const blendRows = blendPairs.map((p, i) => {
  const y = 172 + i * 55;
  return `
    <g>
      <text x="42" y="${y + 30}" font-size="14" font-weight="800" fill="#65718a">${i + 1}.</text>
      <rect x="70" y="${y}" width="290" height="44" rx="10" fill="#fff" stroke="#223354" stroke-width="2.5"/>
      <text x="215" y="${y + 32}" font-size="30" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="4">_${p.rest}</text>
      <line x1="372" y1="${y + 22}" x2="728" y2="${y + 22}" stroke="#c9d2e0" stroke-width="2" stroke-dasharray="6 6"/>
      <rect x="505" y="${y + 10}" width="90" height="24" fill="#fffdf9"/>
      <text x="550" y="${y + 28}" font-size="12" font-weight="800" fill="#65718a">draw a line</text>
      <rect x="740" y="${y}" width="180" height="44" rx="10" fill="#fef8e7" stroke="#bc3509" stroke-width="2.5"/>
      <text x="830" y="${y + 32}" font-size="30" font-weight="900" fill="#bc3509" text-anchor="middle" letter-spacing="4">${scrambledBlends[i]}</text>
      <text x="945" y="${y + 14}" font-size="11" font-weight="800" fill="#65718a">write the word:</text>
      <line x1="945" y1="${y + 40}" x2="1065" y2="${y + 40}" stroke="#a7bee0" stroke-width="1.5"/>
    </g>`;
}).join("\n");

const blendsSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Blends Worksheets — BL, CL, FL</title>
  ${header("Blends Worksheets — BL, CL, FL", "Draw a line from each ending to its blend, then read the whole word · Ages 5–7", "FREE PHONICS WORKSHEETS")}
  <text x="55" y="156" font-size="13" font-weight="700" fill="#65718a">Each word ending needs a blend to start it. BL, CL and FL each start three words — find which three.</text>
  ${blendRows}
  <text x="55" y="680" font-size="12" font-weight="700" fill="#65718a">Finished? Read all 9 words to Bear — fast, with no stopping between the blend and the rest.</text>
  ${answerKey("BLUE · BLACK · BLOCK (BL) · CLAP · CLOUD · CLIP (CL) · FLAG · FLOWER · FLY (FL)")}
  ${footer()}
`;

const files = {
  "gingerbread-cvc-words.svg": gingerbreadSvg,
  "blends-worksheets.svg": blendsSvg,
};

for (const [name, svg] of Object.entries(files)) {
  const out = path.join(outDir, name);
  fs.writeFileSync(out, svg.trimStart());
  console.log("wrote", out, `(${svg.length} bytes)`);
}
