// A change at every width and in both languages, one contact sheet per width, old version beside the new one if asked.
//   node .claude/skills/run-promote-site/shots.mjs --sel "#pricing" --before origin/main
// --sel <css>      only this element, whole height (default: the first screen; --full: the whole page)
// --url <path>     articles/x.html, "index.html?season=new-year" (default index.html)
// --widths 1440,390   --lang th,en   (articles are Thai only: pass --lang th)
// --before <ref>   also shoot that git ref; uncommitted work is the "after"
// --eval <js>      run in the page before the shot (open a menu, click a tab)
// --reload         shoot the second visit (an entrance that plays only once shows up here)
// --reduced        prefers-reduced-motion
// --wait <ms>      settle time after the scroll (default 900)
// --out <dir>      default output/shots (gitignored)
// Prints per shot: element size, sideways scroll, console errors. Exit 1 when a shot of the working tree has either fault.
import http from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import path from "node:path";

const SITE = path.resolve(import.meta.dirname, "../../.."), PW = path.join(SITE, ".github/scripts/");
if (!existsSync(PW + "node_modules/playwright-core")) { console.error("first: npm i --no-save --prefix .github/scripts playwright-core"); process.exit(1); }
const { chromium } = createRequire(PW)("playwright-core");
const val = (f, d) => { const i = process.argv.indexOf("--" + f); return i > 0 ? process.argv[i + 1] : d; }, has = (f) => process.argv.includes("--" + f);
const sel = val("sel"), before = val("before"), js = val("eval"), wait = +val("wait", 900), out = path.resolve(SITE, val("out", "output/shots"));
const url = val("url", "index.html").replace(/^[A-Za-z]:[\\/].*?[\\/]Git[\\/]/i, "").replace(/^\//, ""); // Git Bash turns /x into C:/Program Files/Git/x
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".mp4": "video/mp4", ".ico": "image/x-icon" };

const git = promisify(execFile), read = (ref, p) => ref ? git("git", ["-C", SITE, "show", `${ref}:${p}`], { encoding: "buffer", maxBuffer: 1e9 }).then((r) => r.stdout) : readFile(path.join(SITE, p));
const serve = (ref) => new Promise((ok) => {
  const s = http.createServer(async (q, r) => {
    const p = decodeURIComponent(new URL(q.url, "http://x").pathname).slice(1) || "index.html";
    try { const b = await read(ref, p); r.writeHead(200, { "content-type": TYPES[path.extname(p).toLowerCase()] ?? "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); }
  }).listen(0, "127.0.0.1", () => ok({ s, base: `http://127.0.0.1:${s.address().port}/` }));
});

await mkdir(out, { recursive: true });
const versions = [...(before ? [["before", await serve(before)]] : []), [before ? "after" : "now", await serve()]];
const browser = await chromium.launch({ channel: "chrome" }), jobs = [];
for (const lang of val("lang", "th,en").split(",")) for (const w of val("widths", "1440,390").split(",").map(Number)) for (const [v, { base }] of versions) jobs.push({ lang, w, v, base });

const shoot = async (o) => {
  const phone = o.w < 800, errors = [];
  const ctx = await browser.newContext({ viewport: { width: o.w, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1, reducedMotion: has("reduced") ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error" && !/ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.route("**/*", (r) => /^(data|blob):/.test(r.request().url()) || r.request().url().startsWith(o.base) ? r.continue() : r.abort());
  await page.addInitScript((l) => { try { localStorage.setItem("site_lang", l); localStorage.setItem("ga_consent", "denied"); } catch {} }, o.lang);
  await page.goto(o.base + url, { waitUntil: "load" });
  if (has("reload")) { await page.waitForTimeout(wait); await page.reload({ waitUntil: "load" }); }
  await page.evaluate(() => document.fonts.ready);
  if (js) await page.evaluate(js);
  if (sel && !(await page.locator(sel).count())) throw new Error(`${o.v} ${o.lang} ${o.w}: nothing matches ${sel}`);
  // walk through the target first: .reveal and lazy images only appear once they have been on screen
  if (sel || has("full")) await page.evaluate(async (s) => {
    const r = s ? document.querySelector(s).getBoundingClientRect() : { top: 0, height: document.documentElement.scrollHeight }, y = r.top + scrollY;
    for (let k = y - 80; k < y + r.height; k += innerHeight * 0.7) { scrollTo({ top: k, behavior: "instant" }); await new Promise((n) => setTimeout(n, 120)); }
    scrollTo({ top: s ? y - 80 : 0, behavior: "instant" });
    // a tall element is captured past the viewport, so the fixed bar and the parked skip link would land on it
    if (s) for (const e of document.querySelectorAll(".topnav, .skip-link")) if (!e.matches(s) && !e.querySelector(s) && !document.querySelector(s).contains(e)) e.style.visibility = "hidden";
  }, sel);
  await page.waitForTimeout(wait);
  o.file = path.join(out, `${o.lang}-${o.w}-${o.v}.png`);
  await (sel ? page.locator(sel).first() : page).screenshot({ path: o.file, ...(!sel && { fullPage: has("full") }) });
  const m = await page.evaluate((s) => { const r = s && document.querySelector(s).getBoundingClientRect(); return { sw: document.documentElement.scrollWidth, iw: innerWidth, size: r ? `${Math.round(r.width)}x${Math.round(r.height)}` : "" }; }, sel);
  o.bad = m.sw > m.iw || errors.length > 0;
  o.line = `${o.v} ${o.lang} ${o.w}px ${m.size} ${m.sw > m.iw ? `SCROLLS SIDEWAYS (${m.sw}px)` : "no sideways scroll"}${errors.length ? "  CONSOLE: " + errors.join(" | ") : ""}`;
  await ctx.close();
};
const queue = [...jobs];
try { await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await shoot(queue.shift()); })); }
catch (e) { console.error(String(e.message ?? e).split("\n")[0]); process.exit(1); }

// one sheet per width, so nothing shrinks past reading: a row per language (phones: one row), before beside after
const part = sel ?? (has("full") ? "whole page" : "first screen only"), page = await browser.newPage({ viewport: { width: 1920, height: 800 } }), sheets = [];
for (const [w, list] of Map.groupBy(jobs, (j) => j.w)) {
  const rows = [...Map.groupBy(list, (j) => (w < 460 ? "" : j.lang)).values()], zoom = Math.min(1, 1880 / (rows[0].length * (w + 12)));
  const cell = async (j) => `<figure><figcaption>${j.v} ${j.lang} ${w}px</figcaption><img width="${Math.round(w * zoom)}" src="data:image/png;base64,${(await readFile(j.file)).toString("base64")}"></figure>`;
  let html = `<style>body{margin:0;padding:12px;width:max-content;background:#777;font:14px Segoe UI;color:#fff}div{display:flex;gap:12px;align-items:start;margin-top:12px}figure{margin:0}img{display:block}</style>${url}: ${part.replace(/</g, "&lt;")}`;
  for (const r of rows) html += `<div>${(await Promise.all(r.map(cell))).join("")}</div>`;
  await page.setContent(html); sheets.push(path.join(out, `sheet-${w}.png`)); await page.locator("body").screenshot({ path: sheets.at(-1) });
}
await browser.close(); versions.forEach(([, { s }]) => s.close());
console.log(jobs.map((j) => j.line).join("\n") + "\n" + sheets.map((f) => "sheet: " + f).join("\n"));
process.exit(jobs.some((j) => j.bad && j.v !== "before") ? 1 : 0);
