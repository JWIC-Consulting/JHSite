(() => {
  const parse = (c) => { const m = c && c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; };
  const lum = ([r, g, b]) => [r, g, b].map((v) => v / 255).map((c) => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [.2126, .7152, .0722][i], 0);
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const over = (top, under) => top.slice(0, 3).map((v, i) => Math.round(v * top[3] + under[i] * (1 - top[3])));
  // effective ground: walk up, composite solid colours; a gradient counts as its darkest-or-first stop pair (report both ends)
  const ground = (e) => { const stack = []; for (let n = e; n; n = n.parentElement) { const s = getComputedStyle(n);
      const img = s.backgroundImage.includes("gradient") ? (s.backgroundImage.match(/rgba?\([^)]*\)/g) || []).map(parse).filter((c) => c && c[3] > .9) : [];
      const bg = parse(s.backgroundColor);
      if (img.length) { stack.push(img[0]); break; }
      if (bg && bg[3] > 0) { stack.push(bg); if (bg[3] >= 1) break; } }
    let base = [255, 255, 255]; for (const c of stack.reverse()) base = over(c, base); return base; };
  const sel = (e) => { const p = []; for (let n = e, i = 0; i < 3 && n && n !== document.body; i++, n = n.parentElement) p.unshift(n.id ? "#" + n.id : n.tagName.toLowerCase() + (typeof n.className === "string" && n.className.trim() ? "." + n.className.trim().split(/\s+/)[0] : "")); return p.join(">"); };
  const seen = new Map();
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) { if (!n.textContent.trim()) continue; const e = n.parentElement; if (!e || e.closest("script,style,noscript,[hidden],svg")) continue;
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; const s = getComputedStyle(e); if (s.visibility === "hidden" || +s.opacity === 0) continue;
    const fg = parse(s.color); if (!fg) continue; const g = ground(e); const c = cr(over(fg, g), g);
    const big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
    if (c < (big ? 3 : 4.5)) { const k = `${c.toFixed(2)} ${sel(e)} fg ${fg.slice(0, 3)} on ${g}`; seen.set(k, (seen.get(k) || 0) + 1); } }
  // filled controls that sink into their ground
  for (const e of document.querySelectorAll("a,button,[class*=cta],[class*=btn]")) { const s = getComputedStyle(e); const bg = parse(s.backgroundColor); if (!bg || bg[3] < .9) continue;
    const r = e.getBoundingClientRect(); if (!r.width) continue; const g = ground(e.parentElement); const c = cr(bg, g);
    if (c < 1.6) { const k = `SINKS ${c.toFixed(2)} ${sel(e)} bg ${bg.slice(0, 3)} on ${g}`; seen.set(k, (seen.get(k) || 0) + 1); } }
  return [...seen].sort().map(([k, n]) => (n > 1 ? n + "x " : "") + k).join("\n") || "none";
})()
