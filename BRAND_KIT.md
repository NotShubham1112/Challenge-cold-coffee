# Cold Coffee — Brand & UI Design System

> **Purpose:** This is the authoritative visual and interaction specification for every agent, designer, and engineer working on Cold Coffee. Read this file before changing UI, styling, components, layouts, or generated documents.
>
> **Design reference:** Mobbin (https://mobbin.com/) — use it to understand the quality bar for editorial hierarchy, restrained visual language, content organization, spacing, and interaction polish. Do not copy Mobbin's identity, assets, layouts, copy, or proprietary interface. Build a distinct Cold Coffee product.

**Status:** Active design direction  
**Product:** Cold Coffee — GitHub evidence in, professional resume out  
**Primary experience:** Desktop-first, fully responsive web application  
**Brand attributes:** Editorial · Precise · Calm · Evidence-led · Minimal · Professional

---

## 1. Brand foundation

### 1.1 Product promise

Cold Coffee turns a developer's public GitHub activity and project evidence into a credible, editable professional resume.

The product should communicate:

- **Evidence over claims.** Resume content should be grounded in real repositories, projects, contributions, and user-confirmed information.
- **Clarity over decoration.** The interface should make complex evidence easy to understand.
- **Craft over templates.** Every screen and exported document should feel deliberately typeset and composed.
- **User control.** Users can inspect, select, edit, correct, and export their information.
- **Trust.** Be transparent about what was found, inferred, generated, and manually supplied.

### 1.2 Brand personality

| Attribute | What it means in the interface |
|---|---|
| Editorial | Strong typography, intentional composition, clear reading rhythm |
| Precise | Consistent alignment, labels, measurements, and predictable behavior |
| Calm | Neutral colors, low visual noise, restrained motion |
| Intelligent | Useful evidence summaries and contextual explanations |
| Approachable | Plain language, helpful empty states, no intimidating jargon |
| Professional | High-quality resume output and reliable workflows |

### 1.3 Brand principles

1. Content is the hero; UI chrome is secondary.
2. Every visible element must have a purpose.
3. Use whitespace to establish hierarchy, not to make the page look empty.
4. Prefer typography and alignment over boxes, gradients, and shadows.
5. Use borders to organize related content; do not wrap every element in a card.
6. Keep controls visually quiet until interaction or state makes them important.
7. Make data provenance and user edits distinguishable.
8. Maintain a consistent visual system across landing, discovery, editing, preview, and export.

---

## 2. Visual direction

### 2.1 Reference interpretation

Mobbin is a quality reference for:

- Clean navigation with a clear information hierarchy.
- Confident, carefully measured typography.
- Neutral surfaces and restrained borders.
- Dense information presented with excellent organization.
- Product imagery and content previews that carry visual weight.
- Consistent component behavior and interaction details.
- A polished responsive experience.

Translate these qualities into Cold Coffee's own product context. Do not reproduce a Mobbin page, screenshot gallery, logo, exact layout, wording, or distinctive proprietary assets.

### 2.2 Overall aesthetic

**Use:** warm-white and white surfaces, near-black text, muted grey metadata, thin borders, compact controls, carefully spaced editorial sections.

**Avoid:** generic AI SaaS styling, neon, glowing gradients, purple-blue gradient backgrounds, glassmorphism, excessive rounded cards, heavy shadows, oversized pill controls, decorative blobs, random illustrations, noisy backgrounds, and gratuitous animation.

The interface should look designed, not decorated.

---

## 3. Color system

Use the following tokens as the source of truth. Do not introduce one-off colors when an existing token works.

### 3.1 Core tokens

| Token | Hex | Usage |
|---|---:|---|
| `--ink` | `#171717` | Primary text, strong icons |
| `--ink-soft` | `#40403E` | Secondary headings and body emphasis |
| `--muted` | `#777773` | Supporting text |
| `--muted-light` | `#A09F9A` | Tertiary metadata; never essential information |
| `--paper` | `#FFFFFF` | Main cards, inputs, panels |
| `--canvas` | `#FAFAF9` | Application page background |
| `--warm` | `#F5F5F3` | Quiet grouped surfaces |
| `--line` | `#E9E9E6` | Default separators and borders |
| `--line-dark` | `#D9D9D4` | Stronger borders and input outlines |
| `--accent` | `#242424` | Primary interactive emphasis |
| `--accent-dark` | `#000000` | Hover/strong emphasis where appropriate |
| `--accent-pale` | `#F1F1EF` | Selected/quiet emphasis surface |
| `--green` | `#386B4C` | Success states only |
| `--green-pale` | `#EDF4EF` | Success background only |

### 3.2 Semantic color rules

- Primary actions: near-black background with white text.
- Secondary actions: white or transparent background, neutral border, dark text.
- Hover: subtle neutral surface shift; do not introduce bright accent colors.
- Focus: visible neutral outline or ring with sufficient contrast.
- Success: restrained green, used only when something genuinely succeeded.
- Warning: muted amber only when a user needs to take action.
- Error: accessible red for errors, invalid fields, and destructive consequences.
- Disabled: lower contrast but still readable; never communicate disabled state by color alone.
- Selection: subtle grey fill plus a clear selected indicator.
- Do not use green as a generic decorative accent or imply AI confidence with arbitrary colors.

### 3.3 Surface hierarchy

1. Canvas: `#FAFAF9`
2. Main content surface: `#FFFFFF`
3. Quiet grouped surface: `#F7F7F5` or `#F5F5F3`
4. Borders: `#E9E9E6`
5. Strong borders: `#D9D9D4`

Do not stack multiple nested surface treatments without a clear information-architecture reason.

---

## 4. Typography

Typography is one of the defining parts of the brand. Treat it as a system, not a collection of arbitrary font sizes.

### 4.1 Font families

- **Primary UI family:** DM Sans.
- **Editorial accent family:** Instrument Serif.
- **Monospace:** system monospace stack for code, technical identifiers, and compact machine-readable values.

Recommended CSS:

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Instrument+Serif:ital@0;1&display=swap');

:root {
  --font-sans: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-serif: 'Instrument Serif', Georgia, serif;
  --font-mono: 'SFMono-Regular', Consolas, monospace;
}
```

If external font loading fails, the fallback stack must preserve readable layout. Avoid layout shifts by choosing sensible fallbacks and testing font-loading behavior.

### 4.2 Font roles

| Role | Family | Weight | Typical size | Line height |
|---|---|---:|---:|---:|
| Landing hero | DM Sans | 500–550 | 64–96 px desktop | 0.94–1.02 |
| Hero editorial accent | Instrument Serif | 400 | Inherit hero size | 0.95–1.0 |
| Page title | DM Sans | 500–550 | 40–56 px | 1.0–1.12 |
| Section title | DM Sans | 500–600 | 21–28 px | 1.15–1.3 |
| Card/list title | DM Sans | 600–650 | 12–15 px | 1.35–1.5 |
| Body | DM Sans | 400–450 | 13–15 px | 1.6–1.8 |
| Supporting copy | DM Sans | 400 | 11–12 px | 1.55–1.75 |
| Label | DM Sans | 550–600 | 10–12 px | 1.3–1.45 |
| Eyebrow | DM Sans | 600 | 9–10 px | 1.3 |
| Metadata | DM Sans | 400–500 | 9–11 px | 1.4 |
| Code/technical data | Monospace | 400–500 | 10–12 px | 1.5 |

These are starting ranges, not permission to use every size on every screen. Establish a small consistent scale per page.

### 4.3 Typography rules

- Use tight negative tracking for large headlines: approximately `-0.055em` to `-0.085em`.
- Body copy should have comfortable line length and generous line height.
- Use Instrument Serif sparingly: one editorial phrase, a short emphasis, or a deliberate display moment. Do not use it for navigation, form labels, metadata, or long body copy.
- Avoid excessive font weights. Most screens should work with 400, 500, 600, and 700.
- Never shrink essential text to make a layout fit. Reflow the layout instead.
- Use tabular numerals for counts, scores, dates, and statistics where alignment matters.
- Do not use uppercase tracking-heavy labels for entire paragraphs. Reserve uppercase for short eyebrows and compact metadata.
- Maintain a clear difference between page title, section title, body, and metadata.

---

## 5. Layout, grid, and spacing

### 5.1 Layout principles

- Use a consistent centered content container.
- Align navigation, page headings, and primary content to the same grid.
- Prefer editorial split layouts when there is a meaningful primary/secondary relationship.
- Use full-width separators to mark section transitions.
- Avoid unnecessary sidebars on simple tasks.
- Keep reading widths controlled; do not stretch long paragraphs across the entire desktop viewport.
- Use asymmetric composition only when it improves hierarchy and remains balanced.

### 5.2 Container widths

| Context | Recommended width |
|---|---:|
| Main marketing content | 1160–1240 px |
| Navigation inner container | 1240–1320 px |
| Standard application content | 1120–1200 px |
| Long-form reading/editor | 900–1120 px |
| Resume preview | Preserve actual document proportions |
| Mobile | Viewport width minus 32–40 px |

Use fluid sizing with `min()`, `max()`, and `clamp()` where appropriate. Avoid hard-coded desktop widths that overflow smaller screens.

### 5.3 Spacing scale

Use a 4 px base unit.

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4 px | Icon/text micro-gap |
| `space-2` | 8 px | Compact control spacing |
| `space-3` | 12 px | Label and field spacing |
| `space-4` | 16 px | Standard component spacing |
| `space-5` | 20 px | Compact section spacing |
| `space-6` | 24 px | Panel padding |
| `space-8` | 32 px | Section grouping |
| `space-10` | 40 px | Major content separation |
| `space-12` | 48 px | Section transitions |
| `space-16` | 64 px | Large editorial spacing |
| `space-20` | 80 px | Hero/major section spacing |
| `space-24` | 96 px | Large desktop-only breathing room |

Use fewer, more consistent gaps rather than arbitrary values on every component.

### 5.4 Responsive breakpoints

Use the project's existing breakpoint conventions if they are already established. Otherwise:

- Small mobile: below 480 px.
- Mobile: below 680 px.
- Tablet: 680–900 px.
- Desktop: above 900 px.
- Wide desktop: above 1280 px.

At smaller widths:

- Collapse multi-column editorial layouts into a single column.
- Keep primary actions visible and reachable.
- Do not horizontally overflow tables, repository lists, or editor controls.
- Preserve readable typography and comfortable tap targets.
- Simplify decorative composition before reducing content size.
- Keep navigation usable without clipping or wrapping into awkward rows.

---

## 6. Shape, borders, and elevation

### 6.1 Radius scale

| Component | Radius |
|---|---:|
| Small icon button | 7 px |
| Input/control | 7 px |
| Standard button | 7 px |
| Small evidence surface | 7–8 px |
| Main panel | 9–10 px |
| Hero/feature surface | 10–12 px |
| Avatar | 10–12 px or circular when appropriate |
| Pills/tags | 5–6 px |

Do not make every element a pill. Avoid excessively rounded 20–32 px cards unless there is a compelling content-specific reason.

### 6.2 Borders

- Default border: 1 px solid `var(--line)`.
- Strong border: 1 px solid `var(--line-dark)`.
- Use separators for lists and editorial sections.
- Avoid multiple nested borders around the same content.
- Selected states should use a subtle surface change and a clear state indicator.

### 6.3 Shadows

Shadows are exceptional, not the default.

- Most surfaces: no shadow.
- Floating menus or sticky action bars: very subtle shadow.
- Hero preview surface: a low-opacity, broad shadow may be used.
- Never use colored glows, neon shadows, or large dark drop shadows.
- Use borders and surface contrast before adding elevation.

---

## 7. Components and interaction patterns

### 7.1 Navigation

- Quiet, compact, and predictable.
- White/warm-white translucent surface only if backdrop blur does not reduce readability.
- Thin bottom border.
- Brand mark and wordmark should have clear visual priority.
- Workflow progress should be secondary to the brand and page content.
- Active step: dark text and a filled or clearly outlined indicator.
- Completed step: restrained neutral indicator.
- Inactive step: muted but legible.
- Mobile navigation must not crowd the brand or force clipped labels.

### 7.2 Buttons

**Primary**
- Near-black background, white text.
- Height approximately 42–46 px.
- Radius 7 px.
- Medium/semibold text, approximately 12–13 px.
- Clear hover, focus, active, disabled, and loading states.

**Secondary**
- White or transparent surface.
- Neutral border.
- Dark text.
- Same height and radius as primary buttons when paired.

**Tertiary/text**
- No heavy container.
- Use for low-priority actions.
- Provide a clear hover/focus state.

Rules:
- Button labels should describe the action with concise verbs.
- Do not use multiple competing primary buttons in one visual region.
- Never use a button for navigation if a link is semantically correct.
- Disabled controls must communicate why they are unavailable when that is not obvious.
- Loading state must prevent accidental duplicate submissions and preserve layout dimensions.

### 7.3 Inputs and forms

- White background, 1 px neutral border, 7 px radius.
- Label above input, not only placeholder text.
- Clear focus ring/border.
- Error message directly adjacent to the affected field.
- Helper text should explain format, expectations, or consequences.
- Preserve typed input after validation errors.
- Use appropriate input types and autocomplete attributes.
- Do not rely on placeholder text as the only label.
- Ensure keyboard navigation and visible focus.

### 7.4 Cards and panels

Cards are for meaningful grouping, not decoration.

Use panels for:
- A live resume preview.
- A focused form section.
- A meaningful evidence summary.
- A distinct task area.

Do not use a card for every heading, paragraph, list, statistic, or small label. Prefer open layouts and dividers where they create better hierarchy.

### 7.5 Repository rows

Repository discovery is a high-information task. Optimize for scanability:

- Repository name is the strongest text element in each row.
- Description is secondary and limited to a readable line count.
- Language, stars, forks, update date, and other metadata are quiet.
- Selection state is obvious without overwhelming the row.
- Evidence details can expand progressively rather than appearing all at once.
- Keep repository rows aligned and consistent.
- Avoid turning each row into a large floating card.

### 7.6 Tags and chips

- Small, neutral, low-contrast surfaces.
- Compact horizontal and vertical padding.
- Use for languages, topics, statuses, and evidence categories.
- Avoid large colorful tag collections.
- Do not use a chip when plain metadata is clearer.

### 7.7 Feedback and status

- Toasts should be concise and actionable.
- Success should confirm the completed action.
- Errors should state what failed and how to recover when possible.
- Warnings should be reserved for meaningful risk or missing information.
- Never display success before the underlying operation succeeds.
- Do not expose internal stack traces, API keys, or sensitive provider details in the UI.

### 7.8 Loading, empty, and error states

Every async view must have designed states:

- Loading: stable skeletons or concise progress indicators; avoid layout shifts.
- Empty: explain why there is no content and provide a next action.
- Error: explain what failed in user language and offer retry/recovery.
- Partial data: show what is available and clearly label what is missing.
- No state should rely solely on a spinner with no context for a long operation.

### 7.9 Motion

- Motion should explain state changes, not decorate the page.
- Prefer 120–220 ms for small transitions.
- Use restrained easing.
- Avoid parallax, spring-heavy interactions, floating elements, and continuous ambient animation.
- Respect `prefers-reduced-motion`.
- Never animate layout in a way that causes content to jump or controls to move away from the pointer.

---

## 8. Product-specific art direction

### 8.1 Landing page

Goal: immediately communicate the product's value and invite a GitHub username.

Composition:
- Quiet top navigation.
- Editorial hero with one dominant headline.
- One short explanatory paragraph.
- GitHub username input and one primary action.
- A carefully composed product/evidence preview that demonstrates the transformation.
- A concise process section below the hero.
- Minimal footer.

Rules:
- The headline should be the visual anchor.
- Avoid a generic centered SaaS hero with a gradient blob.
- Use an editorial split layout when the preview adds real explanatory value.
- Do not make the preview more visually dominant than the core call to action.
- Do not invent metrics, testimonials, customer logos, or performance claims.
- Use real product UI or faithful interface representations rather than unrelated stock imagery.

### 8.2 GitHub profile and repository discovery

Goal: help users inspect their profile and select relevant evidence.

Composition:
- Profile overview with avatar, name, handle, bio, and relevant facts.
- Compact evidence summary.
- Skills/languages presented as organized metadata.
- Repository list with clear selection affordances.
- Progressive disclosure for deeper evidence.
- Clear next-step action.

Rules:
- Make evidence provenance understandable.
- Do not imply that stars, commits, or repository count alone prove expertise.
- Do not overstate inferred skills.
- Keep list rows compact and aligned.
- Make selected and excluded repositories easy to distinguish.

### 8.3 Resume setup and editing

Goal: help users correct and improve the generated resume without fighting the UI.

Composition:
- Clear page title and brief context.
- Focused, logically grouped form sections.
- Consistent labels and field spacing.
- Clear distinction between generated content and user edits.
- Save/continue actions with predictable placement.
- Avoid excessive panel nesting.

Rules:
- Editing must feel like a professional writing tool.
- Preserve user-entered content.
- Make provenance visible where useful, not noisy.
- Provide helpful validation without interrupting the workflow.
- Do not silently replace user edits with regenerated content.

### 8.4 Live resume preview

Goal: show the actual document users will export.

Rules:
- Preview should use real document dimensions and proportions.
- Keep document typography independent from the web-app typography where necessary.
- Avoid browser UI decorations inside the document preview.
- Ensure preview and exported PDF are visually consistent.
- Keep preview readable at the supported zoom levels.
- Do not use a screenshot of a resume as the final PDF source; generate a real selectable-text document.
- Validate page breaks, margins, font embedding/fallback, and overflow.

### 8.5 Exported resume

The resume is a separate document design system, but it must share the brand's values: clarity, restraint, precision, and typographic craft.

Document rules:
- Professional, ATS-conscious structure.
- Clear section hierarchy.
- Consistent date and location formatting.
- Readable body text and predictable margins.
- No decorative graphics that interfere with parsing.
- Avoid skill-rating bars, star ratings, arbitrary proficiency percentages, and unnecessary icons.
- Use meaningful bullets with evidence and outcomes.
- Do not invent employment, education, skills, dates, metrics, or accomplishments.
- Ensure text is selectable and machine-readable.
- Test one-page and multi-page outputs with realistic long content.

---

## 9. Content and microcopy

### 9.1 Voice

- Clear, direct, intelligent, and calm.
- Helpful without sounding overly enthusiastic.
- Confident without making unsupported promises.
- Use familiar developer language where useful.
- Explain technical concepts in plain language when the user needs to act.

### 9.2 Writing rules

- Prefer short sentences.
- Use action-oriented button labels.
- Use sentence case for headings and controls.
- Avoid unnecessary exclamation marks.
- Avoid generic phrases such as "Unlock your potential", "Supercharge your career", "Revolutionary AI", and "The future of resumes".
- Do not claim a resume is guaranteed to pass ATS systems.
- Distinguish generated suggestions from verified facts.
- Be explicit when data is missing or inferred.

### 9.3 Example microcopy

| Context | Preferred |
|---|---|
| GitHub input label | GitHub username |
| Primary action | Analyze profile |
| Repository selection | Select repositories |
| Evidence status | Evidence found |
| Generated content | Generated from repository evidence |
| Manual correction | Edited by you |
| Export action | Download PDF |
| Retry action | Try again |
| Missing data | No public information found |
| Partial analysis | Some repositories could not be analyzed |

Treat these as examples, not fixed copy if the existing product flow requires different wording.

---

## 10. Accessibility and usability requirements

Accessibility is part of visual quality, not a later enhancement.

- Meet WCAG 2.1 AA contrast requirements for text and interactive controls.
- Do not use color as the only state indicator.
- All functionality must be keyboard accessible.
- Provide visible focus indicators.
- Use semantic HTML elements and correct heading order.
- Associate every form control with a programmatic label.
- Provide accessible names for icon-only buttons.
- Ensure interactive targets are comfortably usable; aim for at least 44 × 44 px on touch interfaces where practical.
- Support browser zoom and text scaling.
- Respect reduced-motion preferences.
- Announce meaningful async status updates to assistive technology.
- Ensure errors are associated with the relevant field.
- Avoid focus traps except in correctly implemented modal dialogs.
- Do not remove outlines without providing an equally visible replacement.

---

## 11. Responsive quality requirements

### Desktop

- Use editorial split layouts and multi-column content when useful.
- Maintain consistent content alignment.
- Keep long-form text at a readable measure.
- Ensure the editor and preview have enough room to work side by side.

### Tablet

- Reduce column count before shrinking text.
- Maintain comfortable panel spacing.
- Keep navigation and primary actions accessible.
- Avoid cramped editor/preview combinations.

### Mobile

- Use a single-column flow.
- Preserve a clear heading and action hierarchy.
- Make inputs and buttons full-width where appropriate.
- Keep repository metadata compact but readable.
- Put secondary information behind progressive disclosure if necessary.
- Do not let sticky bars cover content or keyboard input.
- Ensure the resume preview can be zoomed or scrolled without breaking the page.
- Test narrow screens, not only standard phone widths.

---

## 12. Design implementation rules for coding agents

**Read this section before making any code change.**

1. Read this file and inspect the existing implementation before changing UI.
2. Preserve existing business logic, API contracts, GitHub integration, authentication, resume generation, editing behavior, and PDF export unless the task explicitly requests functional changes.
3. Reuse existing components and design tokens. Do not create a parallel design system.
4. Centralize repeated values as CSS variables or theme tokens.
5. Do not append endless CSS overrides to fix specificity problems. Refactor the original component styles when practical.
6. Avoid broad global selectors that unintentionally alter unrelated components.
7. Do not introduce a new UI library, icon library, animation package, or font dependency without a clear need.
8. Do not replace real content with mock data to improve the appearance.
9. Do not add fake statistics, testimonials, logos, or sample user information that could be mistaken for real data.
10. Use the existing icon system. Keep icon stroke weight and size consistent.
11. Ensure every button, link, dropdown, input, and interactive affordance works.
12. Include loading, empty, error, disabled, hover, focus, and selected states where relevant.
13. Test at desktop, tablet, and mobile widths.
14. Check for horizontal overflow, overlapping text, clipped labels, inconsistent spacing, and layout shifts.
15. Verify color contrast and keyboard accessibility.
16. Run the project's existing lint, type-check, test, and production build commands where available.
17. Inspect the actual browser rendering before declaring the design complete. A successful build is not proof of visual quality.
18. Compare all major screens against this specification, not only the landing page.
19. Keep changes scoped and explain any intentional deviation from this brand kit.
20. Update this file when an approved, durable design-system decision changes.

### 12.1 Required review checklist

Before completing a UI task, verify:

- [ ] Brand typography is consistent.
- [ ] Color tokens are used instead of arbitrary values.
- [ ] Headings and body text have clear hierarchy.
- [ ] Spacing follows the shared scale.
- [ ] Borders, radii, and shadows are restrained.
- [ ] No unnecessary cards or decorative elements were introduced.
- [ ] Primary and secondary actions are visually distinct.
- [ ] Hover, focus, active, disabled, loading, and error states work.
- [ ] Mobile layout has been checked.
- [ ] No overlapping, clipping, or horizontal overflow exists.
- [ ] Keyboard navigation works.
- [ ] Existing application behavior remains intact.
- [ ] Resume preview and exported PDF remain consistent.
- [ ] Production build and relevant tests pass.
- [ ] Browser screenshots have been reviewed at realistic viewport sizes.

---

## 13. CSS token reference

Use this as the baseline token layer. Merge it into the existing stylesheet/theme rather than duplicating variables.

```css
:root {
  /* Typography */
  --font-sans: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-serif: 'Instrument Serif', Georgia, serif;
  --font-mono: 'SFMono-Regular', Consolas, monospace;

  /* Color */
  --ink: #171717;
  --ink-soft: #40403e;
  --muted: #777773;
  --muted-light: #a09f9a;
  --paper: #ffffff;
  --canvas: #fafaf9;
  --warm: #f5f5f3;
  --line: #e9e9e6;
  --line-dark: #d9d9d4;
  --accent: #242424;
  --accent-dark: #000000;
  --accent-pale: #f1f1ef;
  --green: #386b4c;
  --green-pale: #edf4ef;

  /* Shape */
  --radius-control: 7px;
  --radius-panel: 10px;
  --radius-feature: 12px;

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

  /* Layout */
  --content-width: 1200px;
  --page-gutter: 40px;

  /* Motion */
  --motion-fast: 120ms;
  --motion-standard: 180ms;
  --motion-slow: 220ms;
}
```

---

## 14. Final quality bar

Cold Coffee should feel like a carefully crafted developer product: the typography is confident, the interface is quiet, the evidence is easy to inspect, the editing experience is comfortable, and the exported resume is genuinely professional.

When deciding between two UI solutions, prefer the one that is:

1. More legible.
2. More consistent.
3. Less visually noisy.
4. More useful to the user's task.
5. Easier to maintain.
6. More accessible.
7. More faithful to real product data.

**Do not interpret minimalism as removing useful information. Minimalism means removing visual noise while preserving clarity, capability, and trust.**
