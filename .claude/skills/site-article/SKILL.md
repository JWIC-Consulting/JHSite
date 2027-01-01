---
name: site-article
description: Write a new article in articles/ of jwicconsulting.com, or change what an existing one says, from the agreed brief to every file it touches. Use for a new article, a rewrite, a split into parts, article ideas or an outline. Not for home or product page copy, screenshots, checks and push (run-promote-site), or LinkedIn posts (D:\JHLinkedin\voice.md).
---

# site-article: agree it, prove it, write it

**No AI slop**: in an article it looks like an opening that says the topic is important, a definition nobody would say to a
customer, a section that repeats its heading, a closing recap, a figure that redraws the paragraph above it, a coloured
tile that stands for nothing. Each section answers one question a reader of this article has, with this article's example.

Four articles went live on 28 Dec 2026 and were reworked six times that day. Every round was a question in step 1 that had
not been asked. An edit that leaves type, scope and length alone starts at step 2. Branch or worktree first:
`run-promote-site` step 1.

## 1. The brief, before any HTML

Look before filling it: `llms.txt` for an article that already answers the question, and the official page that defines
the term (step 2). Then send the owner this brief in chat, every slot filled or "none, because ...", and wait for a yes:

| Slot | What goes in |
|---|---|
| Reader and question | who reads it, and the one question it answers. A second question is a second article |
| Type | business concept, or how-to and rule, see below |
| Whose definition | CRM, accounting or tax: the same word (Invoice) differs in each. Name the page that defines it |
| Terms | the full list, each with its icon and tone |
| One article or parts | over the limit, split: where each part stops, and what is not covered |
| Example | one story: customer, amounts, dates. A Sales article keeps the story of the Sales page (Rinrada, Brightwell Trading, 160 sets) and its dates; a tax or BC article uses the customer on our sample forms (สยามเจริญ) |
| Sections | per section: the reader's question, the source or example behind it, shown as text, table or figure |
| Pictures | scenes (Sales, which also has a cover) or real screens and forms, with **one finished sample** in `output/` to look at. A picture already on the site is read number by number before it is used again |

| Type | Holds | Limit (body, no spaces) | Copy from |
|---|---|---|---|
| Business concept (sales, CRM, choosing an ERP) | what a term or number means for the business. No button steps, status codes, Excel exports, tax rules | 2,500 to 3,400 | `quotation-sales-order-invoice.html` |
| How-to and rule (Thai tax, Business Central) | the first paragraph says from where to where it goes; steps in the order they are done, or decisions in the order they come up (when is a credit note due); BC is one section when the question is a tax one; a real BC screen with a caption for each step that has something to press, customer data replaced; ends on where the method does not work; BC version and month | 3,000 to 4,500 | `pp30-branch-filing.html`, for its order; its icons are the old kind |

Over the limit, cut information before splitting sentences. Count, up to ที่มา:

```bash
python -c "import re,sys,html;t=open(sys.argv[1],encoding='utf-8').read();b=re.split('<div class=.(?:sources|cta)',t[t.index('</h1>'):])[0];print(len(re.sub(r'\s','',html.unescape(re.sub(r'(?s)<svg.*?</svg>|<[^>]+>','',b)))))" articles/<slug>.html
```

## 2. Facts

- For each rate, date, legal rule, version and product claim, open the official page in this session (rd.go.th, Microsoft
  Learn, bot.or.th) and find the passage that says it. No passage, no sentence.
- A thing that changes carries its month in the text (`ณ ธันวาคม 2569`); a Microsoft feature says whether it is preview.
- A claim about our own product: PRODUCT.md first, then the current build. Keep it in one section, so it can be taken out
  if the feature is.

## 3. Writing

- Skill `jhthai` before the first Thai line. What a document says, how we read it and what we have seen ourselves are told
  apart inside the sentence: the table in `D:\JHLinkedin\voice.md`, "แนวการเขียน".
- **A sentence stands on its own.** Readers jump in at a heading: the section names the people and shops in it again, says
  both sides of a comparison (whose price, how much each, then the difference) and takes the word with one reading. The
  owner stopped at `สายวันที่ 9 ธันวาคมทำให้รู้…ถูกกว่า 300,000 บาท`: `สาย` is also late morning, and cheaper than whom?
- **The four Sales articles are built.** Their source is `D:/JHStudio/article-scenes/pages/` (private repo, map of files in its
  `build.py`), never the HTML. Run it first and expect no diff; a diff is an edit made in the HTML, so bring it back into
  the source before changing anything:
  `python D:/JHStudio/article-scenes/pages/build.py D:/JHStudio/article-scenes/pages`
- soco-st people: someone in an office would really do this, no bubble that only says a term, different clothes on every
  card. The source drawings never enter the repo or an image generator.

## 4. Colour and icons, in every article (owner's rule)

A page of plain text tires the eye. Colour and icons are there so a reader finds a term again, so both follow the term:

- **One term, one Tabler icon, one tone**, the same in its table row, its heading and its figure. Tones: `t-b` `t-t` `t-v`
  `t-a` `t-g`; five terms with a colour at most. A heading that is not a term takes an icon in `t-n`, a side row `t-s`.
- **Every section heading has an icon** (CI fails on a heading with none; tone and match are yours to check), and the words stay beside it: colour or icon never carries
  the meaning alone.
- At least one table, icon list or figure that uses the same icons. A figure earns its place by answering a question the
  text does not; none does, none is drawn.

```html
<h2 id="lead"><span class="ic t-b"><svg viewBox="0 0 24 24" aria-hidden="true">...</svg></span><span>Lead</span></h2>
<td class="i"><span class="ic t-b">...</span>Lead<small>ผู้สนใจ</small></td>
<ul class="ilist"><li><span class="ic t-b">...</span><span>...</span></li></ul>
<span class="pill t-g">ได้งานแล้ว</span>
```

These classes are in `css/article.css`. `css/article-sales.css` turns a page navy: Sales topics only. The 13 older articles
use `.h2-ic`, coloured by position; a new one uses `.ic` throughout. Paths come from Tabler outline
(`https://raw.githubusercontent.com/tabler/tabler-icons/main/icons/outline/<name>.svg`), pasted inline, with the licence
comment in the page. In the Sales source write `@@I:name:b@@` and add the icon to `icons.json`.

## 5. ที่มา, a section of its own

After the body and before the CTA, at body size, never small print. The publisher once, its pages under it; only pages that
support something in the text. An invented customer or figure is said to be an example here.

```html
<div class="sources">
  <h2>ที่มา</h2>
  <h3>กรมสรรพากร</h3>
  <ul><li><a href="...">มาตรา 50 ทวิ แห่งประมวลรัษฎากร</a></li></ul>
</div>
```

An article on CI's `NO_SOURCES` list gets its sources, and leaves the list, the next time its content changes.

## 6. Files a new article touches

CI reports a missing row, entry or file in 2 to 5, not a wrong title, date or picture size.

1. `articles/<slug>.html`: title, description, canonical, og, JSON-LD dates, two or more links under บทความอื่น
2. `index.html`, `#articles`: a row in the group of its reader
3. `sitemap.xml` and `llms.txt`
4. `img/thumbs/article-<slug>.webp`, 252×252. Photo for BC and tax, soco-st for Sales
5. `img/og/<slug>.png`: `node .claude/skills/run-promote-site/og.mjs <slug>`
6. Links back from the articles it belongs with; a new part renumbers the others, in titles and links
7. Sales: a card in `#sales-articles` of `dynamics-365-sales/index.html` and `img/sales-article-<slug>.webp`, 960×640
8. CLAUDE.md, Photo credits: where the picture came from
9. `README.md`: a row in the same group as on the homepage, and the article count under หน้าเว็บ

A changed article moves `dateModified` and its `lastmod` together.

## 7. Before showing it

A subagent that sees only the article's text answers the brief's question and says what it had to guess; fix those lines.
Then `run-promote-site` steps 6 and 7, with
`node .claude/skills/run-promote-site/shots.mjs --url articles/<slug>.html --lang th --full --widths 1440,390,320`; its step 8,
the push, waits for the owner's word. LinkedIn drafts come after the page is live, by `voice.md`.
