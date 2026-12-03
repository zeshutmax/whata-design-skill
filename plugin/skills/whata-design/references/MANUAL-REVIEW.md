# The manual review

What the local server's `review_design` (local) checks automatically, done by hand with a browser. Use it wherever a step says
"review" or names `review_design` (local). Record each check in `design/qa-report.md` as passed, failed (with the rule id) or
not checked, and say the review was manual. A clean manual review still means "no failure found", not "accessible"
(protocol 3.3).

You need: a browser with developer tools, or a headless browser (Playwright or Puppeteer) if you cannot see the page; an
automated checker if you can run one (axe-core through `npx @axe-core/cli <url>`, or Lighthouse's accessibility audit). Serve
the page over http (any static file server), not `file://`, so fonts and scripts load as they will live.

## 1. Load it and look (every check below assumes this passed)
- The page loads with no console errors, every image and font loads (no 404 in the network panel), and the text is the real
  copy, not a placeholder or an error page.
- Screenshot it at 1440x900 and 390x844. Look at the screenshots, not the code: what the owner and the critic will judge.

## 2. Widths and text size (blockers `a11y-reflow`, `a11y-resize-text`, `a11y-text-spacing`)
- At 320, 390, 768 and 1440 px wide: the page never scrolls sideways (`document.documentElement.scrollWidth` equals the
  window width), nothing is clipped, nothing overlaps.
- At 320 px with text at 200% (browser zoom on the text only, or `html { font-size: 200% }`): the same holds, and no text is cut
  off inside a fixed-height box.
- With WCAG text spacing applied (line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em, for
  example with a bookmarklet or injected CSS): no text is clipped or hidden.

## 3. Keyboard (blockers `a11y-keyboard`, `a11y-no-keyboard-trap`, `a11y-focus-visible`, `a11y-focus-order`, `a11y-focus-not-obscured`, `a11y-bypass-blocks`)
- Tab through the whole page from the address bar: a skip link comes first and works; every link, button and field is reached
  in reading order; the focus ring is always visible; nothing focused sits hidden under a sticky header; you can always tab
  out (menus, dialogs, carousels).
- Open and close the phone menu with Enter or Space and Escape at 390 px; focus moves into it and back to its button.

## 4. Names, structure and language (blockers `a11y-name-role-value`, `a11y-semantic-structure`, `a11y-link-purpose`, `a11y-alt-text`, `a11y-lang`, `a11y-page-title`, `a11y-labels-instructions`)
- Run axe or Lighthouse and fix every serious and critical finding.
- One `h1`; headings go down one level at a time (h2 for each section, h3 inside); `<html lang>` is set; the title says what
  the page is.
- Every button and link has a name that matches its visible label; icon-only controls have a label; every image has alt text
  that says what it shows, or `alt=""` when it is decoration.
- Every form field has a visible label; errors say what is wrong and how to fix it, next to the field, and are announced.

## 5. Colour and contrast (blockers `a11y-contrast-text`, `a11y-non-text-contrast`, `a11y-color-not-only`)
- Body text 4.5:1 against its background, large text and UI parts (field borders, focus rings, icons that carry meaning) 3:1.
  Use `check_contrast` with each pair's role, including text over photos and over gradients at their worst point.
- Nothing is told by colour alone (a required field, an error, a link inside text has an underline).

## 6. Targets and motion (blockers `a11y-target-size`, `a11y-pause-stop-hide`, `a11y-flashes`, `a11y-pointer-gestures`, `a11y-dragging`)
- Every tap target is at least 24x24 px or has that much space around it.
- Anything that moves on its own for more than 5 s (a marquee, a carousel, a video loop) has a visible pause; with
  `prefers-reduced-motion: reduce` (emulate it in developer tools) motion stops or becomes a fade; nothing flashes more than
  three times a second.
- Anything done by dragging or a multi-finger gesture also works with a single tap or click.

## 7. Without JavaScript (blocker `brand-server-rendered-content`)
- Turn JavaScript off and reload: the content, the headings and the main action are still there and readable. Animations
  may be missing; text and links may not.

## 8. Media and status (blockers `a11y-captions`, `a11y-audio-control`, `a11y-audio-description`, `a11y-status-messages`)
- Video with speech has captions; nothing plays sound on its own; a form's success or error message is announced (a
  `role="status"` or `role="alert"` region).

## 9. Distinctiveness (minors the option gate names)
Look at the 1440 screenshot of the first screen and check, by eye:
- `distinct-hero-not-template`: not a centred stack of eyebrow, headline, two buttons and a row of three cards.
- `distinct-no-decorative-glow`: no soft coloured glow or blob behind the headline that carries no meaning.
- `distinct-no-accent-word-headline`: no single word of the headline set in an accent colour, italic or gradient.
- `distinct-eyebrow-restraint`: small labels over headings on at most a few sections, not every one.
A recorded exception (in the direction file, or in a pinned section's spec under "Accepted exceptions") lets one pass.

## What a person still has to do
A screen-reader pass (VoiceOver or NVDA), real phones, and testing with the people the page is for. List them as not done
in the QA report until someone does them.
