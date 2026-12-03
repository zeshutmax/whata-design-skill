# danielsun-frame-hero: a framed column on a drafting grid, with a warm glow

Source: https://danielsun.space/ hero, measured 2026-11-16 at 1440×900.

## Quality bar
The page is drawn like a sheet on a drafting table: a 1200 px column framed by hairlines on a faint grid, small square ticks where the lines cross, and a soft sun glow at the top of the frame. A large, warm serif sentence says who this is. The detail is in the lines, not in decoration.

## Layout (pinned)
- Page background `#fff` with a grid of 1 px lines every 24 px in `rgba(0,0,0,.04)`.
- **Frame:** 1200 px wide, centred, 1 px vertical lines `#e8e8e8` on both sides, running the full page height.
- **Horizontal rules:** 1 px `#e8e8e8` across the full page width at the frame's section breaks (under the header at 52 px, under the hero, under the intro band).
- **Ticks:** 8×8 px squares, 1 px border `#d0d0d0`, white fill, centred on every crossing of a frame line and a rule.
- **Header:** 52 px tall inside the frame. Left: a two-tab pill (active tab black with glossy shading). Centre: the name, 18 px. Right: a glossy black button.
- **Hero panel:** 700 px tall, padding 340 px 24 px 24 px.
  - Glow: a radial gradient at the top centre: `radial-gradient(80% 60% at 50% 0, #ffe14d, 45% of it at 50%, transparent 80%)`, filling the frame's width, with fine grain.
- **H1:** serif, 64 px/72 px, tracking −3 px, weight 400, black, max width 950 px (three lines).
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
