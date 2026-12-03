# fallengrey-close: one huge question and one quiet button

Source: https://fallengrey.com/ closing section, measured 2026-11-16 at 1440×900.

## Quality bar
The page ends on a question set very large and very tight, centred, with lots of canvas above. Under it is a single small button framed like a bracket. Quiet but unmissable.

## Layout (pinned)
- Canvas `#f3f3f3`, ink `rgb(40,39,32)`. About 200 px of space above the lead line.
- **Lead line:** 16 px, centred, 18 px above the h2.
- **H2:** 98 px, line-height 1.0, tracking −0.06em (−5.88 px), weight 400, centred, two lines. Below about 60 px (phones), use −0.045em, or the letters touch.
- **Button:** 28 px under the h2. "+ text me +" at 22 px, padding 12 px 17 px. It is a link (`<a class="bracket" href>`), since it goes somewhere: a mail address, a booking page or a form.
  - The frame is a 1 px rule in `rgba(40,39,32,.2)`.
  - The left and bottom-left edges are a darker 1.5 px `rgb(40,39,32)` stroke on half the width, a "bracket" corner.
  - Hover: the dark stroke extends around the whole frame over 400 ms.

## Bans
- No background panel or colour block behind the close.
- No second button.
- No icons.

## Adaptation slots
- The lead line, the headline (two short lines) and the button words, kept in the `+ … +` form.
- The button's `href` (the starter's is `mailto:hello@example.com`): the client's real address or page.
- The button may open or contain a form, as long as the bracket frame stays.

## Design-system roles
Under `ds` the headline takes the display role, the lead line the lead role, and the button the secondary role (outline in
`--ds-line-strong`, `--ds-control-h`, `--ds-r-control`) with the bracket corner kept: an ink stroke on the left and half the
bottom, following the radius; on hover the role's ink border closes the frame.

## Accepted exceptions
- The closing headline stays an `<h2>` at the display size, so the page outline keeps a heading for every section. TOKENS.md
  names this exception (display: h1 and closer); the type census shows it as a mixed h2 group (display beside the section
  h2), which is expected. Any other h2 size is a defect.
