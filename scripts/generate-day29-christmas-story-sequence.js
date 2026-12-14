/**
 * Generate the Day 29 Christmas Story Sequence worksheet (30-day challenge, Day 29).
 * Follows scripts/generate-day28-midnight-m-word-hunt.js: A4 landscape SVG
 * (1123x794), code-rendered text only, Reading Bear embedded as base64,
 * every "&" escaped as "&amp;".
 *
 * Advent Day 13 book: The Best Christmas Pageant Ever. The draft's activity
 * is retelling the nativity in five sentences, in order — so the sheet is a
 * sequencing game: five shuffled sentences, write 1-5 in the boxes.
 *
 * Run: node scripts/generate-day29-christmas-story-sequence.js
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CHRISTMAS STORY SEQUENCING GAME") {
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

/* Five nativity sentences, shuffled. Correct order: angel(1), journey(2),
   stable(3), baby(4), shepherds(5). */
const sentences = [
  "Mary and Joseph travelled to Bethlehem.",
  "The baby was born and laid in a manger.",
  "An angel told Mary she would have a baby.",
  "Shepherds came to see the baby.",
  "There was no room, so they stayed in a stable.",
];

const rows = sentences.map((s, i) => {
  const y = 195 + i * 92;
  return `
    <rect x="55" y="${y}" width="1013" height="80" rx="14" fill="#fff" stroke="#223354" stroke-width="2"/>
    <rect x="75" y="${y + 15}" width="50" height="50" rx="10" fill="#fffdf9" stroke="#bc3509" stroke-width="2.5"/>
    <text x="150" y="${y + 52}" font-size="24" font-weight="700" fill="#223354">${s}</text>`;
}).join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Story Sequence</title>
  ${header("Christmas Story Sequence", "Retell the Christmas story in order — write 1 to 5 in the boxes · Ages 5–8")}
  <text x="55" y="172" font-size="14" font-weight="700" fill="#223354">The five sentences are all mixed up. Read them together, then number them in the order they happen in the story.</text>
  ${rows}
  ${answerKey("Order: 1 An angel told Mary · 2 Mary and Joseph travelled to Bethlehem · 3 No room, so they stayed in a stable · 4 The baby was born in a manger · 5 Shepherds came to see the baby. Then ask your child to retell it in their own words, five sentences, in order.")}
  ${footer()}
`;

const out = path.join(outDir, "christmas-story-sequence.svg");
fs.writeFileSync(out, svg.trimStart());
console.log("wrote", out, `(${svg.length} bytes)`);
