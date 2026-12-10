/**
 * Generate the Day 26 Phonics Screening Check Practice worksheet (30-day challenge, Day 26).
 * Follows scripts/generate-day24-helping-sort.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * The UK Year 1 phonics screening check (every June) is 40 words: 20 real
 * words and 20 made-up "alien words", read out loud one by one. This sheet
 * mirrors the real check exactly — 20 real words, then 20 alien words with a
 * little alien drawn on each card — so a child meets the format at home
 * before June. Alien words are decodable non-words (vap, blim, splog):
 * they test sounding out, not memory, so there is no "right meaning" for
 * them, only the sounds. Every word uses Phase 2-5 graphemes a Year 1
 * child has been taught.
 *
 * Run: node scripts/generate-day26-screening-check.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/phonics-screening-check-practice.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE PHONICS SCREENING CHECK PRACTICE") {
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
  return `<text x="55" y="676" font-size="11" fill="#65718a" font-weight="600">Grown-ups: ${text}</text>`;
}

/* ── 20 real words (Phase 2-5 graphemes) and 20 decodable alien words. ── */
const realWords = ["cat", "ship", "chin", "rain", "goat", "moon", "book", "fish", "king", "duck", "star", "frog", "sock", "tent", "milk", "jump", "snack", "toast", "paint", "brush"];
const alienWords = ["vap", "blim", "splog", "zot", "queep", "thag", "snorp", "drep", "mulp", "zib", "greb", "wosh", "yant", "clope", "brud", "stib", "plam", "quig", "veek", "norp"];

// Tiny alien icon drawn with shapes (no emoji — it must print the same everywhere).
function alienIcon(cx, cy) {
  return `
    <g>
      <line x1="${cx}" y1="${cy - 9}" x2="${cx}" y2="${cy - 15}" stroke="#2d8a4e" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy - 17}" r="3" fill="#2d8a4e"/>
      <ellipse cx="${cx}" cy="${cy}" rx="11" ry="9" fill="#7ed07e" stroke="#2d8a4e" stroke-width="1.5"/>
      <ellipse cx="${cx - 4}" cy="${cy - 1}" rx="2.2" ry="3" fill="#223354"/>
      <ellipse cx="${cx + 4}" cy="${cy - 1}" rx="2.2" ry="3" fill="#223354"/>
    </g>`;
}

function wordGrid(words, startY, alien) {
  const cardW = 190, cardH = 48, gapX = 12, gapY = 5;
  return words.map((word, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = 55 + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    const mark = alien ? alienIcon(x + 20, y + 24) : "";
    const textX = alien ? x + 42 : x + cardW / 2;
    const anchor = alien ? "" : " text-anchor=\"middle\"";
    return `
    <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="10" fill="#fff" stroke="#223354" stroke-width="2"/>
    ${mark}
    <text x="${textX}" y="${y + 31}" font-size="20" font-weight="800" fill="#223354"${anchor}>${word}</text>
    <rect x="${x + cardW - 28}" y="${y + 8}" width="18" height="18" rx="4" fill="#fff" stroke="#196ecc" stroke-width="2"/>`;
  }).join("\n");
}

const screeningSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Phonics Screening Check Practice</title>
  ${header("Phonics Screening Check Practice", "Year 1 · 40 words, just like the real check in June · Ages 5–6")}
  <text x="55" y="165" font-size="13" font-weight="700" fill="#223354">Read each word out loud, one by one. Tick the box when it is read. Alien words are made-up words — sound them out, letter by letter.</text>
  <text x="55" y="192" font-size="14" font-weight="900" fill="#2d8a4e">REAL WORDS — these are real words. Read them out loud.</text>
  ${wordGrid(realWords, 202, false)}
  <text x="55" y="437" font-size="14" font-weight="900" fill="#7a4fa3">ALIEN WORDS — words from another planet! They are not real words — sound them out.</text>
  ${wordGrid(alienWords, 449, true)}
  ${answerKey("Real words: cat, ship, chin, rain, goat, moon, book, fish, king, duck, star, frog, sock, tent, milk, jump, snack, toast, paint, brush. Alien words have no right meaning — only the sounds matter. Praise the sounding out, not the speed.")}
  ${footer()}
`;

const out = path.join(outDir, "phonics-screening-check-practice.svg");
fs.writeFileSync(out, screeningSvg.trimStart());
console.log("wrote", out, `(${screeningSvg.length} bytes)`);
