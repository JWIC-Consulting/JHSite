---
name: run-promote-site
description: Change, look at, check and ship jwicconsulting.com. Use before editing any page, section, article, print page or share image of the site, and to screenshot it, time its motion (60 fps), test the cookie consent, export a page to PDF, make an og:image, or encode a film for `video/`.
---

# promote-site: change it, look at it, ship it

**No AI slop**: on this site it looks like a grid of cards that say little, an icon in a tinted tile over every heading,
icon-and-text lists, numbered steps for things that have no order, a tagline that repeats its heading, a description
under every item when the headings alone would do, decoration that states nothing. One thing said plainly, with the real
screen, form or figure beside it, is the house look. Articles differ on purpose: every heading there has its term's icon
(skill `site-article`, step 4).

Commands run from the repo root.

## A change, start to end

1. **Start clean.** `git fetch -q && git status -sb`. Uncommitted work you did not make belongs to another session: leave
   it, and work in `git worktree add ../promote-site-<topic> -b claude/<topic> origin/main` (a worktree has no
   `playwright-core`; `shots.mjs` prints the install line). Otherwise `git switch -c claude/<topic> origin/main`.
2. **Read the part you touch**: DESIGN.md's Do's and Don'ts and the component's section; PRODUCT.md before a claim, price
   or credential.
3. **New section, banner or layout: references first.** Find two or three pages that solve the same problem (Microsoft's
   own page, a consulting firm) and name them with what is borrowed, before the first draft. A reference the owner sent
   is the one to follow.
4. **Thai copy**: skill `jhthai` before the first line. Then read each line aloud as something said to a customer; if
   nobody would say it, rewrite the whole line. A clean rule check is not proof that it sounds normal.
5. **Edit.** `index.html` is CRLF: a multi-line search with `\n` finds nothing. Grep a new class name first (`.film` was
   taken). An `<img height>` needs `height: auto` in CSS or it stretches. Line a new element up with the edge of a panel
   that is already there, or it looks like it is hanging.
   Menus, jumps and motion behave the same on the homepage and the Sales page: change, measure and report both, even where
   their code differs.
   A name, logo, phone or address change is one sweep: `index.html`, `404.html`, `articles/`, `thai-localization/`, the
   four print pages, `llms.txt`, JSON-LD, PRODUCT.md, `img/og/` and `img/og/home.png`, and the films' end cards.
6. **Look and check, all at once** (about 70 s):
   ```bash
   node .claude/skills/run-promote-site/shots.mjs --sel "#pricing" --before origin/main &
   node .github/scripts/page-checks.mjs &
   npx --yes html-validate@11 --config .github/htmlvalidate.json index.html 404.html "articles/*.html" "dynamics-365-sales/*.html" & wait
   ```
   `shots.mjs` writes one sheet per width (`output/shots/sheet-1440.png`, `sheet-390.png`), both languages on it, and exits 1 on sideways scroll or a
   console error; its header lists the flags (`--eval` to open a menu or tab, `--reload` for the second visit,
   `--widths`, `--full`, `--url`). A subagent reads the sheets and answers in text: text cut or wrapped badly, Thai left
   in the EN row, spacing, what looks off beside its neighbours. After a fix, send it the new sheets instead of
   briefing another agent. An animation is judged on the second visit too: one that plays once per visitor looks broken.
   Something that opens, moves or scrolls the page is timed as well, once these are done: see Smoothness.
7. **Show it**: the sheets and one line on what changed, then stop. A localhost link dies with the session that served it.
8. **Ship** when told to push. A push to `main` is live at once:
   ```bash
   git fetch -q && git merge-base --is-ancestor origin/main HEAD && git push origin HEAD:main
   sleep 15; for r in $(gh run list --commit $(git rev-parse HEAD) --json databaseId --jq '.[].databaseId'); do gh run watch $r --exit-status > /dev/null && echo ok || echo "FAILED $r"; done
   curl -s "https://www.jwicconsulting.com/?v=$(git rev-parse --short HEAD)" | grep -c '<text that is new>'
   ```
   An empty list means GitHub has not queued the runs yet: ask again. Then `git switch main && git merge --ff-only
   origin/main`, and remove the branch or worktree.
9. **DESIGN.md**: once the new look is approved, the section that describes that component changes in the same commit.
   Other sections stay as they are.

## Smoothness

```bash
node .claude/skills/run-promote-site/smooth.mjs --before origin/main --url dynamics-365-sales/   # and again without --url
```

It presses every menu, tab, accordion and chart button on a 4x slowed phone, old version and new in turn, and prints the
slow frames and where each menu link lands; `--press` takes a new control. The owner's PC (RTX 3080, 360 Hz) hides what
a visitor's phone shows. The design rules that keep it smooth are in DESIGN.md, "Loading and Page Changes".

- **Compare only within one run.** The same code gave 6 slow frames of 1,307 in one run and 137 of 607 in another. A
  small difference is measured again with more `--rounds` before it is believed or reported.
- **Time the finished file**, not only the trial CSS or script that was injected to find the cause: a tidier rewrite of
  the Leads chart fix looked equivalent and gained nothing.
- **Containment moves things**: `contain: paint` makes a section the parent of any absolute or fixed element inside that
  had none. After adding it, shoot the open menu, every dialog and the seams between sections.
- The first run on a new profile hitches while Chrome compiles shaders (up to 133 ms). A visitor's first visit does too,
  and nothing on the page prevents it.

## One page, one shot, PDF

`driver.mjs` has no dependencies and is what the scripts here use: `node .claude/skills/run-promote-site/driver.mjs
out.png [--url articles/x.html] [--eval js] [--print js] [--full] [--width 390 --height 844] [--dpr 1]`. An output name
ending in `.pdf` prints A4.

Consent check:

```bash
node .claude/skills/run-promote-site/driver.mjs out.png \
  --eval "document.getElementById('cookie-accept').click()" \
  --print "JSON.stringify({consent: localStorage.getItem('ga_consent'), bannerHidden: document.getElementById('cookie-bar').hidden, gaLoaded: !!document.querySelector('script[src*=googletagmanager]')})"
# → {"consent":"granted","bannerHidden":true,"gaLoaded":true}
```

It loads the real GA and records a localhost pageview, so do not loop it.

## Share images (og:image)

`node .claude/skills/run-promote-site/og.mjs [slug]` renders `og-template.html` with each article's `<h1>` and `.tag`
into `img/og/<slug>.png`. An article opts in by pointing `og:image`, `twitter:image` and JSON-LD `image` there; one that
shares a real screenshot is skipped. Product names in the template's `KEEP` never split across lines.

The Sales page's film cover is drawn too, `cover-sales.html`; `?m` is the phone version with larger letters:

```bash
D=.claude/skills/run-promote-site
for v in ":1760:" "?m:1080:-m"; do IFS=: read q w n <<< "$v"
  node $D/driver.mjs output/cover.png --url "$D/cover-sales.html$q" --width 1920 --height 1080 --dpr 1
  ffmpeg -v error -y -i output/cover.png -vf scale=$w:-2:flags=lanczos -c:v libwebp -quality 88 img/sales-cover$n.webp; done
```

## Web video (GPU only)

Every encode runs on the GPU (RTX 3080, NVENC), never libx264 or another CPU encoder:

```bash
ffmpeg -y -hwaccel cuda -hwaccel_output_format cuda -i <master>.mp4 \
  -c:v h264_nvenc -preset p7 -tune hq -profile:v high -spatial-aq 1 -temporal-aq 1 \
  -rc vbr -cq 33 -b:v 0 -maxrate 1.4M -bufsize 2.8M \
  -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1 \
  -c:a aac -b:a 128k -movflags +faststart video/<name>.mp4
```

- These are the settings of `video/month.mp4` (15.1 MB, SSIM 0.9918), the size the owner prefers. `localization.mp4`
  has `-cq 32 -maxrate 2M -bufsize 4M` (18.6 MB, 0.9976). `-cq 30 -maxrate 3M` is nearer the master at about 1.7 times
  the size. To shrink a file raise `-cq`; a bitrate target loses to CQ at the same size.
- Keep the master's frame rate. No sound: drop the `-c:a` pair, add `-an`.
- The BT.709 tags must come from `h264_metadata`: with CUDA frames `-color_primaries` never reaches the stream. Check:
  `ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate,color_primaries,color_transfer:stream_tags=encoder -of compact=p=0 video/<name>.mp4`
  gives `h264_nvenc` and `bt709` twice.

## Gotchas

- Opened as `file://` the page falls back to Tahoma (fonts are root-absolute) and the CSP breaks. "The font changed" is
  often this: ask how it was opened before touching CSS.
- `driver.mjs` starts a fresh profile each run, so the cookie bar is always there; `shots.mjs` hides it, and blocks every
  outside request (the DBD badge shows its local fallback).
- **Headless Chrome is wrong about paint timing on desktop.** It often shows no frame until the hero entrance ends
  (LCP ≈ 1.35 s instead of ≈ 0.3 s). Measure in a real window parked off-screen, with the
  launch flags of `smooth.mjs`, and interleave the variants you compare. `--lang=th` keeps Chrome's translate bubble off the owner's screen on a Thai page (it lands at 0,0 even with the
  window parked away; `--disable-features=Translate` does not stop it). Drop it when measuring EN mode.
- A full-page shot taller than 16384px wraps: a stray line near that height is not on the page.
- Under DevTools CPU throttling every film drops 4 to 5 % of its frames, so it says nothing about an encode.
