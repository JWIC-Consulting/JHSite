// Lively preview on top of the current (green-only) index.html -> output/lively.html. Values only, no layout change.
// Idea from Microsoft's page: vivid analogous wash on a light ground, UI stays one dark colour. Here: aqua -> mint -> emerald -> lime.
import fs from "node:fs";
const ROOT = "D:/Web/promote-site"; let h = fs.readFileSync(`${ROOT}/index.html`, "utf8"); const miss = [];
const rep = (a, b, all = true) => { if (!h.includes(a)) miss.push(a.slice(0, 50)); else h = all ? h.split(a).join(b) : h.replace(a, b); };
// hero: wash instead of flat ivory; blocks in vivid values
rep("color: var(--ui-ink); background: #EFEFE9;", "color: var(--ui-ink); background: linear-gradient(100deg, #F1FBF6 0%, #D3F2E4 42%, #B5ECD6 74%, #D9F3B0 100%);");
rep("linear-gradient(#DCE8E3 0 0)", "linear-gradient(#CDEE8A 0 0)");   // small block: lime
rep("linear-gradient(#9DBFB1 0 0)", "linear-gradient(#8FE0C2 0 0)");   // strip: bright mint
rep("linear-gradient(#3E7765 0 0)", "linear-gradient(#4BA389 0 0)");   // base: the logo's emerald
// tokens and hard-coded values
rep("#3A7361", "#2A7A61");          // jade (text-safe): fresher
rep("#7FA898", "#4BA389");          // mid sage fills -> logo emerald
rep("#8FB3A4", "#4BA389");          // accent lines -> logo emerald
rep("rgba(143,179,164,", "rgba(75,163,137,");
rep("--glow-sand: #EFDFB3;", "--glow-sand: #E4F3B5;");   // lime-yellow end
rep("--glow-mint: #CDEBE2;", "--glow-mint: #B5ECD6;");
rep("--glow-sea: #C6E6DD;", "--glow-sea: #B3E9DE;");     // aqua end
rep("--glow-rose: #F3E9CC;", "--glow-rose: #D4F2C0;");
rep("--ui-tint: #E6F2EE;", "--ui-tint: #DDF5EA;");
const V = process.argv[2] || "green";
const X = {
  green: null,
  sky:    { wash: "linear-gradient(100deg, #F0FAFD 0%, #CDEEF8 40%, #B5ECD6 72%, #D9F3B0 100%)", strip: "#7CCFEA", small: "#CDEE8A", sand: "#E4F3B5", mint: "#B5ECD6", sea: "#BDE6F5", rose: "#CFE4FB", tint: "#E3F4FA", line: "#3FA7CC", soft: "#BFE9F5", deep: "#0E6E8C" },
  violet: { wash: "linear-gradient(100deg, #F3FBF8 0%, #CFF0E2 38%, #C9D6FB 74%, #D9CCFA 100%)", strip: "#A5B6FE", small: "#D9CCFA", sand: "#E1DBFB", mint: "#B5ECD6", sea: "#D9E2FC", rose: "#E6DDFB", tint: "#ECEFFD", line: "#7C83E8", soft: "#D5CCFA", deep: "#4E46B4" },
  peach:  { wash: "linear-gradient(100deg, #FFF8F1 0%, #D8F3E6 40%, #B5ECD6 68%, #FFD9C2 100%)", strip: "#8FE0C2", small: "#FF9C7A", sand: "#FFE3C7", mint: "#B5ECD6", sea: "#C6EBDD", rose: "#FFD9CC", tint: "#FFF1E6", line: "#F08A5D", soft: "#FFD9C2", deep: "#AE4420" },
}[V];
if (X) {
  rep("linear-gradient(100deg, #F1FBF6 0%, #D3F2E4 42%, #B5ECD6 74%, #D9F3B0 100%)", X.wash);
  rep("linear-gradient(#8FE0C2 0 0)", `linear-gradient(${X.strip} 0 0)`); rep("linear-gradient(#CDEE8A 0 0)", `linear-gradient(${X.small} 0 0)`);
  rep("--glow-sand: #E4F3B5;", `--glow-sand: ${X.sand};`); rep("--glow-mint: #B5ECD6;", `--glow-mint: ${X.mint};`);
  rep("--glow-sea: #B3E9DE;", `--glow-sea: ${X.sea};`); rep("--glow-rose: #D4F2C0;", `--glow-rose: ${X.rose};`);
  rep("--ui-tint: #DDF5EA;", `--ui-tint: ${X.tint};`);
  rep("--brand-pink: #4BA389;", `--brand-pink: ${X.line};`); rep("--brand-pink-soft: #B9E0D1;", `--brand-pink-soft: ${X.soft};`);
  rep("--brand-pink-deep: #2A7A61;", `--brand-pink-deep: ${X.deep};`);
}
h = h.replace("<head>", `<head>\n<base href="/">`);
fs.writeFileSync(`${ROOT}/output/lively-${V}.html`, h);
console.log(miss.length ? "MISSING " + JSON.stringify(miss) : `lively-${V}.html written`);
