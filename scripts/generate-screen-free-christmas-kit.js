/**
 * Generate the 4 Day 5 screen-free Christmas kit worksheets (30-day challenge, Day 5).
 * Follows scripts/generate-christmas-phonics-worksheets.js: A4 landscape SVG (1123x794),
 * code-rendered text only (never AI-generated images), Reading Bear embedded
 * as base64, and every "&" escaped as "&amp;" (raw & makes invalid XML).
 *
 * The puzzles are verified in code, not by eye:
 * - Word search: seeded placement, then the grid is scanned to prove every word
 *   is findable (across or down) before the file is written.
 * - Maze: recursive-backtracker perfect maze, then BFS proves a path exists
 *   from Bear to the presents and prints it as the answer key.
 * - Gingerbread CVC: all six words are real CVC words, each missing exactly one
 *   letter, with the correct letter present among the three choices.
 *
 * Run: node scripts/generate-screen-free-christmas-kit.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET, glob; [ET.parse(f) for f in glob.glob('public/downloads/printables/christmas-word-search.svg')]"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

function header(title, sub, kicker = "FREE SCREEN-FREE CHRISTMAS ACTIVITIES") {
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

/* Deterministic RNG so the sheets regenerate identically. */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Small drawn icons (all centred on 0,0 unless noted) ── */
const ICONS = {
  star: `<g><polygon points="0,-30 8,-10 30,-10 12,4 18,26 0,12 -18,26 -12,4 -30,-10 -8,-10" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/></g>`,
  tree: `<g><polygon points="0,-32 16,-8 -16,-8" fill="#2d8a4e"/><polygon points="0,-20 22,6 -22,6" fill="#2d8a4e"/><polygon points="0,-6 26,22 -26,22" fill="#2d8a4e"/><rect x="-5" y="20" width="10" height="12" fill="#8a5a2b"/><circle cx="0" cy="-32" r="4" fill="#ffc531"/><circle cx="-10" cy="8" r="3" fill="#ff3b1f"/><circle cx="10" cy="0" r="3" fill="#196ecc"/></g>`,
  gift: `<g><rect x="-26" y="-8" width="52" height="34" rx="4" fill="#ff3b1f"/><rect x="-6" y="-8" width="12" height="34" fill="#ffc531"/><polygon points="0,-8 -18,-26 -4,-26" fill="#ffc531"/><polygon points="0,-8 18,-26 4,-26" fill="#ffc531"/><circle cx="0" cy="-8" r="5" fill="#ffc531"/></g>`,
  bell: `<g><path d="M -20 12 Q -20 -22 0 -22 Q 20 -22 20 12 L 24 16 L -24 16 Z" fill="#ffc531" stroke="#b08000" stroke-width="1.5"/><circle cx="0" cy="22" r="6" fill="#b08000"/><rect x="-4" y="-32" width="8" height="8" rx="2" fill="#b08000"/></g>`,
  snowman: `<g><circle cx="0" cy="18" r="16" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><circle cx="0" cy="-4" r="12" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><circle cx="0" cy="-22" r="9" fill="#fff" stroke="#a7bee0" stroke-width="1.5"/><rect x="-8" y="-34" width="16" height="9" fill="#223354"/><rect x="-11" y="-27" width="22" height="3" fill="#223354"/><polygon points="9,-22 22,-19 9,-16" fill="#ff8c1a"/><circle cx="-3" cy="-24" r="1.6" fill="#223354"/><circle cx="4" cy="-24" r="1.6" fill="#223354"/></g>`,
  stocking: `<g><path d="M -14 -30 L 14 -30 L 14 6 Q 14 26 -4 26 Q -22 26 -22 10 L -22 -2 L -14 -2 L -14 -30 Z" fill="#ff3b1f"/><rect x="-16" y="-30" width="32" height="10" rx="3" fill="#fff" stroke="#e8c48a" stroke-width="1"/><circle cx="0" cy="12" r="4" fill="#ffc531"/></g>`,
  // gingerbread man: head + body + arms + legs + buttons
  gingerbread: `<g><circle cx="0" cy="-22" r="11" fill="#b08050"/><circle cx="-4" cy="-24" r="1.6" fill="#223354"/><circle cx="4" cy="-24" r="1.6" fill="#223354"/><path d="M -4 -18 Q 0 -15 4 -18" fill="none" stroke="#223354" stroke-width="1.8" stroke-linecap="round"/><rect x="-12" y="-12" width="24" height="26" rx="9" fill="#b08050"/><circle cx="0" cy="-4" r="2.2" fill="#ff3b1f"/><circle cx="0" cy="4" r="2.2" fill="#ff3b1f"/><circle cx="0" cy="12" r="2.2" fill="#ff3b1f"/><line x1="-11" y1="-6" x2="-24" y2="2" stroke="#b08050" stroke-width="5" stroke-linecap="round"/><line x1="11" y1="-6" x2="24" y2="2" stroke="#b08050" stroke-width="5" stroke-linecap="round"/><line x1="-6" y1="12" x2="-10" y2="28" stroke="#b08050" stroke-width="5" stroke-linecap="round"/><line x1="6" y1="12" x2="10" y2="28" stroke="#b08050" stroke-width="5" stroke-linecap="round"/></g>`,
  // bear face: ears + face + muzzle (matches the Reading Bear mascot)
  bearFace: `<g><circle cx="-14" cy="-14" r="7" fill="#8a5a2b"/><circle cx="14" cy="-14" r="7" fill="#8a5a2b"/><circle cx="-14" cy="-14" r="3" fill="#d9a05b"/><circle cx="14" cy="-14" r="3" fill="#d9a05b"/><circle cx="0" cy="0" r="18" fill="#b08050"/><ellipse cx="0" cy="7" rx="9" ry="6" fill="#f4ece1"/><circle cx="-6" cy="-4" r="2" fill="#223354"/><circle cx="6" cy="-4" r="2" fill="#223354"/><ellipse cx="0" cy="4" rx="3.5" ry="2.5" fill="#223354"/></g>`,
  // candy cane: red cane with white stripe dashes
  candyCane: `<g><path d="M -8 28 L -8 -8 Q -8 -26 8 -26 Q 20 -26 20 -14" fill="none" stroke="#ff3b1f" stroke-width="9" stroke-linecap="round"/><path d="M -8 28 L -8 -8 Q -8 -26 8 -26 Q 20 -26 20 -14" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="5 9" stroke-linecap="round"/></g>`,
};

/* ── 1. Christmas Word Search ── */
const searchWords = ["SANTA", "STAR", "TREE", "GIFT", "BELL", "SNOW", "ELF", "TOY"];
const GRID = 10;
const rng = mulberry32(20261219);
const grid = Array.from({ length: GRID }, () => Array(GRID).fill(null));

function canPlace(word, r, c, dr, dc) {
  for (let i = 0; i < word.length; i++) {
    const rr = r + dr * i, cc = c + dc * i;
    if (rr < 0 || rr >= GRID || cc < 0 || cc >= GRID) return false;
    if (grid[rr][cc] !== null && grid[rr][cc] !== word[i]) return false;
  }
  return true;
}
function placeWord(word) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const dir = rng() < 0.5 ? [0, 1] : [1, 0]; // across or down only (ages 4-7)
    const r = Math.floor(rng() * GRID);
    const c = Math.floor(rng() * GRID);
    if (!canPlace(word, r, c, dir[0], dir[1])) continue;
    for (let i = 0; i < word.length; i++) grid[r + dir[0] * i][c + dir[1] * i] = word[i];
    return true;
  }
  return false;
}
for (const w of searchWords) {
  if (!placeWord(w)) throw new Error(`Could not place word search word: ${w}`);
}
const fillLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
for (let r = 0; r < GRID; r++) {
  for (let c = 0; c < GRID; c++) {
    if (grid[r][c] === null) grid[r][c] = fillLetters[Math.floor(rng() * fillLetters.length)];
  }
}
// Verify: every word must be findable across or down.
function findWord(word) {
  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      if (c + word.length <= GRID && grid[r].slice(c, c + word.length).join("") === word) return true;
      if (r + word.length <= GRID && grid.map((row) => row[c]).slice(r, r + word.length).join("") === word) return true;
    }
  }
  return false;
}
for (const w of searchWords) {
  if (!findWord(w)) throw new Error(`Word search verification failed: ${w} not findable`);
}

const CELL = 46, GX = 55, GY = 175;
const gridCells = grid.map((row, r) => row.map((letter, c) => {
  const x = GX + c * CELL, y = GY + r * CELL;
  return `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" fill="#fff" stroke="#a7bee0" stroke-width="1"/>
    <text x="${x + CELL / 2}" y="${y + CELL / 2 + 9}" font-size="24" font-weight="800" fill="#223354" text-anchor="middle">${letter}</text>`;
}).join("\n")).join("\n");
const wordList = searchWords.map((w, i) => {
  const x = 580 + (i % 2) * 240;
  const y = 240 + Math.floor(i / 2) * 72;
  return `
    <g transform="translate(${x}, ${y})">
      <rect width="26" height="26" rx="5" fill="#fff" stroke="#196ecc" stroke-width="2.5"/>
      <text x="40" y="22" font-size="22" font-weight="900" fill="#223354" letter-spacing="2">${w}</text>
    </g>`;
}).join("\n");

const wordSearchSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Word Search</title>
  ${header("Christmas Word Search", "Find 8 Christmas words hiding in the grid · Ages 4–7")}
  <text x="55" y="160" font-size="13" font-weight="700" fill="#65718a">Words go across or down. Circle each word when you find it, then tick it off the list.</text>
  ${gridCells}
  <text x="580" y="205" font-size="16" font-weight="800" fill="#223354">Find these 8 words:</text>
  ${wordList}
  <g transform="translate(640, 560)">${ICONS.tree}</g>
  <g transform="translate(780, 560)">${ICONS.snowman}</g>
  <g transform="translate(920, 560)">${ICONS.gift}</g>
  <text x="580" y="650" font-size="13" font-weight="700" fill="#65718a">Stuck? Say the word out loud, find its first</text>
  <text x="580" y="670" font-size="13" font-weight="700" fill="#65718a">letter, then look across and down from there.</text>
  ${answerKey("SANTA · STAR · TREE · GIFT · BELL · SNOW · ELF · TOY — all across or down")}
  ${footer()}
`;

/* ── 2. Bear's Christmas Maze ── */
const MCOLS = 12, MROWS = 6, MS = 80, MX = 81, MY = 175;
const mazeRng = mulberry32(20261225);
// walls[c][r] = { n, e, s, w } — all present to start
const walls = Array.from({ length: MCOLS }, () =>
  Array.from({ length: MROWS }, () => ({ n: true, e: true, s: true, w: true })));
const visited = Array.from({ length: MCOLS }, () => Array(MROWS).fill(false));
const stack = [[0, 0]];
visited[0][0] = true;
const DIRS = [
  { dc: 0, dr: -1, wall: "n", opp: "s" },
  { dc: 1, dr: 0, wall: "e", opp: "w" },
  { dc: 0, dr: 1, wall: "s", opp: "n" },
  { dc: -1, dr: 0, wall: "w", opp: "e" },
];
while (stack.length) {
  const [c, r] = stack[stack.length - 1];
  const neighbours = DIRS.map((d) => ({ ...d, nc: c + d.dc, nr: r + d.dr }))
    .filter((n) => n.nc >= 0 && n.nc < MCOLS && n.nr >= 0 && n.nr < MROWS && !visited[n.nc][n.nr]);
  if (!neighbours.length) { stack.pop(); continue; }
  const next = neighbours[Math.floor(mazeRng() * neighbours.length)];
  walls[c][r][next.wall] = false;
  walls[next.nc][next.nr][next.opp] = false;
  visited[next.nc][next.nr] = true;
  stack.push([next.nc, next.nr]);
}
// BFS solution from Bear (0,0) to the presents (MCOLS-1, MROWS-1)
const prev = Array.from({ length: MCOLS }, () => Array(MROWS).fill(null));
const queue = [[0, 0]];
prev[0][0] = [-1, -1];
while (queue.length) {
  const [c, r] = queue.shift();
  if (c === MCOLS - 1 && r === MROWS - 1) break;
  for (const d of DIRS) {
    if (walls[c][r][d.wall]) continue;
    const nc = c + d.dc, nr = r + d.dr;
    if (nc < 0 || nc >= MCOLS || nr < 0 || nr >= MROWS || prev[nc][nr] !== null) continue;
    prev[nc][nr] = [c, r];
    queue.push([nc, nr]);
  }
}
if (prev[MCOLS - 1][MROWS - 1] === null) throw new Error("Maze verification failed: no path from Bear to the presents");
const pathCells = [];
{
  let cur = [MCOLS - 1, MROWS - 1];
  while (cur[0] !== -1) { pathCells.unshift(cur); cur = prev[cur[0]][cur[1]]; }
}
const dirNames = { "1,0": "right", "0,1": "down", "-1,0": "left", "0,-1": "up" };
const steps = [];
for (let i = 1; i < pathCells.length; i++) {
  const dc = pathCells[i][0] - pathCells[i - 1][0];
  const dr = pathCells[i][1] - pathCells[i - 1][1];
  const name = dirNames[`${dc},${dr}`];
  if (steps.length && steps[steps.length - 1].name === name) steps[steps.length - 1].n += 1;
  else steps.push({ name, n: 1 });
}
const dirLetters = { right: "R", down: "D", left: "L", up: "U" };
const mazeAnswer = `Bear's way (R right, D down, L left, U up): ${steps.map((s) => `${dirLetters[s.name]}${s.n}`).join(" ")}`;
// Draw walls: outer border + internal right/bottom walls
let mazeWalls = `<rect x="${MX}" y="${MY}" width="${MCOLS * MS}" height="${MROWS * MS}" fill="#fff" stroke="#223354" stroke-width="3"/>`;
for (let c = 0; c < MCOLS; c++) {
  for (let r = 0; r < MROWS; r++) {
    const x = MX + c * MS, y = MY + r * MS;
    if (walls[c][r].e && c < MCOLS - 1) mazeWalls += `<line x1="${x + MS}" y1="${y}" x2="${x + MS}" y2="${y + MS}" stroke="#223354" stroke-width="2.5"/>`;
    if (walls[c][r].s && r < MROWS - 1) mazeWalls += `<line x1="${x}" y1="${y + MS}" x2="${x + MS}" y2="${y + MS}" stroke="#223354" stroke-width="2.5"/>`;
  }
}
const bearStart = `<g transform="translate(${MX + MS / 2}, ${MY + MS / 2})">${ICONS.bearFace}</g>`;
const mazeGoal = `<g transform="translate(${MX + (MCOLS - 1) * MS + MS / 2}, ${MY + (MROWS - 1) * MS + MS / 2})">${ICONS.gift}</g>`;

const mazeSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Bear's Christmas Maze</title>
  ${header("Bear's Christmas Maze", "Help Bear find the presents — one path, a few wrong turns · Ages 4–7")}
  <text x="55" y="160" font-size="13" font-weight="700" fill="#65718a">Start at Bear (top left) and find the way to the presents (bottom right). If you hit a dead end, go back to the last corner and try again.</text>
  ${mazeWalls}
  ${bearStart}
  ${mazeGoal}
  ${answerKey(mazeAnswer)}
  ${footer()}
`;

/* ── 3. Letter to Santa ── */
const letterPrompts = [
  { label: "My name is", lineX: 230, lineW: 380 },
  { label: "I am", lineX: 150, lineW: 90, after: "years old" },
  { label: "This year I have been good at", lineX: 55, lineW: 555, nextLine: true },
  { label: "For Christmas I would love", lineX: 55, lineW: 555, nextLine: true },
  { label: "Thank you for", lineX: 55, lineW: 555, nextLine: true },
];
const letterRows = letterPrompts.map((p, i) => {
  const y = 235 + i * 72;
  if (p.nextLine) {
    return `
    <text x="55" y="${y}" font-size="19" font-weight="800" fill="#223354">${p.label}</text>
    <line x1="${p.lineX}" y1="${y + 22}" x2="${p.lineX + p.lineW}" y2="${y + 22}" stroke="#a7bee0" stroke-width="1.5"/>`;
  }
  const after = p.after ? `<text x="${p.lineX + p.lineW + 15}" y="${y}" font-size="19" font-weight="800" fill="#223354">${p.after}</text>` : "";
  return `
    <text x="55" y="${y}" font-size="19" font-weight="800" fill="#223354">${p.label}</text>
    <line x1="${p.lineX}" y1="${y + 8}" x2="${p.lineX + p.lineW}" y2="${y + 8}" stroke="#a7bee0" stroke-width="1.5"/>${after}`;
}).join("\n");

const letterSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Letter to Santa</title>
  ${header("Letter to Santa", "Write your Christmas wishes to Santa — and draw him a picture · Ages 4–7")}
  <text x="55" y="185" font-size="26" font-weight="900" fill="#223354">Dear Santa,</text>
  ${letterRows}
  <text x="55" y="620" font-size="19" font-weight="800" fill="#223354">Love from</text>
  <line x1="185" y1="628" x2="610" y2="628" stroke="#a7bee0" stroke-width="1.5"/>
  <g transform="translate(680, 190)">
    <rect width="388" height="400" rx="14" fill="#fef8e7" stroke="#e8c48a" stroke-width="2" stroke-dasharray="8 5"/>
    <text x="194" y="40" font-size="15" font-weight="800" fill="#223354" text-anchor="middle">Draw a picture for Santa here</text>
    <g transform="translate(120, 300)">${ICONS.tree}</g>
    <g transform="translate(270, 300)">${ICONS.snowman}</g>
    <g transform="translate(194, 130)">${ICONS.star}</g>
  </g>
  <text x="55" y="680" font-size="12" font-weight="600" fill="#65718a">Grown-ups: ask a grown-up to help post it — or leave it by the fireplace on Christmas Eve.</text>
  ${footer()}
`;

/* ── 4. Gingerbread CVC Starter ── */
const cvcItems = [
  { pattern: "C _ T", choices: ["A", "E", "I"], answer: "A", word: "CAT" },
  { pattern: "D O _", choices: ["T", "G", "P"], answer: "G", word: "DOG" },
  { pattern: "_ I G", choices: ["S", "B", "P"], answer: "P", word: "PIG" },
  { pattern: "H E _", choices: ["N", "T", "M"], answer: "N", word: "HEN" },
  { pattern: "G U _", choices: ["P", "M", "T"], answer: "M", word: "GUM" },
  { pattern: "_ A M", choices: ["C", "H", "J"], answer: "J", word: "JAM" },
];
// Verify: every word is a real CVC word, the missing letter is among the choices,
// and the pattern matches the word with exactly one blank.
for (const item of cvcItems) {
  if (item.word.length !== 3 || !item.choices.includes(item.answer)) {
    throw new Error(`Gingerbread CVC verification failed: ${item.word}`);
  }
  const shown = item.pattern.replace(/ /g, "");
  if (shown.length !== 3 || shown.replace("_", item.answer) !== item.word) {
    throw new Error(`Gingerbread CVC pattern mismatch: ${item.pattern} vs ${item.word}`);
  }
}
const cvcRows = cvcItems.map((item, i) => {
  const y = 160 + i * 84;
  const choices = item.choices.map((L, j) => {
    const cx = 720 + j * 100;
    return `<circle cx="${cx}" cy="${y + 34}" r="30" fill="#fff" stroke="#bc3509" stroke-width="2.5"/>
      <text x="${cx}" y="${y + 43}" font-size="26" font-weight="900" fill="#223354" text-anchor="middle">${L}</text>`;
  }).join("\n");
  return `
    <g transform="translate(95, ${y + 34})">${ICONS.gingerbread}</g>
    <text x="180" y="${y + 48}" font-size="40" font-weight="900" fill="#223354" letter-spacing="6">${item.pattern}</text>
    <text x="560" y="${y + 44}" font-size="14" font-weight="800" fill="#65718a">circle the missing letter:</text>
    ${choices}`;
}).join("\n");

const gingerbreadSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Gingerbread CVC Starter</title>
  ${header("Gingerbread CVC Starter", "Fill in the missing letter to finish each gingerbread word · Ages 4–6")}
  <text x="55" y="152" font-size="13" font-weight="700" fill="#65718a">Each word is missing one letter. Say the word out loud, work out which sound is missing, then circle it.</text>
  ${cvcRows}
  ${answerKey("CAT · DOG · PIG · HEN · GUM · JAM")}
  ${footer()}
`;

const files = {
  "christmas-word-search.svg": wordSearchSvg,
  "bear-christmas-maze.svg": mazeSvg,
  "letter-to-santa.svg": letterSvg,
  "gingerbread-cvc-starter.svg": gingerbreadSvg,
};

for (const [name, svg] of Object.entries(files)) {
  const out = path.join(outDir, name);
  fs.writeFileSync(out, svg.trimStart());
  console.log("wrote", out, `(${svg.length} bytes)`);
}
