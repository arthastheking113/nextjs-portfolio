---
name: workflow
description: How the planner/developer/qc agents hand off and the bar for "done".
metadata:
  type: convention
---

Default pipeline for non-trivial work: **planner → developer → qc**.

- **planner** (read-only) investigates and returns a step-by-step plan grounded in
  real files. No edits. Defined in `../agents/planner.md`.
- **developer** implements the plan, matching [[conventions]], and self-checks with
  `npm run lint` + `npm run build`. Defined in `../agents/developer.md`.
- **qc** independently verifies: build + lint pass, diff respects conventions and
  avoids [[known-issues]], docs updated if needed. Reports PASS/FAIL with
  `file:line` findings; does not fix. Defined in `../agents/qc.md`.

Trivial changes (a one-line copy edit) can skip straight to a direct edit + build.

**Definition of done:** `npm run build` succeeds, `npm run lint` is clean, the
affected section renders correctly in **both light and dark** and on **both mobile
and desktop nav**, and any doc/memory affected by the change is updated in the same
commit. There is no test suite — manual verification is mandatory, not optional.

Playbook: `../docs/agent-workflow.md`.
