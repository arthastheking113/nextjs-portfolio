# `.claude/` — agent operating manual for lan-le-portfolio

This directory configures how Claude Code (and any subagent) works in this repo.
The root [`CLAUDE.md`](../CLAUDE.md) is the always-loaded entry point; everything
here is the deeper library it points into.

## Layout

```
.claude/
├── README.md              ← you are here
├── agents/                ← specialized subagent definitions
│   ├── planner.md         ← read-only planning agent
│   ├── developer.md       ← implementation agent
│   └── qc.md              ← quality-control / verification agent
├── memory/                ← durable, evolving facts (append over time)
│   ├── MEMORY.md          ← the index — load this first
│   ├── project-overview.md
│   ├── tech-stack.md
│   ├── conventions.md
│   ├── data-locations.md
│   ├── known-issues.md
│   └── workflow.md
├── app-knowledge/         ← deep technical reference ("how the code works")
│   ├── README.md
│   ├── overview.md
│   ├── architecture.md
│   ├── page-composition.md
│   ├── components.md
│   ├── content-data.md
│   ├── styling-and-theming.md
│   ├── contact-form-emailjs.md
│   └── gotchas.md
└── docs/                  ← operational playbooks ("how to work on it")
    ├── README.md
    ├── getting-started.md
    ├── conventions.md
    ├── adding-content.md
    ├── deployment.md
    └── agent-workflow.md
```

## What goes where (so the three don't overlap)

| Directory        | Purpose                                   | Answers…                          |
|------------------|-------------------------------------------|-----------------------------------|
| `app-knowledge/` | Technical encyclopedia of the codebase    | "How does *X* work?"              |
| `docs/`          | Task playbooks and procedures             | "How do I *do* X?"                |
| `memory/`        | Short durable facts agents read & extend  | "What must I not forget?"         |

When you learn something durable, add it to `memory/` (and link out to the fuller
explanation in `app-knowledge/` or `docs/`). When you document *how the code works*,
put it in `app-knowledge/`. When you document *a procedure*, put it in `docs/`.

## The agents

Three subagents (in `agents/`) form the default pipeline for non-trivial work:

1. **planner** — investigates and returns a step-by-step plan. No file edits.
2. **developer** — implements the plan, following repo conventions.
3. **qc** — verifies the result (`npm run build`, `npm run lint`, convention and
   gotcha checks) and reports pass/fail with specifics.

Invoke them with the Agent tool (e.g. `subagent_type: "planner"`). See
[`docs/agent-workflow.md`](docs/agent-workflow.md) for how they hand off.

## Keeping this current

These files describe the code as it is. If you change the architecture, add a
section, or fix one of the documented gotchas, **update the relevant file in the
same change** so the next agent isn't misled. `CLAUDE.md` and `memory/MEMORY.md`
are the highest-traffic files — keep them honest.
