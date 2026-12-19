# SaaS look with a module icon rail, 19 Dec 2026 (idea only, shelved)

The owner floated making the site look like a SaaS app, with module icons down the left side. Nothing was built; the owner chose to note it and decide later.

## Two ways it could go

| Direction | What it means | Verdict so far |
|---|---|---|
| Mock app inside `#features` (recommended) | The six pill tabs (`#feature-tab-vat` `-wht` `-billing` `-assets` `-docs` `-api`) become a framed app window: icon rail on the left, the chosen module's screen on the right. Below 900px the rail turns into a row of icons above the panel. Every other section stays as it is. | Recommended, not built |
| Whole page as an app shell | A left rail replaces the top nav and every section becomes a "module". | Advised against, see below |

## Why not the whole page

- JWIC sells an extension that runs inside Business Central plus implementation, not a SaaS of its own. An app-shell site suggests a separate product to sign up for, and Business Central itself has no left rail (top bar and Role Center), so the site would not match what the customer opens later.
- A phone has no room for a left rail: it ends up as a bottom bar or a menu anyway, and on desktop it takes about 70px from the content.
- It undoes settled work: the floating nav sheet, `scroll-padding-top: 69px` that the `/#pricing` and `/#contact` links from articles rely on, and the nav checks in `page-checks.mjs`.

## Before building the `#features` version

- The right side needs a real Business Central screen for each of the six modules (bcdev6, CRONUS, JHCore menu items and user names removed, tax IDs barred, as for the `#business-central` shots). Today's people photos (`feat-*.webp`) inside an app frame would look fake.
- Icons from Tabler, inline SVG (no CDN, no webfont).
- Each module shown must be one the site may advertise: check its status in JHCore first, and never print the name JHCore.
- Print: the panels already unfold into a two-column list; the rail is hidden in print like the tabs.
- `I18N`: tab labels move into the rail, so their selectors change too.
- Show the owner one mockup first (built in `output/`), not several.
