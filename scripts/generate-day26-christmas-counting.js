/**
 * Generate the Day 26 Christmas Counting 1-12 worksheet (30-day challenge, Day 26).
 * Follows scripts/generate-day24-helping-sort.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * Advent Day 10 book: The Twelve Days of Christmas (Traditional). The draft's
 * activity is a counting game — count the gifts in the song, then draw days 1
 * to 5 — so the sheet is a circle-the-number game: each of the twelve days
 * names its gift in words ("five gold rings") and the child circles the
 * matching numeral from three choices. The number word is in the text, so
 * the game is word-to-numeral matching, not copying the day number.
 *
 * Run: node scripts/generate-day26-christmas-counting.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/christmas-counting-1-12.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CHRISTMAS COUNTING GAME") {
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

/* ── The twelve days. options: three numerals to choose from; answer is the day number. ── */
const days = [
  { day: 1, words: "one", gift: "a partridge in a pear tree", options: [1, 2, 3] },
  { day: 2, words: "two", gift: "turtle doves", options: [3, 2, 1] },
  { day: 3, words: "three", gift: "French hens", options: [2, 4, 3] },
  { day: 4, words: "four", gift: "calling birds", options: [4, 5, 3] },
  { day: 5, words: "five", gift: "gold rings", options: [4, 6, 5] },
  { day: 6, words: "six", gift: "geese a-laying", options: [6, 7, 5] },
  { day: 7, words: "seven", gift: "swans a-swimming", options: [8, 6, 7] },
  { day: 8, words: "eight", gift: "maids a-milking", options: [7, 9, 8] },
  { day: 9, words: "nine", gift: "ladies dancing", options: [9, 10, 8] },
  { day: 10, words: "ten", gift: "lords a-leaping", options: [11, 9, 10] },
  { day: 11, words: "eleven", gift: "pipers piping", options: [10, 12, 11] },
  { day: 12, words: "twelve", gift: "drummers drumming", options: [12, 11, 10] },
];

// Two columns of six day rows.
const cellW = 495, cellH = 74, gapY = 6;
const rows = days.map((d, i) => {
  const col = Math.floor(i / 6);
  const row = i % 6;
  const x = 55 + col * (cellW + 18);
  const y = 190 + row * (cellH + gapY);
  const circles = d.options.map((n, j) => {
    const cx = x + 345 + j * 48;
    const cy = y + cellH / 2;
    return `
    <circle cx="${cx}" cy="${cy}" r="19" fill="#fff" stroke="#223354" stroke-width="2"/>
    <text x="${cx}" y="${cy + 6}" font-size="17" font-weight="800" fill="#223354" text-anchor="middle">${n}</text>`;
  }).join("\n");
  return `
    <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="12" fill="#fff" stroke="#223354" stroke-width="2"/>
    <text x="${x + 18}" y="${y + 31}" font-size="15" font-weight="900" fill="#196ecc">DAY ${d.day}</text>
    <text x="${x + 18}" y="${y + 57}" font-size="15" font-weight="700" fill="#223354">${d.words} ${d.gift}</text>
    ${circles}`;
}).join("\n");

const countingSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Counting 1-12</title>
  ${header("Christmas Counting 1–12", "The Twelve Days of Christmas — circle the right number · Ages 3–5")}
  <text x="55" y="168" font-size="13" font-weight="700" fill="#223354">Sing the song, then circle the number that matches each day. Day 5 has five gold rings — so circle 5! Can you remember all twelve?</text>
  ${rows}
  ${answerKey("Answers: Day 1 = 1, Day 2 = 2, Day 3 = 3, Day 4 = 4, Day 5 = 5, Day 6 = 6, Day 7 = 7, Day 8 = 8, Day 9 = 9, Day 10 = 10, Day 11 = 11, Day 12 = 12. Say the number word out loud first — one, two, three — then find its numeral.")}
  ${footer()}
`;

const out = path.join(outDir, "christmas-counting-1-12.svg");
fs.writeFileSync(out, countingSvg.trimStart());
console.log("wrote", out, `(${countingSvg.length} bytes)`);
