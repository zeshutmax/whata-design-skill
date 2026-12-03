# Starter sections

Five finished homepage sections, one per role, pinned from sites in the whata.design library and rebuilt to their measured
values. They are the free starting point of the `sections` track; the hosted MCP server (https://whata.design/mcp/) serves
the whole set.

| Role | Section | Files |
|---|---|---|
| hero | `danielsun-frame-hero` | `sections/danielsun-frame-hero/spec.md`, `sections/danielsun-frame-hero/section.html` |
| statement | `butter-statement` | `sections/butter-statement/spec.md`, `sections/butter-statement/section.html` |
| features | `butter-feature-cards` | `sections/butter-feature-cards/spec.md`, `sections/butter-feature-cards/section.html` |
| faq | `mckp-faq` | `sections/mckp-faq/spec.md`, `sections/mckp-faq/section.html` |
| close | `fallengrey-close` | `sections/fallengrey-close/spec.md`, `sections/fallengrey-close/section.html` |

How to use them:
1. Write the design system first (`TOKENS.md`): every `--ds-*` token. Sections keep their geometry and motion; paint and type
   come from the system.
2. Copy `sections.css`, `roles.css` and `sections.js` into the build, put the `--ds-*` tokens and the class `ds` on the page
   root, then the markup of each section you use.
3. Change only what each spec lists under **Adaptation slots**. The markup carries neutral placeholder copy (Northline, a
   made-up product): replace every word with the client's own.
4. Check the result: every width from 320 px, 200% text, and the rules in `references/rules/`.
