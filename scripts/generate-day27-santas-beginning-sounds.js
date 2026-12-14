/**
 * Generate the Day 27 Santa's Beginning Sounds worksheet (30-day challenge, Day 27).
 * Follows scripts/generate-day26-christmas-counting.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * Advent Day 11 book: Father Christmas by Raymond Briggs. The draft's
 * activity is beginning sounds — S is for Santa, snow, stocking, sleigh —
 * so the sheet is a circle-the-S-words game: twelve Christmas word cards,
 * six starting with the S sound and six that do not. The child says each
 * word out loud, listens for the first sound, and circles the S words.
 *
 * Run: node scripts/generate-day27-santas-beginning-sounds.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/santas-beginning-sounds.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CHRISTMAS BEGINNING SOUNDS GAME") {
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

/* ── Twelve word cards. Six start with the S sound; six do not. ── */
const words = [
  "Santa", "reindeer", "snow", "tree",
  "stocking", "gift", "sleigh", "bell",
  "star", "elf", "sack", "cocoa",
];

// Three columns of four cards.
const cellW = 330, cellH = 100, gapX = 12, gapY = 12;
const cards = words.map((w, i) => {
  const col = Math.floor(i / 4);
  const row = i % 4;
  const x = 55 + col * (cellW + gapX);
  const y = 195 + row * (cellH + gapY);
  return `
    <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="14" fill="#fff" stroke="#223354" stroke-width="2"/>
    <text x="${x + cellW / 2}" y="${y + 62}" font-size="30" font-weight="800" fill="#223354" text-anchor="middle">${w}</text>`;
}).join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Santa's Beginning Sounds</title>
  ${header("Santa's Beginning Sounds", "S is for Santa — circle every word that starts with the S sound · Ages 3–5")}
  <text x="55" y="172" font-size="14" font-weight="700" fill="#223354">Say each word out loud. Listen to the first sound. If it starts with sss, circle the card. There are six S words to find!</text>
  ${cards}
  ${answerKey("Answers: Santa, snow, stocking, sleigh, star, sack. Reindeer, tree, gift, bell, elf and cocoa do not start with S. Stretch the first sound together — sss-anta, sss-now — before your child decides.")}
  ${footer()}
`;

const out = path.join(outDir, "santas-beginning-sounds.svg");
fs.writeFileSync(out, svg.trimStart());
console.log("wrote", out, `(${svg.length} bytes)`);
