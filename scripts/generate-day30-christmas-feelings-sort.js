/**
 * Generate the Day 30 Christmas Feelings Sort worksheet (30-day challenge, Day 30).
 * A4 landscape SVG (1123x794), code-rendered text only, Reading Bear embedded.
 * Advent Day 14 book: A Christmas Carol — past, present, future + feelings sort.
 * Run: node scripts/generate-day30-christmas-feelings-sort.js
 */
const fs = require("fs");
const path = require("path");
const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearData = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png")).toString("base64");
const panels = [
  ["PAST", "Draw yourself when you were little.", "What made you smile then?"],
  ["PRESENT", "Draw yourself today.", "What makes you smile now?"],
  ["FUTURE", "Draw yourself all grown up.", "What do you hope makes you smile?"],
];
const panelSvg = panels.map((p, i) => {
  const x = 55 + i * 348;
  return `
    <rect x="${x}" y="185" width="328" height="300" rx="16" fill="#fff" stroke="#223354" stroke-width="2"/>
    <text x="${x + 20}" y="222" font-size="20" font-weight="900" fill="#bc3509">${p[0]}</text>
    <text x="${x + 20}" y="248" font-size="14" font-weight="600" fill="#223354">${p[1]}</text>
    <text x="${x + 20}" y="466" font-size="13" font-weight="600" fill="#65718a">${p[2]}</text>`;
}).join("\n");
const feelings = ["grumpy", "lonely", "scared", "sorry", "kind", "joyful", "grateful", "generous"];
const chips = feelings.map((w, i) => {
  const x = 55 + (i % 4) * 258, y = 545 + Math.floor(i / 4) * 58;
  return `
    <rect x="${x}" y="${y}" width="238" height="46" rx="23" fill="#fffdf9" stroke="#196ecc" stroke-width="2"/>
    <text x="${x + 119}" y="${y + 30}" text-anchor="middle" font-size="19" font-weight="800" fill="#223354">${w}</text>`;
}).join("\n");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>Christmas Feelings Sort — Past, Present, Future</title>
  <rect width="1123" height="794" fill="#fffdf9"/>
  <rect x="25" y="25" width="1073" height="744" rx="20" fill="none" stroke="#223354" stroke-width="3"/>
  <rect x="35" y="35" width="1053" height="724" rx="14" fill="none" stroke="#e8c48a" stroke-width="1.5" stroke-dasharray="6 4"/>
  <g font-family="system-ui, -apple-system, sans-serif">
    <text x="55" y="65" fill="#196ecc" font-size="12" font-weight="800" letter-spacing="2">FREE CHRISTMAS FEELINGS WORKSHEET</text>
    <text x="55" y="105" fill="#223354" font-size="32" font-weight="900">Past, Present, Future</text>
    <text x="55" y="135" font-size="15" fill="#bc3509" font-weight="600">A Christmas Carol feelings sort — draw three pictures of you · Ages 5-8</text>
    <image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>
    <text x="55" y="168" font-size="14" font-weight="700" fill="#223354">Three ghosts showed Scrooge his past, his present and his future — and he changed. Now draw yours.</text>
    ${panelSvg}
    <text x="55" y="528" font-size="15" font-weight="800" fill="#223354">Circle how Scrooge felt at the START in red. Circle how he felt at the END in green.</text>
    ${chips}
    <rect x="55" y="700" width="1013" height="35" rx="8" fill="#f4ece1"/>
    <text x="75" y="722" font-size="12" font-weight="600" fill="#65718a">Free for personal family use · bestkidbooks.online · Celebrate connection over completion</text>
    <text x="960" y="722" font-size="12" font-weight="800" fill="#196ecc">BEST KidSbooks</text>
  </g>
</svg>
`;
const out = path.join(outDir, "christmas-feelings-sort.svg");
fs.writeFileSync(out, svg);
console.log("wrote", out, `(${svg.length} bytes)`);
