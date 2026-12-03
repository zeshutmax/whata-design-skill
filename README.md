# whata.design skill

A web design skill for Claude Code (and any agent that reads Markdown): a designer's process from need to launch,
a Quality Bar of testable rules, recipes that keep bold styles accessible, and named design principles.

[![skills.sh](https://skills.sh/b/zeshutmax/whata-design-skill)](https://skills.sh/zeshutmax/whata-design-skill)

- What it is and how it works: https://whata.design/skill/
- The library it is built on: https://whata.design/library/
- Version: 2026-12-03 (c6e7cdc)

## Install

Claude Code, for all your projects:

```bash
git clone https://github.com/zeshutmax/whata-design-skill ~/.claude/skills/whata-design
```

Or for one project, from its root:

```bash
git clone https://github.com/zeshutmax/whata-design-skill .claude/skills/whata-design
```

Then ask Claude to design or review a homepage; the skill loads when the task matches. Update with `git pull` in that folder.

With the skills CLI (Claude Code, Codex, Cursor and other agents; listed on skills.sh):

```bash
npx skills add zeshutmax/whata-design-skill
```

Or as a Claude Code plugin, with the MCP server included (it asks for your free key from https://whata.design/mcp/):

```bash
claude plugin marketplace add zeshutmax/whata-design-skill
claude plugin install whata-design@whata-design
```

Then run `/plugin configure whata-design@whata-design` inside Claude Code to enter the key.

Other agents: point them at `SKILL.md` and let them read `references/` as the steps ask.

## What is inside

- `SKILL.md`: the operating protocol (process, honesty rules, how to ask the owner, the Quality Bar).
- `references/steps/`: one file per step.
- `references/rules/`: the testable rules, by group.
- `references/recipes/`: stylish looks that pass the rules.
- `references/sections/`: five finished starter sections (hero, statement, features, FAQ, close) measured from real sites, with
  their specs, markup in placeholder copy and the shared CSS and JS. The default `sections` track builds a page from them.
- `references/kit/`: the audited base kit (header with a real mobile menu, heroes, features, FAQ, form, footer).
- `references/principles.md`, `taxonomy.md`, `trends.md`, `GUIDE.md` and `guide.json` (everything in one file, for tools).

The MCP server (the live library, measured sections with their markup, rules and recipes as tools) is hosted and free with a key:
https://whata.design/mcp/. With Claude Code:

```bash
claude mcp add --transport http whata https://mcp.whata.design/mcp --header "Authorization: Bearer <your key>"
```

## Licence

Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0). Use it in your own and your clients' projects; do not resell
the guide itself. See LICENSE.
