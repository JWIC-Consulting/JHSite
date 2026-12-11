// Tone-only preview on the live design: node make-tone.mjs <p1|p2> -> output/tone-<v>.html. No layout, shape or type change.
// p1 = logo greens + champagne/brass where pink and burgundy decorated; p2 = logo greens only, tonal.
import fs from "node:fs";
const ROOT = "D:/Web/promote-site";
const LOGO = "C:/Users/Admin/OneDrive - JWIC Consulting/01-JWIC/Logo/JWIC-Logo-Official-v2/01-primary/jwic-primary-color.svg";
const V = process.argv[2] || "p1";
let h = fs.readFileSync(`${ROOT}/index.html`, "utf8");

// hero colour blocks keep their composition; each gets its own value so they do not collapse into one green
const BLOCKS = {
  p1: { A63A56: "B8975A", E08CA2: "E4D3A6", "739B97": "8FB3A4", "417771": "3E7765" },   // brass, champagne, sage, jade
  p2: { A63A56: "1C4A3C", E08CA2: "DCE8E3", "739B97": "9DBFB1", "417771": "3E7765" },   // forest, pale, sage, jade
}[V];
for (const [o, n] of Object.entries(BLOCKS)) h = h.replace(new RegExp(`linear-gradient\\(#${o} 0 0\\)`, "g"), `linear-gradient(#${n} 0 0)`);

const HEX = {
  // teal ramp -> the logo's green, kept muted (logo anchors: 1C4A3C forest, B9E0D1 mint)
  "012F2A": "12352B", "014A41": "1C4A3C", "1A5B54": "2A5A4A", "417771": "3A7361",
  "739B97": "7FA898", "A6C0BD": "B9E0D1", "D9E4E3": "DCE8E3",
  "01211D": "0E2820", "013F38": "173D32", "274D47": "2A4A40", "57746F": "56726A", "0D5257": "1C4A3C",
  "59bdb1": "4BA389",
  // burgundy = the action colour -> forest (owner's pick); its hover -> deep
  "A63A56": "1C4A3C", "7D2440": "12352B", "8E2C46": "1C4A3C", "B84A66": "2A5A4A",
  "F7DAE1": "F3E9CC",   // rose glow -> pale sand
  "F4E7EB": "FBF1DC",   // "late" chip ground -> amber tint
  ...(V === "p1"
    ? { "E08CA2": "D9BF86", "C25470": "8A6A2F", "EFA9BB": "E6D5A8" }    // champagne line, brass text, pale gold on dark
    : { "E08CA2": "8FB3A4", "C25470": "3A7361", "EFA9BB": "B9E0D1" }),  // sage line, jade text, mint on dark
};
for (const [o, n] of Object.entries(HEX)) h = h.replace(new RegExp(`#${o}\\b`, "gi"), `#${n}`);
const RGB = { "1,47,42": "18,53,43", "1,74,65": "28,74,60", "166,58,86": "28,74,60", "125,36,64": "18,53,43",
  "53,175,158": "75,163,137", "124,203,196": "75,163,137", "92,201,224": "185,224,209",
  ...(V === "p1" ? { "224,140,162": "217,191,134", "194,84,112": "138,106,47" } : { "224,140,162": "143,179,164", "194,84,112": "58,115,97" }) };
for (const [o, n] of Object.entries(RGB)) h = h.replace(new RegExp(`rgba\\(${o.replace(/,/g, ", ?")},`, "g"), `rgba(${n},`);

const svg = fs.readFileSync(LOGO, "utf8");
const logo = svg.replace(/<title>.*?<\/title>/, "").replace(/width="[^"]*" height="[^"]*"/, "")
  .replace('aria-label="JWIC logo"', 'aria-label="JWIC Consulting" class="lockup"');
h = h.replace(/(<a class="brand" href="#top">)\s*<svg[\s\S]*?<\/svg>\s*<span class="wordmark"><b>JWIC<\/b> <i>Consulting<\/i><\/span>/,
  `$1${logo}<span class="wordmark"><i>Consulting</i></span>`);

const ACCENT = V === "p1" ? "#8A6A2F" : "#3A7361";   // text that burgundy used to emphasise (headline phrase, price asterisk)
const WARN = "#9A6700";
h = h.replace("<head>", `<head>\n<base href="/">`).replace("</head>", `<style>
.topnav .brand svg.lockup{width:auto;height:30px;filter:none}
header h1 .hero-accent,.plan-price-line strong sup,.plan-full .plan-price-quote sup{color:${ACCENT}!important}
.bf-chip.late,.bf-d-late{border-color:rgba(154,103,0,.45)!important;border-left-color:${WARN}!important}.bf-chip.late .bf-cn{color:#7A5200}
.vs-cases button.stop .vs-ic,.vs-msg.stop .vs-ic,.vs-side.man h3 .vs-ic{color:${WARN}!important}
.vs dd.bad{color:#7A5200!important;text-decoration-color:${WARN}!important}
</style>\n</head>`);
fs.mkdirSync(`${ROOT}/output`, { recursive: true });
fs.writeFileSync(`${ROOT}/output/tone-${V}.html`, h);
console.log(`tone-${V}.html written`);
