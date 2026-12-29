# Agent instructions

Before making any UI, UX, styling, component, layout, typography, color, interaction, or resume-document design change, read **[BRAND_KIT.md](./BRAND_KIT.md)** in full.

## Non-negotiable design rules

- Treat `BRAND_KIT.md` as the authoritative visual and interaction specification.
- Use its typography, color, spacing, border, radius, responsive, accessibility, and component rules.
- Mobbin is a quality reference for editorial hierarchy and interface polish, not a source to copy literally.
- Do not introduce gradients, neon, glassmorphism, generic AI-SaaS visuals, excessive cards, heavy shadows, or decorative UI without an explicit product reason.
- Do not make a CSS-only pass that piles overrides onto existing styles. Refactor the relevant source styles and reusable components cleanly.
- Review all product stages, not only the landing page: GitHub discovery, repository selection, resume setup, editing, preview, and export.
- Preserve product logic, API behavior, GitHub evidence provenance, user edits, and PDF generation unless the task explicitly requests functional changes.
- Do not invent profile facts, repository evidence, metrics, testimonials, or resume claims.
- Verify desktop, tablet, and mobile layouts; keyboard behavior; focus states; contrast; loading, empty, and error states.
- Run the available typecheck, tests, lint, and production build. Inspect the rendered UI before declaring the work complete.

If a requested change conflicts with the brand kit, explain the conflict and ask for direction rather than silently creating a second visual system.
