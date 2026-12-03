# danielsun-frame-hero: a framed column on a drafting grid, with a warm glow

Source: https://danielsun.space/ hero, measured 2026-11-16 at 1440×900.

## Quality bar
The page is drawn like a sheet on a drafting table: a 1200 px column framed by hairlines on a faint grid, small square ticks where the lines cross, and a soft sun glow at the top of the frame. A large, warm serif sentence says who this is. The detail is in the lines, not in decoration.

## Layout (pinned)
- Page background `#fff` with a grid of 1 px lines every 24 px in `rgba(0,0,0,.04)`.
- **Frame:** 1200 px wide, centred, 1 px vertical lines `#e8e8e8` on both sides, running the full page height.
- **Horizontal rules:** 1 px `#e8e8e8` across the full page width at the frame's section breaks (under the header at 52 px, under the hero, under the intro band).
- **Ticks:** 8×8 px squares, 1 px border `#d0d0d0`, white fill, centred on every crossing of a frame line and a rule. Under 1210 px the frame meets the window edge, so the ticks stay just inside it (`max(…, 0px)`), and the section clips sideways overflow: the page never scrolls sideways.
- **Header:** 52 px tall inside the frame. Left: a two-tab pill (active tab black with glossy shading). Centre: the name, 18 px. Right: a glossy black button.
  - Phones (under 761 px): the tabs fold into a **Menu** button in the tab pill's shape (`button.df-menu-btn`, `aria-expanded`, `aria-controls` the nav), which opens the same links as a list under the bar; Escape closes it and returns focus. Without the script the tabs stay and the bar wraps.
- **Hero panel:** 700 px tall, padding 340 px 24 px 24 px.
  - Glow: a radial gradient at the top centre: `radial-gradient(80% 60% at 50% 0, #ffe14d, 45% of it at 50%, transparent 80%)`, filling the frame's width, with fine grain.
- **H1:** serif, 64 px/72 px, tracking −3 px, weight 400, black, max width 950 px (three lines). Sizes are rem steps at px widths, never a vw slope: 2.25rem, 2.5rem from 900 px, 3rem from 1100, 3.5rem from 1280, 4rem (64 px) from 1440.
- **Glossy button:** 40 px tall, radius 10 px, background `#000`.
  - Shadow: `inset 0 -1px 1px rgba(0,0,0,.4), inset 0 -4px 5px rgba(255,255,255,.3)`, plus a top highlight band `linear-gradient(rgba(255,255,255,.5), rgba(255,255,255,.1))` 20 px tall, radius 8 px, inset 2 px.
  - Label 16 px/24 px, tracking 0.1 px, white, followed by a ▶ glyph.
- **Intro band:** 72 px tall, padding 24 px; 16 px/24 px text in `rgba(0,0,0,.6)`.

## Motion beats
1. The glow drifts very slightly (±2% position, 12 s loop).
2. The button presses down 1 px on `:active`.
3. Reduced motion: still.

## Bans
- No card shadows inside the frame.
- No coloured grid.
- No second accent colour besides the glow.
- No rounded frame.

## Adaptation slots
- The glow colour (one warm or cool hue).
- The h1 sentence (2 to 3 lines).
- The name and tabs.
- The button label.
- The intro line.

## Design-system roles
Under `ds` (roles.css) the frame, rules, ticks, drafting grid and glow keep their geometry and take the system's paint: the
ground, `--ds-line` for the lines, the ink at 4% for the grid. The h1 takes the display role (the system's sans, size and
tracking), the name and tabs the body size, the intro band the small role, and both glossy buttons the primary role (ink
fill, `--ds-control-h`, `--ds-r-control`, the button size) with the source's sheen and ▶ kept on top. The header's button is
compact: it loses height, not font size. The glow's hue is `--ds-glow`, or the accent tint when the system leaves it unset.

## Accepted exceptions
- `distinct-no-decorative-glow`: the glow stays (owner, decision B, 2026-12-03). It is this section's signature, pinned from
  a library site the curator picked; the rule targets generic decorative glows, not a measured one. It stays one hue, behind
  the h1 only, still under reduced motion.
