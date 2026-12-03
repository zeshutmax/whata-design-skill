# mckp-faq: a dark FAQ with hairline rows and a turning plus

Source: https://mckp.live/ "Questions", measured 2026-11-16 at 1440×900.

## Quality bar
A quiet dark section: the word "Questions" on the left and a column of questions on the right, each on its own hairline row with a thin plus that turns into a minus. Answers open in place in a softer grey. Nothing else.

## Stack
Native `<details>`/`<summary>`, so it works with keyboard and without a script. CSS for the icon and the reveal.

## Layout (pinned)
- Background `#111`, text `#fff`. Section padding 120 px 40 px 40 px, inner width 1200 px, centred.
- **Grid:** the heading starts at column 2 of 9, the list at column 5 and spans 4 (heading x ≈ 284 px, list x ≈ 658 px and 498 px wide at 1440).
- **H2:** 38 px/42 px, tracking −0.04em, weight 400.
- **Rows:** each `details` has a 1 px top border `#252525`; the list has a 1 px bottom border.
  - `summary`: 16 px/24 px, padding 20 px 0, a 24 px gap, question left and icon right; hover opacity 0.75; focus outline 2 px white with a 4 px offset.
  - Icon: 12 px square, two 1.5 px bars in `#b8b8b8`. The vertical bar rotates to horizontal when open (300 ms `cubic-bezier(.16,1,.3,1)`).
- **Answer:** 16 px/24 px, `#b8b8b8`, padding-bottom 24 px, max width 498 px.

## Motion beats
1. The heading and rows rise into view (opacity 0 → 1, translateY 24 px → 0, 900 ms `cubic-bezier(.16,1,.3,1)`), with the rows staggered 60 ms.
2. Opening a row turns the icon (300 ms).
3. Reduced motion: no rise, no turn.

## Bans
- No boxes or cards around rows.
- No chevrons.
- No accordion that closes the others.
- No coloured accent.

## Adaptation slots
- The heading word.
- The questions and answers (4 to 8, real ones from the client's inbox).
- The background stays near-black (`#0d0d0d` to `#161616`) in the source rebuild and in a dark system.

## Design-system roles
Under `ds` with a light ground the section takes the page ground, like every section (TOKENS.md: one ground for all sections; decided 2026-12-03 (docs/DECISIONS.md), the system rule wins over the source's dark band). It keeps its grid, hairline rows, turning plus and motion: the heading takes the h2 role, the questions the body role in ink, the answers the small role in muted ink, the hairlines `--ds-line`, the plus `--ds-muted` (3:1 or more, it shows the state), and the focus ring the system's ink ring. A dark system (a near-black `--ds-ground`) gets the source's look back.
