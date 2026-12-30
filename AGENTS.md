# Agent instructions

Before making any UI, UX, styling, component, layout, typography, color, interaction, motion, or resume-document design change, read **[BRAND_KIT.md](./BRAND_KIT.md)** in full and then read **[ANTI_AI_SLOP_DESIGN_DIRECTIVE.md](./ANTI_AI_SLOP_DESIGN_DIRECTIVE.md)**.

## Non-negotiable rules
- `BRAND_KIT.md` is the only active brand and design-system source of truth.
- Use the Mobbin reference for quality and composition, not literal copying.
- Use Magic UI Dither as a selective monochrome signature treatment, following the documented patterns, colors, layering, fallback and performance rules.
- Use Next.js App Router, React, TypeScript, Tailwind CSS v4 and shadcn/ui consistently.
- Preserve existing GitHub API contracts, evidence provenance, Supabase/auth behavior where present, resume generation, user edits, persistence and PDF export unless the task explicitly requests functional changes.
- Do not invent GitHub evidence, user facts, metrics, testimonials or product capabilities.
- Do not introduce gradients, neon, glassmorphism, generic AI-SaaS visuals, excessive cards, heavy shadows or decorative UI without a product reason.
- Do not append endless CSS overrides. Refactor the owning component and reuse design tokens.
- Use Lucide icons consistently.
- Ensure every interactive affordance works and has appropriate keyboard, focus, hover, active, disabled, loading and error behavior.
- Test desktop, tablet, mobile and narrow mobile; inspect real browser screenshots and print output.
- Run `npm run typecheck`, `npm test` and `npm run build` where available.
- Never claim visual QA or functionality verification without actually performing it.

## Resume generation / resume intelligence
- When creating, reviewing, tailoring, or validating resume generation logic, resume content rules, bullet quality, or resume QA in this product, use the `cold-coffee-resume-intelligence` skill (`.agents/skills/cold-coffee-resume-intelligence/SKILL.md`).

## Legacy design files
`BRAND_KIT_HYBRID.md`, `BRAND_KIT_CLAUDE.md` and `BRAND_KIT_COMPARISON.md` are historical proposals only. Do not use them as implementation instructions. If they conflict with BRAND_KIT.md, follow BRAND_KIT.md.
