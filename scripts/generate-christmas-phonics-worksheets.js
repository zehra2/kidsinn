/**
 * Generate the 5 Day 4 Christmas phonics worksheets (30-day challenge, Day 4).
 * Follows scripts/generate-all-downloadables.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * Run: node scripts/generate-christmas-phonics-worksheets.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET, glob; [ET.parse(f) for f in glob.glob('public/downloads/printables/christmas-*.svg')]"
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

/* ── Small drawn icons (all centred on 0,0 unless noted) ── */
const ICONS = {
  // green elf hat: triangle + brim + pompom
  elfHat: `<g><polygon points="0,-28 24,14 -24,14" fill="#2d8a4e"/><rect x="-26" y="12" width="52" height="10" rx="5" fill="#ffc531"/><circle cx="0" cy="-30" r="7" fill="#fff"/></g>`,
  // yule log: brown log + end circle + sprig
  log: `<g><rect x="-30" y="-12" width="60" height="24" rx="12" fill="#8a5a2b"/><circle cx="30" cy="0" r="12" fill="#d9a05b"/><circle cx="30" cy="0" r="6" fill="#f4ece1"/><polygon points="-14,-14 -6,-30 2,-14" fill="#2d8a4e"/><polygon points="2,-14 10,-30 18,-14" fill="#2d8a4e"/></g>`,
  // Santa hat: red triangle + white brim + pompom
  santaHat: `<g><polygon points="-6,-30 26,12 -26,12" fill="#ff3b1f"/><rect x="-28" y="10" width="56" height="11" rx="5" fill="#fff" stroke="#e8c48a" stroke-width="1"/><circle cx="-6" cy="-32" r="7" fill="#fff"/></g>`,
  // red bauble: circle + gold cap + string
  bauble: `<g><line x1="0" y1="-34" x2="0" y2="-22" stroke="#b08000" stroke-width="2"/><rect x="-6" y="-24" width="12" height="8" rx="2" fill="#ffc531"/><circle cx="0" cy="0" r="24" fill="#ff3b1f"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity="0.55"/></g>`,
  // gift box: box + ribbon + bow
  gift: `<g><rect x="-26" y="-8" width="52" height="34" rx="4" fill="#ff3b1f"/><rect x="-6" y="-8" width="12" height="34" fill="#ffc531"/><polygon points="0,-8 -18,-26 -4,-26" fill="#ffc531"/><polygon points="0,-8 18,-26 4,-26" fill="#ffc531"/><circle cx="0" cy="-8" r="5" fill="#ffc531"/></g>`,
  // hot cocoa: mug + handle + steam
  cocoa: `<g><rect x="-24" y="-14" width="40" height="36" rx="6" fill="#196ecc"/><path d="M 16 -6 L 30 -6 A 8 8 0 0 1 30 12 L 16 12" fill="none" stroke="#196ecc" stroke-width="4"/><path d="M -12 -20 Q -16 -28 -12 -34" fill="none" stroke="#b08000" stroke-width="3" stroke-linecap="round"/><path d="M 2 -20 Q -2 -28 2 -34" fill="none" stroke="#b08000" stroke-width="3" stroke-linecap="round"/></g>`,
  // star
  star: `<g><polygon points="0,-30 8,-10 30,-10 12,4 18,26 0,12 -18,26 -12,4 -30,-10 -8,-10" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/></g>`,
  // Christmas tree: stacked triangles + trunk + baubles
  tree: `<g><polygon points="0,-32 16,-8 -16,-8" fill="#2d8a4e"/><polygon points="0,-20 22,6 -22,6" fill="#2d8a4e"/><polygon points="0,-6 26,22 -26,22" fill="#2d8a4e"/><rect x="-5" y="20" width="10" height="12" fill="#8a5a2b"/><circle cx="0" cy="-32" r="4" fill="#ffc531"/><circle cx="-10" cy="8" r="3" fill="#ff3b1f"/><circle cx="10" cy="0" r="3" fill="#196ecc"/></g>`,
  // stocking
  stocking: `<g><path d="M -14 -30 L 14 -30 L 14 6 Q 14 26 -4 26 Q -22 26 -22 10 L -22 -2 L -14 -2 L -14 -30 Z" fill="#ff3b1f"/><rect x="-16" y="-30" width="32" height="10" rx="3" fill="#fff" stroke="#e8c48a" stroke-width="1"/><circle cx="0" cy="12" r="4" fill="#ffc531"/></g>`,
  // bell
  bell: `<g><path d="M -20 12 Q -20 -22 0 -22 Q 20 -22 20 12 L 24 16 L -24 16 Z" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/><circle cx="0" cy="22" r="6" fill="#b08000"/><rect x="-4" y="-32" width="8" height="8" rx="2" fill="#b08000"/></g>`,
  // snowman: three circles + hat + carrot
  snowman: `<g><circle cx="0" cy="18" r="16" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><circle cx="0" cy="-4" r="12" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><circle cx="0" cy="-22" r="9" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><rect x="-8" y="-34" width="16" height="9" fill="#223354"/><rect x="-11" y="-27" width="22" height="3" fill="#223354"/><polygon points="9,-22 22,-19 9,-16" fill="#ff8c1a"/><circle cx="-3" cy="-24" r="1.6" fill="#223354"/><circle cx="4" cy="-24" r="1.6" fill="#223354"/></g>`,
  // sleigh: body + runners
  sleigh: `<g><path d="M -28 -6 L 28 -6 L 20 14 L -20 14 Z" fill="#ff3b1f"/><path d="M -30 18 Q -30 28 -16 28 L 22 28" fill="none" stroke="#b08000" stroke-width="3" stroke-linecap="round"/><line x1="-20" y1="14" x2="-20" y2="26" stroke="#b08000" stroke-width="3"/><line x1="14" y1="14" x2="14" y2="26" stroke="#b08000" stroke-width="3"/></g>`,
  // reindeer head: circle + antlers
  reindeer: `<g><circle cx="0" cy="4" r="16" fill="#b08050"/><circle cx="-7" cy="0" r="2.4" fill="#223354"/><circle cx="7" cy="0" r="2.4" fill="#223354"/><circle cx="0" cy="14" r="5" fill="#ff3b1f"/><path d="M -12 -8 L -22 -26 M -12 -8 L -16 -28 M -12 -8 L -6 -26" fill="none" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/><path d="M 12 -8 L 22 -26 M 12 -8 L 16 -28 M 12 -8 L 6 -26" fill="none" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/></g>`,
};

/* ── 1. Christmas CVC Word Match ── */
const matchWords = ["ELF", "LOG", "HAT", "RED", "BOX", "HOT"];
const matchIcons = ["santaHat", "gift", "bauble", "cocoa", "elfHat", "log"];
const matchRows = matchWords.map((w, i) => {
  const y = 165 + i * 88;
  return `
    <g transform="translate(55, ${y})">
      <rect width="300" height="64" rx="12" fill="#fff" stroke="#196ecc" stroke-width="2.5"/>
      <text x="150" y="42" font-size="28" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="4">${w}</text>
    </g>
    <g transform="translate(905, ${y + 32})">${ICONS[matchIcons[i]]}</g>
    <circle cx="905" cy="${y + 32}" r="40" fill="none" stroke="#e8c48a" stroke-width="1.5" stroke-dasharray="4 4"/>
    <circle cx="355" cy="${y + 32}" r="6" fill="#196ecc"/>
    <circle cx="865" cy="${y + 32}" r="6" fill="#196ecc"/>`;
}).join("\n");

const cvcMatchSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas CVC Word Match</title>
  ${header("Christmas CVC Word Match", "Draw a line from each word to the picture it names · Ages 4–6")}
  <text x="55" y="158" font-size="13" font-weight="700" fill="#65718a">Say each word out loud, sound it out, then draw the line. CVC means consonant–vowel–consonant: three sounds, one word.</text>
  ${matchRows}
  ${answerKey("ELF–elf hat · LOG–yule log · HAT–Santa hat · RED–bauble · BOX–gift · HOT–cocoa")}
  ${footer()}
`;

/* ── 2. Christmas Beginning Sounds ── */
const beginItems = [
  { icon: "star", name: "STAR", letters: ["S", "T", "R"] },
  { icon: "tree", name: "TREE", letters: ["P", "T", "B"] },
  { icon: "stocking", name: "STOCKING", letters: ["M", "S", "K"] },
  { icon: "gift", name: "GIFT", letters: ["D", "F", "G"] },
  { icon: "bell", name: "BELL", letters: ["B", "D", "P"] },
  { icon: "snowman", name: "SNOWMAN", letters: ["N", "M", "S"] },
];
const beginCells = beginItems.map((item, i) => {
  const x = 55 + (i % 2) * 530;
  const y = 165 + Math.floor(i / 2) * 172;
  const letters = item.letters.map((L, j) => {
    const cx = 300 + j * 68;
    return `<circle cx="${cx}" cy="62" r="26" fill="#fff" stroke="#196ecc" stroke-width="2.5"/>
      <text x="${cx}" y="71" font-size="24" font-weight="900" fill="#223354" text-anchor="middle">${L}</text>`;
  }).join("\n");
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="500" height="150" rx="14" fill="#e7f0ff" stroke="#a7bee0" stroke-width="2"/>
      <g transform="translate(75, 62)">${ICONS[item.icon]}</g>
      <text x="150" y="72" font-size="15" font-weight="800" fill="#65718a" letter-spacing="2">${item.name}</text>
      <text x="150" y="100" font-size="12" fill="#65718a">What sound does it start with?</text>
      ${letters}
    </g>`;
}).join("\n");

const beginningSoundsSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Beginning Sounds</title>
  ${header("Christmas Beginning Sounds", "Say the picture, circle the letter it starts with · Ages 4–6")}
  ${beginCells}
  ${answerKey("STAR–S · TREE–T · STOCKING–S · GIFT–G · BELL–B · SNOWMAN–S")}
  ${footer()}
`;

/* ── 3. CH Says K — Christmas Word Hunt ── */
const huntWords = [
  "CHRISTMAS", "CHIMNEY", "CHOIR", "CHOCOLATE", "CHORUS",
  "CHESTNUT", "CHARACTER", "CHERRY", "CHICKEN", "CHAIN",
];
const huntBoxes = huntWords.map((w, i) => {
  const x = 55 + (i % 5) * 204;
  const y = 195 + Math.floor(i / 5) * 86;
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="194" height="64" rx="12" fill="#fff" stroke="#bc3509" stroke-width="2.5"/>
      <text x="97" y="41" font-size="19" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="1">${w}</text>
    </g>`;
}).join("\n");
const huntLines = [0, 1, 2, 3].map((i) => {
  const y = 545 + i * 40;
  return `<line x1="55" y1="${y}" x2="1068" y2="${y}" stroke="#a7bee0" stroke-width="1.5"/>
    <text x="55" y="${y - 8}" font-size="13" font-weight="700" fill="#65718a">${i + 1}.</text>`;
}).join("\n");

const chHuntSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>CH Says K — Christmas Word Hunt</title>
  ${header("CH Says K — Christmas Word Hunt", "CH usually says /ch/ — but in Christmas words it says /k/ · Ages 5–7")}
  <text x="55" y="170" font-size="15" font-weight="700" fill="#223354">Circle the 4 words where CH says K (like in Christmas). The rest say /ch/ — leave them alone!</text>
  ${huntBoxes}
  <g transform="translate(55, 395)">
    <rect width="1013" height="56" rx="12" fill="#fef8e7" stroke="#ebd696" stroke-width="2"/>
    <text x="20" y="36" font-size="15" font-weight="700" fill="#223354">Rule to remember: CH says K in Christmas, choir, chorus and character — just like school and anchor.</text>
  </g>
  <text x="55" y="492" font-size="16" font-weight="800" fill="#223354">Write the 4 K words here:</text>
  ${huntLines}
  ${answerKey("CHRISTMAS · CHOIR · CHORUS · CHARACTER")}
  ${footer()}
`;

/* ── 4. Rhyming Stockings ── */
const rhymeLeft = ["STAR", "TREE", "BELL", "SNOW", "LIGHT", "GIFT"];
const rhymeRight = ["SHELL", "FREE", "CAR", "NIGHT", "GO", "LIFT"];
const rhymeRows = rhymeLeft.map((w, i) => {
  const y = 205 + i * 78;
  return `
    <g transform="translate(55, ${y})">
      <rect width="380" height="56" rx="12" fill="#fff" stroke="#2d8a4e" stroke-width="2.5"/>
      <text x="190" y="37" font-size="24" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="3">${w}</text>
    </g>
    <circle cx="435" cy="${y + 28}" r="6" fill="#2d8a4e"/>
    <g transform="translate(688, ${y})">
      <rect width="380" height="56" rx="12" fill="#fff" stroke="#bc3509" stroke-width="2.5"/>
      <text x="190" y="37" font-size="24" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="3">${rhymeRight[i]}</text>
    </g>
    <circle cx="688" cy="${y + 28}" r="6" fill="#bc3509"/>`;
}).join("\n");

const rhymingSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Rhyming Stockings</title>
  ${header("Rhyming Stockings", "Draw a line from each word to the word that rhymes · Ages 5–7")}
  <g transform="translate(235, 175)">${ICONS.stocking}</g>
  <text x="285" y="182" font-size="14" font-weight="800" fill="#2d8a4e">START WORD</text>
  <g transform="translate(838, 175)">${ICONS.stocking}</g>
  <text x="888" y="182" font-size="14" font-weight="800" fill="#bc3509">RHYMING WORD</text>
  ${rhymeRows}
  ${answerKey("STAR–CAR · TREE–FREE · BELL–SHELL · SNOW–GO · LIGHT–NIGHT · GIFT–LIFT")}
  ${footer()}
`;

/* ── 5. Christmas Trace and Write ── */
const traceWords = [
  { icon: "santaHat", word: "SANTA" },
  { icon: "sleigh", word: "SLEIGH" },
  { icon: "reindeer", word: "REINDEER" },
  { icon: "stocking", word: "STOCKING" },
  { icon: "gift", word: "PRESENT" },
  { icon: "star", word: "CHRISTMAS" },
];
const traceRows = traceWords.map((item, i) => {
  const y = 165 + i * 88;
  return `
    <g transform="translate(95, ${y + 34})">${ICONS[item.icon]}</g>
    <text x="180" y="${y + 46}" font-size="40" font-weight="900" fill="none" stroke="#8aa8d8" stroke-width="1.5" stroke-dasharray="5 4" letter-spacing="4">${item.word}</text>
    <line x1="600" y1="${y + 48}" x2="1060" y2="${y + 48}" stroke="#a7bee0" stroke-width="1.5"/>`;
}).join("\n");

const traceSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Trace and Write</title>
  ${header("Christmas Trace &amp; Write", "Trace each word, then write it yourself on the line · Ages 4–7")}
  <text x="55" y="158" font-size="13" font-weight="700" fill="#65718a">Trace the dotted letters slowly, saying each sound. Then write the word on the line — neat writing beats fast writing.</text>
  ${traceRows}
  ${footer()}
`;

const files = {
  "christmas-cvc-word-match.svg": cvcMatchSvg,
  "christmas-beginning-sounds.svg": beginningSoundsSvg,
  "christmas-ch-says-k-hunt.svg": chHuntSvg,
  "christmas-rhyming-stockings.svg": rhymingSvg,
  "christmas-trace-and-write.svg": traceSvg,
};

for (const [name, svg] of Object.entries(files)) {
  const out = path.join(outDir, name);
  fs.writeFileSync(out, svg.trimStart());
  console.log("wrote", out, `(${svg.length} bytes)`);
}
