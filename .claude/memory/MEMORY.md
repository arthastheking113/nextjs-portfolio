# Agent Memory — lan-le-portfolio

This is the durable, evolving memory the repo's agents (`planner`, `developer`,
`qc`) read at the start of work and extend over time. It complements — does not
duplicate — the deep reference in `../app-knowledge/` and the playbooks in `../docs/`.

**Load order:** read this index, then open the memory files relevant to the task.

## How to use this store

- Each file below holds **one durable fact or lesson** with frontmatter
  (`name`, `description`, `metadata.type`). Types: `project`, `reference`,
  `convention`, `feedback`, `issue`.
- When you learn something durable (a new convention the user prefers, a gotcha you
  hit, a decision made), **add or update a file here and add a one-line pointer
  below.** Keep the fact in the file, not in this index.
- Before adding, check for an existing file that already covers it — update rather
  than duplicate. Delete facts that become false (e.g. if a documented bug is fixed).
- Link related memories inline with `[[name]]` (the target file's `name:` slug).
- Convert relative dates to absolute (e.g. "2026-07-17"), and prefer linking to
  `../app-knowledge/` or `../docs/` for long explanations instead of repeating them.

## Index

- [Project overview](project-overview.md) — what the site is, who it's for, where it lives.
- [Tech stack](tech-stack.md) — framework/lib versions and the Pages-Router constraint.
- [Conventions](conventions.md) — the coding patterns to match in every change.
- [Data locations](data-locations.md) — which component array holds which piece of content.
- [Known issues](known-issues.md) — orphaned hook, misspelled folder, `#`-in-id anchors, etc.
- [Workflow](workflow.md) — how planner → developer → qc hand off, and the verify bar.
