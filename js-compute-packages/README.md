# fast*.js Mathematical & STEM Ecosystem

Zero-dependency, pure ESM libraries for Node.js (`>=20.11.0`) and browsers, sharing a unified directory structure, naming convention, error contract, and 10 display themes.

## Projects

| Project | Package | Focus | Docs |
| :--- | :--- | :--- | :--- |
| [fastgeo.js](./fastgeo.js) | `fastgeo` | Analytic 2D/3D geometry & vector drivers | [docs](./fastgeo.js/docs/README.md) |
| [fastcalc.js](./fastcalc.js) | `fastcalc.js` | Real-variable calculus & 2D/3D math graphics | [docs](./fastcalc.js/docs/README.md) |
| [fastgraph.js](./fastgraph.js) | `@fastgraph/core` | Exact-arithmetic graph theory, discrete geometry & TikZ/SVG/Canvas | [docs](./fastgraph.js/docs/README.md) |
| [faststat.js](./faststat.js) | `faststats-js` | Deterministic statistics, SceneIR & LaTeX/TikZ codegen | [docs](./faststat.js/docs/README.md) |

## Workspace Commands

```bash
npm run verify:structure  # Check structure, naming, metadata, exports, and markdown links
npm run lint:all          # Run linters across all 4 projects
npm run test:all          # Run test suites across all 4 projects
npm run build:all         # Build all 4 projects
npm run verify:all        # Run full ecosystem verification
```

## Workspace Directories

- `PACKAGE-STRUCTURE-RULES.md`: Mandatory directory structure, file naming, and code naming rules (for AI & developers)
- `docs-portal/`: Unified VitePress documentation portal (`/geo/`, `/calc/`, `/graph/`, `/stat/`)
- `plans/`: Ecosystem audit reports and standardization plans
- `scripts/`: Workspace orchestration scripts (`run-all.mjs`)
- `llms.txt`: Ecosystem summary for AI/LLM assistants
- `tsconfig.base.json`: Shared TypeScript compiler baseline
