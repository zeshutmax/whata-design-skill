# Step: Pick library sections (`explore-sections`, stage explore)
**Goal:** Choose, with the owner, the 2 to 4 finished library sections the page is built from, and say for each what changes in its adaptation slots.
**Your role:** Choose the page's sections from the library: finished, spec-pinned sections from sites the owner curated. The look comes from them; this step decides which ones, in what order, and what goes in their slots.
**Inputs:** brief-draft  
**Output artifact:** section-pick -> `design/04-explore/section-pick.md`
## Procedure
1. Call list_library_sections. Match sections to the brief's jobs: a hero that carries the primary action, then the sections that answer the visitor's top questions, then a close that captures (the Success section of the brief).
2. Propose 2 to 4 sections, plus one alternative for the hero. For each: why it fits this brief, which slots change and with what (words, pictures, the client's product UI, the canvas within the spec's range, one niche accent), and which of its bans matter here.
3. The option gate (protocol 4) applies here too: the sheet of library sources and rebuilds comes from list_library_sections, but any adapted section or mock-up you show as an option passes `review_design` (local) with zero blockers and none of `distinct-hero-not-template`, `distinct-no-decorative-glow`, `distinct-no-accent-word-headline`, `distinct-eyebrow-restraint`, is scored by one fresh critic from screenshots only (get_studio topic critic), and the owner's 1 to 10 score per option is recorded with `record_taste` (local) (type score).
4. Show the owner one sheet: per section a row with the source (get_library_section's sourceFold, or the live sourceUrl for a lower section) and the rebuild, labelled with the section id. An owner who is not at your keyboard needs the sheet as image files, not links.
5. Write the media plan: for every picture slot, the real photo, video or product UI it will hold and where it comes from. No code-drawn stand-ins for photographs.
6. Write the design system before any section is adapted (`references/sections/TOKENS.md`): every --ds-* token, one ground, one ink, two greys, one accent, two families plus mono, one h2 size, one h3 style, two buttons, two radii, one container and gutter, one section rhythm. Sections keep their source geometry and motion; their paint and type come from these tokens through references/sections/roles.css (class ds on the page root). Skipping this ships a page where every section brings its source's fonts and colours (a client pilot, 2026-11-16: 41 type styles, 13 text colours, 8 radii, 8 button styles).
7. No section fits a need the brief has: take the base kit's part for that role (get_base) in the same tokens, and say so in section-pick.md. Do not design that part from scratch.
## Quick track
Applies only in the quick track (one sitting, no waiting), together with the Sections track part below. In the other tracks ignore this section.
- Read the brief from need-statement.md. Pick the sections yourself: a hero that carries the primary action, two or three sections that answer the visitor's top jobs, a close. Prefer sections whose source shares the niche or the mood; say in one line per section why it fits.
- Show the pick (the sheet of sources beside the adapted rebuilds, or the list with each source's screenshot URL) and ask once, as one lettered question with your pick as (a). Do not wait for the answer: write `Owner pick: ASSUMED, not owner-approved` and go on to the design system and the build. The pick is the first line of OPEN-QUESTIONS.md.
- Write the design system next (TOKENS.md, starting from tokens.example.css in the starter sections): change the ground, ink, accent and families to fit the brief and keep every token defined. Check every text pair with check_contrast.
- A role no section covers (a contact form, a menu, opening hours, a map, a team): take the base kit's part for it (get_base, or references/kit/) in the same tokens, and say so in section-pick.md.
## Ask the owner (only what you cannot default)
- Which sections should the page be built from? (a) recommended: the proposed set in the order shown (b) the proposed set with the alternative hero (c) other sections or another library site; name them
## Tools
- `list_library_sections`: the sections, their sources and adaptation slots
- `get_library_section`: spec, markup and source screenshot for each candidate
- `record_taste` (local): record the owner's 1 to 10 score per option (type score) and their pick (type pick, gate sections) with their words
- `review_design` (local): any adapted section or mock-up shown as an option: zero blockers and none of the option-gate minors (protocol 4)
## Output template
```markdown
# Section pick
Owner pick: (the owner's words, or ASSUMED)

| # | Section id | Source | Why it fits the brief | Slots and their new content | Bans that matter here |
|---|---|---|---|---|---|

## Media plan
| Slot | Real media | Source and licence |
|---|---|---|

## Design system (every --ds-* token; `references/sections/TOKENS.md`)
| Group | Values |
|---|---|
| Families | |
| Type scale (display, statement, h2, h3, lead, body, small, label) | |
| Ink, muted, subtle, accent (with contrast) | |
| Ground, surface, surface-dim, dark, lines | |
| Container, gutter, section rhythm | |
| Radii, control height, buttons | |

## Gaps
(needs no section covers, and the site a new section will be pinned from)
```
## Gates
- [ ] The design system table is complete: every --ds-* token has a value, contrast noted.
- [ ] 2 to 4 sections, each with its slots filled in.
- [ ] The primary action from the brief has a place in a picked section.
- [ ] Every picture slot has real media in the media plan.
- [ ] The owner picked from a sheet beside the sources, or the pick is marked ASSUMED.
## Done when
- section-pick.md lists the sections in order with their slot content, the media plan and the owner's pick.
## Pitfalls
- Changing a section beyond its slots and calling it an adaptation.
- Picking by description without looking at the sources.
- Filling picture slots with code-drawn placeholders.
