/**
 * Generate the Day 23 CVC Blending Challenge worksheet (30-day challenge, Day 23).
 * Follows scripts/generate-day15-advent-worksheets.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * The challenge is a 7-day series published in one go (Days 17-22 never ran,
 * so there are no earlier challenge pages to link to): one short vowel a day,
 * three words a day, Day 6 mixed review, Day 7 finale. Every word below is a
 * real CVC word using only short vowels + single consonants, verified by hand.
 *
 * Run: node scripts/generate-day23-cvc-challenge.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/cvc-blending-challenge.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CVC BLENDING CHALLENGE") {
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
      <rect x="55" y="700" width="1013" height="35" rx="8" fill="#f4ece1"/>
      <text x="75" y="722" font-size="12" font-weight="600" fill="#65718a">${note}</text>
      <text x="960" y="722" font-size="12" font-weight="800" fill="#196ecc">BEST KidSbooks</text>
    </g>
  </svg>
  `;
}

function answerKey(text) {
  return `<text x="55" y="672" font-size="11" fill="#65718a" font-weight="600">Grown-ups: ${text}</text>`;
}

const STAR = `<polygon points="0,-26 7,-9 25,-9 11,3 16,21 0,10 -16,21 -11,3 -25,-9 -7,-9" fill="#fff" stroke="#b08000" stroke-width="2"/>`;

/* ── The 7 days. Every word is CVC: one vowel, one consonant either side. ── */
const days = [
  { n: 1, vowel: "short a", words: ["sat", "cat", "hat"] },
  { n: 2, vowel: "short i", words: ["pig", "dig", "big"] },
  { n: 3, vowel: "short o", words: ["dog", "log", "hop"] },
  { n: 4, vowel: "short e", words: ["hen", "pen", "ten"] },
  { n: 5, vowel: "short u", words: ["sun", "cup", "bus"] },
  { n: 6, vowel: "mixed", words: ["map", "lid", "fox", "bed", "mug"] },
  { n: 7, vowel: "FINALE", words: ["cat", "pig", "dog", "hen", "sun", "tap"] },
];

// One row per day: day label, vowel chip, word boxes with a sound dot under
// each letter, and a star to colour in when the day is done.
const rows = days.map((day, i) => {
  const y = 168 + i * 57;
  const boxW = day.words.length <= 5 ? 120 : 110;
  const gap = 8;
  const boxes = day.words.map((word, j) => {
    const x = 300 + j * (boxW + gap);
    const letters = word.split("").map((ch, k) => {
      const lx = x + (boxW - 3 * 20) / 2 + k * 20 + 10;
      return `<text x="${lx}" y="${y + 30}" font-size="26" font-weight="900" fill="#223354" text-anchor="middle" font-family="ui-monospace, monospace">${ch}</text>
      <circle cx="${lx}" cy="${y + 40}" r="3.5" fill="#196ecc"/>`;
    }).join("\n");
    return `
      <rect x="${x}" y="${y}" width="${boxW}" height="49" rx="10" fill="#fff" stroke="#196ecc" stroke-width="2"/>
      ${letters}`;
  }).join("\n");
  const starX = 1030;
  return `
    <rect x="55" y="${y}" width="1013" height="49" rx="12" fill="${i === 6 ? "#fef8e7" : "#eef3fb"}" stroke="${i === 6 ? "#b08000" : "#a7bee0"}" stroke-width="2"/>
    <text x="75" y="${y + 31}" font-size="15" font-weight="900" fill="#223354">DAY ${day.n}</text>
    <text x="160" y="${y + 31}" font-size="14" font-weight="700" fill="#bc3509">${day.vowel}</text>
    ${boxes}
    <g transform="translate(${starX}, ${y + 25}) scale(0.85)">${STAR}</g>`;
}).join("\n");

const challengeSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>The 7-Day CVC Blending Challenge</title>
  ${header("The 7-Day CVC Blending Challenge", "One short vowel a day · Three words a day · Five minutes a day · Ages 4–6")}
  <text x="55" y="160" font-size="13" font-weight="700" fill="#223354">Sound out each word — say every sound, then stretch them together: s… sa… sat. Colour the star when the day is done.</text>
  ${rows}
  <rect x="55" y="578" width="1013" height="66" rx="14" fill="#2d8a4e" stroke="#223354" stroke-width="2"/>
  <g transform="translate(95, 611) scale(1.1)"><polygon points="0,-26 7,-9 25,-9 11,3 16,21 0,10 -16,21 -11,3 -25,-9 -7,-9" fill="#ffc531" stroke="#fff" stroke-width="2"/></g>
  <text x="135" y="604" font-size="19" font-weight="900" fill="#fff">FINALE — I BLENDED ALL 7 DAYS!</text>
  <text x="135" y="630" font-size="13" font-weight="600" fill="#e7f0ff">My name: _________________________________   I can read CVC words all by myself!</text>
  ${answerKey("Day 1 sat cat hat · Day 2 pig dig big · Day 3 dog log hop · Day 4 hen pen ten · Day 5 sun cup bus · Day 6 map lid fox bed mug · Day 7 cat pig dog hen sun tap — stretch the sounds, never just tell them the word.")}
  ${footer()}
`;

const out = path.join(outDir, "cvc-blending-challenge.svg");
fs.writeFileSync(out, challengeSvg.trimStart());
console.log("wrote", out, `(${challengeSvg.length} bytes)`);
