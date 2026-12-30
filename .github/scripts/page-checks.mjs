// Page checks for jwicconsulting.com — run by .github/workflows/page-checks.yml on every push/PR.
// Zero site dependencies: serves the repo with node:http, drives Chrome with playwright-core,
// blocks every non-local request so results never depend on the network.
//
// What fails the build (each check guards something that already broke once, see comments):
//   1. console errors / page errors / CSP violations on the homepage and every article
//   2. horizontal page overflow (a sideways-scrolling page on phones), and a top bar that wrapped onto two rows
//   3. I18N selectors that match nothing (text moved, translation left behind)
//   4. Thai text, or Thai aria-label / alt / title, left on the page in EN mode
//   5. #pricing text that needed the .wrap-rescue safety net (someone forgot <wbr>) or still overflows
//   6. interactive targets smaller than 24×24 CSS px (WCAG 2.2 SC 2.5.8)
//   7. homepage length on a 390px phone over budget (the demos un-collapsed → 25,000px again)
//   8. articles without the LINE/phone CTA (except those in NO_CTA) or with fewer than two related links
//   9. print (A4) longer than the page budget
//  11. a product page (PRODUCT_PAGES): checks 1, 2, 6 and 7, plus a :root that differs from the homepage's; TH and EN, so checks 3 and 4 too
//  10. an article in articles/ missing from #articles on the homepage, sitemap.xml or llms.txt, or without its row picture
//  13. an article without a ที่มา section (except those in NO_SOURCES), or with a section heading that has no icon
//  12. a link in the top menu, phone or desktop, that does not stop on its section
//
// Run locally:  npm i --no-save --prefix .github/scripts playwright-core && node .github/scripts/page-checks.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(import.meta.dirname, '../..');
const MOBILE_LENGTH_BUDGET = 21000; // px at 390×844, TH, demos collapsed (Sep 2026: ~18,700)
const PRINT_PAGE_BUDGET = 5;        // A4 pages (Sep 2026: 4)
const PRODUCT_PAGES = { 'dynamics-365-sales/index.html': 10100 }; // each with its own mobile length budget (Dec 2026: see the log line)
const MIN_TARGET = 24;              // WCAG 2.5.8
const NAV_MAX = 77;                 // px: one row is 69px, 76px at 601–767px by design (folded menu line); two rows = 114px

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain', '.xml': 'application/xml', '.pdf': 'application/pdf' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
    res.end(d);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: 'chrome' });
const failures = [];
const fail = (where, msg) => { failures.push(`${where}: ${msg}`); };

async function open(pathName, width, { lang = 'th', height = 844, mobile = width < 800 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  page.on('pageerror', e => errors.push('pageerror: ' + String(e).slice(0, 200)));
  await page.route('**/*', r => (r.request().url().startsWith(BASE) || r.request().url().startsWith('data:')) ? r.continue() : r.abort());
  await page.addInitScript(l => { try { localStorage.setItem('site_lang', l); localStorage.setItem('ga_consent', 'denied'); } catch {} }, lang);
  await page.goto(BASE + pathName, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  return { page, ctx, errors };
}

// ---- I18N selectors straight from the source, same parse the page uses
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const i18nOf = (src, file) => {
  const block = (src.match(/const I18N = \[([\s\S]*?)\r?\n  \];/) || [])[1] || '';
  const sels = [...block.matchAll(/^\s*\['((?:[^'\\]|\\.)*)'/gm)].map(m => m[1].replace(/\\'/g, "'"));
  if (!sels.length) fail(file, 'could not find the I18N dictionary');
  return sels;
};
const i18nSelectors = i18nOf(html, 'index.html');

// ---- 10: every article is linked from #articles (cost-traceability went live unlinked once, Oct 2026)
{
  const sec = (html.match(/<section id="articles"[\s\S]*?<\/section>/) || [''])[0];
  const linked = new Set([...sec.matchAll(/href="articles\/([^"#?]+\.html)"/g)].map(m => m[1]));
  const orphans = fs.readdirSync(path.join(ROOT, 'articles')).filter(f => f.endsWith('.html') && !linked.has(f));
  if (orphans.length) fail('index.html #articles', `articles not linked from the homepage: ${orphans.join(', ')}`);
  const [map, llms] = ['sitemap.xml', 'llms.txt'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8'));
  // ---- 13: the owner's rules for every article (28 Dec 2026)
  // These three cite nothing yet: a source is added when the article is next edited, never invented to pass
  const NO_SOURCES = new Set(['accounting-to-erp.html', 'billing-note-billing-day.html', 'business-central-vs-accounting-software.html']);
  for (const f of fs.readdirSync(path.join(ROOT, 'articles')).filter(f => f.endsWith('.html'))) {
    const where = `articles/${f}`, src = fs.readFileSync(path.join(ROOT, where), 'utf8');
    if (!map.includes(`/${where}<`)) fail('sitemap.xml', `no <url> for ${where}`);
    if (!llms.includes(`/${where})`)) fail('llms.txt', `no line for ${where}`);
    if (!fs.existsSync(path.join(ROOT, `img/thumbs/article-${f.replace('.html', '.webp')}`))) fail(where, 'no row picture img/thumbs/article-<slug>.webp');
    if (src.includes('source-note') || (!NO_SOURCES.has(f) && !src.includes('<div class="sources">'))) fail(where, 'sources belong in a <div class="sources"> section headed ที่มา, not in small print');
    const body = src.slice(src.indexOf('<article'), src.search(/<div class="(sources|article-cta|more)">/));
    const bare = [...body.matchAll(/<h2[\s\S]*?<\/h2>/g)].map(m => m[0]).filter(h => !h.includes('<svg'));
    if (bare.length) fail(where, `${bare.length} heading(s) without an icon: ${bare.map(h => h.replace(/<[^>]+>/g, '').trim()).join(' | ')}`);
  }
}

const thaiLeftInEn = () => {
  const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    const t = n.textContent.trim(); if (!/[\u0E00-\u0E7F]/.test(t)) continue;
    const el = n.parentElement;
    // #articles is Thai on purpose; the demos render their own EN; [lang="th"] marks intentional Thai
    if (el.closest('#articles, script, style, noscript, [aria-hidden="true"], .hero-doc, #vat-service, #billing-flow, #web-quote, [lang="th"], .bf-sr')) continue;
    out.push((el.closest('[id]')?.id || '?') + ' › ' + t.slice(0, 40));
  }
  // what screen readers announce: aria-label / alt / title. The demos are included here (their labels are static);
  // .lang is bilingual on purpose, and Billing Board chips carry fictional Thai company names in both languages
  for (const el of document.querySelectorAll('[aria-label], [alt], [title]')) {
    if (el.closest('#articles, .hero-doc, [lang="th"], .lang, .bf-chip')) continue;
    for (const a of ['aria-label', 'alt', 'title']) {
      const v = el.getAttribute(a);
      if (v && /[\u0E00-\u0E7F]/.test(v)) out.push((el.closest('[id]')?.id || '?') + ` › ${el.tagName.toLowerCase()}[${a}] ` + v.slice(0, 40));
    }
  }
  return out;
};
const smallTargets = (min) => {
  const out = [];
  for (const el of document.querySelectorAll('a[href], button, summary, [role="tab"], input, select, textarea')) {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('[hidden], [aria-hidden="true"]')) continue;
    if (cs.display === 'inline' && el.closest('p, li, dd, td, figcaption, blockquote')) continue; // 2.5.8 inline exception
    if (r.width < min || r.height < min) out.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}" ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  return out;
};

// ---- 1–4, 6, 7: homepage
for (const width of [320, 390, 768, 1024, 1101, 1280, 1440]) for (const lang of ["th", "en"]) {
  const where = `index ${width}px ${lang}`;
  const { page, ctx, errors } = await open('/', width, { lang });
  if (errors.length) fail(where, 'console errors: ' + errors.join(' | '));
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, H: document.documentElement.scrollHeight, nav: document.querySelector('.topnav').getBoundingClientRect().height }));
  if (m.sw > m.iw) fail(where, `page scrolls sideways (${m.sw}px wide in a ${m.iw}px viewport)`);
  // one-row bar: anchors assume it (scroll-padding-top 69px) — at 320px it used to wrap to 114px
  if (m.nav > NAV_MAX) fail(where, `top bar is ${Math.round(m.nav)}px tall — it wrapped onto a second row (max ${NAV_MAX}px)`);
  const dead = await page.evaluate(sels => sels.filter(s => { try { return !document.querySelector(s); } catch { return true; } }), i18nSelectors);
  if (dead.length) fail(where, `I18N selectors match nothing: ${dead.join(', ')}`);
  if (lang === 'en') { const left = await page.evaluate(thaiLeftInEn); if (left.length) fail(where, `Thai text left in EN mode: ${left.slice(0, 8).join(' | ')}`); }
  if (width === 390) {
    const small = await page.evaluate(smallTargets, MIN_TARGET);
    if (small.length) fail(where, `targets under ${MIN_TARGET}px: ${small.join(' | ')}`);
    if (lang === 'th' && m.H > MOBILE_LENGTH_BUDGET) fail(where, `page is ${m.H}px long, budget ${MOBILE_LENGTH_BUDGET}px`);
    console.log(`  ${where}: page length ${m.H}px`);
  }
  await ctx.close();
}

// ---- 11: product pages. TH and EN, own <style>: the tokens are a copy of the homepage's and must not drift
const rootOf = src => (src.replace(/\r\n/g, '\n').match(/^  :root \{[\s\S]*?^  \}/m) || [])[0];
// the festival blocks of a product page are copies of the homepage's: CSS, figure templates, SEASONS script
const seasonOf = (t) => [
  t.slice(t.indexOf('html.season-muted {'), t.indexOf('\n', t.indexOf('@keyframes snSway'))).trim(),
  ...(t.match(/<template id="season-[\w-]+">[\s\S]*?<\/template>/g) || []),
  t.slice(t.indexOf('// ธีมเทศกาลใน hero:'), t.indexOf('// จบธีมเทศกาล')),
].join('\n').replace(/\r/g, '');
// so is the shared script: rolling figures, drawn ticks, the TH/EN ground, dialogs that grow out of a picture
const sharedOf = (t) => (t.replace(/\r/g, '').match(/^  \/\/ ── ui กลาง:[\s\S]*?── จบ ui กลาง ──$/m) || [])[0];
if (!sharedOf(html)) fail('index.html', 'the "ui กลาง" script block is gone');
for (const [file, budget] of Object.entries(PRODUCT_PAGES)) {
  if (sharedOf(fs.readFileSync(path.join(ROOT, file), 'utf8')) !== sharedOf(html)) fail(file, 'its "ui กลาง" script block differs from index.html');
  if (seasonOf(fs.readFileSync(path.join(ROOT, file), 'utf8')) !== seasonOf(html)) fail(file, 'its festival CSS, templates or SEASONS script differ from index.html');
  if (rootOf(fs.readFileSync(path.join(ROOT, file), 'utf8')) !== rootOf(html)) fail(file, 'its :root block is not the same as index.html');
  const selectors = i18nOf(fs.readFileSync(path.join(ROOT, file), 'utf8'), file);
  for (const width of [320, 390, 768, 1024, 1101, 1280, 1440]) for (const lang of ['th', 'en']) {
    const where = `${file} ${width}px ${lang}`;
    const { page, ctx, errors } = await open('/' + file.replace(/index\.html$/, ''), width, { lang });
    if (errors.length) fail(where, 'console errors: ' + errors.join(' | '));
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, H: document.documentElement.scrollHeight, nav: document.querySelector('.topnav').getBoundingClientRect().height,
      line: !!document.querySelector('#contact a[href*="line.me"]'), tel: !!document.querySelector('#contact a[href^="tel:"]'), og: document.querySelector('meta[property="og:image"]')?.content || '' }));
    if (m.sw > m.iw) fail(where, `page scrolls sideways (${m.sw}px wide in a ${m.iw}px viewport)`);
    if (m.nav > NAV_MAX) fail(where, `top bar is ${Math.round(m.nav)}px tall — it wrapped onto a second row (max ${NAV_MAX}px)`);
    const dead = await page.evaluate(sels => sels.filter(s => { try { return !document.querySelector(s); } catch { return true; } }), selectors);
    if (dead.length) fail(where, `I18N selectors match nothing: ${dead.join(', ')}`);
    if (lang === 'en') { const left = await page.evaluate(thaiLeftInEn); if (left.length) fail(where, `Thai text left in EN mode: ${left.slice(0, 8).join(' | ')}`); }
    if (width === 390) {
      const small = await page.evaluate(smallTargets, MIN_TARGET);
      if (small.length) fail(where, `targets under ${MIN_TARGET}px: ${small.join(' | ')}`);
      if (m.H > budget) fail(where, `page is ${m.H}px long, budget ${budget}px`);
      if (!m.line || !m.tel) fail(where, '#contact is missing the LINE or phone link');
      if (!fs.existsSync(path.join(ROOT, m.og.replace('https://www.jwicconsulting.com', '')))) fail(where, `og:image ${m.og} is not a file in the repo`);
      console.log(`  ${where}: page length ${m.H}px`);
    }
    await ctx.close();
  }
}

// ---- 12: menu links stop on their section (Sales page, Dec 2026: every one ran 385px past it on phones, the height of the folded menu that was closing)
await Promise.all(['index.html', ...Object.keys(PRODUCT_PAGES)].flatMap(file => [390, 1440].map(async width => {
  const { page, ctx } = await open('/' + file.replace(/index\.html$/, ''), width);
  const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('.topnav .links a[href^="#"]')].filter(a => a.offsetParent).map(a => a.getAttribute('href')))]);
  if (links.length < 3) fail(`${file} ${width}px`, `only ${links.length} section links found in the top menu`);
  for (const link of links) {
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    if (width === 390) { await page.locator('.menu-toggle').click(); await page.waitForTimeout(300); }
    await page.locator(`.topnav .links a[href="${link}"]`).first().click();
    // still for 900ms = arrived (the page's own fallback for a dropped glide acts at 700ms)
    await page.evaluate(() => new Promise(done => { let y = -1, since = 0; const t = setInterval(() => { if (scrollY !== y) { y = scrollY; since = performance.now(); } else if (performance.now() - since > 900) { clearInterval(t); done(); } }, 50); }));
    const off = await page.evaluate(s => document.querySelector(s).getBoundingClientRect().top - document.querySelector('.topnav').getBoundingClientRect().bottom, link);
    if (Math.abs(off) > 2) fail(`${file} ${width}px`, `menu link ${link} stops ${Math.round(off)}px off its section`);
  }
  await ctx.close();
})));

// ---- 5: #pricing keeps every Thai line inside its box at every phone and desktop width
for (const width of [320, 360, 390, 414, 768, 1024, 1280, 1440]) {
  const where = `#pricing ${width}px th`;
  const { page, ctx } = await open('/', width, { lang: 'th', mobile: width < 800 });
  await page.evaluate(() => document.querySelectorAll('#pricing details').forEach(d => { d.open = true; }));
  await page.waitForTimeout(250);
  await page.evaluate(() => window.dispatchEvent(new Event('resize')));
  await page.waitForTimeout(250);
  const r = await page.evaluate(() => {
    const box = document.getElementById('pricing');
    const rescued = [...box.querySelectorAll('.wrap-rescue')].map(e => e.className.split(' ')[0] + ': ' + e.textContent.trim().slice(0, 30));
    const over = [...box.querySelectorAll('*')].filter(e => { const cs = getComputedStyle(e); return cs.display !== 'inline' && cs.display !== 'contents' && e.clientWidth && e.scrollWidth - e.clientWidth > 4; }).map(e => e.className.split(' ')[0] + ': ' + e.textContent.trim().slice(0, 30));
    return { rescued, over };
  });
  if (r.rescued.length) fail(where, `text needed the .wrap-rescue net — add <wbr> break points: ${r.rescued.join(' | ')}`);
  if (r.over.length) fail(where, `text overflows its box: ${r.over.join(' | ')}`);
  await ctx.close();
}

// ---- 9: print
{
  const { page, ctx } = await open('/', 1400, { lang: 'th', height: 900, mobile: false });
  await page.emulateMedia({ media: 'print' });
  const pdf = await page.pdf({ format: 'A4', margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' } });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (pages > PRINT_PAGE_BUDGET) fail('print A4', `${pages} pages, budget ${PRINT_PAGE_BUDGET}`);
  console.log(`  print A4: ${pages} pages`);
  await ctx.close();
}

// ---- 1, 2, 8: articles
// Purely educational articles that leave out the CTA block on purpose (decided 2026-10-03).
// Their footer still carries the LINE and phone links.
const NO_CTA = new Set(['cost-traceability.html']);
for (const file of fs.readdirSync(path.join(ROOT, 'articles')).filter(f => f.endsWith('.html')).sort()) {
  for (const width of [390, 1400]) {
    const where = `articles/${file} ${width}px`;
    const { page, ctx, errors } = await open('/articles/' + file, width, { height: 900 });
    if (errors.length) fail(where, 'console errors: ' + errors.join(' | '));
    const a = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth, iw: innerWidth,
      line: !!document.querySelector('.article-cta a[href*="line.me"]'),
      tel: !!document.querySelector('.article-cta a[href^="tel:"]'),
      related: [...document.querySelectorAll('h2')].filter(h => h.textContent.trim() === 'บทความอื่น').map(h => h.nextElementSibling?.querySelectorAll('a[href^="/articles/"]').length || 0)[0] || 0,
      og: document.querySelector('meta[property="og:image"]')?.content || '',
    }));
    if (a.sw > a.iw) fail(where, `page scrolls sideways (${a.sw}px wide in a ${a.iw}px viewport)`);
    if (width === 390) {
      if (!NO_CTA.has(file) && (!a.line || !a.tel)) fail(where, 'CTA block is missing the LINE or phone link');
      if (a.related < 2) fail(where, `only ${a.related} related article link(s), need 2`);
      const og = a.og.replace('https://www.jwicconsulting.com', '');
      if (!og.startsWith('/') || !fs.existsSync(path.join(ROOT, og))) fail(where, `og:image ${a.og} is not a file in the repo`);
    }
    await ctx.close();
  }
}

await browser.close(); server.close();
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:\n- ` + failures.join('\n- '));
  process.exit(1);
}
console.log('\nall page checks passed');
