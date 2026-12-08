/**
 * Generate the Day 24 Christmas Helping Sort worksheet (30-day challenge, Day 24).
 * Follows scripts/generate-day23-cvc-challenge.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * Advent Day 9 book: Olivia Helps with Christmas (Ian Falconer). The draft's
 * activity is a sorting game — things that help vs things that make a mess —
 * so the sheet is a cut-and-sort board: two columns (HELPS AT CHRISTMAS /
 * MAKES A MESS) and eight job cards to cut out, four in each column.
 * The draft also names the worksheet "Christmas feelings sort"; the sheet
 * built here follows the draft's activity (help vs mess) instead, since
 * that is the game the book actually plays. A feelings sort is slated for
 * Day 14, which names the same worksheet.
 *
 * Run: node scripts/generate-day24-helping-sort.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/christmas-helping-sort.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CHRISTMAS SORTING GAME") {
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

/* ── The eight Christmas jobs. Four help, four make a mess. ── */
const helps = ["set the table", "wrap a gift", "hang the stockings", "stir the cocoa"];
const messes = ["spill the glitter", "drop the baubles", "track in the snow", "knock over the tree"];
// Mixed order for the cut-out cards, so the child has to sort, not copy.
const cards = [
  { text: "set the table", helps: true },
  { text: "spill the glitter", helps: false },
  { text: "wrap a gift", helps: true },
  { text: "drop the baubles", helps: false },
  { text: "hang the stockings", helps: true },
  { text: "track in the snow", helps: false },
  { text: "stir the cocoa", helps: true },
  { text: "knock over the tree", helps: false },
];

// Two sorting columns: 4 empty dashed slots each.
function column(x, title, fill, stroke, mark) {
  const slots = [0, 1, 2, 3].map((i) => {
    const y = 245 + i * 54;
    return `<rect x="${x + 15}" y="${y}" width="465" height="46" rx="10" fill="#fff" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  }).join("\n");
  return `
    <rect x="${x}" y="185" width="495" height="270" rx="14" fill="#fff" stroke="#223354" stroke-width="2"/>
    <rect x="${x}" y="185" width="495" height="46" rx="14" fill="${fill}"/>
    <rect x="${x}" y="215" width="495" height="16" fill="${fill}"/>
    <text x="${x + 247}" y="214" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">${mark} ${title}</text>
    ${slots}`;
}

const columns = `
  ${column(55, "HELPS AT CHRISTMAS", "#2d8a4e", "#2d8a4e", "✓")}
  ${column(573, "MAKES A MESS", "#bc3509", "#bc3509", "✗")}
`;

// Cut-out cards: two rows of four.
const cardW = 240, cardH = 56, gapX = 17, gapY = 14;
const cardRows = cards.map((card, i) => {
  const row = Math.floor(i / 4);
  const col = i % 4;
  const x = 55 + col * (cardW + gapX);
  const y = 512 + row * (cardH + gapY);
  return `
    <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="10" fill="#fef8e7" stroke="#223354" stroke-width="2"/>
    <text x="${x + cardW / 2}" y="${y + 35}" font-size="17" font-weight="800" fill="#223354" text-anchor="middle">${card.text}</text>`;
}).join("\n");

const sortSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Helping Sort</title>
  ${header("Christmas Helping Sort", "Olivia helps — her way! · Cut, sort and stick · Ages 3–5")}
  <text x="55" y="168" font-size="13" font-weight="700" fill="#223354">Olivia helps with Christmas — but not the tidy way! Cut out the eight jobs below, then sort them: which ones HELP at Christmas, and which ones MAKE A MESS?</text>
  ${columns}
  <text x="55" y="492" font-size="14" font-weight="900" fill="#223354">✂ CUT OUT THE CARDS — then stick each one in the right column.</text>
  ${cardRows}
  ${answerKey("HELPS: set the table, wrap a gift, hang the stockings, stir the cocoa. MESS: spill the glitter, drop the baubles, track in the snow, knock over the tree. Olivia helps the messy way — and the family loves her for it.")}
  ${footer()}
`;

const out = path.join(outDir, "christmas-helping-sort.svg");
fs.writeFileSync(out, sortSvg.trimStart());
console.log("wrote", out, `(${sortSvg.length} bytes)`);
