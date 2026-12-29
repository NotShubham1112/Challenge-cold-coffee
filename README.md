# Cold Coffee

Turn the public evidence in a GitHub profile into a role-tailored resume you can stand behind. Cold Coffee reads public profile and repository information, then gives you an editable, reviewable draft. GitHub-backed facts remain separate from the experience and education you supply.

## Run locally

- Node.js 18 or newer
- `npm install`
- `npm run dev`
- `npm run typecheck && npm test && npm run build`

No environment variables or API keys are needed. There is no backend, account system or Cold Coffee data collection. The browser makes anonymous requests to GitHub's public REST API, which has an unauthenticated rate limit; the UI reports reset information when GitHub returns a rate-limit response. The app limits README/language enrichment requests and continues if individual documents are unavailable.

Draft composition is deterministic and local because this repository contains no AI/Groq integration. All generated copy is editable, uses only GitHub evidence and user-entered facts, and avoids inventing achievements or metrics. The workspace is optionally saved in browser `localStorage` on that device. Use Print / Save as PDF to invoke your browser's native print dialog; there is no dedicated server-side PDF generator. Print layout is selectable text and hides the application chrome.
