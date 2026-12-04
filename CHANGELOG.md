# Changelog

## 1.20261204.0 (2026-12-04)

- Eleven new library sections for the parts a small business page needs, each measured from a library site and rebuilt with neutral copy: a booking form with places to tick, a contact enquiry, a clinic's fee list, a dark three-plan pricing table, a cafe menu, an hours and contact table, a map with directions, a team grid, an events schedule, a donation form and a portrait gallery.
- A new section role, team (the people, with portraits), so recommend can offer a team section when the brief asks for one.

## 1.20261203.3 (2026-12-03)

- A second starter hero, butter-hero-type, is now the hero for a business: one object from the business itself on the top half (a kiln, a menu card, a contact sheet, a bookshelf), one line of very large type, a short sentence and one dark button. danielsun-frame-hero stays the hero for a software product. Paste one of them, never both; the starter README says which.
- butter-hero-type ships ready: a phone menu, no remote images (a drawn placeholder object to replace with the business's own), neutral copy, and a clean width check at 320, 390, 768 and 1440 px and at 200% text.
- references/sections/assemble.mjs turns a page into one self-contained file (node assemble.mjs page.html index.html), so you never paste or read the section CSS and JS by hand.
- tokens.example.css now sizes the display type for the one-line business hero; it says how to step it down for the software hero's three-line sentence.

## 1.20261203.2 (2026-12-03)

- The skill names the MCP server's merged tools: a reference's design system comes from get_site (format tokens, css or design-md), the critic's brief from get_studio (topic critic), and code-made backdrops from get_base (backdrop).
- With the MCP server connected, recommend finds sites in the brief's own niche and says plainly when the library has few, and every list tool returns the same short shape.

## 1.20261203.1 (2026-12-03)

- A quick track is the default for a short request: the page is built in one sitting from the starter sections, and every taste question and unconfirmed fact is left in design/OPEN-QUESTIONS.md instead of waited on.
- A five-step quick start at the top of SKILL.md.
- Checks you can run without the team's local server: a manual review checklist (references/MANUAL-REVIEW.md), and a table saying what to do instead of each tool marked (local).
- The starter sections build a working page that passes the width check at 320 px, with a neutral token file and a phone menu.
- Internal notes, repository paths and tools that do not exist were removed from the public text.

## 1.20261203.0 (2026-12-03)

- Five finished starter sections and the base kit ship in references/, so a page can be built with no server.
- Installs as a Claude Code plugin from its own marketplace, or with the skills CLI.
- Points to the hosted MCP server (free with a key) for the whole library and every pinned section.

## 1.20261117.0 (2026-11-17)

- First public edition: the design process, the testable rules, the style recipes and the design principles, under CC BY-NC 4.0.
