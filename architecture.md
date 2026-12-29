# Cold Coffee — architecture and design

## Architecture
The repository is an empty Vite + React + TypeScript application. The MVP is a static browser app. It calls the public GitHub REST API directly with anonymous requests; no server, auth, database, secret or paid API is required. Profile and repository details are requested once; bounded parallel public endpoints enrich selected repository evidence (README and detailed language maps) with partial failure handling. A rule-based local builder composes a reviewable resume strictly from returned GitHub facts and user-entered form data. User edits can be persisted in browser `localStorage` under a username-scoped key; no data leaves the user's device except public GitHub reads and the selected browser print dialog.

Primary modules: `src/lib/github.ts` validates and retrieves evidence and computes language/skill signals; `src/lib/resume.ts` owns resume types, honest draft composition and local persistence helpers; `src/components/ResumePreview.tsx` renders the three print templates; `src/App.tsx` coordinates the staged journey and editing; `src/index.css` provides responsive screen styling and print-safe export rules.

Runtime: Vite development server, TypeScript strict checks, production static build; no project credentials or environment variables. `npm run test` exercises validation and draft/evidence logic.

## Design direction
Three concise directions considered: Swiss editorial product studio (chosen); warm, restrained engineering notebook; utilitarian recruiting form. The selected direction is the Swiss/editorial system to match the requested serious, precise developer tool.

- **Design movement:** Swiss editorial typography with the quiet precision of a technical field notebook.
- **Core principles:** evidence before embellishment; strong type hierarchy; calm, neutral surfaces; reveal complexity at the moment it is useful.
- **Color philosophy:** warm white canvas and near-black ink establish trust, cool neutrals organize information, and a restrained coffee-brown accent signals deliberate action.
- **Layout paradigm:** a left-aligned editorial landing page, a narrow sticky progress rail on desktop, and deliberate split panes for repo exploration and resume authoring; mobile collapses into a single readable column.
- **Signature elements:** a small coffee-ring/bean-like mark; monospaced evidence labels; fine rules and numbered stages that make provenance visible.
- **Interaction philosophy:** predictable forms, clear progress, minimal motion, direct validation and recoverable failure states; no inert controls.
- **Animation:** brief opacity/translate transitions only; respect reduced-motion preferences; no decorative looping.
- **Typography system:** system sans for readable product UI, editorial serif display for the wordmark/headlines, system monospace for small source/status labels. No external font dependency.
- **Brand essence:** public proof into a resume a developer can stand behind; exacting, warm, candid.
- **Brand voice:** concise and evidence-led. Examples: “Make your public work count.” “A draft, not a verdict. Every line is yours to review.”
- **Wordmark & mark:** the Cold Coffee wordmark paired with a compact coffee-bean glyph made from two asymmetric ovals; inline SVG keeps the mark lightweight.
- **Signature brand color:** muted espresso `#8a5a3b`, used sparingly for primary actions, active states and progress.
