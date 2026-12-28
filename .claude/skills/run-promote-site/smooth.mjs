// Is every press smooth? What each press costs the main thread frame by frame, and where each menu link lands.
//   node .claude/skills/run-promote-site/smooth.mjs --before origin/main --url dynamics-365-sales/
// --url <path>      page (default index.html)            --before <ref>  time that git ref too, press by press in turn
// --mode phone,desktop   phone = 390px, CPU slowed 4x (default phone, about 2 minutes with --before)   --rounds <n>   presses per control (default 6, the first is not counted)
// --press "a|b"     controls to press instead of the usual ones; a selector that matches several is pressed one after the other
// --no-jumps        leave the menu links out             --ms <n>        how long a press is watched (default 900)
// 60 fps = no frame over 16.7 ms. Exit 1 when a menu link of the working tree stops off its section.
// Run it alone: a second browser or a build beside it shows up as slow frames.
import http from "node:http";
import { readFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import path from "node:path";

const SITE = path.resolve(import.meta.dirname, "../../.."), PW = path.join(SITE, ".github/scripts/");
if (!existsSync(PW + "node_modules/playwright-core")) { console.error("first: npm i --no-save --prefix .github/scripts playwright-core"); process.exit(1); }
const { chromium } = createRequire(PW)("playwright-core");
const val = (f, d) => { const i = process.argv.indexOf("--" + f); return i > 0 ? process.argv[i + 1] : d; }, has = (f) => process.argv.includes("--" + f);
const before = val("before"), rounds = +val("rounds", 6), ms = +val("ms", 900);
const url = val("url", "index.html").replace(/^[A-Za-z]:[\\/].*?[\\/]Git[\\/]/i, "").replace(/^\//, ""); // Git Bash turns /x into C:/Program Files/Git/x
const press = val("press", ".menu-toggle|.np > button|.bc-item .bc-head|.feature-tab|#faq summary, #sales-faq summary|.ld-src button|.wl-area button").split("|");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".mp4": "video/mp4", ".ico": "image/x-icon" };
const git = promisify(execFile), kept = new Map();
const read = (ref, p) => { const k = ref + ":" + p; if (!kept.has(k)) kept.set(k, ref ? git("git", ["-C", SITE, "show", k], { encoding: "buffer", maxBuffer: 1e9 }).then((r) => r.stdout) : readFile(path.join(SITE, p))); return kept.get(k); };
const serve = (ref) => new Promise((ok) => {
  const s = http.createServer(async (q, r) => {
    const p = decodeURIComponent(new URL(q.url, "http://x").pathname).slice(1).replace(/(^|\/)$/, "$1index.html");
    try { const b = await read(ref, p); r.writeHead(200, { "content-type": TYPES[path.extname(p).toLowerCase()] ?? "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); }
  }).listen(0, "127.0.0.1", () => ok(`http://127.0.0.1:${s.address().port}/`));
});
const versions = [...(before ? [["before", await serve(before)]] : []), ["now", await serve("")]];
const fmt = (n) => n.toFixed(0).padStart(4), at = (v, q) => v.slice().sort((a, b) => a - b)[Math.min(v.length - 1, (v.length * q) | 0)] ?? 0;
let missed = 0;

for (const mode of val("mode", "phone").split(",")) {
  const phone = mode === "phone", cpu = phone ? 4 : 1;
  // a real window parked off-screen, and one profile on disk so the shader cache is warm like a returning visitor's
  const ctx = await chromium.launchPersistentContext(path.join(SITE, "output/smooth-" + mode), { channel: "chrome", headless: false, viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 3 : 1, isMobile: phone, hasTouch: phone,
    args: ["--window-position=-2600,-2600", "--lang=th", "--disable-features=CalculateNativeWinOcclusion", "--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding"] });
  await ctx.addInitScript(() => { try { localStorage.setItem("ga_consent", "denied"); } catch {} });
  await ctx.route((u) => u.hostname !== "127.0.0.1", (r) => r.abort());
  const open = async (base) => { const p = await ctx.newPage(); await p.goto(base + url + "?season=none"); await p.waitForTimeout(600); return [p, await ctx.newCDPSession(p)]; };
  const slow = (c, on) => c.send("Emulation.setCPUThrottlingRate", { rate: on ? cpu : 1 });
  // main = ms of each main-thread frame, shown = when each frame reached the screen, both from the press on
  const watch = async (p, c, act) => {
    const ev = [], take = (d) => ev.push(...d.value); c.on("Tracing.dataCollected", take);
    await c.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["blink.user_timing", "benchmark", "cc", "toplevel"], excludedCategories: ["*"] } });
    await p.evaluate(() => { performance.clearMarks(); window.__end = 0; addEventListener("click", () => performance.mark("press"), { capture: true, once: true }); window.__on ??= !addEventListener("scroll", () => { window.__end = performance.now(); }); });
    await act(); await p.waitForTimeout(ms);
    const glide = await p.evaluate(() => window.__end - performance.getEntriesByName("press")[0].startTime);
    const done = new Promise((r) => c.once("Tracing.tracingComplete", r)); await c.send("Tracing.end"); await done; c.off("Tracing.dataCollected", take);
    const t = ev.find((e) => e.name === "press"), mine = ev.filter((e) => e.pid === t.pid && e.ts > t.ts), open = {}, shown = [];
    for (const e of mine.filter((e) => e.name === "PipelineReporter").sort((a, b) => a.ts - b.ts)) { const id = e.id2?.local ?? e.id; if (e.ph === "b") open[id] = e; else if (/PRESENTED/.test((open[id]?.args.chrome_frame_reporter ?? open[id]?.args.frame_reporter)?.state)) shown.push((e.ts - t.ts) / 1000); }
    return { main: mine.filter((e) => e.ph === "X" && e.name === "ProxyMain::BeginMainFrame").map((e) => e.dur / 1000), shown: shown.sort((a, b) => a - b).filter((v) => v < glide), glide };
  };
  console.log(`\n${url} ${mode}${phone ? ", CPU 4x slower" : ""}`);
  const pages = []; for (const [, base] of versions) pages.push(await open(base));
  for (const sel of press) {
    const cost = versions.map(() => []);
    for (let i = 0; i < rounds; i++) for (const k of i % 2 ? [...versions.keys()].reverse() : versions.keys()) { // the order turns every round: whichever goes second is slower
      const [p, c] = pages[k], hit = p.locator(sel).locator("visible=true"), n = await hit.count(); if (!n) continue;
      const el = hit.nth(i % n); await p.bringToFront(); await el.evaluate((e) => e.closest(".topnav") || e.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" })); await p.waitForTimeout(i ? 250 : 1500);
      await slow(c, true); const r = await watch(p, c, () => el.evaluate((e) => e.click())); await slow(c, false); if (i) cost[k].push(...r.main);
    }
    if (cost.at(-1).length) console.log("  " + sel.slice(0, 34).padEnd(36) + versions.map(([v], k) => `${v}: slowest ${fmt(Math.max(0, ...cost[k]))} ms, p90 ${fmt(at(cost[k], 0.9))}, over 16.7 ms ${String(cost[k].filter((x) => x > 16.7).length).padStart(3)} of ${cost[k].length}`).join("   "));
  }
  const links = has("no-jumps") ? [] : await pages.at(-1)[0].evaluate(() => [...new Set([...document.querySelectorAll('.topnav .links a[href^="#"]')].map((a) => a.getAttribute("href")))]);
  for (const [p] of pages) await p.close();
  for (const h of links) {
    const row = [];
    for (const [v, base] of versions) {
      const [p, c] = await open(base); if (phone) { await p.locator(".menu-toggle").click(); await p.waitForTimeout(350); }
      const el = p.locator(`.topnav a[href="${h}"]`).locator("visible=true").first(); if (!(await el.count())) { await p.close(); continue; }
      await slow(c, true); const r = await watch(p, c, () => el.click()); await slow(c, false); await p.waitForTimeout(Math.max(0, 1900 - ms));
      const off = await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top - document.querySelector(".topnav").getBoundingClientRect().bottom, h), gaps = r.shown.slice(1).map((t, i) => t - r.shown[i]), gap = Math.max(0, ...gaps), when = r.shown[gaps.indexOf(gap)] ?? 0;
      if (v === "now" && Math.abs(off) > 1.5) missed++;
      row.push(`${v}: longest freeze ${fmt(gap)} ms${gap > 17 ? ` (${fmt(when).trim()} ms in)` : ""}, took ${fmt(Math.max(0, r.glide))} ms, ${Math.abs(off) > 1.5 ? `STOPS ${off.toFixed(0)}px OFF` : "lands"}`); await p.close();
    }
    if (row.length) console.log("  " + ("menu link " + h).padEnd(36) + row.join("   "));
  }
  await ctx.close();
}
process.exit(missed ? 1 : 0);
