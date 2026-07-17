# Docs — how to work on lan-le-portfolio

Operational playbooks: step-by-step procedures for common tasks. For "how does the
code work?" see [`../app-knowledge/`](../app-knowledge/README.md); for quick durable
facts see [`../memory/MEMORY.md`](../memory/MEMORY.md).

## Contents

| File | Use it when you need to… |
|------|--------------------------|
| [getting-started.md](getting-started.md) | Install, run, build, and lint the project. |
| [conventions.md](conventions.md) | Know the coding style/patterns to follow. |
| [adding-content.md](adding-content.md) | Add a project, skill, résumé entry, or whole section. |
| [deployment.md](deployment.md) | Build and ship the site. |
| [agent-workflow.md](agent-workflow.md) | Run the planner → developer → qc pipeline. |

## Quick reference

```bash
npm install      # install deps
npm run dev      # http://localhost:3000
npm run lint     # eslint . (ESLint 9 flat config, eslint-config-next)
npm run build    # standalone production build
npm run start    # serve the build
```

No tests, no typecheck. "Done" = build passes + lint clean + looks right in both
light and dark, on mobile and desktop. See [agent-workflow.md](agent-workflow.md).
