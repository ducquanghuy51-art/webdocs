# fast*.js Mathematical & STEM Ecosystem (12 Packages)

Zero-dependency, pure ESM libraries for Node.js (`>=20.11.0`) and browsers, sharing a unified `Pure Functional + Thin Context Store` architecture, 12 error codes, 12 WCAG AA themes (10 standard `./themes` APIs), and `SceneIR` (`SvgDriver` + `CanvasDriver`).

## Projects

### Toán học (4 gói)
| Project | Package | Focus | Docs |
| :--- | :--- | :--- | :--- |
| [fastgeo](./fastgeo) | `fastgeo` | Analytic 2D/3D geometry & vector drivers | [docs](./fastgeo/docs/README.md) |
| [fastcalc](./fastcalc) | `fastcalc` | Real-variable calculus & 2D/3D math graphics | [docs](./fastcalc/docs/README.md) |
| [fastgraph](./fastgraph) | `fastgraph` | Exact-arithmetic graph theory, discrete geometry & SVG/Canvas | [docs](./fastgraph/docs/README.md) |
| [faststats](./faststats) | `faststats` | Deterministic statistics, SceneIR & SVG/Canvas drivers | [docs](./faststats/docs/README.md) |

### Vật lý (4 gói)
| Project | Package | Focus | Docs |
| :--- | :--- | :--- | :--- |
| [fastmechanicdynamics](./fastmechanicdynamics) | `fastmechanicdynamics` | Kinematics, particle/rigid-body dynamics, energy & mechanical waves | [docs](./fastmechanicdynamics/docs/01-getting-started.md) |
| [fastthermodynamics](./fastthermodynamics) | `fastthermodynamics` | Molecular kinetic theory, ideal gas, laws I–II & thermal cycles | [docs](./fastthermodynamics/docs/01-getting-started.md) |
| [fastelectromagnetics](./fastelectromagnetics) | `fastelectromagnetics` | Electrostatics, DC/AC circuits, magnetism, induction & EM waves | [docs](./fastelectromagnetics/docs/01-getting-started.md) |
| [fastnuclearquantum](./fastnuclearquantum) | `fastnuclearquantum` | Photoelectric effect, Bohr atom, X-ray, nuclear binding & decay | [docs](./fastnuclearquantum/docs/01-getting-started.md) |

### Hóa học (4 gói)
| Project | Package | Focus | Docs |
| :--- | :--- | :--- | :--- |
| [fastgeneralchemistry](./fastgeneralchemistry) | `fastgeneralchemistry` | Atomic structure, periodic trends, bonding, redox, thermo, kinetics, pH & electrochemistry | [docs](./fastgeneralchemistry/docs/01-getting-started.md) |
| [fastinorganicchemistry](./fastinorganicchemistry) | `fastinorganicchemistry` | Halogens, N/S, metallurgy, Group IA/IIA, hard water & transition complexes | [docs](./fastinorganicchemistry/docs/01-getting-started.md) |
| [fastorganicchemistry](./fastorganicchemistry) | `fastorganicchemistry` | Hydrocarbons, alcohols/phenols, carbonyls, esters/lipids, carbs, amines, polymers & IR/MS | [docs](./fastorganicchemistry/docs/01-getting-started.md) |
| [fastappliedchemistry](./fastappliedchemistry) | `fastappliedchemistry` | Fire safety, NPK fertilizers, petroleum refining, mechanisms, VB/CFT & cheminformatics | [docs](./fastappliedchemistry/docs/01-getting-started.md) |

## Workspace Commands

```bash
npm run lint:all          # Run TypeScript typecheck across all 12 packages
npm run test:all          # Run test suites across all 12 packages
npm run build:all         # Build all 12 packages
npm run atlas:verify      # Sync JSAtlas libraries and verify all MWE examples
npm run atlas:build       # Typecheck and build JSAtlas
npm run atlas:dev         # Start JSAtlas explorer on port 3001
```

## Workspace Directories

- `AGENTS.md` & `PACKAGE-STRUCTURE-RULES.md`: Mandatory architecture, naming, SceneIR, theme, and MWE rules
- `JSAtlas/`: Interactive API explorer & Web Worker sandbox (`http://localhost:3001`)
- `docs-portal/`: Unified VitePress documentation portal (`/geo/`, `/calc/`, `/graph/`, `/stats/`, `/mechanics/`, `/thermo/`, `/em/`, `/nuclear/`, `/chem-general/`, `/chem-inorganic/`, `/chem-organic/`, `/chem-applied/`)
- `docs/`: Workspace audit reports, guides, and standardization plans
- `scripts/`: Workspace orchestration scripts (`run-all.mjs`)
- `llms.txt`: Ecosystem summary for AI/LLM assistants
- `tsconfig.base.json`: Shared TypeScript compiler baseline
