# Cold Coffee — Hybrid Brand & UI Design System

> **Implementation source of truth for future Cold Coffee UI work once adopted.** Read this file before changing brand, layout, typography, color, components, interactions, resume preview or print styling.
>
> **Visual benchmark:** https://mobbin.com/  
> **Direction:** Mobbin-level neutral palette, typography discipline, content composition and interface polish—translated into a distinct evidence-to-resume product.  
> **Status:** Proposed hybrid. It does not replace `BRAND_KIT.md` until explicitly adopted.

---

## 0. Agent contract — read first
## Mandatory visual-quality companion

Before implementing or reviewing UI, also read **[ANTI_AI_SLOP_DESIGN_DIRECTIVE.md](./ANTI_AI_SLOP_DESIGN_DIRECTIVE.md)**. It is a mandatory companion to this brand kit and defines the anti-generic-AI aesthetic restrictions, visual QA process and production-grade acceptance bar. If a design decision is not explicitly covered there, follow this hybrid brand kit. This companion does not override the exact design tokens or product-truth constraints in this file.


1. Follow this file for all new UI and visual work once adopted.
2. Preserve the GitHub API, evidence provenance, user edits, local persistence, resume generation and browser print behavior unless the task explicitly requests functional change.
3. Do not invent GitHub evidence, user facts, metrics, testimonials, profiles or product capabilities.
4. Use defined tokens. Do not add arbitrary colors, font sizes, spacing, radii or shadows without documented reason.
5. Do not solve layout problems by appending endless CSS overrides. Refactor owning component styles.
6. Reuse current React components and Lucide icons. Do not add a UI library, icon pack, font dependency or animation package without concrete need.
7. Every interactive affordance must work and have keyboard, focus, hover, active, disabled, loading, success and error behavior as applicable.
8. Test rendered UI at desktop, tablet, mobile and narrow mobile.
9. Run `npm run typecheck`, `npm test` and `npm run build`.
10. Inspect print output. A passing build is not proof of visual quality.

### Current product truth

The repository documents a Vite + React + TypeScript browser app with public GitHub REST API reads, deterministic local draft composition, optional browser-local persistence and browser Print / Save as PDF. There is no backend or account system in the documented architecture. README and architecture currently state there is no AI/Groq integration, while the product owner has separately stated a Groq API key is configured. An environment variable alone does not prove a live generation path is wired. Before claiming AI-backed generation, verify the source-code call path and Vercel environment. This visual system must not change or fabricate product behavior.

---

## 1. Brand foundation

**Positioning:** Cold Coffee turns public engineering work into a credible professional resume.

It helps developers inspect public GitHub evidence, select relevant projects, add experience and education GitHub cannot know, shape a role-specific narrative, and export a professional document.

**Promise:** A resume draft you can inspect, edit and stand behind.

| Attribute | Meaning in practice |
|---|---|
| Editorial | Strong hierarchy and deliberate reading rhythm |
| Minimal | Remove visual noise, not useful information |
| Precise | Exact labels, aligned content, consistent spacing |
| Calm | Neutral surfaces and low-noise interactions |
| Evidence-led | Visible provenance and traceable source links |
| Professional | Readable, credible, selectable resume output |

### Provenance language

- **Found on GitHub** — public profile/repository evidence returned by GitHub.
- **You supplied** — experience, education, certification and context entered by the user.
- **Drafted from evidence** — editable composition that must be reviewable.
- **Edited by you** — content changed by the user.
- **Saved on this device** — browser-local persistence.
- **Print / Save as PDF** — current browser-based export.

Never imply GitHub stars or language bytes prove expertise. Inferred skill is not a verified qualification.

---

## 2. Visual language: Mobbin benchmark, Cold Coffee identity

### Borrow from Mobbin
- White canvas and near-black text.
- Restrained grey secondary typography.
- Confident, controlled sans-serif typography.
- Measured page width and alignment.
- Content and product previews doing visual storytelling.
- Compact navigation and quiet controls.
- Subtle borders, minimal elevation and consistent radii.
- Responsive composition rather than a scaled-down desktop layout.

### Do not copy
- Mobbin logo, wordmark, iconography, screenshots, proprietary illustrations or assets.
- Proprietary/self-hosted Saans or Recital font files.
- Exact page copy or a literal homepage clone.
- Screenshot-gallery composition where it does not fit Cold Coffee's workflow.

### Cold Coffee signature

**Proof, typeset with restraint.**

Its visual signature is a precise evidence-label system, repository rows with compact metadata, fine dividers, a live resume sheet, and a minimal wordmark. Do not turn the coffee name into a cartoon illustration.

---

## 3. Color system

### Primary palette — exact Mobbin-like neutral core

The dominant colors intentionally align with the visible neutral palette of Mobbin's current public site.

| Token | HEX | Use |
|---|---|---|
| `--cc-white` | `#FFFFFF` | Canvas, inputs, resume paper, raised surfaces |
| `--cc-ink` | `#141414` | Headings, body text, primary buttons, strong icons |
| `--cc-muted` | `#707070` | Secondary text, labels, metadata |
| `--cc-border` | `#D8D8D8` | Standard dividers and borders |
| `--cc-border-subtle` | `#EBEBEB` | List separators and quiet boundaries |
| `--cc-surface-subtle` | `#F7F7F7` | Grouping, selected rows, preview stage |
| `--cc-surface-hover` | `#F0F0F0` | Hover and quiet active surfaces |
| `--cc-ink-hover` | `#303030` | Primary button hover |
| `--cc-on-primary` | `#FFFFFF` | Text on primary action |

Target at least 90% of visible UI area in white, near-black or neutral grey. GitHub language colors may appear only as authentic source metadata.

### Semantic status colors

These are functional exceptions, not brand accents.

| Token | HEX | Background | Use |
|---|---|---|---|
| Success | `#216E45` | `#EAF4ED` | Confirmed save/action |
| Warning | `#8A5A00` | `#FFF5DF` | Rate limit, partial data |
| Danger | `#B42318` | `#FDEDEC` | Validation/request error |
| Focus | `#315E9E` | — | Keyboard focus |

Pair status color with explicit text or icon. Verify contrast for every real pairing.

### Color CSS

```css
:root {
  color-scheme: light;
  --color-canvas: #FFFFFF;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #F7F7F7;
  --color-surface-hover: #F0F0F0;
  --color-ink: #141414;
  --color-ink-secondary: #707070;
  --color-ink-tertiary: #8A8A8A;
  --color-border: #D8D8D8;
  --color-border-subtle: #EBEBEB;
  --color-primary: #141414;
  --color-primary-hover: #303030;
  --color-on-primary: #FFFFFF;
  --color-success: #216E45;
  --color-success-bg: #EAF4ED;
  --color-warning: #8A5A00;
  --color-warning-bg: #FFF5DF;
  --color-danger: #B42318;
  --color-danger-bg: #FDEDEC;
  --color-focus: #315E9E;
}
```

Rules:
- White is the default canvas; no warm cream/beige alternate brand identity.
- Primary buttons are near-black with white text.
- Secondary buttons are white with neutral borders.
- GitHub language colors never become the product palette.
- No gradients, neon, glass, glow, colored shadows or random accents.
- Status colors only appear for real functional states.

---

## 4. Typography

Mobbin's public site uses a proprietary/self-hosted sans family. Do not extract or redistribute it. Use one reliable sans family for Cold Coffee's UI.

**Primary UI:** Inter with system sans fallback.  
**Editorial accent:** Georgia for one short display moment or wordmark only.  
**Monospace:** system monospace for technical identifiers and provenance metadata.

```css
:root {
  --font-ui: Inter, ui-sans-serif, system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-editorial: Georgia, "Times New Roman", serif;
  --font-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
}
```

| Token | Desktop | Mobile | Weight | Line height | Tracking | Role |
|---|---:|---:|---:|---:|---:|---|
| Display XL | 72px | 44px | 600 | .98 | -.065em | Landing hero |
| Display L | 56px | 38px | 600 | 1.02 | -.055em | Editorial statement |
| H1 | 40px | 32px | 600 | 1.08 | -.045em | Workflow title |
| H2 | 28px | 24px | 600 | 1.2 | -.03em | Section title |
| H3 | 18px | 17px | 600 | 1.35 | -.015em | Group/repo title |
| Body L | 16px | 16px | 400 | 1.65 | 0 | Intro copy |
| Body | 14px | 14px | 400 | 1.6 | 0 | Main UI |
| Body S | 13px | 13px | 400 | 1.55 | 0 | Secondary copy |
| Label | 12px | 12px | 600 | 1.4 | 0 | Form label |
| Meta | 11px | 11px | 500 | 1.45 | .01em | Metadata |
| Micro | 10px | 10px | 500 | 1.4 | .04em | Eyebrow only |

Rules:
- Sentence case for headings, buttons and labels.
- Main workflow text at least 14px.
- 10–11px only for non-essential metadata.
- Tabular numerals for counts, dates and aligned values.
- Serif never appears in forms, repo rows, metadata or long body text.
- Use 400, 500, 600 and 700 only.
- Reflow layout instead of shrinking essential text.
- Paragraph measure 55–80 characters where practical.

---

## 5. Layout and grid

### Shared containers

| Context | Max width |
|---|---:|
| Landing | 1240px |
| Workflow | 1200px |
| Reading column | 720px |
| Navigation | Align to page grid |
| Resume sheet | A4 proportion |

### Grid
- Desktop: 12 columns, 24px gutters.
- Tablet: 8 columns, 20px gutters.
- Mobile: 4 columns, 16px gutters.
- Align header, page title, section boundaries and content to one grid.
- Use asymmetry only when it clarifies primary/secondary content.
- Avoid floating islands and arbitrary sidebars.

### Page gutters

| Viewport | Gutter |
|---|---:|
| ≥1440px | 48px |
| 1024–1439px | 32px |
| 768–1023px | 24px |
| 390–767px | 20px |
| 320–389px | 16px |

### Spacing tokens — 4px base

| Token | Value |
|---|---:|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-20` | 80px |
| `--space-24` | 96px |

Do not use 64–96px gaps inside the profile explorer, setup form or editor.

### Breakpoints
- 480px compact mobile.
- 640px mobile/tablet transition.
- 768px tablet.
- 1024px desktop split-editor threshold.
- 1280px wide desktop.

Use fluid CSS sizing and reflow before reducing type.

---

## 6. Shape, borders and elevation

| Token | Value | Use |
|---|---:|---|
| `--radius-control` | 8px | Inputs/buttons/icon buttons |
| `--radius-menu` | 10px | Menus/popovers |
| `--radius-panel` | 12px | Form groups/panels |
| `--radius-stage` | 16px | Resume preview stage |
| `--radius-tag` | 6px | Metadata tags |
| `--radius-pill` | 999px | Avatars/circular status only |

- Default border: 1px `#D8D8D8`.
- Subtle border: 1px `#EBEBEB`.
- Strong border: 1px `#BDBDBD` only when needed.
- Default surfaces have no shadow.
- Menu shadow: `0 8px 24px rgb(0 0 0 / 8%)`.
- Paper shadow on preview stage: `0 8px 32px rgb(0 0 0 / 10%)`.
- No colored shadows, glows, glass blur or nested cards.

---

## 7. Navigation and page architecture

### Landing navigation
- Compact horizontal header; wordmark left, only useful existing actions right.
- Height 64–72px desktop; 56–60px mobile.
- White surface and 1px subtle bottom divider.
- No giant pill CTA or decorative blur.

### Workflow header
- Left: wordmark/home.
- Center: Explore GitHub → Shape your resume → Review & export.
- Right: Start over.
- Height 64–72px desktop.
- Mobile shows current step and count rather than squeezing three labels.
- Completed steps are revisitable only when their state exists.

### Screen architecture

| Screen | User goal | Composition |
|---|---|---|
| Landing | Enter GitHub username | Hero + input + truthful product proof |
| Profile | Understand evidence | Profile + evidence summary + repo explorer |
| Setup | Add missing context | Role + optional job description + personal facts |
| Editor | Refine draft | Editing controls + live resume |
| Export | Save document | Browser print flow and feedback |

Do not invent routes when the app is a staged SPA.

---

## 8. Component specifications

### Buttons

| Variant | Height | Padding | Treatment |
|---|---:|---:|---|
| Primary | 44px | 18px horizontal | Ink fill, white text |
| Secondary | 44px | 18px | White fill, neutral border |
| Text | 36px min | 8px | Transparent |
| Icon | 36px square | 0 | Quiet hover, accessible name |

Type 13–14px / 600. Hover primary to `#303030` and secondary to `#F7F7F7`. Active state is subtle. Focus is a visible 2px ring with 2px offset. Disabled uses semantics and reduced opacity. Loading preserves dimensions and prevents duplicate submissions. Links navigate; buttons act.

### Inputs
- Height 44–48px; 12px horizontal padding.
- Label above; never placeholder-only.
- White surface, 1px `#D8D8D8` border, 8px radius.
- Focus border near-black plus visible ring.
- Error immediately below and associated with `aria-describedby`.
- Helper text explains format or consequence.
- Preserve typed value after validation.

### Repository list and rows
- One bordered list; no individual floating cards.
- 1px `#EBEBEB` separators.
- Grid: 24px selection, flexible content, 32px expand; 12px gap.
- Padding 14–16px; minimum collapsed row height 72px.
- Name 14–15px / 600; description 13px max two lines; metadata 11–12px.
- Metadata: language, stars, forks, updated date; topics only when useful.
- Selected row: `#F7F7F7` plus check indicator.
- Expanded evidence is inline and labeled as public GitHub evidence.
- Language bytes are not proficiency scores.

### Cards and panels
Only for distinct work areas: profile evidence summary, setup group, editor/preview, modal. White surface, 1px subtle border, 12px radius, no shadow. Padding 20–24px desktop, 16px mobile. Use dividers for ordinary lists.

### Tags and provenance
- Height 22–26px; 6px radius; 8px horizontal padding; 11px type.
- Neutral fill `#F0F0F0`.
- Explicit labels: Found on GitHub, You supplied, Edited by you.
- Never communicate provenance only through color.

### Menus and dialogs
- Menus 180–280px wide; items min-height 40px; 10px radius.
- Dialog max-width 480px; mobile width `calc(100vw - 32px)`.
- Title 20px; body 14px.
- Escape closes; focus is trapped/restored; backdrop behavior deliberate.
- Destructive actions state consequences and confirm data loss.

### Feedback states
- Loading: stable skeleton or concise progress and status.
- Empty: explain why and offer a relevant next action.
- Error: plain-language failure and recovery.
- Partial: preserve available data and label missing details.
- Rate limit: show reset time when GitHub provides it.
- Async updates are announced; no indefinite spinner without context.
- Toast max width 360px, 12–14px type, 8–12px padding.
- Show success only after the action succeeds.

---

## 9. Screen-specific art direction

### 9.1 Landing page

Goal: explain the value and let the user start with a GitHub username.

Composition:
1. Quiet header.
2. Editorial hero.
3. One concise supporting paragraph.
4. GitHub username field and one primary action.
5. Actual product/evidence preview.
6. Three-step explanation.
7. Minimal footer with truthful privacy/product details.

Suggested copy:
- Eyebrow: FROM PUBLIC WORK TO PROFESSIONAL PROOF
- Headline: Your GitHub has a story. Make it a resume.
- Supporting: Turn public projects and repository evidence into a resume draft you can review, edit, and stand behind.
- Input: GitHub username
- Action: Analyze profile

Desktop headline 64–72px / 600 / .98 line height / -.06em tracking. Mobile 40–46px. Copy 16px, max-width 520px, line-height 1.6.

Use actual app UI as visual proof. Never invent profiles, counts, stars, testimonials or outcomes. No gradient blobs, stock photos or decorative 3D.

### 9.2 GitHub profile and repository discovery

Hierarchy: profile identity; actual evidence summary; language signals; repository explorer; expandable evidence; selected count and next action.

- Do not overstate expertise.
- Distinguish missing README from missing repository.
- Show partial analysis when enrichment fails.
- Keep controls compact and aligned.
- Preserve GitHub source links.
- Make selection state keyboard-operable.

### 9.3 Resume setup

Order: target role; optional job description; experience; education; certifications.

- Use headings and fieldsets, not one giant card.
- Every field has a visible label and concise helper copy.
- Mark user-supplied facts.
- Keep add/remove controls near the relevant section.
- Preserve input on back navigation and validation.
- Explain optional fields.

### 9.4 Resume editor

Desktop split only at ≥1024px:
- Editor 44–48% of usable width.
- Preview stage 52–56%.
- Shared max width 1200px.
- Editor section navigation remains secondary.
- Preview is a white document sheet on a neutral grey stage.

Below 1024px, use tabs or stacked editor/preview. On mobile, section navigation becomes a compact select or clear horizontal scroll list. Keep primary actions reachable without covering inputs or keyboard.

Template choices show real document previews, not decorative color swatches.

### 9.5 Live resume preview

- A4-like width 794 CSS px at 96dpi; height follows content.
- White paper on `#F7F7F7` stage.
- Paper radius 2–4px; stage radius 16px.
- Screen-only paper shadow.
- Zoom changes viewing scale only, never print dimensions.
- Text remains selectable.
- No application badges, controls or UI chrome inside the document.
- No screenshot-based PDF.

### 9.6 Exported resume

The document has its own design system; it shares restraint, not application chrome.

**Page**
- A4: 210 × 297mm.
- Print margins 14–16mm.
- White background.
- No colored sidebar by default.
- No charts, portraits, skill bars, star ratings or icon-only contact details.

**Typography**
- Name 22–26pt / 600–700.
- Headline 10–12pt.
- Section heading 10–11pt / 600.
- Body 9.5–10.5pt, line-height 1.35–1.5.
- Metadata 9–9.5pt.
- Consistent dates and locations.

**Content**
- Clear section hierarchy and factual bullets.
- Never invent metrics, responsibilities, technologies, qualifications or dates.
- Links remain readable and selectable.
- Never silently drop overflowing content.

**Print**
- Use browser Print / Save as PDF unless a real dedicated PDF implementation exists.
- Keep selectable text and logical reading order.
- Avoid splitting headings from their first entry.
- Test long content, long URLs, one-page and multi-page documents.
- Hide app navigation, editor controls, buttons, preview-stage background and screen-only shadows.
- Preview and print must match in content and hierarchy.

### 9.7 Existing templates

| Template | Structure | Rules |
|---|---|---|
| Classic ATS | Single column | Strong labels, simple dates, predictable reading order |
| Modern Professional | Restrained two-column | Main content primary; sidebar cannot hide essentials |
| Technical Minimal | Compact editorial | Dense but readable; no decorative code motifs |

All templates share document typography and spacing. No template gets a different brand accent.

---

## 10. Interaction and motion

| Token | Duration | Use |
|---|---:|---|
| Fast | 100ms | Hover/focus |
| Standard | 160ms | Button/surface |
| Disclosure | 200ms | Expand/collapse |
| Page | 220ms | Screen transition if needed |

Easing: `cubic-bezier(.2, .7, .2, 1)`. Animate color, border, opacity and small transforms only. No parallax, floating elements, shimmer loops, scroll-jacking or spring-heavy movement. Respect `prefers-reduced-motion`. Do not move focus unexpectedly or cause layout shifts.

---

## 11. Responsive behavior

| Viewport | Layout |
|---|---|
| ≥1280px | Full grid; split editor when both panes remain usable |
| 1024–1279px | 32px gutters; split only if practical |
| 768–1023px | 8-column grid; stack profile; editor tabs/stack |
| 390–767px | Single column, 20px gutters, full-width primary actions |
| 320–389px | 16px gutters, no two-column forms, wrap long identifiers |

Test at 1440×900, 1280×800, 1024×768, 768×1024, 390×844 and 320×700. Check portrait/landscape where relevant. Resume preview may scroll within its own stage; never cause page-wide horizontal overflow.

---

## 12. Accessibility

Target WCAG 2.2 AA; WCAG 2.1 AA is the minimum.

- Normal text contrast ≥4.5:1; large text ≥3:1.
- Meaningful UI boundaries/icons ≥3:1.
- All actions keyboard-operable; visible focus not obscured.
- Aim for 44×44px touch targets.
- Semantic landmarks, headings, buttons, links, lists and fieldsets.
- Visible and programmatic labels.
- Accessible names for icon-only controls.
- Errors associated with fields; async updates announced.
- Never use color as the only status signal.
- Support 200% zoom and reflow at 320px.
- Correct dialog focus management and reduced-motion support.
- Resume text remains selectable and reading order is logical.

---

## 13. Content voice and microcopy

Voice: precise, calm, direct, honest and helpful. Sentence case. No AI hype, fake enthusiasm or unsupported promises.

| Context | Preferred copy |
|---|---|
| Landing eyebrow | From public work to professional proof |
| Hero | Your GitHub has a story. Make it a resume. |
| Input | GitHub username |
| Primary action | Analyze profile |
| Repository section | Choose the work worth seeing. |
| GitHub provenance | Found on GitHub |
| Manual details | You supplied |
| User correction | Edited by you |
| Draft | Drafted from available evidence |
| Save | Saved on this device |
| Export | Print / Save as PDF |
| Empty | No public repositories found |
| Partial | Some repository details could not be loaded. You can continue with the evidence available. |
| Rate limit | GitHub is limiting requests. Try again after the reset time. |
| Error | We couldn't read this profile. Check the username and try again. |

Avoid “Unlock your potential”, “Supercharge your career”, “AI-powered revolution”, “Guaranteed ATS pass”, “100% accurate”, or invented metrics/testimonials.

---

## 14. Implementation conventions for coding agents

### CSS and tokens
- One global token block or theme module.
- Components consume semantic tokens, not hard-coded one-offs.
- Semantic component class names.
- Keep print styles isolated under `@media print`.
- Avoid broad selectors, `!important`, repeated overrides and DOM-depth selectors.
- Use grid/flex for layout; no absolute positioning for core layout.

### React
- Reuse App.tsx, RepoExplorer.tsx and ResumePreview.tsx unless refactor is justified.
- Separate business logic from presentation.
- Preserve state ownership and callback contracts.
- Do not change GitHub data model to solve a visual issue.
- Use semantic controls and existing Lucide icons.
- No inert controls, mock data or fake interaction states.

### Product truth
- Public GitHub data is not proof of skill level.
- GitHub rate limits are external dependency states.
- README/language enrichment may be incomplete.
- Local persistence means browser storage on that device.
- Browser print is not server-side PDF export.
- Do not claim Groq/AI generation unless a verified code path calls it.
- Never expose API keys in client code or UI.

### Required validation

```bash
npm run typecheck
npm test
npm run build
```

Inspect landing, invalid username, loading, API error, rate limit, profile, evidence, repo search/filter/sort/select/expand, setup, editor, all three templates, print preview and saved PDF. Check keyboard navigation, focus, zoom, 320px reflow, overflow, overlap, clipping and layout shifts. Build success alone is not visual QA.

---

## 15. Unified CSS token reference

```css
:root {
  color-scheme: light;

  /* Color */
  --cc-canvas: #FFFFFF;
  --cc-surface: #FFFFFF;
  --cc-surface-subtle: #F7F7F7;
  --cc-surface-hover: #F0F0F0;
  --cc-ink: #141414;
  --cc-muted: #707070;
  --cc-tertiary: #8A8A8A;
  --cc-border: #D8D8D8;
  --cc-border-subtle: #EBEBEB;
  --cc-primary: #141414;
  --cc-primary-hover: #303030;
  --cc-on-primary: #FFFFFF;
  --cc-success: #216E45;
  --cc-success-bg: #EAF4ED;
  --cc-warning: #8A5A00;
  --cc-warning-bg: #FFF5DF;
  --cc-danger: #B42318;
  --cc-danger-bg: #FDEDEC;
  --cc-focus: #315E9E;

  /* Typography */
  --font-ui: Inter, ui-sans-serif, system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-editorial: Georgia, "Times New Roman", serif;
  --font-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  --type-display-xl: clamp(2.75rem, 5.2vw, 4.5rem);
  --type-display-l: clamp(2.375rem, 4.1vw, 3.5rem);
  --type-h1: clamp(2rem, 3.2vw, 2.5rem);
  --type-h2: 1.75rem;
  --type-h3: 1.125rem;
  --type-body-lg: 1rem;
  --type-body: .875rem;
  --type-body-sm: .8125rem;
  --type-label: .75rem;
  --type-meta: .6875rem;
  --type-micro: .625rem;

  /* Spacing */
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

  /* Shape */
  --radius-control: 8px;
  --radius-menu: 10px;
  --radius-panel: 12px;
  --radius-stage: 16px;
  --radius-tag: 6px;
  --radius-pill: 999px;

  /* Layout */
  --content-max: 1200px;
  --landing-max: 1240px;
  --reading-max: 720px;
  --page-gutter: clamp(16px, 3.3vw, 48px);

  /* Elevation */
  --shadow-menu: 0 8px 24px rgb(0 0 0 / 8%);
  --shadow-paper: 0 8px 32px rgb(0 0 0 / 10%);

  /* Motion */
  --motion-fast: 100ms;
  --motion-standard: 160ms;
  --motion-disclosure: 200ms;
  --motion-page: 220ms;
  --ease-standard: cubic-bezier(.2, .7, .2, 1);
}
```

---

## 16. Final design decision

Cold Coffee should feel like a carefully typeset product built around public proof: white space with purpose, graphite typography, subtle neutral rules, compact controls, organized evidence and a genuinely professional resume document.

When in doubt, choose clearer hierarchy, more legible text, quieter surfaces, traceable claims and simpler implementation.

**Minimalism is not removing useful information. It is removing visual noise while preserving clarity, capability and trust.**
