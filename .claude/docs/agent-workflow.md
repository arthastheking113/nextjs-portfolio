# Agent workflow

This repo defines three subagents in [`../agents/`](../agents/). They form a simple
pipeline for non-trivial work. Invoke them with the Agent tool (`subagent_type:
"planner" | "developer" | "qc"`).

## The pipeline

```
request → planner → developer → qc → done
             │          │         │
        (read-only)  (edits)  (verifies, read-only)
```

### 1. planner (read-only)
Turns the request into a concrete, file-level plan grounded in the actual code.
Outputs: goal, affected files (edit/create/delete), ordered steps, data/assets,
applicable gotchas, a verification plan, and open questions. **Makes no edits.**
Skip it only for truly trivial changes (a one-line copy edit).

### 2. developer (edits)
Implements the plan following [conventions.md](conventions.md). Reads files before
editing, makes minimal coherent changes, and self-checks with `npm run lint` +
`npm run build`. Hands off a change summary noting what `qc` should scrutinize.

### 3. qc (read-only)
Independently verifies: runs `git diff`, `npm run lint`, `npm run build`; reviews the
diff against the conventions and [../app-knowledge/gotchas.md](../app-knowledge/gotchas.md);
and reports **PASS/FAIL** with ranked `file:line` findings plus the manual checks a
human should run. **Does not fix** — findings go back to the developer.

## When to use which

| Situation | Path |
|---|---|
| One-line copy/text tweak | direct edit → build |
| New project/skill/résumé entry | developer → qc (planner optional) |
| New section, layout change, dependency change, multi-file edit | planner → developer → qc |
| "Is this change safe to merge?" | qc alone on the current diff |
| "How should I approach X?" | planner alone |

## Handoff contract

- **planner → developer:** the developer receives the plan verbatim and should follow
  it; if reality diverges from the plan, note it and adapt rather than silently
  improvising.
- **developer → qc:** the developer states files changed, the lint/build result, and
  specific risks (theme, responsive, nav sync). Never claim a build passed without
  running it.
- **qc → developer:** findings are actionable and ranked blocker → warning → nit. A
  PASS requires build + lint green and zero blockers.

## Definition of done

`npm run build` succeeds, `npm run lint` is clean, the affected UI is correct in
**both light and dark** and on **both mobile and desktop nav**, and any `.claude/` doc
or memory describing changed behavior is updated in the same change. There is no test
suite — manual verification is mandatory.

## Feeding memory

When an agent learns something durable (a preference the user states, a new gotcha, a
decision), record it in [`../memory/`](../memory/MEMORY.md): add/update a fact file and
a one-line pointer in `MEMORY.md`. Keep facts there, not in this playbook.
