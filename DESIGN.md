---
name: JWIC Consulting
description: Business Central + Thai Localization landing page — a Microsoft product surface rendered as a Thai consulting practice
colors:
  brand-deep: "#012F2A"
  brand-teal: "#014A41"
  brand-ocean: "#1A5B54"
  brand-jade: "#417771"
  brand-mint: "#739B97"
  brand-mist: "#A6C0BD"
  brand-pale: "#D9E4E3"
  brand-burgundy: "#A63A56"
  brand-burgundy-dark: "#7D2440"
  brand-pink: "#E08CA2"
  brand-pink-soft: "#EFA9BB"
  brand-pink-deep: "#C25470"
  brand-ivory: "#fbf8f1"
  brand-ivory-deep: "#f6f1e5"
  glow-sand: "#EFDFB3"
  glow-mint: "#CDEBE2"
  glow-sea: "#C6E6DD"
  glow-rose: "#F7DAE1"
  orchid-ink: "#74509E"
  hero-canvas: "#EFEFE9"
  ui-page: "#f6f8f7"
  ui-tint: "#E6F2EE"
  ui-ink: "#10241F"
  ui-muted: "#516661"
  ui-line: "#E2E8E6"
  ms-blue: "#0078D4"
  ms-green: "#498205"
  ms-teal: "#008272"
  ms-cyan: "#0078A8"
  ms-gold: "#9A6700"
typography:
  display:
    fontFamily: "Anuphan, Segoe UI, sans-serif"
    fontSize: "clamp(2.2rem, 3.4vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Anuphan, Segoe UI, sans-serif"
    fontSize: "clamp(1.9rem, 2.6vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Anuphan, Segoe UI, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Sarabun, Anuphan, Segoe UI, Leelawadee UI, Tahoma, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  btn: "3px"
  card: "8px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "28px"
  card-pad: "28px"
  grid-gap: "22px"
  section-y: "72px"
  container: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.brand-burgundy}"
    textColor: "#ffffff"
    rounded: "{rounded.btn}"
    padding: "10px 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.brand-burgundy-dark}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ui-ink}"
    rounded: "{rounded.btn}"
    padding: "10px 22px"
    height: "44px"
  card:
    backgroundColor: "#ffffff"
    textColor: "{colors.ui-ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  nav-cta:
    backgroundColor: "{colors.brand-burgundy}"
    textColor: "#ffffff"
    rounded: "{rounded.btn}"
  lang-toggle-on:
    backgroundColor: "{colors.brand-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.btn}"
  kicker:
    textColor: "{colors.ui-muted}"
    typography: "{typography.label}"
---

# Design System: JWIC Consulting

> **Token source of truth: this file.** `.impeccable/design.json` is Impeccable's generated copy for its detector to scan, not the origin. It carries the tokens and the narrative, but not the signature component specs below.
> When the two disagree, whatever actually renders in `index.html` wins — for a given token that is its *last* `:root` declaration. Fix it here first.
> Synced 2026-09-23: `design.json` now carries `--ui-muted: #516661` and `--brand-pink-soft: #EFA9BB` from the WCAG AA sweep, and drops the unused `--ms-navy`. In `index.html` every token lives in one `:root` block at the top of `<style>` (merged from six on 2026-09-23 with identical values).

## Overview

**Creative North Star: "The Fluent Ledger"**

This is a Business Central screen that grew up and became a website. The visitor is an accountant or a finance lead who spends their working day inside Microsoft's ERP, and the page borrows that room's manners on purpose: square corners, hairline separators, a single saturated action color, and headings set at weight 500 rather than the heavy 700 that marketing pages default to. When someone who already runs BC lands here, the surface should feel like the same building — not like a startup selling to them.

The restraint is a credibility argument, not a stylistic preference. The practice sells one thing above all — a Thai localization package that already exists and already works — and the design's job is to make that claim look inspectable rather than promoted. Flat surfaces read as fact. Gradients, glows, and lifted cards read as sales. Everywhere the page has a choice, it takes the version that looks like documentation. The one deliberate exception is the ground itself: a soft Horizon Glow in the lower half of three sections, placed the way Microsoft's own Business Central page places its washes. It lights the page behind white cards, never on a button and never at the top of a section where the reading starts.

Warmth comes from two places only. The ivory paper of the hero (`#EFEFE9`) and the sand end of the Horizon Glow give the page the color of real accounting stock instead of the blue-white of a dashboard. And burgundy — a color no ERP vendor uses — is spent exclusively on the things a visitor is meant to touch. The deep teal family does the institutional work; burgundy does the asking.

**Key Characteristics:**
- Square-cornered and flat: 3px buttons, 8px cards, hairline shadows
- One cool-page ground warmed by a sand-to-sea Horizon Glow, never blue-white dashboard ground
- One action color (burgundy) against one institutional family (deep teal)
- Headings at weight 500, tight tracking (-0.025em) — Fluent, not marketing
- Thai body copy set at 18px in Sarabun 400 for sustained reading, never smaller
- Microsoft's own brand hues appear only where Microsoft's own framework is being cited

## Colors

A deep-teal institutional family carried on warm ivory paper, interrupted by a single burgundy that belongs to actions alone.

### Primary
- **Burgundy Seal** (`#A63A56`): the only color a visitor is invited to press. Every `.cta`, the nav's contact button, the hero's accented phrase, the text-selection highlight, and the focus outline. It appears nowhere decorative.
- **Deep Burgundy** (`#7D2440`): the pressed and hovered state of the above. Never a resting fill.

### Secondary
- **Deep Teal** (`#012F2A`): the institution. The section ground of `#contact`, the language-toggle active state, the hero's quarter-round block, and the darkest stop of every teal gradient. This is the color of the practice itself.
- **Signing Teal** (`#014A41`): one step up from Deep Teal, used for the `#services` heading and for hover states on dark surfaces.
- **Jade** (`#417771`): the mid-tone workhorse — hero proof-list bullets, the fourth Success-by-Design phase.
- **Sage** (`#739B97`) and **Mist** (`#A6C0BD`): the pale end of the teal ramp. Sage closes the progress gradient and fills the fifth phase; Mist carries small labels on dark grounds.

### Tertiary
- **Editorial Pink** (`#E08CA2`) and **Deep Rose** (`#C25470`): burgundy's quieter relatives. The hero tagline, the contact arrow, the `.tip` left rule. They signal "this is an aside" without spending an action color. Neither reaches 4.5:1 on the deep-teal grounds, so on dark they hand off to **Soft Pink** (`#EFA9BB`, 5.38:1 on Signing Teal), which carries the `#about` kicker.
- **Microsoft Stage Hues** (`#0078D4` blue, `#498205` green, `#008272` teal, `#0078A8` cyan, `#9A6700` gold): the five Success by Design phase labels in `#services`, and nothing else. They are a quotation from Microsoft, so they are used at Microsoft's values.

### Neutral
- **Paper Ivory** (`#EFEFE9`): the hero ground.
- **Warm Ivory** (`#fbf8f1` → `#f6f1e5`): small paper surfaces only — the `.tip` callout, the price boxes, the plan assurance note. It is no longer a section ground.
- **Cool Page** (`#f6f8f7`): the ground under most light sections. `#faq` and `#pp36` take white instead, each because the section above it is on Cool Page too and the two would read as one.
- **Teal Tint** (`#E6F2EE`, `--ui-tint`): a flat band under `#reports`, so the white report pages stand out, and under `#erp-series`, which sits between the dark `#about` and the near-white `#articles`. The idea is Microsoft's pale-blue section band (`#e6f2fb` on its Business Central page, measured 28 Nov 2026), retold in our teal. Slate Sage clears 5.35 on it; `#57746F` gets only 4.43, so `#reports .sub` and `.slider-hint` are set in Slate Sage.

### Horizon Glow
- **Sand** (`#EFDFB3`), **Mint** (`#CDEBE2`), **Sea** (`#C6E6DD`), **Rose** (`#F7DAE1`): the only four glow colors, tokens in the single `:root` next to `--glow-fade`. Sand is ivory with more warmth, Mint and Sea are the pale end of the teal family, Rose is Editorial Pink at its palest — Microsoft's yellow-to-cyan wash retold in JWIC's own hues.
- **Shape:** radial washes anchored on the bottom edge. Where the next section is flat and light, `--glow-fade` sits on top and fades the last 96px back to Cool Page so the two never meet at a visible seam; before a dark section it is left off.
- **Where:** `#features` (the showcase) and `#articles` (the resources). That is where Microsoft's Business Central page (th-th, checked September 2026) spends its washes: about five of fourteen sections, on its industry showcase, its proof numbers, its resources, and its final CTA. Every section a visitor reads to decide stays flat, on Microsoft's page and on this one: `#services`, `#billing-flow`, `#vat-service`, `#reports`, `#pricing`, `#faq`.
- **No two alike:** each glow section composes its own arrangement, all in one block in the Fluent layer (search `Horizon glow:`). `#features` runs Sand → Mint → Sea and rises tall behind the feature panel, the way Microsoft's industry showcase does; `#articles` sets Sea left and Rose right, low behind the article group cards and the gap before the dark `#contact`. A new glow section gets a new arrangement, not a copy.
- **Ink Green-Black** (`#10241F`): all headings and body text. Not pure black — a green-cast near-black that sits inside the teal family.
- **Slate Sage** (`#516661`): kickers, hero lead, secondary description text. Darkened from `#5C736E`, which read 4.40:1 on the hero's Paper Ivory — just under the 4.5:1 floor, on the page's opening paragraph. The current value clears every ground it lands on: 5.31 on Paper Ivory, 5.75 on Cool Page, 6.13 on white.
- **Hairline** (`#E2E8E6`) and **Pale Edge** (`#D9E4E3`): the only two border values. Cards, inputs, nav underline, icon frames.

### Named Rules

**The Burgundy Toll Rule.** Burgundy is the price of asking for something. If an element does not want a click, it does not get burgundy — not as a border, not as an icon tint, not as a hover. The nav has exactly one burgundy item; the hero has exactly one; a section has at most one.

**The Contrast Floor Rule.** Every text colour on this page clears WCAG 2.2 AA against the *lightest* ground it can land on — 4.5:1 for body, 3:1 at 24px or 18.66px/700. Where a ground is a gradient, the lightest stop is what counts, which is why the since-removed `.service-highlight` panel lost its pink and sage radial washes: they lifted one corner to ~#4B6D6C and dropped three text colours below the floor. A new colour is not "close enough" at 4.4:1. Compute it before committing it. The Horizon Glow stops were picked against this rule: Slate Sage clears 4.61–4.84 on the strongest stop of each. Lighter greys do not — `.sub` is still `#57746F` (3.81 on Sea), Jade numerals 3.84 — so the glow never climbs to a section's heading block. `#features` and `#articles` can run tall washes because every line below their heading sits in a white card (the phone-only jump chips in `#articles` carry their own white fill); `#web-quote`'s washes stay low because its `.wq-note` sits on the ground (in Slate Sage, which passes).

**The Quotation Rule.** The `--ms-*` hues are Microsoft's, borrowed to label Microsoft's own five-phase framework. They never leak into JWIC's own UI. If a new element needs a color and reaches for `--ms-blue`, it has misunderstood what that token is for. The same logic admits two more borrowed colors, each in one place: LINE Green (`#06C755`) and Cloudflare Orange (`#F38020`) fill the LINE and Cloudflare Worker dots of the three-node pipeline in the web-quote section (off the page, kept in `_plans/shelf/web-quote`) once they light up, the way a logo would. Business Central's dot stays mint. Both clear 3:1 on the Signing Teal panel (4.52 and 3.85).

**The Paper Rule.** Every surface is ivory, cool page, or white. Never a colored tint of the accent, never a blue-grey. The one section ground outside this is the flat Teal Tint band of `#reports`: a pale tint of the institutional teal, not of the accent, and in one section only. The page is printed matter, not a screen. A section ground may also carry the Horizon Glow — the four glow tokens, on the bottom edge, and nothing else: no fifth glow color, no glow on a card, and never burgundy or a Microsoft hue in a wash. Tinted surfaces are allowed only inside the working demos (the Billing Board, its flow diagram, and the VAT Service panel), because those are mocks of an application screen rather than page surfaces (see Billing Board below).

## Typography

**Display Font:** **Anuphan** (Thai, loopless, and its own Latin) — all headings, kickers, buttons, labels and numerals. The logo is outlines, not type (see Logo). Plus Jakarta Sans was retired in October 2026 so the site runs on two faces only: Anuphan's Latin is drawn with its Thai (it descends from IBM Plex Sans), so a mixed heading reads as one face. Anuphan stops at 700; the old 800s were set to 700
**Body Font:** **Sarabun** (Thai, looped, and its own Latin) — all running copy, on the home page and in the body of every article. Replaced Niramit + Plus Jakarta Sans in October 2026; the owner picked it from a reference page set in Sarabun 400
**Fallbacks:** Segoe UI, Leelawadee UI, Tahoma
**Delivery:** self-hosted in `css/fonts/` since September 2026 — the same woff2 files Google Fonts serves, Thai/Latin/Latin-ext subsets only. Anuphan is variable and declared 500–700. Sarabun ships only the weights measured in use: 400 running copy and 600/700 bold; articles declare 400/700 only. The `@font-face` rules open the `<style>` block of `index.html` and the top of `css/article.css`; keep the two in step. The print pages (`poster.html`, `banner.html`) still load Anuphan from Google Fonts; the two flyers share `css/flyer.css`: the same two faces, 11pt body and nothing under 9pt, tables instead of cards, flat Deep Teal header, form images as JPEG in `img/flyer/` (WebP bloats the PDF to 2.6 MB). The og:image template (`.claude/skills/run-promote-site/og-template.html`) loads Anuphan from `css/fonts/`

**Character:** The pairing runs a deliberate Thai contrast that has no Latin equivalent: headings are loopless (Anuphan, ไม่มีหัว) and body is looped (Sarabun, มีหัว). To a Thai reader this separates voice from statement as clearly as a serif/sans pairing does in English. Body copy takes Sarabun for its Latin too, so an English term inside a Thai sentence (Business Central, VAT) matches the Thai around it instead of standing out wider and heavier; headings set their Latin in Anuphan for the same reason. **Two faces only: Anuphan and Sarabun.** Do not add a third web font; a control or label that needs a face takes Anuphan.

### Hierarchy
- **Display** (500, `clamp(2.2rem, 3.4vw, 2.75rem)`, 1.22, -0.025em): the single `h1` in the hero.
- **Headline** (500, `clamp(1.9rem, 2.6vw, 2.5rem)`, 1.2, -0.025em): every section `h2`. Four sections (`#services`, `#features`, `#reports`, `#pricing`) center their heading block at `max-width: 720px`; the rest are left-aligned.
- **Title** (500, 1.08rem, -0.025em): card and feature-panel `h3`.
- **Body** (400, 18px, 1.7, Sarabun): all running copy, Thai and English. Descriptions inside cards drop to 0.95rem and keep weight 400.
- **Label** (600, 12px, 0.08em): `.section-kicker`, in Slate Sage on light grounds, Soft Pink on dark. Only two sections carry one, because it says what their heading does not: `#pricing` (Transparent Pricing) and `#about` (Your implementation partner). See the kicker line under Don't.

### Named Rules

**The Thai Weight Floor Rule.** Thai body text never goes below 18px, and the weight is set per typeface. Niramit at 400 read thin and tiring, so the page ran at 500 while Niramit was the body face. Sarabun runs at 400 by the owner's choice (October 2026), the weight of the reference they picked. A redesign that "cleans up" the type by dropping to 16px, or below 400, has made the page worse for its actual readers.

**The Loop Contrast Rule.** Headings are loopless (Anuphan), body is looped (Sarabun). Never set a Thai heading in Sarabun or Thai body copy in Anuphan — the hierarchy is carried by loop, not by size. Articles follow it too: `article` and the header `.lead` are Sarabun, while `article h2/h3`, table headers, note titles, the CTA buttons and the other-articles list stay in the heading face. Controls and labels count as headings for this rule: buttons, tabs, chips and badges, article-list titles, tip titles, names and roles, contact details, menu links and price units. On the home page these never set a font of their own, so one rule right after the `h1–h6` rule pins them to the heading face — add a new control or label there rather than letting it inherit Sarabun. The documents drawn inside the demos (billing note, customer card) and the slider captions stay in Sarabun: they are Thai document text and prose.

**The No-Break Rule.** Thai has no inter-word spaces, so browsers break compound words mid-term (`ครบ|วงจร`). Wrap any term that must not split in `.nb`.

## Layout

A single 1180px container (`.wrap`) with 28px gutters, holding a 13-section vertical scroll under a sticky nav. Sections are 72px tall in padding. Anchored jumps land the section's top edge exactly under the 69px bar: `html { scroll-padding-top: 69px }`, `section { scroll-margin-top: 0 }`, and on both pages the link handler measures the real `.topnav` height at the press instead of assuming one, because the folded menu is still open then and about to give its height back. It also holds `overflow-anchor` off for 300ms, or the browser makes up for the closing menu and a short jump stops early. Links from the articles (`/#pricing`, `/#contact`) land in the same place as a nav click. The jump itself is the browser's own smooth scroll, never a `requestAnimationFrame` loop, which drops frames whenever other script runs. One longer than two screens first cuts to one screen before the target and glides the rest, so no glide covers more than two screens. Reduced motion jumps at once. If the page has not moved 700ms after the press (Chrome dropped the glide once in about 200 presses on a loaded PC), it goes straight to the section. The homepage scrolls by script (`scrollPageTo`); the Dynamics 365 Sales page only prepares the ground and lets the link itself scroll, so focus and history stay the browser's. At 4× CPU on a 390px phone the longest gap between frames went from 25-72 ms to 5-8 ms (28 Dec 2026).

**Section order (16 Dec 2026, `#erp-series` added 1 Jan 2027) puts the demos before the price and the contact block last:** hero → `#services` → `#features` → `#reports` → `#pp36` → `#billing-flow` → `#vat-service` → `#bot-rate` → `#pricing` → `#faq` → `#about` → `#erp-series` → `#articles` → `#contact`. The four after `#reports` are the feature demos; their headings carry no number. A phone reaches the demos at ~4,600px and the prices at ~9,700px (the owner moved `#pricing` below the demos on 13 Dec 2026). `#contact` sits just above the footer, the way most company sites close (28 Nov 2026). It is ~17,600px down on a phone, but nobody has to scroll there: the nav's contact button, the hero's primary button, every `ปรึกษาฟังก์ชันนี้` link and each price card's CTA jump to it.

Content grids are `repeat(auto-fit, minmax(260px, 1fr))` at 22px gaps — the column count is a consequence of width, not a fixed number. `#articles` (October 2026) is grouped by reader instead: one white card per group (`#articles-erp`, `#articles-tax`, `#articles-cost`, `#articles-sales`), each article a row with an 84px square picture on the left (3px corners, `--line` hairline) and its title at 17px on the right, no summary or date (27 Dec 2026, owner's call; Blogger is the reference). The picture is `img/thumbs/article-<slug>.webp`, 252×252: a real screen or form of ours where one thing in it still reads at 84px, otherwise a Pexels photo of the subject, never Thai money (it carries the royal portrait). The four in `#articles-sales` are square soco-st scenes instead, cut from the covers on the Sales page so that one or two people fill the square. Where the list is 268px wide or less, a container query takes the picture to 64px. From 981px the four groups sit two by two (28 Dec 2026: four columns left a title too narrow to read), `#articles-sales` under a navy `--topic` because it belongs to the Dynamics 365 Sales page; below 981px they stack under a row of jump chips, and each group id doubles as a link to send in LINE. A group shows at most `data-cap` (4) rows and the script folds the rest behind a "ดูอีก N บทความ" button — without JS every row shows. Adding an article is one `<li>` and one picture; `page-checks` fails if a file in `articles/` has no row. The hero is the one bespoke grid: `1.15fr .85fr` at 56px, collapsing to a single column at 900px.

The light page sits mostly on one Cool Page ground, and two Horizon Glows — `#features`, `#articles` — are the rhythm device, spaced through the page the way Microsoft spaces its washes, with the Teal Tint bands of `#reports` and, far below it, `#erp-series` as flat accents. They replaced alternating ivory/cool stripes, whose seams every screen-height made the page busy. Two sections break out entirely — `#about` and `#contact` run on dark teal gradients, and the order keeps them apart: `#faq` is the light, flat pause before `#about`, and `#erp-series` with the glowing `#articles` sit between `#about` and `#contact`, which runs straight into the dark footer.

**Breakpoints** cluster at 900px (the main two-column → one-column collapse), 760px (nav becomes a toggle menu), and 720/600/560/520px for progressive tightening. 1080/1100px handle wide-layout adjustments.

**The Right-Edge Bleed Rule.** The hero's color blocks are positioned with `right: calc(50% - 50vw)` so they run past the container to the viewport edge. Below 900px the column version is hidden, because a single column would put it under the headline, and the same four blocks plus the quarter-round move under the hero clip instead: pseudo-elements of `.hero-doc`, which is centred, so `calc(50% - 50vw)` still reaches both viewport edges and the band can never climb behind the text. There the band runs from 45% down the clip to 32px below its frame, and 40px of Paper Ivory separate it from the badge. The pink block ends exactly where sage ends (34% → 46%) in both versions; it used to overshoot sage by 1.2%, a 7px step on desktop.

**The Claim-and-Proof Rule.** Where a section pairs a set of claims with screenshots (`#business-central`, the block inside `#services`, headed by an `h3`), it uses the pill-tab, accordion and image pattern of Microsoft's own Business Central page (th-th, checked Nov 2026). A row of pill tabs splits the claims by area of work. Each tab holds an accordion list in the left column, exactly one item open, and the open item's screenshot sits in a white 8px card on the right. The claim text lives inside the accordion, not as a caption under the image — the image carries no caption. Above 900px the two columns sit side by side (`.bc-claims` 5fr, `.bc-shot` 7fr), and the card's height follows the open screenshot because the closed ones are positioned absolutely. At 900px and below the card is hidden and each item shows its own copy of the screenshot (`.bc-m`) under its text, so the proof always sits beside its claim. The accordion stays a full-width vertical list. Only the pill row may scroll sideways, and when it does, the edge where tabs are hidden fades out (with round arrow buttons above 900px), so no tab is off-screen without a sign that it exists. Every claim and screenshot here is standard Business Central: Microsoft's CRONUS demo company, captured with Playwright on bcdev6 (the JHCore menu items and any notice naming a user are removed before the shot), plus the Power BI, Power Automate and Excel shots. No screenshot repeats one used elsewhere on the page; what Thai Localization adds lives in `#features`. The line under the tabs says what standard Business Central lacks and links down to `#features`.

## Elevation & Depth

**Hybrid, weighted heavily toward flat.** The default is a Fluent-style hairline: `0 0 2px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.14)` on every card, figure, feature panel, and price card. It reads as a printed edge, not a lifted object. Depth in the body of the page comes from ground color changes and hairline borders, not from shadow.

The soft, wide, low-opacity shadow is reserved for the hero clip's glass frame, the one object that floats over the hero's color blocks. Outside the hero, soft shadows are legacy and should be replaced with the hairline.

### Shadow Vocabulary
- **Hairline** (`0 0 2px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.14)`): the default for every surface below the hero.
- **Hover Hairline** (`0 0 2px rgba(0,0,0,.12), 0 4px 8px rgba(0,0,0,.14)`, `--ui-shadow-hover`): the hover state of `.card`, the Hairline with a deeper second layer, as Microsoft's cards go from 2/4px to 4/8px on hover without moving.
- **Glass Lift** (`0 30px 60px -34px rgba(1,47,42,.6)`): `.hero-film`, the glass frame around the hero clip's poster. (Document Lift and Screen Float left with the Screen to Seal scene in October 2026.)
- **Focus Ring** (`outline: 2px solid #A63A56; outline-offset: 2px` on `.cta`; `3px rgba(124,203,196,.72)` elsewhere): never a shadow, always an outline.

### Named Rules

**The Hero-Only Lift Rule.** Soft wide shadows exist to say "this object floats above the page." They belong to the hero clip. A new card, panel, or price block gets the hairline. If a new element wants a big shadow, the honest question is whether it wants to be in the hero.

**The No Hover Lift Rule.** `.cta` explicitly kills `transform` and `box-shadow` on hover and changes background only, in 125ms. Buttons do not rise. `.pricing-cta`, `.snav` and the `#services` phase cards have been brought in line, and `.card` followed on 28 Nov 2026: it no longer lifts 5px but deepens to the Hover Hairline.

## Shapes

Sharp by default. Buttons are 3px — barely rounded, deliberately close to square, matching Fluent's button geometry. Cards and panels are 8px. These two values are the system, and the reclaim block at the end of the `--ui-*` layer now maps the whole legacy tail (6, 9, 10, 11, 12, 14, 16, 17, 18, 20, 22, 24, 28px) onto them. What is left off-system is deliberate and decorative: the two inline SVG frames. (The 4px `.doc-line` bars of the old hero document mock went with it in September 2026. The hero clip frame's 26/14/16px corners are the one other deliberate exception; see Hero Clip.)

Full rounds survive in two justified places: `50%` for avatars, social buttons, and icon dots, and `999px` for badges and pills.

The hero contributes the system's one piece of geometry: a `200px` bottom-left radius on a deep-teal block that bleeds off the right edge, plus four hard-edged color rectangles butted against each other with no gaps. Nothing floats alone — every block touches either another block or the frame.

**The Two Radii Rule.** New components use `var(--ui-radius-btn)` (3px) or `var(--ui-radius-card)` (8px). Do not introduce a third value. A literal `border-radius: 14px` in new code is a bug, not a choice.

## Components

### Buttons
- **Shape:** near-square (`3px`), minimum 44px tall, `10px 22px` padding
- **Primary:** flat Burgundy Seal fill, white text, weight 500, no gradient, no shadow
- **Hover:** background only → Deep Burgundy, 125ms ease. No transform, no shadow
- **Focus:** 2px burgundy outline at 2px offset
- **Secondary / Ghost:** transparent fill, 1px Ink Green-Black border, ink text; hover fills `rgba(1,47,42,.06)`
- **Ghost on `#contact`:** the deep-teal ground needs light ink: `#f0f8f7` text and icon, a `rgba(255,255,255,.55)` border and a faint `rgba(255,255,255,.05)` fill, the same translucency as the contact card around it. Hover fills `rgba(53,175,158,.16)`. Above it sits the LINE QR code, a white 8px tile with no padding (the file carries its own four-module quiet zone), hidden at 640px and below, where a phone cannot scan its own screen
- **Character:** tactile and confident. The button is a solid object that changes color when pressed, not a surface that floats

### Cards / Containers
- **Corner:** 8px
- **Background:** white on both ivory and cool-page grounds
- **Border:** 1px Pale Edge
- **Shadow:** Hairline
- **Padding:** 28px
- **Hover:** no lift; the shadow deepens to the Hover Hairline, the border warms, and a 3px accent bar fades in along the top edge (`.card::before`). Today the only `.card`s are the three `#articles` groups, whose topic bar stays on

### Logo

**The One Logo Rule.** The site has one main logo: the full name on one line, JWIC CONSULTING, from the official set `07-full-name` (horizontal). A first-time visitor cannot tell from "JWIC" alone what the company is. The other two files step in only where the main one does not fit. Chosen 16 December 2026.

| Where | File in `img/brand/` |
|---|---|
| Light ground: home page bar | `jwic-full-horizontal-color-small.svg`, the small-size cut (below) |
| Dark ground: bar of the articles and the four app pages, footer of the home page (the same drawing, inline) | `jwic-full-horizontal-reverse-small.svg`, the small-size cut |
| No room for the full name at its smallest size: home page bar below 340px | `jwic-primary-color.svg`, icon and JWIC |
| Square slots: favicon, touch icon, profile pictures | `favicon.svg` (drawn for a 16px tab: bigger mark, wider gap, heavier staple) with the same icon in `/favicon.ico`, `apple-touch-icon.png`, `jwic-icon.png` |

- **Size:** the JWIC letters stand at least 20px high, which makes the image 31px. Every bar shows it at 42px and at 31px from 600px down (the home page bar goes through 36px from 700px down); the footer at 42px. At 42px the small cut's JWIC letters start and end on whole pixels, so another desktop height blurs their edges on a 100% screen. CONSULTING is about 7px high at 31px, so there is nothing left to shrink: swap to the short logo instead
- **The small-size cut** (17 December 2026): the official drawing with the pale stripe moved 2 units down and right, and CONSULTING thickened by a 2.4-unit stroke (1.6 in white on a dark ground, where letters look bolder by themselves). At 36px the official gap under the triangle was 0.6px and CONSULTING's strokes 1.7px, so both blurred. Use it under about 60px high; larger and in print, use the official file
- **The files are outlines,** taken unchanged from the official set, the small-size cut aside. Their greens (`#1C4A3C`, `#4BA389`, `#B9E0D1`) belong to the logo and are not page tokens
- **Not on the site:** the compact, stacked, monogram (JW) and document versions, and the icon with the name typed beside it, which the articles carried until December 2026

### Navigation
- **Style:** sticky, `rgba(255,255,255,.94)` with a 1px Hairline bottom border. Ink links, 0.9rem, weight 500, in the display family
- **Hover:** ink → Deep Teal with a `rgba(1,47,42,.06)` wash
- **Active:** a pink→burgundy gradient underline via `::after`
- **Links follow the page order:** บริการ, ฟังก์ชัน, นำเสนอ (`#pp36`, the first demo; the scrollspy keeps it lit over `#billing-flow` too), แพ็กเกจ, FAQ, เกี่ยวกับเรา, บทความ, then the contact button. The Thai copy uses the Thai word นำเสนอ, not the loanword เดโม; English keeps Demos. There is no Home link; the logo goes to the top. Links carry 7px side padding. The DBD badge is the only item in the bar that can shrink, so any width the links need comes out of the badge. With the full-name logo it still shows at its full 97px, with about 47px free at 1101px, the tightest width: measure there before adding a link or lengthening a label. Between 1101 and 1179px the links drop to 6px and the bar's gaps to 10px
- **Products menu (`.np`, 27 Dec 2026):** the first item after the DBD badge, a button ระบบ that opens a 300px white list with Business Central and Dynamics 365 Sales, one muted line under each; `aria-current="page"` tints the product being viewed (`--np-on`). It closes on Esc (focus returns to the button), a click outside or focus leaving it. From 640px down the button is gone and the same two links (`.np-fold`) head the folded list. The LinkedIn icon leaves the bar between 1101 and 1179px to make room. The same markup sits in `dynamics-365-sales/index.html`: change both
- **Floating sheet (≥1280px):** over the first 600px of scroll the white sheet pulls in from the viewport edges to the `.wrap` content plus about 16px a side, 5px from the top and 4px from the bottom, with 8px corners, a solid white fill and the Hairline shadow: the idea of Microsoft's detached section bar (28 Nov 2026). The sheet is `.topnav::before` driven by `animation-timeline: scroll(root)` (`navFloat`); `.topnav` itself keeps its full-width 69px box, because `scroll-padding-top` and the click handler that measures the bar both depend on it. Below 1280px (the links are already tight from 1101 to 1179px), under reduced motion, and in a browser without scroll-driven animations, the bar stays full width as described above
- **The last link is the contact CTA:** burgundy fill, white text, 3px radius — the only colored item in the bar
- **Language toggle:** two small outlined buttons; the active one fills Deep Teal
- **Folded (≤1100px):** collapses to a bordered hamburger; the link list animates open via `max-height` + opacity in 220ms. The first row is 52px high and everything in it is centred, so the bar is 69px at every width and the row does not move when the menu opens. The open `max-height` is the list's own height: the script writes its `scrollHeight` to `--h` at each opening (640px is only the fallback), capped at `100vh - 80px`, past which the list scrolls. A new link needs no new number. Never set a fixed one: a target taller than the list makes the motion stop dead partway. The hamburger (34px) and the DBD badge (76px wide, 54px from 600px down) each get a transparent `::after` that grows the tap area to 44px. On phones TH/EN move into the list, 44×44 each. Below 340px the full-name logo, badge and hamburger do not fit in a 280px row, so `<picture>` swaps in the short logo and the gaps drop to 8px

### Price Cards (signature)

Three `.plan-card` surfaces in `#pricing`, identical by design: white ground, 1px Pale Edge, 8px, Hairline. A flat Deep Teal banner runs across the top of each — the banner is a label, not a control, so it never takes burgundy; the only burgundy in the section is the one `.pricing-cta` per card. The discounted plan is marked by a Deep Teal border on the card, nothing louder. What the price leaves out is said once, in `.pricing-excludes` under the cards, which the burgundy * beside each price points to; the same line inside each price box was taken out as a repeat (owner, 28 Dec 2026). Never add VAT to that note (PRODUCT.md).

Above 1081px the three cards are direct children of one grid (`.plan-group` and `.plan-group-cards` go `display: contents`) and each card subgrids the parent's seven rows — banner, name, description, price, note, CTA, details. Rows therefore align from real content. **Do not reintroduce `min-height` to line the cards up**: six hand-measured values used to do this job and had to be re-measured every time the copy or the font changed.

### Billing Board (bento)

The working demo in `#billing-flow` is laid out as bento tiles on the `--bg-soft` ground, 12px apart, 8px corners, and no two tiles share a color. The calendar tile sits on the diagram's aqua (`--bfj-lane-a`), with its color legend inside the tile's foot, so the white day cells stand out. The customer's billing rule sits on sand (`--bfj-sand`). The billing note sits on lavender (`#F3F0FC`, border `#DCD5F3`) and stretches to line up with the calendar's bottom edge. The board has no title bar: its one top row holds the how-to line (which also reports the result of a move) with the Reset button at its right end. The three totals under the board are stat tiles in the shape of Microsoft's ROI cards: white at the top where the number sits, with a glow rising from the bottom edge in Sand, Sea, and a pale BC blue. The calendar's state colors (burgundy for late, blue for due today, jade for next cycle) never become a tile ground, so a state keeps a single meaning. Every label clears 4.5:1 on its tile's strongest stop (4.61–5.61). Below 760px the amount tile takes a full row and the other two share the row beneath it.

On a phone the calendar shows only the days that hold a group, opens to all 30 while one is being moved, and closes again. The thing that was tapped stays under the finger through both (`hold()`), and from the first tap the top row sticks under the bar, so the result of a move is always on screen.

**The purple family.** Output that the system produces reads purple, in two shades. The billing note is bluish lavender (`#F3F0FC`). The VAT Service panel "ที่ VAT Service เติมให้" is pinkish orchid (`#F6EEF8`, with a 3px `#8E6DB5` bar that clears 3.70). The billing flow diagram uses the orchid shade for the customer lane and every loop-back path (`--bfj-lane-c`, `--bfj-orchid`, `--bfj-orchid-ink: #74509E`). That ink clears 6.21 on white, 5.54 on the aqua lane, and 5.47 on the orchid lane. Rose and red no longer appear in the diagram. Burgundy stays for things that ask for a click and for the calendar's "late" state.

### Footer

Deep Teal ground (`#01211D`), Mist and `#CBDCD8` text, one hairline rule.

**Above the rule, four columns:** brand (the reverse logo at 42px, the tagline, then the address on two lines), menu, JWIC Thai Localization, contact. They spread across the width with `space-between` and a 48px minimum gap, their tops level with the top of the logo. The seven menu links run in two sub-columns, 4 and 3, so all three link columns are four rows tall. The app column links the four English pages the Marketplace listing points to (help, support, privacy, licence agreement); "(ภาษาอังกฤษ)" in its heading is set in plain case without tracking. From 1080px down the logo takes its own row above the three link columns. Below 760px the menu is one column on the left and the app and contact columns stack on the right; `.footer-reach` carries a 12px top margin so its links land on the menu's rows.

The grid rules are written as `footer .wrap > .footer-main` and `footer .wrap > .footer-bottom`: an older `footer .wrap > div` rule (specificity 0,1,2) sets a 12px gap and baseline alignment, and any weaker selector loses to it.

**Below the rule:** the commercial registration number, the Microsoft partner line and the Microsoft trademark notice, one fact per line, Mint at .8rem, with the Cookie settings button at the right (below them on phones). The address breaks with a `<br>` after แขวงบางนา ("Road," in English) so the district name never splits. No middle dot joins two facts on one line, and there is no copyright line.

Column headings are `<p class="footer-head">` styled as Labels (13px) rather than real headings, so the footer adds nothing to the document outline; the menu is a `<nav>` with its own `aria-label`. Link labels reuse the strings of the top nav and `#contact`. `I18N` pairs: the menu links, the two Thai column headings, `.footer-en`, the four app links, `.footer-legal` (the address, `<br>` included) and `.footer-reg`.

The ghost **Cookie settings** button (`#cookie-manage`) reopens the consent bar and focuses Accept. It is the only route back to the choice once it has been made. Withdrawing consent after it was granted reloads the page — GA's script stays resident otherwise, and a consent control that leaves the tracker running is worse than not offering one.

### Consent Bar
One sentence and two buttons on one row: "เราขอใช้คุกกี้วิเคราะห์ (Google Analytics) เพื่อปรับปรุงเว็บไซต์ ปฏิเสธได้โดยไม่กระทบการใช้งาน" · Accept (Deep Teal fill) · Reject (ghost). 74px tall on a 390px phone in both languages (it was 196px with a title and a second sentence). It used to keep both hero buttons above the fold on first load; since the hero clip moved above the headline on phones (October 2026) the buttons sit just below it, so keep the bar this short rather than let it cover more of the hero. Pinned 24px from the bottom-right at 760px wide max on desktop; 8px from the edges below 760px.

### Demo Toggle (≤760px)
The three demo sections (`#pp36`, `#billing-flow`, `#vat-service`) keep their heading and intro on phones, but the demo itself sits behind a full-width ghost button, **ดูการนำเสนอ** / **ซ่อนการนำเสนอ**, with a chevron that flips like the Claim Accordion's. The toggles are `hidden` in the markup and only revealed by script below 760px, so without JavaScript, and on every wider screen, the demos show in full exactly as before. Each demo's footnote lives inside the collapsible part, because it describes buttons you cannot see while the demo is closed. Closing a demo scrolls its section back to the top. `#bot-rate` has no demo and no toggle: the owner wanted a plain card, three steps on the left and the rates the Job Queue brings in on the right. The rates are sample data and the caption says so: no date on the card and no claim that they are the latest, because a dated rate looks old within a week (owner, 27 Dec 2026).

### Print
Printing is for handing the offer to someone else, so `@media print` keeps the hero headline, the five phases and the Business Central overview text, every feature panel (the tabs are unfolded into a two-column list without the photos), the three price cards side by side on their own page with their details opened and the exclusion note, then the contact block and the footer's legal line: four A4 pages. Everything interactive or decorative is dropped — nav links, floating buttons, consent bar, demos, the report carousel, FAQ, `#about`, `#articles`. Dark grounds are re-inked dark-on-white, the Deep Teal plan banners keep their fill (`print-color-adjust: exact`), and `#pricing` lets Thai wrap normally, because the screen's nowrap-plus-`<wbr>` mechanism is tuned to screen widths.

### Feature Tabs (signature)
Six tabs (`#feature-tab-vat` … `#feature-tab-api`) switching six panels in `#features`. Panel copy enters with `panelCopyIn` — 550ms on `cubic-bezier(.2,.75,.2,1)`, 80ms delay. This is the page's main interactive proof surface: it is where the localization package stops being a list and starts being a thing. The Deep Teal ground of the selected tab is its `::before`, and `slideTab()` slides it from the old tab to the new one in 420ms; the pills of `#business-central` do the same.

### Claim Accordion (signature)
Ten rows across four pill tabs in `#business-central`, one open per tab, each swapping the screenshot in the card beside it. A row's heading is a `<button class="bc-head">` holding a `<span>`, not an `h3`: headings are not allowed inside buttons and screen readers flatten a button's children anyway. A row is not a card: no border, no radius, no fill — a 1px `#E2E8E6` rule along the bottom and a chevron built from two `currentColor` borders rotated 45°, flipping to −135° when open. The open row is marked by a 3px Burgundy Seal bar down its left edge, which grows from the top (`scaleY` 0 to 1, 340ms on the system curve) rather than fading in; the `#faq` pink bar does the same. Its body opens by animating `grid-template-rows` from 0fr to 1fr. Hover is a `rgba(1,47,42,.035)` wash and nothing else — the rows never lift. The pills are 999px capsules on `--ui-line`; the selected pill is Deep Teal with white text, never Burgundy, because the Seal bar already marks the open row. The tabs follow the ARIA tab pattern (arrow keys, Home and End), and the accordion buttons carry `aria-expanded`.

### Hero Clip: The Whole Month (signature)
The film ครบทั้งเดือน ในระบบเดียว (1:33, with music), shown the way Microsoft's own Business Central product page shows its video: the reference the owner picked in October 2026. The right column holds `.hero-film`, the film's opening frame (`video/month.webp`, 16:9) inside a frosted glass frame (40% white fill, 70% white hairline, 10px backdrop blur, 14px padding, 8px on phones) with one Deep Teal play square in the centre that turns burgundy on hover. Nothing autoplays and there is no label; the ▶ is the whole invitation. Pressing it opens `dialog#film` and starts the film with sound straight away. The press is the request, so this is not autoplay. ×, Esc or a press on the backdrop closes it and pauses the film. Without JavaScript (or without `<dialog>`) the frame is a plain link to `video/month.mp4`.

The film walks one month of Thai bookkeeping in Business Central on fictional December 2569 data: purchase order, payment with 50 ทวิ, tax invoice, billing note, receipt, then the period close with the ภ.ง.ด.53 file, the VAT reports and ภ.พ.30, followed by a wall of further features. Its Remotion source lives in the private repo `D:/JHStudio` and is never committed here: it holds the licensed music track and raw BC captures (the same rule as `img/originals/`), and `_video/DESIGN-SPEC.md` there records every decision. The web file (`video/month.mp4`, 15.0 MB, 1080p60) is the GPU recipe in `.claude/skills/run-promote-site/SKILL.md` (Web video, with the size caps the owner keeps) applied to `D:/JHStudio/out/appsource-2026-12-19/master-month.mp4`, the cut of 19 Dec 2026 made for the AppSource listing and put on the site the same day: no Dynamics 365 name in the opening or the BC top bar, tax IDs that fail the check digit, no middle dot on screen (`_video/CHECKPOINT.md`, AppSource cut). The older `D:/JHStudio/out/jwic-month-60.mp4` still carries the Dynamics 365 pill and the old IDs: never encode the site file from it. The poster `video/month.webp` and its two small cuts are frame 357 (5.95 s) of that master.

The frame's corners (26px outside, 14px on the poster, 16px on the play square) are the one exception to the 3px/8px corner system, because they copy the reference the owner chose. On wide screens (≥1101px) the hero splits into two equal columns so the landscape frame is wide enough (about 534px at 1440); narrower two-column widths keep the 1.08fr/.92fr split. At 900px and below the clip comes first, above the badge and headline, the way Microsoft's page stacks its video on a phone (owner's call, October 2026). Only `order: -1` moves it; the markup still puts the headline first, so screen readers and Tab reach the h1 and both buttons before the clip. The header's top padding drops to 32px (24px at 560px and below) so the frame sits close under the nav. The price of this order is the fold: on a 390×844 phone the primary button starts at about 790px, under the consent bar until it is answered.

The poster is the largest thing on a phone's first screen (its LCP), so it comes early and small. `srcset` offers `video/month-640.webp` (18 KB), `video/month-1080.webp` (35 KB) and the 1920px `video/month.webp` (75 KB), and `sizes` follows the frame's real width (`calc(100vw - 72px)` to 600px, 530px to 900px, `41vw` to 1100px, 504px above): every phone up to 430px at 3× takes the 1080px file, a 2× phone or a 1× desktop the 640px one. Chrome takes the smallest file that is at least as sharp as the screen, with no rounding: a 960px middle file missed a 393px iPhone (2.99× against 3×) and sent it the 1920px one. A `<link rel="preload" as="image">` with the same `imagesrcset`/`imagesizes` sits at the top of `<head>`, because the `<img>` comes after about 250 KB of inline `<style>` and the browser would find it late; keep the two lists identical or the poster downloads twice. The dialog's `<video>` has no `poster`, for the Tip Film's reason: the script lends it the frame's `currentSrc` when the film opens. When the opening frame changes, cut the two small files from the new `video/month.webp` (`ffmpeg -i video/month.webp -vf scale=640:-2:flags=lanczos -c:v libwebp -quality 82 video/month-640.webp`, and the same at 1080).

The column used to hold Screen to Seal, a BC screen over the Thai tax invoice it prints, built in HTML and CSS. It was retired for the film in October 2026; its markup and CSS are in the commit before the swap (`f27c0cf`).

### Tip Film: Localization คืออะไร
The narrated explainer "Localization คืออะไร" (2:24, voice and music; Remotion source in `D:/JHStudio/src/loc/`, spec `D:/JHStudio/LOC-DESIGN-SPEC.md`; the owner cut its "ลองนึกภาพตาม" passage on 21 Oct 2026) sits in the `#features` definition box "💡 Localization คืออะไร?", the place the owner chose on 21 Oct 2026. The box takes the `.tip.has-clip` layout of the other definition boxes (definition on the left, 420px film on the right; stacked at 900px and below), but the film is not a looping `.clip`: a film people need to hear works like the hero clip. `.tip-film` is a poster (`video/localization.webp`) with the hero's Deep Teal play square in its centre, and pressing it opens `dialog#film-loc` and plays with sound. One script drives both films: every `a[data-film]` opens the dialog its value names, and the `clip_play` event carries that dialog's id (`film` for the hero, as before). The frame is the hairline and 8px corner of `.clip`, not the hero's glass frame and Glass Lift: those stay hero-only. It is hidden in print, and the box falls back to the plain flex `.tip`.

The web file is `D:/JHStudio/out/appsource-2026-12-19/master-localization.mp4` (the AppSource cut of 19 Dec 2026, as for the hero film; never the older `jwic-localization.mp4`) put through the GPU recipe in `.claude/skills/run-promote-site/SKILL.md` (Web video) with the size caps listed there: 2:24, 18.6 MB, 1080p60 with every frame of the master (60 fps is the owner's call, 21 Oct 2026), BT.709 tags. The poster is the master's frame at 12.2 s, the end of the opening question, scaled to 1280×720 (15 KB). When the film changes, encode it again the same way and update the length in the two `aria-label`s (Thai in the markup, English in `I18N_ATTR`) and in its `VideoObject`, then time the captions again (`_video/youtube/sub-intro.py`, then `web-vtt.py`).

Thai captions (`video/localization.th.vtt`) are off until the viewer turns them on: the film already draws short captions of its own near the bottom edge. A cue that runs while one of those is on screen sits above it (`line:72%`, `78%` for one row).

The dialog's `<video>` has no `poster` attribute. A video's poster loads with the page even while its dialog is closed, and that would defeat the `loading="lazy"` on the poster image, so the script copies the poster image onto the video when the film opens. Measured on 21 Oct 2026 in a real Chrome window, against the page before the box and with the loop-clip posters lazy as well:
- **Phone** (390px, Slow 4G, 4× CPU): 37 files load with the page instead of 41 (161 KB less). FCP (0.6 s), LCP (2.9 s, still the hero poster) and CLS stay the same.
- **Desktop** (1400px): 38 files (2.4 MB) load instead of 47 (3.0 MB), because the taller box also moves the six feature photos out of Chrome's lazy-loading distance. FCP and LCP stay at 0.3 s.
- **Loading the film:** nothing of it loads until the box nears the viewport.
- **Playing:** after a press it starts in 1.6 s on Slow 4G and 0.4 s on 10 Mbps, then plays through without a stall or a dropped frame. Jumping to 1:40, into the densest stretch, on Slow 4G resumes in 1.0 s and plays on without a stall.
- **Against the hero film:** the start is a little slower, because its `moov` index is 245 KB to month's 140 KB (a longer film).

Measure paint timing and smoothness in a real window, not headless (the skill's Gotchas say why).

### ERP Series: a comic of four (`#erp-series`, 1 Jan 2027)

The same strip as the CRM Series of the Dynamics 365 Sales page (its rules are there), four panels in a row under one heading, on the Teal Tint; up to 1000px they swipe sideways. An episode opens on the day its film goes public; until then its panel is empty and none of its files is in the repo. Thai in both languages, as `#articles`. The films carry the film dialog of the hero (`a[data-film]`), the wide cover comes from `data-poster`.

### Success by Design Stepper (signature)
**Removed from `#services` on 1 Oct 2026** (commit `3bddfce`), and its CSS (`.step`, `.steps-progress`, `.step-icon`, `stepPulse`, print rules included) was deleted on 6 Oct 2026. To bring it back, take the markup from `3bddfce^` and the CSS from `e3d3da7`. `--ms-green`, `--ms-teal`, `--ms-cyan` and `--ms-gold` stay in `:root` but nothing uses them now; `--ms-blue` still feeds the calendar's `--cal-blue`. The description below is kept for if it returns.

Five `.step` items in `#services`, each carrying a `--phase` token from the teal ramp and a `--stage-text` token from the Microsoft hues. A `.steps-progress` bar fills across them in flat Jade on a Pale Edge track; the current step pulses on a 1.8s `stepPulse`. The English stage name is set as a Label (12px/600/0.08em) in its Microsoft hue and the Thai line under it is the Title — the Thai reader's sentence carries the hierarchy, not the borrowed English word.

### Motion
One easing curve carries the system: `cubic-bezier(.2,.75,.2,1)`, used for every entrance and reveal, the scroll `.reveal` included (opacity alongside it stays plain `ease`). State changes are faster and linear-ish (125–250ms `ease`). Every animation has a `prefers-reduced-motion: reduce` rule that disables it, placed after the rule it overrides so it wins the cascade — this coverage is a system commitment, not an optional extra. No CSS animation loops any more: the last one, the stepper's `stepPulse`, left with the stepper. What still repeats is driven by script. The `#reports` slider checks `prefers-reduced-motion` itself and starts paused, as it already does on phones. The looping clips are the one deliberate exception (owner's call, October 2026): they autoplay whenever at least half of the clip is in view, whatever the motion or Save-Data setting, and pause when scrolled away; only the ❚❚ button or a browser that blocks autoplay (iPhone Low Power Mode) leaves them on the poster with a ▶ button. Their posters sit in `data-poster`, and the script sets them when a clip comes within 2500px of the viewport (Chrome's lazy-loading distance on slow connections). A `poster` attribute loads with the page however far down the clip is: on 21 Oct 2026 that was 162 KB for the four clips on a phone. On a throttled phone (Slow 4G) at reading pace the poster is ready about 1 s before its clip scrolls in; at 1250px it was only 0.1–0.4 s. The hero clip is the exception the other way: it never plays until its ▶ is pressed (owner's call, October 2026), and the Localization film in `#features` (Tip Film) works the same way. (The hero's float loops — `docCardFloat`, `docMiniFloat`, `stampPop` — were retired with the old document scene in September 2026.)

Festival pieces (`.season`, owner's call, 1 Jan 2027): on ten festivals the hero carries one small folded-paper piece at the clip frame and nothing else. They began as full-hero scenes (25 Dec 2026); the owner found the New Year one (bunting, party poppers, curled streamers, a clock) frightening and had all of them made minimal. New Year (31 December to 4 January) is four number tiles, the last one gold, and its last digit rolls over; Chinese New Year a red paper lantern that stretches open and swings; Valentine a heart that opens on its fold; Easter an egg that rolls in before four blades of grass come up; Songkran a silver water bowl whose flowers bob; Mother's Day a jasmine flower that opens petal by petal; Mid-Autumn a pale moon that rises behind the frame over one mooncake; Halloween a smiling pumpkin that rocks; Loy Krathong a krathong that drifts in on a short ripple. Each is one file, `season/<id>.html`, with its own CSS, fetched only on that festival's dates so other days pay nothing. Christmas (24 to 30 December) is the exception: its figure and its snow are in the page itself, and it is the only one with anything falling.
- It plays once per page load, only while the hero is on screen, is over within 5 seconds (WCAG 2.2.2) and rests as a still, which is also what reduced motion shows. The rest state is what stays for the whole visit, so it has to look finished by itself.
- Colours are the festival's own, written as `fill`, never brand tokens. No lettering, except the year on the New Year tiles, whose digits the script sets (`data-digit`). No staring eyes and no animal drawn by hand (the owner turned down a hand-drawn lion as creepy), and no two round marks that could be read as eyes.
- Over 900px a piece stands or hangs centred on the top edge of the clip frame, 92 to 190px wide (the tiles 300px). Up to 900px it sits at the frame's lower right corner, on the bottom line of the coloured strip (the lantern at the top right corner), and never covers the cover's title, label or play button.
- Class names, ids and keyframes start with the festival's own prefix (`snV`, `snE`, `snK` …). They share the page with Christmas and the rest of its CSS, where a second keyframes of the same name overwrites the first. No blurred glow: it reads as dirt at this size.

Small moments (27 Dec 2026, both pages; ideas from the open repo `guanmo-ai/ui-moments`, written again in this page's own code):
- **A number that changes rolls like an odometer** (`roll()`, `.od`): only the digits that differ turn, up for a rise and down for a fall, 900ms on the system curve (450ms for the `#billing-flow` day totals, which are read while working). At rest the element holds plain text, so print and screen readers never meet the reels. A digit that is added stays invisible until its slot is 87% open, or 96 to 104 reads 192 on the way.
- **Ticks draw themselves** in the VAT check, the ภ.พ.36 form and the Sales deal; the tick's path carries `pathLength="1"`.
- **An answer slides open, never jumps.** The shared script (block `ui กลาง`) measures a `<details>` open and shut and animates its height in 400ms on the system curve, its text in 300ms, on both pages' FAQ and the package lists. It was CSS only until 28 Dec 2026 (`::details-content` with `interpolate-size`), which Safari and Firefox do not animate, so on an iPhone the answer jumped (owner). While it closes the element keeps `open` and carries `.shut`: a rule that draws the open state is written `[open]:not(.shut)`. Pressed again halfway, it turns back from where it is. No JavaScript or reduced motion: it opens at once.
- **A picture opens where it stands.** Films, the `#reports` documents and the `#business-central` screenshots grow out of the picture that was pressed (420ms) and shrink back into it (300ms), backdrop fading along (`grow()`, `shrink()`). A cropped thumbnail starts from the part that shows. When its picture has scrolled away the dialog fades instead. Without script or `<dialog>` the link opens the file.
- **The chosen thing keeps its ground, and the ground travels:** tabs and the TH/EN buttons (`slideTab()`, `markLang()`). A language change also brings the visible sections up from 25% in 240ms. Nothing moves on load.
- **What was moved is seen moving.** A customer group on the Billing Board glides from its old day (or from where the mouse let go) to the new one in 450ms; in `#pp36` every step moves its own amount (next bullet).
- **`#pp36` is one amount followed through five steps** (owner's call: step 1 to 2 to 3 must be seen moving). The frame of the chosen step slides to the next one (`slideTab()`), a passed step gets a drawn tick, the bar under the step fills with its time while it plays, and the narration comes in from the side it moves to. Then the amount travels: invoice to the first debit, creditor to Payment Journal to the ledger, the two sums from the ledger into boxes 1 and 2 of the form, ภ.พ.36 payable to the Revenue Department, undue input tax to the General Journal and into ภาษีซื้อ. What follows from it appears after it lands (`MOVES`). The flight waits until its landing place is on screen, and changing step, language or tab ends it with everything in place. On a phone the five steps stay in one row as icon and number (the name is in the narration), ledger groups that have not happened yet take no room, and while it plays the page scrolls between the steps and the amount; the visitor's own touch, wheel or key ends that until Play is pressed again. Pressing the step that is playing stops it there
- **Once per page load, on arrival** (`onArrive()`): the old price is struck out and the new one rolls down to its figure, and the BOT rates come in one by one while the Job Queue status reads In Process. Until then the part waits hidden, on screen only: a printed page always has it, and so has a page that loads with it in view. The number that waits is never a different price.
- **A wait is shown only where there is one.** The live VAT lookup asks the Revenue Department and takes as long as it takes, so a line runs under the field and pale bars hold the places of the answer. It is the only loader on the site and stops with the answer. A wrong number of digits shakes the field once and marks it burgundy, the same "something is wrong" as `.vs-msg.stop`.
- **Controls answer the finger** (both pages, one listener in the shared script): a button goes in by at most 3px a side while it is held (90ms) and comes back in 220ms, wide or narrow. Rows and tabs that are `<button>` do it too; the chips of the Billing Board do not, because they are dragged
- **The bar's menus:** the ระบบ list comes down 8px from under its button (220ms, back in 140ms, CSS alone), and the three lines of ☰ turn into the ✕ (one SVG, 220ms, the same time the folded menu takes)
- **What opens is seen opening:** ดูการนำเสนอ turns its chevron and brings the demo down 18px in 420ms; ดูอีก N บทความ lets the list grow in 400ms with its rows coming in 60ms apart
- **Billing Board:** choosing or lifting a customer group sends a wave of the calendar's tint out from it over every day it can go to, a dragged chip leaves its shadow at 35% on the old day, and คืนค่าเดิม glides every moved group home at once
- **Arrows at the end of a link** move 4 to 5px towards where the link goes: → and › sideways, ↓ down
- **The cookie bar slides** up from the bottom edge (320ms) and back down (250ms), in CSS alone (`@starting-style`), the same on the articles.
- All of it is written inside `prefers-reduced-motion: no-preference` or checks the setting in script. Switches, dials and jelly from the same repo stay out: the site has no control they would belong to.
- **Measure first, then move.** A script reads every position and width in one pass before it starts an animation; reading between writes makes the browser lay the page out again each time. Measured against the live site on 27 Dec 2026 (390px, 4× CPU, Slow 4G, headless Chrome): LCP unchanged at 1.57 s, CLS unchanged, 13 KB more HTML after gzip, and a tap answers within 80 to 160ms (60 to 130ms before). TH/EN takes about 0.35 s there, as it did before
- **One text, two files.** The script from `── ui กลาง` to `── จบ ui กลาง ──` is the same letter for letter on the homepage and the Dynamics 365 Sales page, and page-checks fails when it is not.

Reveal zoom: as its `.reveal` comes in, the first `.bc-shot` screenshot settles from 1.08 to 1, and the `#about` photo from 1.53 to its 1.42 crop, over 1.1s on the system curve. It is written inside `prefers-reduced-motion: no-preference`, as are the floating nav and the growing seal bars, so there is nothing to undo under reduce.

Taken from Microsoft's Business Central page (en, measured 28 Nov 2026): the tint band, the floating nav, the card hover, the reveal zoom (Microsoft zooms from 2) and the growing bars. Left out on purpose: its navy buttons (Burgundy Toll Rule), 24px card corners (Two Radii Rule), and 1.2s reveals that travel 100px, which feel heavy on a phone next to our 0.6s and 26px.

### Dynamics 365 Sales Page
`dynamics-365-sales/index.html` (27 Dec 2026, TH/EN) is a second product with its own look on the same skeleton: bar, `#contact` and footer are the homepage's, copied with only the CSS rules they use, and its `:root` is a verbatim copy of the homepage's (page-checks fails when they differ). The product's colours sit in a second rule, `html:root`, which points the shared names at navy: Navy `#13294B` for actions and headings, Ink `#0B1B33`, Mid Blue `#2F5F9E`, Blue `#5B9BE0`, Light `#9CC3EC`, Pale `#DCEAF8`, Ice `#EEF5FC`. No burgundy on this page. Teal and green appear only as chart colours (next line), never on a button, a heading or a ground.

- **Chart colours say one thing each** (owner, 27 Dec 2026: the bars were all shades of one blue): `--won` `#23985A` is closed, `--sure` `#A4DCB4` is expected to close, `--st1` to `--st4` (`#A6C8F7` `#4386E4` `#35B6B4` `#0F7078`) are the four stages, the same on the board's lanes and in the chart, and amber `#F7CC78` is only the "no contact in 14 days" alert. The deal has no colour of its own: a dark block hopping from stage to stage hid the stage's colour and confused (owner). It takes the colour of the stage it is in, set apart by a white hair, and that stage's label and figure turn bold. Once agreed it is pale green in the forecast, and green with a tick at the order. On a phone the four stages are a strip that fills up to the one reached. Neighbouring colours were measured with OKLab: at least 15 apart for normal sight, 9 for colour-blind. Figures and labels stay in ink; a colour never carries a meaning without its label beside it, except the hero's ring, whose number is the whole message
- **Contact says the same on both pages:** ERP Consultant under the name, the address in Thai (Bang Na in English), LINE in capitals, and สอบถามทาง LINE on the button. No line inviting them to write and no copy buttons (owner, 28 Dec 2026). On a phone from 390px both bars carry the LINE icon
- **Shapes differ on purpose:** pill buttons with a round icon at the end, 16px cards, a 28px stage, large plain circles behind the hero. The 3px/8px corners stay on the homepage
- **Type and figures (owner, 28 Dec 2026: the page felt cramped).** It was the figures inside the cards and charts, not the layout. Three rules keep it calm. One scale for the page's own blocks: 72, 40, 28, 24, 20, 18, 16, 15 px on a desktop, 56, 40, 34, 24, 22, 20, 18, 16, 15, 14 on a phone; a size a hair off one of these takes it. A stop's `h3` is one clear step under the section's `h2` (28 px, 22 on a phone, where the two used to be equal). Weight 600 belongs to the one figure a block is about, to totals, to what is pressed and to the date over each step of the deal (navy, owner, 28 Dec 2026); every other figure is 400, or 500 on a chart's points and columns. A figure is printed once: no axis where the columns carry their values (won against lost), only 0 and the top on the lead chart because its scale changes with the source, the full axis on the Deal tracker because its bubbles carry none; at the last stop quantity and total stand on the Order and the faded quotation beside it only names its lines. The hero, the FAQ, the Thai quotation, the articles and `#contact` keep their own sizes
- **Hero:** the product name as its `h1`, one sentence of what the system does from lead to close, the consultation button, and the film's cover in a white mat. The cover (`img/sales-cover.webp`, `-m` with larger letters for phones, drawn in `.claude/skills/run-promote-site/cover-sales.html`; owner, 28 Dec 2026) asks the film's own opening question, ไตรมาสนี้ ยอดจะถึงเป้าหรือไม่, over the pipeline funnel of the film (its shape cut from the film's own picture, stage names and amounts set again in larger letters). The play button sits on the tallest band (`top: 54.4%`, 44px on phones so it stays inside it); it opens the 1:11 film in a dialog (the poster and film load only then). Turned down on the way: the Deal tracker, the funnel with no words above it, forecast bars drawn for the cover, a card of totals, and the 3.2 million baht desk card at the corner. The film takes the homepage's room (owner, 28 Dec 2026: the frame was too big): the same column, width and 16:9 height at every screen, 534 x 313 at 1440 and 350 x 205 at 390, beside the words from 901px and above them on narrower screens (`order`, so the `h1` is still read first), with the circle and the navy block behind it ending on one line 32px under the frame
- **Festival pieces** are the homepage's, copied (page-checks fails when they differ); only the override block after them is this page's. The overrides are `screen` only and nothing of a scene prints, so a printed page is the same all year. This hero has less room above its frame, so during a festival the content moves down, and up to 900px the frame leaves 44px under it for the piece, none at New Year, whose tiles sit across the frame's lower edge, nor at Chinese New Year, whose lantern hangs over its top corner. The head script reserves that room before the first paint so the heading does not jump (`.so-ny`, `.so-fest`, `.so-lan` for the taller lantern): its dates are a copy of SEASONS, so a date changed there is changed in the head too
- **TH/EN** as on the homepage (`I18N`, `site_lang`). The Thai quotation mock stays Thai in both
- **One deal beside its dashboard (`#sales-follow`, signature):** seven steps of one furniture sale (customer: Rinrada of Brightwell Trading, invented, the same in the three sales articles; owner, 28 Dec 2026) scroll on one side while a drawn manager's dashboard stays in view on the other. The script writes `data-at="1"` to `"7"` on `.ff-dash` and CSS moves everything from there. The deal joins the chart at คัดกรอง on 17 Nov, once the four answers are known, never on the day the customer only asks for a price (owner, 28 Dec 2026). The customer's two messages pop in after three typing dots. A step's moment waits until the part that moves is on screen and 600ms more, or on a phone it plays under the fold. On a phone the dashboard is a strip under the bar. A branch off the rail, 2px in the rail's colour, parts one step from the next: it is drawn out from the rail once as the step comes in, and 44px under each picture keeps the quotation's shadow off it (owner, 28 Dec 2026). The dates stay over their headings, not left of the rail: a column for them would squeeze the pictures. Bars and the deal's block travel for .9s while the figures roll, and one thing happens per step, after its picture has arrived: the four qualifying answers (each with a Tabler line icon of what is asked in front, no tile behind it: owner, 28 Dec 2026) are ticked off one by one down the list, each when its own row has come into view and at least 420ms after the one above, with a ping: an empty ring fills, overshoots, draws its tick and throws off eight short rays (owner, 28 Dec 2026; tied to the step like the rest, the last two ticked below the fold on a phone), the quotation leaves as a paper plane before the ส่งแล้ว stamp lands, on 9 Dec the days without contact fill up to the envelope and a one-line follow-up mail types itself letter by letter (whole Thai clusters, never a loose vowel) until its Send button is pressed and reads ส่งแล้ว (owner, 28 Dec 2026: a mail after 14 quiet days, in place of a phone call), the deal card slides to its new lane, and at the order the deal's bar turns green on its way to its own block in the forecast, where the tick is drawn, while a rubber stamp reading ยืนยัน comes down on the order and the paper gives under it (owner's call: it must look stamped on, so it is ink and a double frame on the paper, not a filled label). Up to 374px the Order lies under the quotation it came from: side by side a Thai word broke and the total left its card
- **Leads on their standard charts (`#sales-leads`, 28 Dec 2026):** three charts Dynamics 365 Sales ships with, on one board, right after the deal: Lead Generation Rate (line), Leads by Source, Leads by Rating (pie). It replaced a Power BI board of sales against target the owner turned down: standard charts, leads first. The line keeps Microsoft's drawing: new leads by month, five months, straight lines, round markers, a figure on every point. Seen for the first time it climbs month by month to November, holds, then shoots to December while the big figure rolls; once, never a loop. A source is a button: the line bends to it, takes its colour, the axis and every figure change, and the pie turns with it (`LEADS` in the script; the four sources add up to the total in every month and rating). Mid blue is all leads, `--src1` to `--src4` (`#3B78DE` `#1FA39A` `#8A63D2` `#2FA9DC`) are the sources, measured with the dataviz validator. The pie wears the colours it has in the product, read off Microsoft's own picture (owner, 28 Dec 2026): Hot `#ED7D31`, Warm `#A074A6`, Cold `#5B97D5`. Warm and Cold are only 12.7 apart, under our own 15, so the white gap between slices and the figures in the legend stay. In the product Leads by Source is a pie too; here it is bars because each one is a button. The big figure and its change from the month before are ours, the charts are Microsoft's. The finished picture is in the HTML, so print, reduced motion and no JavaScript show all of it: change a figure in both places
- **Three chart boards on one sideways track (`#sales-leads`, owner, 28 Dec 2026: another chart may not cost more scrolling):** the lead board above, a Deal tracker, then Deals Won vs. Deals Lost, in the order a sale runs, so a new board goes where its moment falls and never before the leads. Each is its own card as on Microsoft's product page. The track runs to the window's edge and the next card shows the start of its title there (84px, 38px on phones); two arrows sit centred under the boards at every width (owner, 28 Dec 2026) and move one board a press, the one with nowhere to go solid white with a grey arrow, never see-through: the blue shape runs behind it. The boards are one height at every width, the lead board's: the plots of the other two are the part that gives. The Deal tracker is drawn, not a picture: the 16 deals of the funnel in `img/sales-pipeline.webp` (same value, date, probability, phase; the names are invented, an office furniture firm's), area is value, colour is the product's own phase colour, like the lead pie beside it (Qualify #418DED, Develop #790757, Propose #E75763, Close #002B75, the fill half clear and the edge full; `--st1` to `--st4` stay with the pipeline board and the forecast dashboard), and a bubble is a button that fills the panel beside it. Change a deal and that funnel (now in the article `pipeline-forecast.html`), the bubbles, the phase list, its total and the big 16 change together. **Deals Won vs. Deals Lost** is two standard charts, By Fiscal Period (value, not a count; quarters here) and By Owner, checked in a live organisation and in their two colours there (#5B97D5 won, #ED7D31 lost). A quarter's pair of columns is one button: the share won, the two amounts and the three sellers follow it (`DECIDED` in the script; the sellers add up to the quarter, the quarters to the 21.9 million at the top). No chart of reasons for losing: the product ships none. Print stacks the boards
- **Articles (`#sales-articles`, 28 Dec 2026):** four soco-st scenes, two by two, each with its title on the right, the whole of it one link, on white between the CRM Series and `#contact`. A phone stacks them, pictures at 116px. A hairline (`--sales-navy-light`) parts one row from the next, on a phone one article from the next (owner, 28 Dec 2026). The three parts of the sales terms come first, in reading order. Each shows something people in an office really do (talking over coffee, going through a quotation on the table, pointing at a chart), no speech bubble, and the clothes and wall change from one card to the next (owner's call). Not printed: a link does nothing on paper, and it would add a sheet
- **CRM Series (`#crm-series`, owner, 30 Dec 2026):** the cartoon films as a comic, above the articles: one square panel is one episode, stopped where the question comes up, and a press opens the whole film in the page's dialog. The heading takes the first of four columns, the panels the other three; up to 1000px it goes on top and the panels swipe sideways, the next one showing. A panel shows people from head to shoes with the room around them (close-ups of faces were sent back), and there is no line of words under the heading. The picture is the film's own frame without its bubble; the bubble is SVG in the page, its words a line from the film in the speaker's colour, outlined in the figures' ink `#241815`. An episode that is not out yet is an empty panel with a bubble saying เร็ว ๆ นี้, and none of its files is in the repo before its day. Not printed
- **Grounds** alternate: hero, then ice, white, ice, white, ice, white, and navy for `#contact` (owner, 30 Dec 2026: two sections in a row never share a ground). A section added or moved shifts the ones after it
- **Entrances** use `.rv` (the homepage's `.reveal` under this page's name): each step's date, heading and picture, the dashboard, and the FAQ rows
- **Every drawn picture names what it shows:** customer, item, quantity with its unit, amount with บาท. An icon next to a bare number was turned down
- **Icons:** Tabler outline, inline SVG, MIT licence line in the file
- **On paper** `#contact` is dark text on white like the homepage: its navy circles are off and its icons go Mid Blue. A step of the deal, the lead dashboard and the footer never split across two sheets, and the page prints on 10 sheets of A4 in both languages

### Sales Articles
`css/article-sales.css` loads after `css/article.css` on the four articles about sales work (28 Dec 2026) and turns them navy, the colours of the Dynamics 365 Sales page. Everything drawn in them is HTML and CSS, so a phone reflows it and a search engine reads it; only the people are pictures.

- **Scenes (`.scene`):** soco-st people at a light wood desk (`#E2C193`), the wall one flat colour (`--l`, and `--r` for the right half) up to the top edge. What they say is real text in `.says` above the picture on the same wall colour, tails at 25% and 75% of the width, which is where the heads are: a new picture keeps its people there. `.low` drops a bubble over someone seated
- **People in a row (`.cast`):** three at one desk with no speech; name, role as the screen spells it and one line each in a three-column grid under the picture, so every person stands over their own column
- **Line breaks in a bubble are set by hand:** `<br>` everywhere, `<br class="m">` on a phone only. Elsewhere `.ph` holds a phrase that moves to the next line whole
- **Figures (`.draw`):** `.split` one lead into its three records, `.bars` and `.pair` for charts, `.route` for documents between seller (left, blue) and customer (right, sand), `.slip` for a short quotation. Stage and source colours are the Sales page's
- **One icon and one colour per term (`.ic` with `.t-*`, every article from 28 Dec 2026 on, styles in `css/article.css`, owner):** a term keeps its Tabler icon and tone in the glossary row, its heading and the figures, so a reader finds it by eye. Filled tile in a heading, 13% tint elsewhere. A heading or row that stands for no term is navy (`.t-n`) or slate (`.t-s`); in the Lead article `.t-c1` to `.t-c4` are the four channels and no other heading borrows them
- **Tables:** horizontal lines only under a tinted header bar. `.stack` turns each row into a block on a phone, column names from `data-l`, everything under the row's icon and name. `.pill` holds a level of confidence
- **Short lists:** `.ilist` has icons for bullets, `.cards` holds the four qualifying questions on one neutral ground
- **Sources (`.sources`, every article, owner, 28 Dec 2026):** a section of its own after the body and before the CTA, headed ที่มา, at body size: the publisher once, its linked titles under it one to a line, or a sentence when there is one source, then the note that names and figures are examples. Never a line of small print
- **Length, scope, brief and file list:** skill `site-article`

### Loading and Page Changes
The page opens with what the first screen needs; everything else waits until it is near or asked for. The smoothness pass of 21 Oct 2026 measured a 390px phone (Slow 4G, 4× CPU, local HTTP/2, real Chrome window, median of 3): the page used to open with 2.49 MB in 39 files and finish loading at 15 s; it now opens with 0.48 MB in 19 files and finishes at 3.7 s, and the hero poster (LCP) lands at about 2 s instead of 3.1 s. Scrolling was already smooth (no frame over 50 ms at 4× CPU) and stays so.
- **Slider thumbnails** come from `img/thumbs/` (192px wide, 65 KB for all 14) through each slide's `data-thumb`, and the script sets `loading` before `src`. The other way round the download starts at once: until this pass every visit fetched all 14 full-size documents (1.6 MB) to fill 64×40px buttons. A new slide needs its thumbnail too: `ffmpeg -i img/<name>.webp -vf scale=192:-2:flags=lanczos -c:v libwebp -quality 78 img/thumbs/<name>.webp`.
- **Below the fold**, the `#about` photo, its three badges and every `#business-central` shot are `loading="lazy"`.
- **Phone-sized files.** On a slow connection Chrome lazy-loads anything within 2,500px, so the shots of the first `#business-central` tab load with the page on a phone although they show at about 310px wide (the other tabs are `hidden`, and the desktop card is `display: none` there, so theirs wait). Each shot has `-800` and `-1080` files beside it (`img/bc-activities-800.webp`, …): 3× phones take the 1080px file, 2× phones and 1× desktops the 800px one, sharper screens the original. The `#features` photos have a `-900` file (`feat-messenger.webp` is only 1000px, so none). `.bc-shot img` and `.bc-m img` are pinned to `width: 100%`, because with `srcset` the picture's natural width is the `sizes` value rather than the file's width. Make a new size with `ffmpeg -i img/<name>.webp -vf scale=<w>:-2:flags=lanczos -c:v libwebp -quality 80 img/<name>-<w>.webp`, and always from the published file, never from `img/originals/` (the watermark must stay). The `#reports` documents have no small files yet. Their filer's 13-digit tax ID is masked with a grey bar (Nov 2026), so they can get them now. A new document, screenshot or clip frame showing that number gets the same bar before it is published.
- **Cal.com** `embed.js` (25 KB, and cal.com's `__cf_bm` cookie) loads when the booking button comes within 800px, or on pointer, touch or focus. A press before it is ready queues `Cal.ns["1hour"]("modal", …)` in the official stub, so the first press is never lost. `Cal("on", …)` lives inside `loadCal()`: the first `Cal()` call is what fetches the script.
- **Fonts are not preloaded, on purpose.** Chrome holds the first paint for preloaded fonts: preloading the two Anuphan files removed the hero's 0.057 layout shift but pushed FCP from 1.0 s to 1.9 s.
- **The hero waits for Anuphan in a look-alike instead.** `anuphan-latin.woff2` arrives last on a slow phone, and the fallback it replaced was narrower (Segoe UI by 4.4%, Roboto Medium by 1.9%), so the h1 re-wrapped from three lines to four (CLS 0.057, on Android as well as Windows). `Anuphan FB A` (local Arial, for Windows, Mac and iPhone) and `Anuphan FB R` (local Roboto, for Android) borrow Anuphan's width through `size-adjust` and its vertical metrics through `ascent-override`/`descent-override`, measured over every Latin character the page sets in Anuphan in both languages; they cover the Latin range only, so Thai still falls back to the system's Thai face. Only `#top :is(h1, .tagline, .badge, .cta, .hero-learn-link)` uses them: across the whole page they cost a second full layout when Chrome resolves the `local()` fonts, and LCP slipped 0.3 s. Result on a 390px phone: CLS 0.057 → 0.001, LCP unchanged. One case still re-wraps, the English h1 at 1024px, which sits within a hair of its line end whatever the adjustment. Articles were left alone: their CLS is 0.014–0.020.
- **Each section paints by itself.** On screen, every child of `main` and the footer carry `contain: layout paint`, on the homepage and the Dynamics 365 Sales page alike. Opening the folded menu, an accordion or a FAQ row pushes everything below it down, and without containment the browser repaints the whole page on every frame of that: at 4× CPU on a 390px phone the slowest frame of the homepage menu went from 29 to 8 ms, an accordion from 34 to 8, a FAQ row from 19 to 13 (28 Dec 2026). The price is at the edges: nothing inside a section can paint outside its box, so no picture, badge or shadow overlaps the next section, and `position: fixed` inside one is placed against the section, not the window, so a floating element goes outside `main`. Modal dialogs are exempt: they open in the top layer. The footer's `margin-top: -1px` covers the white hairline that fractional section heights leave before it.
- **A value that changes every frame is set as the property itself, on the element that moves**, never as a CSS variable on something with children: a variable is inherited, so each frame restyles everything below it, rolling digits included. On the Leads chart that cut the frames over 16.7 ms from 632 of 1,585 to 286 of 2,133 (4× CPU, three interleaved runs, 28 Dec 2026).
- **At most two figures roll at once; the rest count with what moves**, their text changed only when the rounded number does. Ten rolling figures took over half of every frame on the Leads chart. There the big figure and its % roll, the five at the dots and Hot, Warm, Cold count with the line: frames over 16.7 ms went from 365 of 2,738 to 42 of 4,920 (same three-run method, 28 Dec 2026).
- **No `content-visibility`.** It cut layout work by about 28%, but it runs on estimated heights: Safari before 27 has no scroll anchoring, so a menu jump followed by scrolling up would lurch, and `page-checks` measures page length with `scrollHeight`. The containment above has neither problem: without size containment every height stays real.
- **Page changes.** The homepage prerenders `/articles/*` after a ~200ms hover (Speculation Rules, `moderate`). Articles add their own rules from `js/article.js`, other articles `moderate` and the homepage `conservative` (it is heavy, so only on press); that is why the articles' CSP carries `'inline-speculation-rules'`, and why GA in a prerendered article waits for `prerenderingchange`. Pages cross-fade (`@view-transition { navigation: auto }` in `index.html` and `css/article.css`, only under `prefers-reduced-motion: no-preference`). An arrival with a hash (`/#pricing`, `/#contact`) skips the fade and lands on its section at once: a script at the top of `<head>` turns `scroll-behavior` off until load, because `html { scroll-behavior: smooth }` used to slide the visitor about 5,000px down from the hero.

## Do's and Don'ts

### Do:
- **Do** put new tokens in the one `:root` block at the top of `<style>`. Group them with their family (brand, Microsoft quotation, legacy aliases, Fluent `--ui-*`, glow).
- **Do** keep every `button`, `input`, `select` and `textarea` in a site face. Chrome gives form controls Arial 13.33px unless told otherwise; one element-level rule after `h1–h6` sets the heading face as their default, and class rules still override it. The owner does not want Arial anywhere on the site.
- **Do** size reading measures in `em`, not `ch`: `ch` follows the first face in the stack, so a font change silently narrows or widens every column set in it.
- **Do** use `var(--ui-radius-btn)` (3px) or `var(--ui-radius-card)` (8px) for every new corner.
- **Do** give every new surface the Hairline shadow, and reach for a soft shadow only for the hero clip frame.
- **Do** keep Thai body copy at 18px in Sarabun 400 and Thai headings in Anuphan.
- **Do** wrap unbreakable Thai compounds in `.nb`.
- **Do** update the `I18N` dictionary at the end of `<script>` whenever page text moves — especially `nth-child` selectors, which silently mistranslate when a sibling is inserted.
- **Do** add a `prefers-reduced-motion: reduce` rule alongside any new animation.
- **Do** keep the burgundy CTA the single loudest thing in any viewport.

### Don't:
- **Don't** open a second `:root` block. Six of them used to stack here, each overriding the last, until they were merged into one on 2026-09-23. A later block silently beats an earlier one, which is how a contrast fix can die unnoticed.
- **Don't** give the legacy aliases (`--navy`, `--ink`, `--text`, `--muted`, `--accent`, `--cyan`, `--mint`, `--line`) their own colors again. They exist so the oldest rules keep working, and they point into the brand family. New rules use `--brand-*` or `--ui-*` directly.
- **Don't** put a kicker above a heading unless it states a fact the heading and the line under it leave out. Twelve went on 27 Dec 2026 (owner's call): section numbers (Highlight Feature 1 to 4), stock labels (Overview, See it in action) and English repeats of the Thai heading or intro. A label over every heading is also what makes a page look machine-made.
- **Don't** put a gradient on a button. `.cta` strips `background-image` with `!important` precisely because earlier layers added them.
- **Don't** let a button lift or glow on hover. Background change only, 125ms.
- **Don't** spend burgundy on anything that isn't asking for a click.
- **Don't** use the `--ms-*` hues outside the five Success by Design stage labels.
- **Don't** let the Horizon Glow reach a section's heading block, and don't give it to a section a visitor reads to decide — pricing, FAQ, the working demos. It belongs to the showcase, the proof, and the resources.
- **Don't** introduce a new radius value. The long tail of 9/12/14/16/18/20/22/24/28px is debt, not vocabulary.
- **Don't** put a gradient back on `header`. The hero ground is flat Paper Ivory (`#EFEFE9`). A multi-stop teal gradient and its `--hero-deep` / `--hero-mid` / `--hero-end` tokens lived here for a while, overridden and never rendering; they have been deleted.
- **Don't** add a new `!important`. The existing ones are documented specificity fights; each new one makes the next change harder.
- **Don't** type the company name next to the icon, recolor the logo, or show the full-name logo under 31px high.
- **Don't** move or rename a file. Every committed path is a live URL that may already have been shared.
