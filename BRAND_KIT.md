# Cold Coffee — Brand & Product Design System

> **Authoritative source of truth.** Every designer, engineer and coding agent must read this file before changing UI, layout, styling, motion, components or resume documents.
>
> **Visual direction:** Mobbin-level product craft and editorial composition, combined with Magic UI's monochrome Dither visual language. Mobbin is a quality benchmark, not an asset or layout source. Dither is a signature visual material, not a reason to cover every screen in animation.
>
> **Stack:** Next.js App Router · React · TypeScript · Tailwind CSS v4 · shadcn/ui · Magic UI Dither · Lucide.
>
> **Status:** Active — replaces all previous Cold Coffee brand-kit proposals.

---

## 1. Brand foundation

### Product
Cold Coffee turns public GitHub work and user-confirmed experience into a credible, editable professional resume.

### Promise
**Proof in. Resume out.** Every important claim should be traceable, understandable and reviewable by the person whose name is on the document.

### Brand attributes
- **Evidence-led:** show where information came from.
- **Editorial:** confident hierarchy, deliberate composition and strong typography.
- **Monochromatic:** black, white and carefully controlled greys; Dither provides texture, not rainbow color.
- **Precise:** consistent alignment, measured spacing and predictable interactions.
- **Calm:** minimal chrome, no visual urgency and restrained motion.
- **Human:** clear language, honest limitations and user control.

### Design principles
1. Content and evidence take priority over interface decoration.
2. Typography, composition and contrast create hierarchy.
3. Dither is used as a recognizable brand signature in a few high-value moments.
4. Dense information must remain scannable; minimalism must not hide useful data.
5. Every visual effect must have a reason and a clear fallback.
6. Product UI and the exported resume are separate design surfaces.
7. Do not invent evidence, user facts, testimonials, customer logos or metrics.

---

## 2. Art direction

### 2.1 The intended aesthetic

The product should feel like a mature, beautifully typeset design/product tool:
- Large, direct headlines with tight line-height and controlled line lengths.
- White and near-white page surfaces.
- Near-black text and quiet neutral metadata.
- Deliberate whitespace and asymmetrical editorial layouts.
- Real product UI previews, repository evidence and resume pages as the primary imagery.
- Thin separators, compact controls and carefully aligned grids.
- Selective, high-quality Dither fields that add depth without reducing legibility.

The marketing experience can be expressive. The working application must remain calm, efficient and information-dense.

### 2.2 Signature Dither language

Magic UI Dither is the signature graphic treatment for Cold Coffee. It creates ordered, Bayer-dithered square-dot fields. Use it as a controlled monochrome texture, image treatment or abstract field.

**Default palette**
- Low: `#D8D8D5`
- Mid: `#777773`
- High: `#171717`

For a reversed dark section:
- Low: `#383838`
- Mid: `#A5A5A0`
- High: `#F5F5F3`

Dither must read as black/white printmaking, halftone, photocopy grain or technical raster—not as a colorful generative gradient.

**Preferred patterns**
- `horizon`: hero and broad atmospheric fields.
- `contour` / `ridgeline`: evidence and process sections.
- `dunes` / `waves`: subtle transitions and broad feature compositions.
- `eclipse` / `orb`: one focused focal moment when composition requires it.
- `clouds`: soft, low-intensity texture only.

Do not use all patterns in one page. Pick one primary pattern and at most one supporting pattern per composition.

**Default Dither parameters**
- `speed={0}` for hero and static brand compositions; animated motion is opt-in.
- `fps={24}` or lower for any intentionally animated treatment.
- `dotSize={1}` or `2`, chosen at the actual display size.
- `intensity={0.25–0.55}` for background texture; higher values only for dedicated image/visual treatments.
- `interactive={false}` by default. Pointer interaction is optional and must never be required to understand content.
- Use the three-stop monochrome palette above; no arbitrary accent hues.

**Layering and legibility**
- Dither is a decorative layer behind content, never the content itself.
- Put the Dither layer in a positioned, isolated, overflow-hidden parent.
- Keep text on a clean surface or add a solid/near-solid text scrim where needed.
- Never put low-contrast body copy, form labels, inputs, buttons or navigation directly over a busy field.
- Dither must not intercept pointer events or keyboard interaction.
- Provide a static CSS background fallback if WebGL/canvas rendering is unavailable.
- Honor `prefers-reduced-motion`; pause animation when the element is offscreen where practical.
- Test GPU cost, battery use, mobile thermals and browser support. Do not mount multiple continuously animated canvases.

**Where Dither belongs**
- Landing hero: one large restrained signature field, composed around—not behind—the main copy and GitHub input.
- Marketing/product showcase: one or two real product screenshots or document previews with Dither used as a frame, crop or background.
- Process/feature section: optional static Dither motif to create a section transition.
- Empty or success states: a small static motif only when it reinforces the meaning.

**Where Dither does not belong**
- Repository rows, filters, tables, forms or dense evidence lists.
- Resume editor controls and navigation.
- Resume paper, PDF output or ATS document content.
- Every card, every section or every page.
- Loading states that hide actual progress.
- As a replacement for product screenshots, evidence or meaningful content.

### 2.3 Avoid

No purple/blue gradients, neon, glowing borders, glassmorphism, blurred color blobs, colorful particle fields, generic AI illustrations, decorative sparkles, random 3D objects, fake terminal windows, gratuitous parallax, excessive cards, heavy shadows, giant pill controls or perpetual motion.

Do not reproduce Mobbin's logo, proprietary copy, screenshots, exact page layout or assets.

---

## 3. Color tokens

The core UI is deliberately monochrome. Semantic colors are reserved for state communication.

| Token | Value | Use |
|---|---|---|
| `--cc-ink` | `#171717` | Primary text and icons |
| `--cc-ink-soft` | `#40403E` | Secondary emphasis |
| `--cc-muted` | `#686864` | Supporting text |
| `--cc-tertiary` | `#858580` | Non-essential metadata only |
| `--cc-paper` | `#FFFFFF` | Main surfaces |
| `--cc-canvas` | `#FAFAF9` | Page background |
| `--cc-subtle` | `#F3F3F1` | Grouped surfaces |
| `--cc-hover` | `#EBEBE8` | Hover/pressed neutral surface |
| `--cc-line` | `#E5E5E2` | Separators |
| `--cc-line-strong` | `#CFCFCA` | Inputs and strong boundaries |
| `--cc-primary` | `#171717` | Primary action |
| `--cc-primary-hover` | `#303030` | Primary hover |
| `--cc-on-primary` | `#FFFFFF` | Text on primary |
| `--cc-success` | `#286343` | Success only |
| `--cc-success-bg` | `#EDF4EF` | Success surface |
| `--cc-warning` | `#805600` | Actionable warning |
| `--cc-warning-bg` | `#FFF5DF` | Warning surface |
| `--cc-danger` | `#B42318` | Errors/destructive states |
| `--cc-danger-bg` | `#FDEDEC` | Error surface |
| `--cc-focus` | `#315E9E` | Visible keyboard focus |

### Color rules
- Do not use Dither's palette as a new semantic status system.
- Never use green, amber or red decoratively.
- Essential text must meet WCAG 2.1 AA contrast.
- `--cc-tertiary` is never suitable for essential labels or instructions.
- Selected state uses neutral fill plus a clear indicator; not color alone.
- Dark footer/sections may use `#171717` with white text, but keep them limited.

### Dither CSS tokens
```css
:root {
  --dither-low: #D8D8D5;
  --dither-mid: #777773;
  --dither-high: #171717;
}
.dark {
  --dither-low: #383838;
  --dither-mid: #A5A5A0;
  --dither-high: #F5F5F3;
}
```

---

## 4. Typography

### Font roles
- **Primary UI/display:** DM Sans, or Geist Sans if the Next.js implementation already standardizes on Geist. Choose one primary family and use it consistently; do not mix both in the same UI.
- **Editorial accent:** Instrument Serif, used sparingly for one short phrase or a deliberate display contrast.
- **Technical:** Geist Mono or system monospace for code, repository identifiers and machine-readable values.

### Type scale
| Role | Desktop | Mobile | Weight / line-height |
|---|---:|---:|---|
| Marketing hero | 64–88px | 42–56px | 500–600 / 0.94–1.02 |
| Page title | 40–52px | 32–40px | 500–600 / 1.02–1.12 |
| Section title | 24–32px | 22–26px | 500–600 / 1.15–1.25 |
| Panel/list title | 14–16px | 14–16px | 550–650 / 1.35 |
| Body | 14–16px | 14–16px | 400–500 / 1.55–1.7 |
| Supporting | 12–13px | 12–13px | 400–500 / 1.5 |
| Label | 12–13px | 12–13px | 500–600 / 1.3 |
| Metadata | 11–12px | 11–12px | 400–500 / 1.4 |

Rules:
- Use tight tracking only for display headlines, typically `-0.04em` to `-0.065em`.
- Use tabular numerals for counts, dates and metrics.
- Do not use tiny metadata to fit a layout; reflow instead.
- Instrument Serif is not for form labels, navigation, dense body copy or resume body text.
- Load fonts with `next/font` where practical to avoid layout shift and external font dependency.

---

## 5. Layout and spacing

### Grid
- Marketing content max width: 1200–1280px.
- Application content max width: 1240px.
- Reading/editorial width: 680–760px.
- Resume preview: preserve true A4/Letter aspect and document dimensions.
- Desktop page gutter: 40–56px.
- Mobile gutter: 18–24px.
- Navigation height: 64–72px.

### Spacing
Use a 4px base scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.

Use 16–24px for compact control groups, 24–32px for panel groups, 48–64px for section transitions and 80–112px for marketing section spacing. Avoid arbitrary gaps and oversized padding.

### Responsive breakpoints
- Narrow mobile: <= 360px.
- Mobile: 361–679px.
- Tablet: 680–959px.
- Desktop: 960–1279px.
- Wide: >= 1280px.

Reflow columns before shrinking typography. No horizontal overflow. Sticky actions must never cover form controls, mobile keyboard focus or resume content.

---

## 6. Shape, borders and elevation

| Element | Radius |
|---|---:|
| Inputs/buttons | 7px |
| Menus/popovers | 8px |
| Small content surfaces | 8px |
| Main panels | 10px |
| Marketing showcase frame | 10–14px |
| Tags | 5px |

Use 1px neutral borders. Prefer open layouts, rules and whitespace over wrapping everything in a card. Shadows are exceptional: menus, overlays and the resume sheet only. No colored shadows or glows.

---

## 7. shadcn/ui system

Use shadcn/ui as the component foundation, not as an unmodified visual theme.

- Keep component source in the repository and customize locally.
- Use Radix semantics, keyboard behavior and accessibility primitives.
- Use `class-variance-authority` for component variants where appropriate.
- Use the existing `cn()` utility and Tailwind CSS v4 conventions.
- Use Lucide icons consistently; no emoji as UI icons.
- Use CSS variables as the single source of truth; map shadcn semantic tokens to the Cold Coffee tokens.
- Do not install a second component framework or duplicate primitives.
- Keep the existing Next.js App Router architecture. Prefer Server Components by default; use Client Components only for state, browser APIs, canvas/WebGL and interactive controls.
- Dither is a client-side visual layer. Isolate it in a small client component; do not turn an entire page into a Client Component merely to render it.
- Do not use shadcn's default large radii, purple accent themes or default demo styling without adapting them.

### Component guidance
- Button: 40–44px height, 7px radius, near-black primary.
- Input: 44–48px height, white surface, 1px neutral border.
- Select/Popover/Dropdown: compact, clear focus and selection.
- Tabs: quiet underline or subtle neutral fill; no oversized pills.
- Dialog/Sheet: clear title, description, focus handling and close behavior.
- Tooltip: only for icon-only or ambiguous controls.
- Skeleton: match final geometry to prevent layout shift.
- Toast: short, actionable and non-blocking.

---

## 8. Magic UI Dither integration contract

Install through the Magic UI/shadcn registry using the documented component source:
```bash
npx shadcn@latest add @magicui/dither
```

Before installation, inspect the retrieved registry source, package dependencies and peer requirements through the connected Magic UI MCP. Do not assume the CLI output is production-ready without reviewing it.

Implementation rules:
1. Import from the local component path, typically `@/components/ui/dither`.
2. Dither fills its nearest positioned parent; parent must be `relative isolate overflow-hidden`.
3. Supply the monochrome tokens from section 3.
4. Set `pointer-events-none` on decorative layers and keep interactive UI above them.
5. Prefer `speed={0}` for static marketing compositions.
6. Limit the page to one active animated Dither surface at a time unless profiling proves more are safe.
7. Use a static CSS fallback and avoid rendering Dither in print.
8. Test WebGL/canvas fallback, GPU load, mobile battery use and reduced motion.
9. Never use Dither to hide missing content or simulate actual GitHub data.
10. Do not apply Dither to the resume paper or exported PDF.

Suggested usage:
```tsx
<div className="relative isolate overflow-hidden bg-white">
  <Dither
    pattern="horizon"
    colors={["var(--dither-low)", "var(--dither-mid)", "var(--dither-high)"]}
    dotSize={1}
    intensity={0.35}
    speed={0}
    interactive={false}
    className="pointer-events-none absolute inset-0"
  />
  <div className="relative z-10">{/* readable content */}</div>
</div>
```

This is a usage pattern, not a requirement to use Dither behind every hero or section.

---

## 9. Product surfaces

### 9.1 Marketing landing page
- Quiet, compact navigation.
- Large, direct headline and short explanatory copy.
- GitHub username input and primary CTA visible in the first viewport on common laptop sizes.
- Dither as one signature composition, not a full-page wallpaper.
- Use real screenshots or faithful UI built from real product components to demonstrate discovery, evidence and resume output.
- Editorial sections with alternating composition, open space and restrained separators.
- Social proof only when real and attributable.
- Dark footer may anchor the page.

### 9.2 GitHub profile and repository discovery
- Prioritize profile identity and a compact evidence summary.
- Repository list is the primary content, not a grid of cards.
- Search, sort, language and fork filters remain visible and understandable.
- Repository name is prominent; description is secondary; metadata is readable.
- Selected repositories are clearly marked and summarized persistently.
- Evidence inspector separates actual GitHub facts, inferred skills and user statements.
- Show partial enrichment and API limits honestly.
- Never mix actual language byte counts with fallback values or present incomplete coverage as complete.

### 9.3 Resume setup
- Progressive disclosure for role, job description, selected repositories and user-provided facts.
- Show why each input matters.
- Keep the next action accessible without hiding fields behind a floating bar.
- Preserve values on errors and navigation.
- Distinguish GitHub-derived facts from manually supplied facts.

### 9.4 Resume editor
- Desktop: editing controls and document preview share a balanced workspace; avoid a cramped three-column layout at intermediate widths.
- Mobile: explicit Edit and Preview modes; keep save/export reachable and do not stack two excessively long panes.
- Show generated vs user-edited content without visual noise.
- Preserve editing, ordering, visibility, templates, local persistence and export functionality.
- Do not place Dither behind controls or document content.

### 9.5 Resume document and export
The resume is a separate document system:
- ATS-conscious, selectable text and semantic document structure.
- Professional typography, hierarchy, margins and page breaks.
- No Dither, halftone backgrounds, decorative raster effects, gradients, skill bars or ornamental icons.
- Maintain consistency between preview and PDF.
- Validate one-page and multi-page documents with realistic long content.

---

## 10. Motion and interaction

- Micro-interactions: 120–180ms.
- Panel/disclosure transitions: 160–220ms.
- Avoid spring-heavy motion, parallax and continuously moving backgrounds.
- Dither animation is opt-in; static is the default.
- Respect `prefers-reduced-motion`.
- Avoid layout shifts and moving targets.
- All controls require hover, focus-visible, active, disabled and loading states as applicable.
- All async operations require loading, empty, partial, error and retry states.

---

## 11. Voice and content

Voice: direct, intelligent, candid and calm.

Prefer:
- “Analyze profile”
- “Select repositories”
- “Evidence found”
- “Drafted from repository evidence”
- “Edited by you”
- “Download PDF”
- “Some repositories could not be analyzed”

Avoid career hype, generic AI claims, guaranteed ATS promises, fake metrics and unsubstantiated expertise labels.

---

## 12. Accessibility and performance

- WCAG 2.1 AA contrast for text and controls.
- Keyboard access and visible focus.
- Programmatic labels and semantic headings.
- Icon-only controls have accessible names.
- Touch targets aim for 44×44px.
- Browser zoom and text scaling must work.
- Reduced-motion preference is honored.
- Dither is decorative and hidden from assistive technology (`aria-hidden="true"`).
- Dither never blocks interaction or degrades readability.
- Avoid multiple active WebGL contexts; lazy-load below-the-fold effects.
- Respect data-saving/performance preferences where possible.
- Provide a non-WebGL fallback.

---

## 13. Implementation and quality gates

Before UI work:
1. Read this file and inspect the actual source code.
2. Inspect Magic UI MCP registry source before integrating Dither.
3. Preserve GitHub API contracts, evidence provenance, Supabase/auth behavior if present, resume generation, editing, local persistence and PDF export.
4. Do not change business logic during a visual-only task unless a verified defect requires it and is separately tested.
5. Do not add mock data, fake content or invented metrics.
6. Use existing design tokens and shadcn primitives; no parallel design system.
7. Do not append CSS override piles; refactor the owning component.
8. Do not expose secrets or browser-side privileged keys.
9. Test desktop, tablet, mobile and narrow mobile.
10. Capture and inspect screenshots of every major stage, including print output.
11. Run `npm run typecheck`, `npm test` and `npm run build`.
12. Verify the complete GitHub-to-resume-to-PDF workflow.

### Required viewport QA
- 1440×900
- 1280×800
- 768×1024
- 390×844
- 320×740

### Definition of done
Cold Coffee must be immediately recognizable through its confident typography, monochrome editorial composition and carefully used Dither signature. The product remains fast, legible, accessible, evidence-led and functionally complete. The resume remains a professional document, not a branded poster.

---

## 14. CSS token reference

```css
:root {
  --cc-ink: #171717;
  --cc-ink-soft: #40403e;
  --cc-muted: #686864;
  --cc-tertiary: #858580;
  --cc-paper: #ffffff;
  --cc-canvas: #fafaf9;
  --cc-subtle: #f3f3f1;
  --cc-hover: #ebebe8;
  --cc-line: #e5e5e2;
  --cc-line-strong: #cfcfca;
  --cc-primary: #171717;
  --cc-primary-hover: #303030;
  --cc-on-primary: #ffffff;
  --cc-success: #286343;
  --cc-warning: #805600;
  --cc-danger: #b42318;
  --cc-focus: #315e9e;

  --dither-low: #d8d8d5;
  --dither-mid: #777773;
  --dither-high: #171717;

  --font-ui: "DM Sans", "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-editorial: "Instrument Serif", Georgia, serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;

  --radius-control: 7px;
  --radius-menu: 8px;
  --radius-panel: 10px;
  --radius-feature: 12px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  --content-max: 1240px;
  --reading-max: 760px;
  --page-gutter: clamp(18px, 3.2vw, 52px);

  --motion-fast: 120ms;
  --motion-standard: 180ms;
  --motion-slow: 220ms;
}
```
