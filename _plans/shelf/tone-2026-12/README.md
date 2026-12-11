# Tone study, 11 Dec 2026 (shelved)

The owner asked to re-tone the site to the new logo's colours (`#1C4A3C`, `#4BA389`, `#B9E0D1`, `#111111`). After several previews the owner kept the original palette and shipped only the new logo. This folder keeps the work so it can be picked up again.

## What was tried and how it was received

| Direction | Verdict |
|---|---|
| Recolour plus Dynamics 365 look (grey ground, white 24px cards, washes) | "too many green stripes, dizzy" |
| New layout, type or copy proposals | rejected: tone only (decorative shapes may change) |
| Three looks borrowed from PaulleDemon/awesome-landing-pages (green hero, white with mint highlighter, emerald line accents) | "not pretty, the original design is nicer" |
| Original design, logo greens plus champagne gold | picked from screenshots, then rejected: no gold |
| Original design, logo greens only (`green-only.patch`) | "lacks life, unlike Microsoft's" |
| Original design, vivid wash plus a second hue: lime, sky, violet or peach (`make-lively.mjs`) | not judged, shelved here |

What the owner did say: keep the original design, the tone should feel premium and easy on the eyes, lively like Microsoft's page without copying it, other hues may be mixed with the greens.

## Files

- `green-only.patch`: `git apply` on the commit before the logo change gives the muted green-only state of `index.html`, `css/article.css` and `404.html` (page-checks passed, no new contrast failures). It also carries the logo swap, so expect conflicts on the nav after the logo commit.
- `make-tone.mjs p1|p2`: builds `output/tone-*.html` from the original `index.html` (p1 = greens plus champagne, p2 = greens only).
- `make-lively.mjs green|sky|violet|peach`: builds `output/lively-*.html` from the green-only state.
- `contrast.js`: paste into the driver's `--print` to list text under 4.5:1 and filled controls that sink into their ground.

Not done in any variant: `poster.html`, `banner.html`, the two flyers and the OG templates. They use an older palette of their own (`--teal-*`, `--wine`, `--plum`, cyan art).
