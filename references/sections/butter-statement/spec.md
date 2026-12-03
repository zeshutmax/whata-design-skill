# butter-statement: a statement with picture chips inline

Source: https://www.butter.video/ section 3, measured 2026-11-16 at 1440×900.

## Quality bar
One long sentence set as display type, centred, with small square pictures sitting inside the line like words. As you scroll, the words come into focus one by one. It must read as a sentence first, a collage second.

## Layout (pinned)
- Section: one viewport tall (padding 40 px 0), with the statement vertically centred.
- **H2:** 60.4 px, line-height 0.97 (58.6 px), tracking +0.006em, weight 400, `#0f0f0f`, centred, max width 1078 px. Three lines at 1440.
- **Chips:** 69 × 69 px inline-blocks, `vertical-align: -10px`, radius 14 px, margin 0 12 px, with real pictures (`object-fit: cover`). Each chip has an inner highlight: `inset 0 1px 0 rgba(255,255,255,.4)`, and `0 6px 14px -6px rgba(0,0,0,.35)`.
- Five chips across three lines, never two side by side. Each chip is glued to the word before it (`white-space: nowrap`), so a chip never starts or ends a line on its own.
- A word longer than the line (320 px at 200% text) breaks (`overflow-wrap: anywhere`) rather than scroll the page sideways.

## Motion beats
1. Each word starts at `filter: blur(8px); opacity: .25` on the source. Use `blur(6px); opacity: .55` instead, so words pass 3:1 for large text before they unblur.
2. Scroll progress across the section (from its top at 80% of the viewport to its centre) unblurs the words in order, each over 8% of the progress, to `blur(0); opacity: 1`.
3. Each chip pops from `scale(.6)` to `1` as its preceding word clears, over 400 ms `cubic-bezier(.34,1.56,.64,1)`.
4. Reduced motion: everything sharp and still.

## Bans
- No second colour in the type.
- No more than five chips.
- No text chips: every chip is a picture.

## Adaptation slots
- The sentence (about 18–24 words).
- The five pictures.
- One italic word in the niche accent colour is allowed.

## Accessibility note
The chip pop uses an overshooting curve (the source's). Under reduced motion it is off. Recorded as justified against `distinct-motion-authored`.

## Accepted exceptions
- `distinct-no-accent-word-headline`: the one italic accent word stays allowed (owner, decision B, 2026-12-03). The section
  is pinned from a library site the curator picked, where one word in the niche colour is part of the look; the rule targets
  the generic italic accent word in every headline. One word, in this sentence only, in the system's accent family and
  colour (`.accent`, roles.css).
