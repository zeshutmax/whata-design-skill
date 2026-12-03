# butter-hero-type: object above, one-line headline below

Source: https://www.butter.video/ hero, measured 2026-11-16 at 1440×900.

## Quality bar
A single striking object on the top half. Under it, one line of very large, plain grotesque type, a short sentence and one dark button. Calm, confident, almost nothing else.

## Layout (pinned)
- Canvas: vertical gradient from `#d9d9d9` at the top to `#f7f7f7` at 70%. Ink `#0f0f0f`.
- **Header:** two separate floating bars, top 24 px, inset 96 px from each side.
  - Left bar (logo plus links): background `rgba(240,240,240,.85)`, radius 16 px, height 64 px, padding 0 24 px, links 18 px/27 px with 25 px gaps.
  - Right bar (Login plus primary): the same bar style. Primary is `#1e1e1e` on `#fafafa`, radius 8 px, padding 6 px 16 px, 18 px text.
- **Object:** fills from the very top down to about 37% of the viewport (y ≈ 0–330 px). The picture or drawing in it stands centred on the box's bottom, 16 px up, and is as tall as the box less 112 px, so it clears the bars (`.bh-object > img, svg`). Phones (under 761 px): a 260 px box, the h1 at 284 px.
- **H1:** 107.6 px, line-height 0.99, tracking +0.0032em, weight 400, centred, one line at 1440 (width ≈ 1082 px). Top ≈ 358 px.
- **Sub:** 24 px/1.35, weight 400, `#0f0f0f`, 34 px under the h1.
- **Button:** `#1e1e1e`, white 16 px text, radius 8 px, 48 px tall, padding 0 28 px, 24 px under the sub.
- The rest of the viewport stays empty. The fold ends on canvas.
- **Phone menu (up to 1100 px):** the links fold into a **Menu** button in the left bar (`button.bh-menu-btn`, `aria-expanded`, `aria-controls` the nav), which opens them as an opaque sheet under the bars, rows 44 px tall, with Login as its last row; Escape closes it and returns focus, and so does a click outside. Under 761 px the right bar goes too (the hero's own button is the action). Without the script the links stay and the bars wrap.
- The bars float over the hero and scroll away with it (`position: absolute`).

## Motion beats
1. The headline lines rise 24 px and fade in over 700 ms, `cubic-bezier(.2,.7,.2,1)`, with the sub 120 ms behind.
2. The object has its own idle loop (on butter, swinging keychains). The starter's placeholder is still.
3. Reduced motion: no rise, everything shown.

## Bans
- No second display style in the headline (one italic word is allowed only as the niche cue).
- No eyebrow above the h1.
- No cards or panels in the hero.

## Adaptation slots
- **The object: the business's own thing.** This is the slot that makes the page theirs: one object the business really has or makes, such as a kiln or a thrown bowl for a pottery, a menu card or a loaf for a restaurant, a contact sheet for a photographer, a bookshelf for a law firm, an invoice for an invoicing tool. A cut-out photo of the real thing (an `<img>` with real alt text) or a drawn `<svg>` (`aria-hidden="true"` when it only decorates). Never a generic shape, a gradient, a glow or a stock scene. On butter it is a row of swinging keychains; the starter ships a drawn open book as a placeholder, to be replaced.
- The name, the nav links and Login (also the last row of the phone menu).
- The h1 (one line at 1440 px: two to four words), the sub (one sentence) and the button words.
- The button may become an inline form pill, still `#1e1e1e` for the action.

## Design-system roles
Under `ds` (roles.css) the bars, the object box and the type keep their geometry and take the system's paint. The canvas keeps the source's fade from a darker top into the ground, from `--ds-surface-dim` to `--ds-ground` at 70%. The bars are the surface at 85%; the name takes the lead size at 600, the links and Menu the body size, the bar's button and the hero button the primary role (the bar's is compact: 40 px, it loses height, not font size). The h1 takes the display role, the sub the lead role in ink. The open phone menu is opaque ground with a `--ds-line-strong` hairline. The h1 is one line of very large type: give the system a display size that keeps it one line at 1440 px (`tokens.example.css` steps it to 6rem from 1280 px).

## Accessibility changes from the source
- The phone menu above replaces the source's links that only disappeared under 761 px; Login stays reachable in it.
- The idle loop of the object, when there is one, stops under reduced motion and gets a visible Pause in the `motion-toggle` role when it runs longer than 5 s.
