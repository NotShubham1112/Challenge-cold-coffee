# Cold Coffee — Independent Brand Kit Proposal

> Independent proposal based on repository inspection and the Mobbin public website. This is a proposal, not the active source of truth. Do not implement it until the comparison and hybrid are reviewed.

Reference: https://mobbin.com/  
Product: GitHub-powered resume generator  
Design target: Mobbin-level restraint and polish, translated into a distinct Cold Coffee identity.

## 1. Brand identity

**Positioning:** Cold Coffee turns public engineering work into a credible professional story. It is an evidence-to-document workspace, not a generic AI resume gimmick or template marketplace.

**Audience:** students and early-career developers; software engineers; open-source contributors; AI/ML and data candidates; developers whose public work needs to become legible to recruiters.

**Promise:** Every line should be understandable, reviewable, and defensible.

| Attribute | Observable behavior |
|---|---|
| Editorial | Confident hierarchy, measured type, composed page rhythm |
| Evidence-led | Provenance, source links, user facts and draft copy stay distinguishable |
| Calm | Purposeful whitespace, no visual urgency or noise |
| Exacting | Consistent alignment, predictable controls, precise labels |
| Human | Helpful, candid language without hype |
| Professional | The resume output matters more than decorative application chrome |

Brand architecture:
- Cold Coffee — product and workspace identity.
- Public evidence — facts returned by GitHub.
- Your details — experience, education, certifications and context entered by the user.
- Resume draft — editable composition from both sources.
- Export — browser Print / Save as PDF with selectable text.

## 2. Design philosophy

### Mobbin translation

Borrow the principles, not the identity:
- White canvas and near-black typography.
- Large type used sparingly to establish hierarchy.
- Secondary information is quieter but readable.
- Strong alignment and consistent content width.
- Product content and previews carry the visual story.
- Compact navigation and familiar controls.
- Section rhythm and subtle rules before cards and shadows.
- Crisp, restrained, state-complete interactions.

Cold Coffee's visual signature is **proof arranged like an editorial document**: source labels, repository rows, concise metadata, fine dividers and a live typeset resume.

### Non-negotiable principles

1. Content is the visual material.
2. Use the minimum chrome that preserves orientation and control.
3. Do not turn every group into a card.
4. Selection must be clear without bright color.
5. Evidence must be traceable; inference is never fact.
6. Editor and exported document prioritize reading and writing.
7. Responsive behavior reflows instead of shrinking desktop UI.
8. No fabricated profiles, metrics, reviews, logos or testimonials.

## 3. Color system

### Mobbin-derived neutral core

The core values intentionally match the visible neutral palette of Mobbin's public website. They do not copy its logo, assets, typeface or page composition.

| Token | HEX | Role |
|---|---|---|
| `--cc-white` | `#FFFFFF` | Canvas, inputs, raised surfaces |
| `--cc-ink` | `#141414` | Main text, headings, primary buttons |
| `--cc-muted` | `#707070` | Secondary text and metadata |
| `--cc-line` | `#D8D8D8` | Dividers and default borders |
| `--cc-line-soft` | `#EBEBEB` | Subtle separators |
| `--cc-surface` | `#F7F7F7` | Quiet grouping and selected rows |
| `--cc-surface-strong` | `#F0F0F0` | Hover and active-neutral surface |
| `--cc-inverse` | `#141414` | Dark inverse surface |
| `--cc-inverse-text` | `#FFFFFF` | Text on inverse surface |

At least 90% of the interface should remain white, near-black or neutral grey. GitHub language colors may appear only as authentic source metadata.

### Functional status colors

| Token | HEX | Background | Use |
|---|---|---|---|
| Success | `#216E45` | `#EAF4ED` | Confirmed save/action |
| Warning | `#8A5A00` | `#FFF5DF` | Rate limit, partial data |
| Danger | `#B42318` | `#FDEDEC` | Validation and request errors |
| Focus | `#315E9E` | — | Keyboard focus |

Status colors are functional exceptions, never decoration. Pair color with text or an icon and verify contrast.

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
  --color-primary-text: #FFFFFF;
  --color-success: #216E45;
  --color-success-bg: #EAF4ED;
  --color-warning: #8A5A00;
  --color-warning-bg: #FFF5DF;
  --color-danger: #B42318;
  --color-danger-bg: #FDEDEC;
  --color-focus: #315E9E;
}
```

## 4. Typography

Mobbin's public site uses a proprietary/self-hosted sans family. Do not extract or redistribute it. Use **Inter** as Cold Coffee's practical open-source/system-compatible UI substitute. Georgia may be used only for rare editorial emphasis; the app remains predominantly sans-serif.

```css
:root {
  --font-ui: Inter, ui-sans-serif, system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-editorial: Georgia, "Times New Roman", serif;
  --font-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
}
```

| Token | Desktop | Mobile | Weight | Line | Tracking | Use |
|---|---:|---:|---:|---:|---:|---|
| Display XL | 72px | 44px | 600 | .98 | -.065em | Landing hero |
| Display L | 56px | 38px | 600 | 1.02 | -.055em | Editorial statement |
| H1 | 40px | 32px | 600 | 1.08 | -.045em | Workflow title |
| H2 | 28px | 24px | 600 | 1.2 | -.03em | Section title |
| H3 | 18px | 17px | 600 | 1.35 | -.015em | Group/repo title |
| Body L | 16px | 16px | 400 | 1.65 | 0 | Intro |
| Body | 14px | 14px | 400 | 1.6 | 0 | Main UI |
| Body S | 13px | 13px | 400 | 1.55 | 0 | Supporting copy |
| Label | 12px | 12px | 600 | 1.4 | 0 | Form label |
| Meta | 11px | 11px | 500 | 1.45 | .01em | Metadata |
| Micro | 10px | 10px | 500 | 1.4 | .04em | Eyebrow only |

Rules:
- Sentence case; no tracking-heavy uppercase paragraphs.
- Main workflow text is at least 14px.
- 10–11px is only for non-essential metadata.
- Tabular numerals for counts, dates and aligned statistics.
- Serif only for a short display moment; never for forms or dense lists.
- Use 400, 500, 600 and 700; do not manufacture hierarchy with many near-identical weights.
- Reflow layouts rather than shrinking essential text.

## 5. Layout, grid and spacing

### Grid and widths

- Desktop: 12 columns, 24px gutters.
- Tablet: 8 columns, 20px gutters.
- Mobile: 4 columns, 16px gutters.
- Landing max width: 1240px.
- Workflow max width: 1200px.
- Reading measure: 640–720px.
- Navigation inner width aligns with the page grid.
- Resume preview preserves A4-like document proportions.

### Page gutters

| Viewport | Gutter |
|---|---:|
| ≥1440px | 48px |
| 1024–1439px | 32px |
| 768–1023px | 24px |
| 390–767px | 20px |
| 320–389px | 16px |

### Spacing scale

4px base:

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
| `--space-32` | 128px |

Large 96–128px gaps belong to marketing storytelling only, never the editor or repository explorer.

### Breakpoints

- 480px compact mobile.
- 640px mobile-to-tablet transition.
- 768px tablet.
- 1024px desktop split-pane threshold.
- 1280px wide desktop.

Use fluid sizing with `min()`, `max()` and `clamp()`. Reflow before reducing type.

## 6. Shape, borders and elevation

| Element | Radius |
|---|---:|
| Inputs/buttons/icon buttons | 8px |
| Menus/popovers | 12px |
| Standard panels | 12px |
| Preview stage | 16px |
| Tags | 6px |
| Avatars | 50% |

- Default border: 1px `#D8D8D8`.
- Subtle border: 1px `#EBEBEB`.
- Strong border: 1px `#BDBDBD` only when needed.
- Most surfaces have no shadow.
- Menu shadow: `0 8px 24px rgb(0 0 0 / 8%)`.
- Paper shadow on preview stage: `0 8px 32px rgb(0 0 0 / 10%)`.
- No colored shadow, glow, glass blur or nested card-on-card treatment.

## 7. Navigation and page architecture

### Landing
1. Compact header and wordmark.
2. Editorial hero.
3. One concise supporting paragraph.
4. GitHub username input and primary action.
5. Truthful product/evidence preview.
6. Three-step explanation.
7. Minimal footer.

### Workflow header
- Left: Cold Coffee wordmark.
- Center: Explore GitHub → Shape your resume → Review & export.
- Right: Start over.
- Desktop height 64–72px.
- Mobile shows current step and count instead of squeezing all labels into one row.
- Completed steps are revisitable only when required state exists.

### Screen map

| Screen | Job | Composition |
|---|---|---|
| Landing | Enter username | Hero + input + product proof |
| Profile | Understand evidence | Profile + evidence summary + repo explorer |
| Setup | Add missing context | Role + optional job description + facts |
| Editor | Refine draft | Editing controls + live resume |
| Export | Save document | Browser print flow and clear feedback |

Do not invent routes when the app is a staged SPA.

## 8. Component specifications

### Buttons
| Variant | Height | Horizontal padding | Style |
|---|---:|---:|---|
| Primary | 44px | 18px | Ink fill, white text |
| Secondary | 44px | 18px | White fill, neutral border |
| Text | 36px min | 8px | Transparent |
| Icon | 36px square | 0 | Quiet hover, accessible name |

Type 13–14px / 600. Hover primary to `#303030`; secondary to `#F7F7F7`. Active state is subtle. Focus is a visible 2px ring with 2px offset. Disabled state uses semantics and reduced opacity. Loading preserves dimensions and prevents duplicate submission. Use links for navigation and buttons for actions.

### Inputs
- Height 44–48px; padding 12px horizontal.
- Label above field; never placeholder-only.
- White surface, 1px `#D8D8D8` border, 8px radius.
- Focus border near-black plus visible focus ring.
- Error directly below and associated with `aria-describedby`.
- Helper text explains format or consequence.
- Preserve input after validation errors.

### Repository list and rows
- One bordered list, no per-row cards.
- 1px `#EBEBEB` row separators.
- Row grid: 24px selection, flexible content, 32px expand control; 12px gap.
- Padding 14–16px vertical and horizontal; minimum collapsed height 72px.
- Repo name 14–15px / 600; description 13px, max two lines; metadata 11–12px.
- Metadata: language, stars, forks, updated date. Topics only when useful.
- Selected row: `#F7F7F7` plus visible check indicator.
- Expanded evidence is inline and explicitly labeled as public GitHub evidence.
- Language-byte distribution is not a proficiency score.

### Cards and panels
Only for genuinely distinct work areas: profile evidence summary, setup group, editor/preview, modal. White surface, 1px subtle border, 12px radius, no shadow. Padding 20–24px desktop and 16px mobile. Prefer headings and dividers for lists.

### Tags and provenance
- Height 22–26px; 6px radius; 8px horizontal padding; 11px type.
- Neutral surface `#F0F0F0`.
- Explicit labels: Found on GitHub, You supplied, Edited by you.
- Never encode provenance by color alone.

### Menus and dialogs
- Menus 180–280px wide, item min-height 40px, 10–12px radius.
- Dialog max-width 480px; mobile width `calc(100vw - 32px)`.
- Dialog title 20px, body 14px.
- Escape closes; focus is trapped/restored; backdrop behavior is deliberate.
- Destructive actions state the consequence and confirm data loss.

### Loading, empty, partial and error
- Loading: stable skeleton or concise progress and status.
- Empty: explain why and offer a next action.
- Error: plain-language failure and recovery.
- Partial: preserve available data and label what is missing.
- Rate limit: show GitHub reset information when available.
- Async state is announced accessibly; no indefinite spinner without context.

## 9. Screen art direction

### Landing page
Goal: explain value and let the user start with a GitHub username.

Composition: quiet header, editorial hero, one paragraph, username input, one primary action, actual product evidence preview, three-step explanation, minimal footer.

Suggested content:
- Eyebrow: FROM PUBLIC WORK TO PROFESSIONAL PROOF
- Headline: Your GitHub has a story. Make it a resume.
- Copy: Turn public projects and repository evidence into a resume draft you can review, edit, and stand behind.
- Input: GitHub username
- Action: Analyze profile

Desktop hero: 64–72px / 600 / line-height .98 / tracking -.06em. Mobile: 40–46px. Copy: 16px, max-width 520px, line-height 1.6.

Use real app UI as proof. Never invent profiles, counts, stars, testimonials or outcomes. No gradient blob, stock photography or decorative 3D.

### Profile and repository discovery
Hierarchy: profile identity; actual evidence summary; language signals; repository explorer; expandable evidence; selected count and next step. Do not overstate expertise. Preserve GitHub links and show partial analysis honestly.

### Setup
Order: target role; optional job description; experience; education; certifications. Use headings and fieldsets, not one giant form card. Mark user-supplied facts. Keep add/remove controls close to their sections. Preserve data on back navigation.

### Editor
Desktop split only at ≥1024px: editor 44–48%, preview 52–56%, shared max 1200px. Below 1024px use tabs or stacked editor/preview. Keep controls reachable and never let sticky bars obscure the keyboard or final field. Template choices should show real document previews.

### Live resume preview
- A4-like width 794 CSS px at 96dpi; height follows content.
- White paper on `#F7F7F7` stage.
- Paper radius 2–4px; stage radius 16px.
- Screen-only paper shadow; no app controls or badges inside document.
- Zoom changes viewing scale only, never print dimensions.
- Text remains selectable; no screenshot-based PDF.

### Exported resume
The document has its own design system, sharing restraint rather than app chrome.

- A4 210 × 297mm; print margins 14–16mm.
- White page; no colored sidebar by default.
- Name 22–26pt / 600–700.
- Headline 10–12pt; section headings 10–11pt / 600.
- Body 9.5–10.5pt, line-height 1.35–1.5.
- Metadata 9–9.5pt.
- Consistent date/location formatting.
- No skill bars, star ratings, charts, portraits or icon-only contact details.
- Keep text selectable and reading order logical.
- Do not silently omit overflow.
- Use browser Print / Save as PDF unless a real dedicated PDF implementation is introduced.
- Test long content, page breaks, long URLs, and one-/multi-page outputs.
- Hide app chrome, editor controls, preview background and screen-only shadows in print.

### Existing templates
| Template | Structure | Rule |
|---|---|---|
| Classic ATS | Single column | Predictable reading order and simple dates |
| Modern Professional | Restrained two-column | Main content remains primary; sidebar cannot hide essentials |
| Technical Minimal | Compact editorial | Dense but readable; no decorative code motifs |

All templates share document typography and spacing. No template gets a different brand accent.

## 10. Motion and interaction

| Token | Duration | Use |
|---|---:|---|
| Fast | 100ms | Hover/focus |
| Standard | 160ms | Button/surface state |
| Disclosure | 200ms | Expand/collapse |
| Page | 220ms | Screen transition if needed |

Easing: `cubic-bezier(.2, .7, .2, 1)`. Animate color, border, opacity and small transforms only. No parallax, floating animation, shimmer loops, scroll-jacking or spring-heavy motion. Respect `prefers-reduced-motion`. Do not move focus unexpectedly or cause layout shifts.

## 11. Responsive behavior

| Viewport | Layout |
|---|---|
| ≥1280px | Full grid; split editor when both panes remain usable |
| 1024–1279px | 32px gutters; split editor only if practical |
| 768–1023px | 8-column grid; stack profile; editor tabs/stack |
| 390–767px | Single column, 20px gutters, full-width primary actions |
| 320–389px | 16px gutters, no two-column forms, wrap long identifiers |

Test at 1440×900, 1280×800, 1024×768, 768×1024, 390×844 and 320×700. Check portrait/landscape where relevant. Resume preview may scroll within its own stage; never cause page-wide horizontal overflow.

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
- Never use color as the only state signal.
- Support 200% zoom and reflow at 320px.
- Dialog focus management and reduced-motion support.
- Resume text remains selectable and reading order is logical.

## 13. Content voice and microcopy

Voice: precise, calm, direct, honest and helpful. Sentence case. No AI hype, fake enthusiasm, or unsupported promises.

| Context | Copy |
|---|---|
| Landing eyebrow | From public work to professional proof |
| Hero | Your GitHub has a story. Make it a resume. |
| Input | GitHub username |
| Primary action | Analyze profile |
| Repo section | Choose the work worth seeing. |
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

Avoid “Unlock your potential”, “Supercharge your career”, “AI-powered revolution”, “Guaranteed ATS pass”, “100% accurate”, or invented numbers/testimonials.

## 14. Implementation conventions for coding agents

### Tokens and CSS
- One global token block or theme module.
- Components consume semantic tokens, not hard-coded one-offs.
- Use semantic class names and component-scoped styles.
- Keep print styles isolated under `@media print`.
- Avoid broad selectors, `!important`, repeated overrides and DOM-depth selectors.
- Use grid/flex for layout; do not use absolute positioning for core layout.

### React
- Reuse App.tsx, RepoExplorer.tsx and ResumePreview.tsx unless a justified refactor is needed.
- Separate business logic from presentation.
- Preserve state ownership and callback contracts.
- Do not change GitHub data models to solve visual issues.
- Use semantic controls and existing Lucide icons.
- No inert controls, mock data, or fake interaction states.

### Product truth
- Public GitHub data is not proof of skill level.
- GitHub rate limits are external dependency states.
- README/language enrichment may be incomplete.
- Local persistence means browser storage on that device.
- Browser print is not server-side PDF export.
- Do not claim Groq/AI generation unless a verified source-code path calls it.
- Never expose API keys in client code or UI.

### Validation
Run:
```bash
npm run typecheck
npm test
npm run build
```

Inspect landing, invalid username, loading, API error, rate limit, profile, evidence, repo search/filter/sort/select/expand, setup, editor, all three templates, print preview and saved PDF. Check keyboard-only navigation, focus, zoom, 320px reflow, overflow, overlap, clipping and layout shifts. A successful build is not visual QA.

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

## 16. Final design decision

Cold Coffee should feel like a carefully typeset product built around public proof: white space with purpose, graphite typography, subtle neutral rules, compact controls, organized evidence and a genuinely professional resume document.

When in doubt, choose clearer hierarchy, more legible text, quieter surfaces, traceable claims and simpler implementation.

**Minimalism is not removing useful information. It is removing visual noise while preserving clarity, capability and trust.**
