# Cold Coffee — product requirements

Cold Coffee turns a developer's real public GitHub profile and repositories into an editable, role-tailored, ATS-friendly resume. It serves students, early-career developers, software engineers and AI/ML candidates.

## Primary journey
1. A concise landing page accepts and validates a GitHub username.
2. The app retrieves the public profile and owned public repositories; analyzes descriptions, README content, primary and detailed languages, topics, stars and other available evidence. It presents a real profile summary and searchable, filterable, sortable repository explorer.
3. Resume setup collects a target role, optional job description, user-provided education, internships, work experience and certifications, and selected repositories.
4. Drafting uses only facts from the public GitHub response and details the user entered. GitHub-backed facts and user-supplied claims remain identified separately; unclear claims are surfaced for review. No fabricated achievements, metrics, technologies, qualifications or dates.
5. A workspace edits summary, headline, skills, project descriptions/bullets, experience, education and certifications; optional sections can be shown/hidden and skills/bullets can be added, removed and reordered. Preview responds immediately.
6. Three polished templates: Classic ATS (single column), Modern Professional (restrained two column) and Technical Minimal (compact editorial styling).
7. Browser printing supports Save as PDF with selectable text, print-specific margins and page-break rules. State the print-to-PDF limitation honestly.

## Trust and engineering
- No auth, database, payments, paid APIs or paid assets. Secrets must never ship to the browser.
- GitHub API loading, invalid user, empty, rate-limit, partial README failure and generic API/network errors need clear states and recovery.
- Inputs are validated and rendered as text, never as injected HTML. Include accessible labels, visible focus, keyboard-operable controls, semantic headings, responsive layout, empty states and helpful save/export feedback.
- Do not present fake user or repository evidence as real. The product uses no fabricated-profile demo.
- With no existing AI/Groq integration, drafting must not imply an AI call: use a transparent, evidence-driven local draft builder and say so.
- Browser-local storage may be used for a private, device-local workspace. No data is sent to Cold Coffee servers.
