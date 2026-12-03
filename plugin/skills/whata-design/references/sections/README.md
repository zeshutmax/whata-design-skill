# Starter sections

6 finished homepage sections for 5 roles, pinned from sites in the whata.design library and rebuilt to their
measured values. Together they make one working page: a hero, a statement, four feature cards, a FAQ and a close. Everything
needed is in this folder; no server is needed. (The hosted MCP server, https://whata.design/mcp/, serves the whole set of
sections.)

| # | Role | Section | Markup | Spec |
|---|---|---|---|---|
| 1 | hero, one of 2: for a business | `butter-hero-type` | `butter-hero-type/section.html` | `butter-hero-type/spec.md` |
| 1 | hero, one of 2: for a software product | `danielsun-frame-hero` | `danielsun-frame-hero/section.html` | `danielsun-frame-hero/spec.md` |
| 2 | statement | `butter-statement` | `butter-statement/section.html` | `butter-statement/spec.md` |
| 3 | features | `butter-feature-cards` | `butter-feature-cards/section.html` | `butter-feature-cards/spec.md` |
| 4 | faq | `mckp-faq` | `mckp-faq/section.html` | `mckp-faq/spec.md` |
| 5 | close | `fallengrey-close` | `fallengrey-close/section.html` | `fallengrey-close/spec.md` |

**Paste ONE hero, never both:**
- `butter-hero-type` for a business (a studio, shop, restaurant, practice or charity), with its own object in the object slot.
- `danielsun-frame-hero` for a software product.

The files they share:
- `tokens.example.css`: a complete, neutral design system (every `--ds-*` token, accessible contrast). Replace its values
  with the client's system; `TOKENS.md` says what each token does and the rules it keeps.
- `sections.css`: the sections' own geometry and motion. `roles.css`: maps every section element to a role filled by
  the tokens, switched on by the class `ds` on `<body>`. `sections.js`: the sections' motion and the heroes' phone menus.
- `assemble.mjs`: turns the page into one self-contained file (plain Node, no dependencies).

## Build the page

1. Copy this folder's `tokens.example.css`, `sections.css`, `roles.css` and `sections.js` next to the page.
2. Write `page.html` from this boilerplate, pasting each `section.html` whole, in this order, where its comment is:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Northline: a calm writing desk</title>
<meta name="description" content="Northline turns scattered notes into finished chapters and books.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400&family=IBM+Plex+Mono:wght@400&display=swap">
<link rel="stylesheet" href="tokens.example.css">
<link rel="stylesheet" href="sections.css">
<link rel="stylesheet" href="roles.css">
</head>
<body class="ds">
<a class="skip sr-only" href="#main">Skip to content</a>
<main id="main">
<!-- 1. hero: paste ONE here: butter-hero-type/section.html for a business, or danielsun-frame-hero/section.html for a software product -->
<!-- 2. statement: paste butter-statement/section.html here -->
<!-- 3. features: paste butter-feature-cards/section.html here -->
<!-- 4. faq: paste mckp-faq/section.html here -->
<!-- 5. close: paste fallengrey-close/section.html here -->
</main>
<script src="sections.js" defer></script>
</body>
</html>
```

3. For one self-contained file, run `node assemble.mjs page.html index.html` (give the path of this folder's
   `assemble.mjs`): it copies every local stylesheet and script into `index.html`. Do not paste the CSS or JS by hand,
   and do not read `sections.css` or `sections.js`: you change only the markup and the tokens. Run it again after
   every edit to `page.html`. A project with its own build keeps the links instead.

The stylesheets go in this order: tokens, then `sections.css`, then `roles.css` (the roles override the sections' own paint).
The font line loads the three families the tokens name; if the client's system uses other families, load those instead.
Your own rules (a part from the base kit, a fix) go in one more stylesheet after `roles.css`.

## Then change the slots

Each spec lists its **Adaptation slots**; change only those. Everything else (layout, proportions, spacing, motion) is the
section, not the client. The markup speaks for Northline, a made-up writing app, so it reads as one page; replace every word
with the client's own:
- Hero, the one you pasted:
  - `butter-hero-type`: the object (replace the drawn open book with the business's own thing: a kiln, a
  menu card, a contact sheet, a bookshelf; an `<img>` of the real thing with real alt text, or a drawn `<svg>` with
  `aria-hidden="true"`; it stands centred on the bottom of the object box), the name, the nav links (each `href="#"`)
  and Login (it is in the bar and, for phones, in the menu), the bar's button, the h1 (one line at 1440 px: two to four
  words), the sentence under it and the hero button.
  - `danielsun-frame-hero`: the name, the nav links (each `href="#"`, and `aria-current` on the page
  you are on), the h1 (two to three lines), both button labels and hrefs, the intro line, and the glow's hue (`--ds-glow`
  in the tokens). Step the display size down for its three-line sentence, as `tokens.example.css` says.
- Statement: the sentence (18 to 24 words) and the five chip pictures (the `src` of each `.chip img`: the client's own
  photos; the placeholders are stock). One italic accent word (`<span class="accent">`) is allowed.
- Features: the eyebrow, the h2, the button, and per card the title, the description and the small product view inside the
  card (the client's real UI; it stays `aria-hidden`, it is a picture).
- FAQ: the heading and 4 to 8 real questions with their answers.
- Close: the lead line, the two-line question and the button's words and `href` (now `mailto:hello@example.com`).
- Then the page `<title>` and description, and the tokens.

A fact the owner has not confirmed (a price, a platform, a date) gets `<span class="assumed">` (the dotted marker is in
`roles.css`) and one legend on the page; never brackets.

## Check it

Every width from 320 px with no sideways scroll, 200% text at 320 px, and the rules in `references/rules/`.
