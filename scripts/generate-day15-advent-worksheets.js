/**
 * Generate the 2 Day 15 Christmas Advent worksheets (30-day challenge, Day 15).
 * Follows scripts/generate-christmas-phonics-worksheets.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * Day 3 (The Polar Express) needs a Christmas I Spy sheet; Day 4 (The Snowman)
 * needs sequence strips. Both tie to the drafted Advent posts.
 *
 * Run: node scripts/generate-day15-advent-worksheets.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; [ET.parse(f) for f in ['public/downloads/printables/christmas-i-spy.svg', 'public/downloads/printables/christmas-sequence-strips.svg']]"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE CHRISTMAS GAMES &amp; ACTIVITIES") {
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
  elfHat: `<g><polygon points="0,-28 24,14 -24,14" fill="#2d8a4e"/><rect x="-26" y="12" width="52" height="10" rx="5" fill="#ffc531"/><circle cx="0" cy="-30" r="7" fill="#fff"/></g>`,
  log: `<g><rect x="-30" y="-12" width="60" height="24" rx="12" fill="#8a5a2b"/><circle cx="30" cy="0" r="12" fill="#d9a05b"/><circle cx="30" cy="0" r="6" fill="#f4ece1"/><polygon points="-14,-14 -6,-30 2,-14" fill="#2d8a4e"/><polygon points="2,-14 10,-30 18,-14" fill="#2d8a4e"/></g>`,
  santaHat: `<g><polygon points="-6,-30 26,12 -26,12" fill="#ff3b1f"/><rect x="-28" y="10" width="56" height="11" rx="5" fill="#fff" stroke="#e8c48a" stroke-width="1"/><circle cx="-6" cy="-32" r="7" fill="#fff"/></g>`,
  bauble: `<g><line x1="0" y1="-34" x2="0" y2="-22" stroke="#b08000" stroke-width="2"/><rect x="-6" y="-24" width="12" height="8" rx="2" fill="#ffc531"/><circle cx="0" cy="0" r="24" fill="#ff3b1f"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity="0.55"/></g>`,
  gift: `<g><rect x="-26" y="-8" width="52" height="34" rx="4" fill="#ff3b1f"/><rect x="-6" y="-8" width="12" height="34" fill="#ffc531"/><polygon points="0,-8 -18,-26 -4,-26" fill="#ffc531"/><polygon points="0,-8 18,-26 4,-26" fill="#ffc531"/><circle cx="0" cy="-8" r="5" fill="#ffc531"/></g>`,
  cocoa: `<g><rect x="-24" y="-14" width="40" height="36" rx="6" fill="#196ecc"/><path d="M 16 -6 L 30 -6 A 8 8 0 0 1 30 12 L 16 12" fill="none" stroke="#196ecc" stroke-width="4"/><path d="M -12 -20 Q -16 -28 -12 -34" fill="none" stroke="#b08000" stroke-width="3" stroke-linecap="round"/><path d="M 2 -20 Q -2 -28 2 -34" fill="none" stroke="#b08000" stroke-width="3" stroke-linecap="round"/></g>`,
  star: `<g><polygon points="0,-30 8,-10 30,-10 12,4 18,26 0,12 -18,26 -12,4 -30,-10 -8,-10" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/></g>`,
  tree: `<g><polygon points="0,-32 16,-8 -16,-8" fill="#2d8a4e"/><polygon points="0,-20 22,6 -22,6" fill="#2d8a4e"/><polygon points="0,-6 26,22 -26,22" fill="#2d8a4e"/><rect x="-5" y="20" width="10" height="12" fill="#8a5a2b"/><circle cx="0" cy="-32" r="4" fill="#ffc531"/><circle cx="-10" cy="8" r="3" fill="#ff3b1f"/><circle cx="10" cy="0" r="3" fill="#196ecc"/></g>`,
  stocking: `<g><path d="M -14 -30 L 14 -30 L 14 6 Q 14 26 -4 26 Q -22 26 -22 10 L -22 -2 L -14 -2 L -14 -30 Z" fill="#ff3b1f"/><rect x="-16" y="-30" width="32" height="10" rx="3" fill="#fff" stroke="#e8c48a" stroke-width="1"/><circle cx="0" cy="12" r="4" fill="#ffc531"/></g>`,
  bell: `<g><path d="M -20 12 Q -20 -22 0 -22 Q 20 -22 20 12 L 24 16 L -24 16 Z" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/><circle cx="0" cy="22" r="6" fill="#b08000"/><rect x="-4" y="-32" width="8" height="8" rx="2" fill="#b08000"/></g>`,
  snowman: `<g><circle cx="0" cy="18" r="16" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><circle cx="0" cy="-4" r="12" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><circle cx="0" cy="-22" r="9" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><rect x="-8" y="-34" width="16" height="9" fill="#223354"/><rect x="-11" y="-27" width="22" height="3" fill="#223354"/><polygon points="9,-22 22,-19 9,-16" fill="#ff8c1a"/><circle cx="-3" cy="-24" r="1.6" fill="#223354"/><circle cx="4" cy="-24" r="1.6" fill="#223354"/></g>`,
  sleigh: `<g><path d="M -28 -6 L 28 -6 L 20 14 L -20 14 Z" fill="#ff3b1f"/><path d="M -30 18 Q -30 28 -16 28 L 22 28" fill="none" stroke="#b08000" stroke-width="3" stroke-linecap="round"/><line x1="-20" y1="14" x2="-20" y2="26" stroke="#b08000" stroke-width="3"/><line x1="14" y1="14" x2="14" y2="26" stroke="#b08000" stroke-width="3"/></g>`,
  reindeer: `<g><circle cx="0" cy="4" r="16" fill="#b08050"/><circle cx="-7" cy="0" r="2.4" fill="#223354"/><circle cx="7" cy="0" r="2.4" fill="#223354"/><circle cx="0" cy="14" r="5" fill="#ff3b1f"/><path d="M -12 -8 L -22 -26 M -12 -8 L -16 -28 M -12 -8 L -6 -26" fill="none" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/><path d="M 12 -8 L 22 -26 M 12 -8 L 16 -28 M 12 -8 L 6 -26" fill="none" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/></g>`,
  // sun: yellow disc + 8 rays
  sun: `<g><circle cx="0" cy="0" r="16" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/><g stroke="#b08000" stroke-width="2.5" stroke-linecap="round"><line x1="0" y1="-26" x2="0" y2="-20"/><line x1="0" y1="20" x2="0" y2="26"/><line x1="-26" y1="0" x2="-20" y2="0"/><line x1="20" y1="0" x2="26" y2="0"/><line x1="-18" y1="-18" x2="-14" y2="-14"/><line x1="18" y1="-18" x2="14" y2="-14"/><line x1="-18" y1="18" x2="-14" y2="14"/><line x1="18" y1="18" x2="14" y2="14"/></g></g>`,
  // moon: pale crescent (two overlapping circles)
  moon: `<g><circle cx="0" cy="0" r="18" fill="#ffe9a8" stroke="#b08000" stroke-width="1.5"/><circle cx="8" cy="-4" r="15" fill="#fffdf9"/></g>`,
};

/* ── 1. Christmas I Spy ──
 * 32 icons in an 8x4 field. Counts are computed from the placement array,
 * so the answer key can never drift from the picture. */
const spyField = [
  ["star", "tree", "gift", "bauble", "bell", "stocking", "star", "reindeer"],
  ["tree", "bell", "snowman", "star", "gift", "tree", "santaHat", "bauble"],
  ["gift", "star", "cocoa", "tree", "bell", "stocking", "star", "sleigh"],
  ["bauble", "stocking", "tree", "gift", "santaHat", "star", "bell", "snowman"],
];
const spyCounts = {};
spyField.flat().forEach((icon) => { spyCounts[icon] = (spyCounts[icon] || 0) + 1; });
const spyIcons = spyField.map((row, r) => row.map((icon, c) => {
  const x = 55 + 63 + c * 126.6;
  const y = 205 + r * 85;
  return `<g transform="translate(${x.toFixed(1)}, ${y}) scale(0.85)">${ICONS[icon]}</g>`;
}).join("\n")).join("\n");

const countItems = [
  { icon: "star", label: "STARS", count: spyCounts.star },
  { icon: "tree", label: "TREES", count: spyCounts.tree },
  { icon: "bell", label: "BELLS", count: spyCounts.bell },
  { icon: "gift", label: "GIFTS", count: spyCounts.gift },
];
const countBoxes = countItems.map((item, i) => {
  const x = 55 + i * 256.6;
  return `
    <g transform="translate(${x.toFixed(1)}, 565)">
      <rect width="243" height="100" rx="14" fill="#e7f0ff" stroke="#a7bee0" stroke-width="2"/>
      <text x="18" y="30" font-size="13" font-weight="800" fill="#65718a">HOW MANY</text>
      <g transform="translate(48, 66) scale(0.7)">${ICONS[item.icon]}</g>
      <text x="82" y="74" font-size="17" font-weight="900" fill="#223354">${item.label}?</text>
      <rect x="185" y="42" width="42" height="42" rx="8" fill="#fff" stroke="#196ecc" stroke-width="2.5"/>
    </g>`;
}).join("\n");

const iSpySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas I Spy</title>
  ${header("Christmas I Spy", "Look carefully — how many of each Christmas picture can you find? · Ages 4–6")}
  <rect x="55" y="150" width="1013" height="395" rx="16" fill="#fff" stroke="#a7bee0" stroke-width="2"/>
  ${spyIcons}
  ${countBoxes}
  ${answerKey(`STAR–${spyCounts.star} · TREE–${spyCounts.tree} · BELL–${spyCounts.bell} · GIFT–${spyCounts.gift} · (whole field: bauble ${spyCounts.bauble}, stocking ${spyCounts.stocking}, snowman ${spyCounts.snowman}, Santa hat ${spyCounts.santaHat}, reindeer ${spyCounts.reindeer}, sleigh ${spyCounts.sleigh}, cocoa ${spyCounts.cocoa})`)}
  ${footer()}
`;

/* ── 2. The Snowman's Day — Sequence Strips ──
 * Four strips in shuffled order. The child cuts them out and writes 1–4
 * in the circles to show what happened first, next, then last. */
const strips = [
  {
    word: "FLEW",
    desc: "the snowman flies",
    order: 3,
    scene: `<g transform="translate(0, -18)">${ICONS.snowman}</g>
      <g transform="translate(72, -72)">${ICONS.moon}</g>
      <g transform="translate(-78, -78) scale(0.55)">${ICONS.star}</g>
      <g transform="translate(78, -20) scale(0.45)">${ICONS.star}</g>`,
  },
  {
    word: "MELTED",
    desc: "the snowman melts",
    order: 4,
    scene: `<ellipse cx="0" cy="28" rx="62" ry="16" fill="#a7bee0"/>
      <g transform="translate(-8, -14)">${ICONS.santaHat}</g>
      <polygon points="28,24 52,28 28,32" fill="#ff8c1a"/>
      <circle cx="-30" cy="26" r="4" fill="#223354"/><circle cx="-18" cy="30" r="4" fill="#223354"/>`,
  },
  {
    word: "BUILT",
    desc: "the snowman is built",
    order: 1,
    scene: `<g transform="translate(0, -6)">${ICONS.snowman}</g>
      <ellipse cx="0" cy="40" rx="58" ry="10" fill="#eef3fb" stroke="#a7bee0" stroke-width="1.5"/>`,
  },
  {
    word: "WOKE",
    desc: "the snowman wakes up",
    order: 2,
    scene: `<g transform="translate(0, -6)">${ICONS.snowman}</g>
      <g transform="translate(74, -72)">${ICONS.sun}</g>`,
  },
];
// The number circles sit below the label; each strip gets a real write-in circle.
const stripCardsFixed = strips.map((strip, i) => {
  const x = 55 + i * 256.6;
  return `
    <g transform="translate(${x.toFixed(1)}, 175)">
      <rect width="243" height="385" rx="16" fill="#fff" stroke="#223354" stroke-width="2" stroke-dasharray="8 5"/>
      <g transform="translate(121.5, 125)">${strip.scene}</g>
      <text x="121.5" y="285" font-size="26" font-weight="900" fill="#223354" text-anchor="middle" letter-spacing="3">${strip.word}</text>
      <text x="121.5" y="311" font-size="13" font-weight="600" fill="#65718a" text-anchor="middle">${strip.desc}</text>
      <circle cx="121.5" cy="348" r="24" fill="#fef8e7" stroke="#196ecc" stroke-width="2.5" stroke-dasharray="4 3"/>
    </g>`;
}).join("\n");

const sequenceSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>The Snowman's Day — Sequence Strips</title>
  ${header("The Snowman's Day — Sequence Strips", "Cut out the four strips, then put the Snowman's day in order · Ages 4–6")}
  <text x="55" y="163" font-size="14" font-weight="700" fill="#223354">Write 1, 2, 3, 4 in the circles — 1 is what happened first, 4 is what happened last. Cut along the dashed lines.</text>
  ${stripCardsFixed}
  ${answerKey("BUILT 1 · WOKE 2 · FLEW 3 · MELTED 4")}
  ${footer("Free for personal family use · bestkidbooks.online · Scissors are a grown-up's job for little hands")}
`;

const files = {
  "christmas-i-spy.svg": iSpySvg,
  "christmas-sequence-strips.svg": sequenceSvg,
};

for (const [name, svg] of Object.entries(files)) {
  const out = path.join(outDir, name);
  fs.writeFileSync(out, svg.trimStart());
  console.log("wrote", out, `(${svg.length} bytes)`);
}
