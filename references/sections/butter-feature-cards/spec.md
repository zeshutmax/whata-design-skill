# butter-feature-cards: four product cards, alternating black and grey

Source: https://www.butter.video/ section 8, measured 2026-11-16 at 1440×900.

## Quality bar
Each card is a small, real piece of the product UI on a black or light-grey tile. The cards alternate, they are all the same size, and a one-word label sits under each. It should feel like four windows into the product, not four icons.

## Layout (pinned)
- Container: side padding 66 px, on the section ground `#f9f9f9` (the slot variable `--bf-ground` in sections.css, never an inline style; under `ds` the page ground). Head row: eyebrow and heading on the left, ghost button on the right, aligned to the heading's baseline.
- **Headings:** the section heading is an `<h2>` (class `bf-h3`, the source's h3 size) and each card title an `<h3>` (class `bf-label`), so the page's outline has no gap.
- **Eyebrow:** mono, 13.5 px/24 px, tracking 0.036em, `rgba(15,15,15,.4)`.
- **H3:** 45.5 px, line-height 0.96, tracking +0.008em, 4 px under the eyebrow.
- **Ghost button:** background `#ececec`, radius 16 px, padding 8 px 30 px, height 48 px, 16 px text with tracking 0.044em, and a 14 px arrow after a 16 px gap.
- **Cards:** row starts 62 px under the h3. 4 columns, 25 px gap, each 308 × 400 px, radius 32 px, `overflow: hidden`.
  - Colours: card 1 `#000`, card 2 `#ececec`, card 3 `#000`, card 4 `#ececec`.
  - Below each card: label 24 px/1.2 at a 22 px gap, then description 16 px/1.4 in `rgba(15,15,15,.45)` at 16 px, max 3 lines.
- **UI inside the cards:** one different view per card (the starter: an inbox list, a timeline with a playhead, toggles, an export list with progress), never one panel repeated, and no leftover source text such as a video timestamp.
  - Dark panels: `#1b1b1b`, radius 14 px, 11–12 px UI text in `rgba(255,255,255,.8)`, rows 44 px high.
  - The panels are allowed to bleed off the card edge.
- **Bottom:** 120 px of section padding.

## Motion beats
1. Cards rise 40 px and fade in, staggered 90 ms, as the row enters.
2. Inside each card, one small loop at most: a playhead moving, a slider breathing.
3. Reduced motion: still.

## Bans
- No icons standing in for UI.
- No borders on the cards.
- No gradient tiles.
- No more than one accent colour inside the UI.

## Adaptation slots
- The four labels and descriptions.
- The UI inside each card (it must be the client's real product).
- The eyebrow, h3 and button words.

## Accessibility changes from the source
- The eyebrow and description greys go from 0.40 and 0.45 to 0.60 and 0.64 alpha, to pass 4.5:1.
- The UI inside the cards is decorative (`aria-hidden`). Its small text (10–12 px) and the panel-in-card nesting are the source's design and are recorded as justified, not removed.
