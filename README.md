# Antoine Rebeiz, professional portfolio

A fast site for recruiters and clients, built with Next.js and TypeScript. Visitors can paste a job description and see how my experience compares, with links to the evidence.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3000
npm test
npm run typecheck
npm run build
```

Needs Node 22.12 or newer. Restart `npm run dev` after changing `.env.local`.

## The fit check

A visitor pastes a job description or asks a question. The server sends it to a language model through OpenRouter, together with facts built from `src/content`.

- **Grounded:** the model may only use those facts, and each claim names the one it relies on. A requirement marked as met without a source is downgraded to "not shown".
- **Years are calculated in code**, in `src/server/facts.ts`. Language models are unreliable at date arithmetic.
- **Checked output:** replies must match a JSON schema, which is validated again on the server.
- **Limits:** ten checks per visitor every ten minutes, and a cap on text length. Counts live in memory, so each server instance keeps its own. The credit limit on the key is what caps the cost.
- **Privacy:** visitors' text is sent to OpenRouter and the model's provider. This site doesn't store or log it.

Without `OPENROUTER_API_KEY`, the published site hides this section. `npm run dev` shows it with a reminder.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/content` | All text: profile, projects, experience and skills. **Edit here first.** |
| `src/app` | Pages, sitemap and robots file |
| `src/server` | The fit check: facts, prompts, OpenRouter client and rate limit |
| `src/components` | The interface. Each component has its own CSS module |
| `tests` | Tests for the calculations, the messages and the API |
| `public/media` | Screenshots, portrait and demo videos |

## Common changes

**Edit a project:** change its entry in `src/content/projects.ts`. Set `featured: true` to give it a full row on the home page. Leave `links.live` out when a demo isn't working.

**Update a job, certification or course:** edit `src/content/experience.ts`. The fit check picks up the change by itself.

**Update a CV:** replace the PDF in `public` and keep its name. The list is in `src/content/profile.ts`, and the first one is what the "Download CV" button gives.

**Change the colours:** edit the values at the top of `src/app/globals.css`.

## Contact messages

The contact section starts from a ready-made message that visitors can change and send on WhatsApp or by email. After a job match, the message names the role. Change the wording in `src/contact.ts`. Without an email or WhatsApp number, visitors are sent to LinkedIn instead.

## Visits

The published site reports visits, CV downloads, WhatsApp, email and LinkedIn clicks, job matches and questions to Umami. What visitors type is never sent there. `npm run dev` isn't counted. The website ID is in `src/content/profile.ts` and the event names are in `src/visits.ts`.

## Deploy

The site and the AI run in two places:

| What | Where | Updated by |
| --- | --- | --- |
| The site | GitHub Pages, at antoinerebeiz.site | Every push to `main`, through `.github/workflows/pages.yml` |
| The AI (`/api/fit`) | Vercel, project `antoine-portfolio` | `npx vercel --prod` |

The AI needs a server because the OpenRouter key must stay secret. Files ending in `.server.ts` are left out of the GitHub Pages build.

**GitHub settings:** under **Settings → Pages**, the source is **GitHub Actions**. Under **Settings → Secrets and variables → Actions → Variables**, add `CONTACT_EMAIL` and `WHATSAPP_NUMBER`. Both are public on the site.

**Vercel settings:** add `OPENROUTER_API_KEY` under **Settings → Environment Variables**.

Run `npx vercel --prod` after changing `src/content` or `src/server`, so the AI knows the new facts. If the Vercel address changes, update it in `pages.yml`. Only the site's own domain may call the API from a browser; the list is in `src/server/cors.ts`.
