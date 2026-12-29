# Cold Coffee — Brand Kit Comparison

> Compare the existing ChatGPT-authored `BRAND_KIT.md` on `design/mobbin-editorial-refresh` with the independent `BRAND_KIT_CLAUDE.md` proposal. This review uses repository structure, product requirements, components, CSS and Mobbin's public website.
>
> Repository note: `BRAND_KIT.md` exists on the design branch but was not present on `main` at the time of inspection. These deliverables are being added to the design branch beside the original; the original is not overwritten.

## 1. Executive summary

Neither specification is stronger in every category.

- Existing `BRAND_KIT.md` is stronger on product-specific guardrails, evidence provenance, user control, implementation discipline and alignment with Cold Coffee's architecture.
- Independent `BRAND_KIT_CLAUDE.md` is stronger on exact Mobbin-like neutral color values, measurable layout/component dimensions, responsive breakpoints and the separation between app UI and resume document.
- The hybrid combines the existing kit's trust model and implementation constraints with the independent proposal's more measurable visual specification.

**Final direction:** white `#FFFFFF`, near-black `#141414`, secondary grey `#707070`, subtle neutral borders and restrained surface greys. This intentionally matches Mobbin's visible neutral language while retaining Cold Coffee's own evidence labels, workflow and resume-document design.

## 2. Repository and product evidence

### 2.1 Inspected repository structure

The project is a Vite + React + TypeScript single-page application.

| File | Responsibility |
|---|---|
| `src/App.tsx` | Landing → profile → setup → editor flow; state, validation, editing, persistence and export |
| `src/components/RepoExplorer.tsx` | Search, language filter, sort, fork filter, selection and expandable evidence |
| `src/components/ResumePreview.tsx` | Classic ATS, Modern Professional and Technical Minimal templates |
| `src/index.css` | App styling, responsive rules and print styling |
| `src/lib/github.ts` | Public GitHub API reads and evidence analysis |
| `src/lib/resume.ts` | Resume model, deterministic draft composition and local persistence |
| `requirements.md` | Product workflow and trust requirements |
| `architecture.md` | Technical architecture and design direction |
| `AGENTS.md` | Coding-agent constraints and quality bar |

### 2.2 Product constraints that shape design

- GitHub profile and repository data are public API evidence.
- User-entered experience, education and certifications must remain distinguishable from GitHub-derived facts.
- The documented architecture describes deterministic local draft composition, no backend/account system, browser-local persistence and browser Print / Save as PDF.
- The PDF must be selectable text, not a screenshot.
- Three templates and optional resume sections are supported.
- GitHub rate limits and partial repository enrichment are real states.
- README and architecture currently state there is no AI/Groq integration. The product owner has separately stated a Groq API key is configured. An environment variable alone does not prove a live generation path is wired. Before any future UI claims AI-backed generation, verify the source-code call path and exact deployment configuration. This brand kit does not assume a feature the inspected source does not establish.

### 2.3 Current design weaknesses

1. Current CSS uses a warm espresso/brown direction and beige paper-like hero illustration, unlike Mobbin's neutral white/graphite presentation.
2. Typography mixes Inter, a serif stack and monospace. The existing kit proposes DM Sans + Instrument Serif, but the current stylesheet does not consistently implement that pairing.
3. Components use several small radius values without one unified token scale.
4. Profile metrics, evidence labels, repository filters and resume sections need a consistent hierarchy.
5. The landing illustration is a constructed evidence note, not a real product screenshot. Future art direction should prefer truthful product UI previews.
6. App typography and exported document typography need separate rules.
7. Agents need exact measurements and one token source, not only aesthetic adjectives.

## 3. Mobbin reference observations

The live public Mobbin homepage was inspected. Its structure uses confident headline typography, restrained navigation, a neutral canvas, screenshot-led product storytelling, curated content sections and repeated visual examples. Its categories include Apps, Sites, Screens, Flows, Animations and UI Elements. Product imagery carries the visual story instead of decorative gradients.

Independent public design captures identify Mobbin's core interface colors as white `#FFFFFF`, near-black `#141414` and secondary grey around `#707070`. Its primary typeface is a self-hosted Saans family. These are third-party measurements, not an official downloadable brand manual. The hybrid adopts the visible neutral palette but does not copy the proprietary font.

## 4. Category-by-category evaluation

| Category | Stronger specification | Why | Retain from the other | Conflicts / unnecessary decisions |
|---|---|---|---|---|
| Brand identity | Existing `BRAND_KIT.md` | Defines the evidence-to-resume promise, audience trust, provenance and user control in product terms. | Independent proposal's concise positioning and brand architecture. | Avoid generic AI resume positioning. |
| Typography | Tie; independent for precision | Existing kit has editorial contrast (DM Sans + Instrument Serif); independent has a more controlled sans hierarchy and measurable scale. Neither exactly matches Mobbin's proprietary Saans. | Keep existing editorial contrast only as a tightly scoped accent. | Do not mix Inter, DM Sans, Instrument Serif, Georgia and system fonts without clear roles. |
| Color | Independent proposal | Neutral core matches Mobbin more closely and provides exact semantic values. | Existing kit's status semantics and no-decorative-color rule. | Warm beige and coffee accent are not the requested visual direction. |
| Layout | Independent proposal | Defines 12/8/4-column grids, gutters, reading widths and screen composition. | Existing kit's shared alignment rule. | Large marketing gaps must not waste editor space. |
| Components | Tie | Existing kit covers semantics and states; independent proposal specifies dimensions, radii and row geometry. | Combine semantic behavior with exact measurements. | Avoid inconsistent 4/7/8px radii. |
| UX | Existing `BRAND_KIT.md` | Protects provenance, user edits, progressive disclosure, partial data and no fabricated claims. | Independent screen-by-screen architecture and editor/preview split. | Minimalism must not hide evidence or validation. |
| Responsiveness | Independent proposal | More concrete breakpoints, gutters and layout transitions. | Existing reflow-first principle. | Do not force a cramped two-column editor on tablets. |
| Accessibility | Existing `BRAND_KIT.md` | Comprehensive keyboard, semantic, focus, contrast, async and touch requirements. | Independent 320px reflow, 200% zoom and explicit contrast values. | Hybrid raises target to WCAG 2.2 AA where practical. |
| Maintainability | Existing `BRAND_KIT.md` | Prohibits CSS override accumulation and protects application logic. | Independent centralized token map and no-new-dependency rule. | Never maintain two competing token sets. |
| Product fit | Existing `BRAND_KIT.md` | Maps directly to product trust and actual features. | Independent print/PDF specs and stage-specific layout. | Do not promise server PDF, AI generation or ATS guarantees without implementation proof. |

## 5. Major hybrid decisions

### 5.1 Adopt Mobbin's neutral foundation

Use `#FFFFFF`, `#141414` and `#707070` as dominant colors, with `#D8D8D8` and `#EBEBEB` for dividers and `#F7F7F7` for subtle grouping.

Reason: this directly meets the requested Mobbin color similarity, lets repository evidence and the resume be the visual content, and removes the warm paper/espresso direction. Status colors remain available only for real functional states.

### 5.2 One UI font family, limited editorial contrast

Use Inter/system sans for product UI. Georgia may appear in one short landing-page display moment or wordmark only; never in forms, metadata or dense lists.

Reason: Mobbin's site is predominantly sans and its Saans typeface is proprietary. Inter is already present in the project stylesheet and avoids unnecessary font dependencies. The older kit's editorial character is retained only where it helps brand expression.

### 5.3 Compact, shared, responsive layout

Use a 1200px workflow max, 1240px landing max, 720px reading measure, 4px spacing base and explicit breakpoints.

Reason: Mobbin's composition is disciplined, but Cold Coffee has denser task content than a marketing page. A profile/repository flow and responsive split editor fit the actual job better than copying Mobbin's screenshot galleries.

### 5.4 Dividers before cards

Repository rows use separators. Panels are reserved for separate work areas such as the preview stage or focused form group. Standard controls use 8px radius; panels 12px.

Reason: repositories are a scanning task, not a card gallery. The editor needs a clear boundary between controls and paper, not a nest of containers.

### 5.5 Preserve the evidence model

Keep GitHub evidence, user-supplied facts and editable draft copy visibly distinct.

Reason: this is Cold Coffee's primary trust differentiator and is explicitly supported by requirements.md, github.ts and resume.ts. A polished but untraceable resume is a product failure.

### 5.6 Separate app UI from resume document

App surfaces use the Mobbin-inspired neutral UI; the resume uses a document-specific type and print system.

Reason: a resume is a professional document, not an app screenshot. It must be selectable, ATS-conscious and visually consistent between preview and print.

## 6. Conflicts resolved

| Conflict | Resolution |
|---|---|
| Warm white/beige vs white canvas | Use pure white `#FFFFFF` as primary canvas; grey only for secondary stages. |
| Espresso accent vs monochrome | Remove espresso as brand accent; use graphite for primary actions. |
| DM Sans + Instrument Serif vs Inter/system | One sans UI family; serif only for rare display use. |
| 7px vs 8px controls | Standardize controls at 8px. |
| 10–12px panels vs 12–16px surfaces | Panels 12px; preview stage 16px. |
| 1160–1240px widths | Workflow 1200px; landing 1240px; reading 720px. |
| Desktop split editor vs responsive collapse | Split only when usable; stack or use tabs below 1024px. |
| Generic PDF language vs browser print architecture | Say browser Print / Save as PDF unless implementation changes. |
| AI implication vs local deterministic composition | UI copy describes the verified code path, not the presence of an environment variable. |

## 7. Explicitly rejected alternatives

- Warm coffee-brown / beige as the dominant palette.
- Neon, gradients, glassmorphism, glow, decorative blobs and heavy shadows.
- Mobbin logo, proprietary font, screenshots, assets or literal page clone.
- Multiple competing UI font families.
- Large rounded cards around every repository, metric and paragraph.
- Fake confidence scores, metrics, testimonials and demo profiles.
- Skill bars, star ratings and arbitrary percentages in the PDF.
- Guaranteed ATS claims.
- Server-side PDF claims when export is browser print.
- AI generation claims without a verified implementation path.

## 8. Hybrid acceptance criteria

1. The palette visibly matches Mobbin's white/graphite/grey neutrality.
2. Every screen uses one type and spacing system.
3. Repository discovery is dense but scannable.
4. Evidence provenance is unmistakable.
5. Editor and preview work at desktop and mobile widths.
6. Exported document is selectable and consistent with preview.
7. Accessibility is a release criterion.
8. Existing functionality is preserved during visual implementation.
9. No undocumented one-off tokens.
10. A coding agent can implement without inventing missing decisions.

## 9. References

- Mobbin public website: https://mobbin.com/
- Independent Mobbin color/type measurement: https://fasterui.com/sites/mobbin-com
- Independent Mobbin design-system measurement: https://emblematic.dev/sites/mobbin.com
- Product source: requirements.md, architecture.md, AGENTS.md and the source files listed above.

Third-party measurements are treated as reference observations, not official Mobbin brand documentation.
