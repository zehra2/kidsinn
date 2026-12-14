/**
 * Generate the Day 28 60-Second Bedtime Stories printable sheet
 * (30-day challenge, Day 28). Follows the Day 27 generator pattern:
 * A4 landscape SVG (1123x794), code-rendered text only (never AI-generated
 * images), Reading Bear embedded as base64, "&" escaped as "&amp;".
 *
 * Three original 60-second bedtime stories for toddlers, one per column,
 * word-for-word the same as the story post /stories/short-bedtime-stories-for-toddlers.
 * Read slowly, with pauses — each story takes about a minute.
 *
 * Run: node scripts/generate-day28-bedtime-stories.js
 * Then validate: python3 -c "import xml.etree.ElementTree as ET; ET.parse('public/downloads/printables/60-second-bedtime-stories.svg')"
 */
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "downloads", "printables");
const bearImg = fs.readFileSync(path.join(publicDir, "images", "reading-bear.png"));
const bearData = bearImg.toString("base64");
const bearElement = `<image x="975" y="25" width="108" height="108" href="data:image/png;base64,${bearData}"/>`;

const stories = [
  {
    title: "1. Bear and the Sleepy Moon",
    text: "Bear could not sleep. He looked out of the window and saw the moon, round and silver. “Moon,” said Bear, “are you sleepy too?” The moon did not answer, but it shone a little softer. Bear counted the stars. One, two, three… His eyes grew heavy. Four, five, six… His paws grew warm. He hugged his blanket tight and listened to the house go quiet, room by room. “Goodnight, moon,” whispered Bear. “Goodnight, stars. Goodnight, toes.” And before he reached ten, Bear was fast asleep, dreaming of honey and quiet snow.",
  },
  {
    title: "2. The Little Star Who Yawned",
    text: "High above the rooftops lived a little star named Luma. All night she twinkled for the owls, the cats and the children who could not sleep. But one night, Luma yawned. It was a tiny yawn, then a bigger yawn, then the biggest yawn in the whole sky. “Even stars need rest,” said the moon kindly. So Luma dimmed her light, curled into a cloud, and closed her eyes. Below, a small child yawned too — and slept. Goodnight, Luma. Goodnight, little one.",
  },
  {
    title: "3. Milo the Mouse and the Quiet House",
    text: "Milo the mouse tiptoed through the quiet house. Tip, tip, tip went his feet on the kitchen floor. He found a crumb, a warm sock, and a corner that smelled of cinnamon. “This will do,” said Milo. He made a bed from the sock, ate the crumb in three slow bites, and listened to the clock ticking. Tick… tock… tick… tock… Slower and slower went Milo's eyes, until the whole house was asleep — and so was Milo. Goodnight, Milo. Goodnight, house.",
  },
];

function wrap(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars && line) {
      lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

const colW = 330, gapX = 12;
const columns = stories.map((s, i) => {
  const x = 55 + i * (colW + gapX);
  const lines = wrap(s.text, 40)
    .map((l, j) => `<text x="${x + 18}" y="${262 + j * 21}" font-size="14.5" fill="#223354">${l.replace(/&/g, "&amp;")}</text>`)
    .join("\n    ");
  return `
    <rect x="${x}" y="195" width="${colW}" height="465" rx="14" fill="#fff" stroke="#223354" stroke-width="2"/>
    <text x="${x + 18}" y="232" font-size="17" font-weight="900" fill="#bc3509">${s.title}</text>
    ${lines}`;
}).join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <title>60-Second Bedtime Stories for Toddlers</title>
    <rect width="1123" height="794" fill="#fffdf9"/>
    <rect x="25" y="25" width="1073" height="744" rx="20" fill="none" stroke="#223354" stroke-width="3"/>
    <rect x="35" y="35" width="1053" height="724" rx="14" fill="none" stroke="#e8c48a" stroke-width="1.5" stroke-dasharray="6 4"/>
    <g fill="#223354" font-family="system-ui, -apple-system, sans-serif">
      <text x="55" y="65" fill="#196ecc" font-size="12" font-weight="800" letter-spacing="2">FREE BEDTIME STORIES FOR TODDLERS</text>
      <text x="55" y="105" fill="#223354" font-size="32" font-weight="900">60-Second Bedtime Stories</text>
      <text x="55" y="135" font-size="15" fill="#bc3509" font-weight="600">Three short bedtime stories for toddlers — one minute each, read slowly · Ages 2–4</text>
      ${bearElement}
  <text x="55" y="172" font-size="14" font-weight="700" fill="#223354">Pick one story a night. Read slowly, pause at every …, and whisper the last line. Same story three nights running is perfect.</text>
  ${columns}
      <rect x="55" y="700" width="1013" height="35" rx="8" fill="#f4ece1"/>
      <text x="75" y="722" font-size="12" font-weight="600" fill="#65718a">Free for personal family use · bestkidbooks.online · Celebrate connection over completion</text>
      <text x="960" y="722" font-size="12" font-weight="800" fill="#196ecc">BEST KidSbooks</text>
    </g>
  </svg>
`;

const out = path.join(outDir, "60-second-bedtime-stories.svg");
fs.writeFileSync(out, svg.trimStart());
console.log("wrote", out, `(${svg.length} bytes)`);
