# Cold Coffee — Anti-AI-Slop Design Directive

> Mandatory quality companion to [BRAND_KIT.md](./BRAND_KIT.md). The brand kit is authoritative for tokens, Dither usage, typography, layout and components. This file defines the quality gate; it must not establish a competing visual system.

## 1. Design mandate
Build a distinctive, production-grade developer product—not a generic AI SaaS template. The target is Mobbin-level visual craft combined with Cold Coffee's monochrome Dither identity. Every screen must feel deliberate, legible and coherent.

## 2. Prohibited patterns
Do not use:
- Purple/blue gradients, neon, glow, glassmorphism or colored blur blobs.
- Colorful particle fields, random 3D objects, emoji icons or AI sparkles.
- Dither behind every section, behind forms, inside repository rows or in resume documents.
- Excessive cards, nested cards, dashboard-card grids or arbitrary pills.
- Giant headlines that push the product action out of the first viewport.
- Excessive whitespace, oversized padding or tiny metadata used to squeeze content.
- Fake testimonials, fake logos, fake statistics, fake GitHub activity or fake resume data.
- Decorative animation, parallax, perpetual motion or effects that reduce performance.
- Screenshot-based resume PDFs or decorative resume backgrounds.

## 3. Visual identity
Follow BRAND_KIT.md exactly: white/warm-white surfaces, near-black typography, selective monochrome Dither, strong typography, precise alignment, quiet borders and restrained elevation. Use real product screenshots and real evidence as the primary product storytelling. Dither is a texture layer, not a replacement for information, hierarchy or content. Keep important copy and controls on clean, high-contrast surfaces.

## 4. Product UX
- Every screen must make location, purpose, relevant information and next action immediately clear.
- Keep GitHub evidence provenance visible and honest.
- Keep repository discovery scannable; do not turn it into decorative cards.
- Use progressive disclosure for long setup flows.
- Keep editor and resume preview usable at all supported widths.
- Mobile editing must provide a practical way to switch between editing and previewing.
- Preserve all working API integrations and product behavior.
- Treat the resume as a professional, ATS-conscious document.

## 5. Engineering and interaction
- Use Next.js App Router, TypeScript, Tailwind CSS v4 and shadcn/ui consistently.
- Prefer Server Components; isolate browser/canvas interactions in small Client Components.
- Every control must work and support keyboard, focus-visible, disabled, loading, success and error states as applicable.
- Respect reduced motion. Dither should default to static and decorative.
- Do not let effects intercept pointer input or create inaccessible contrast.
- Refactor owning components instead of accumulating CSS overrides.
- Never expose secrets or privileged keys in client code.

## 6. Visual QA — mandatory
For every major screen:
1. Capture desktop and mobile screenshots.
2. Inspect actual browser rendering, not only source code.
3. Check 1440×900, 1280×800, 768×1024, 390×844 and 320×740.
4. Check text hierarchy, alignment, spacing, clipping, overflow and contrast.
5. Check Dither fallback, performance, reduced motion and legibility.
6. Check keyboard navigation and accessible names.
7. Inspect resume preview and actual print/PDF output separately.
8. Fix defects and recapture screenshots.

## 7. Five-second test
A first-time user should immediately understand what Cold Coffee does, what evidence it uses and how to start. On every workflow screen, users should know what information matters and what action comes next.

## 8. Final acceptance
Do not declare completion unless the design follows BRAND_KIT.md, Dither is selective/monochrome/performance-conscious, existing functionality and API integrations remain intact, responsive layouts and accessibility have been inspected, typecheck/tests/build pass, and the complete GitHub → evidence → setup → editor → PDF flow has been exercised.

When in doubt, remove visual noise. Do not add effects to fill space.
