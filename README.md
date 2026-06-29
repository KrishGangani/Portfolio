# KG · LUMEN — Krish Gangani's portfolio (soft / premium / light)

The **KG // LUMEN** redesign built from `../prompt.txt`: a soft-colored, premium, calm, CRED-like
real-time *atelier*. The hard pivot away from the dark `KG//ENGINE v5` is honored — no scanlines,
no glitch, no neon-on-black, no game-HUD labels. Under the luxury it stays an honest portfolio of a
self-taught UE5 gameplay developer.

Built dependency-free (no build step, no npm, no framework) so it runs with **zero errors**.

## ▶ Run it
**Double-click `lumen/index.html`** (or open it in a browser). No server needed.
To deploy: drag the `lumen/` folder onto Netlify Drop, or host it as static files.

> The real assets (portrait, résumé, 5 project videos) live one level up and are referenced via `../`.
> Keep `lumen/` next to them. To make LUMEN the main site, move its contents to the project root and
> drop the `../` in asset paths (or just deploy the `lumen/` folder as the site root).

## What's inside
- **Adaptive theme** — soft-light (default) + soft-dark "CRED mode"; toggle persists (`kg.theme`), no flash.
- **Living Light** — soft pointer spotlight, drifting aurora, tactile cards that tilt toward the light.
- **Warm synthesized sound** — felt-piano, soft wood, glass chimes, cozy ambient bed (no audio files).
  Muted by default; toggle in the top bar; unlocks on first gesture.
- **~22 pages** — Home, Work + 5 project pages (real videos, lazy-loaded), About, Skills, Résumé,
  Process, Journey, Now, Lab (interactive material orb), Contact (mailto delivery), Devlog + posts,
  Uses, Endorsements, Style guide, Thanks, Sitemap, 404, Secret.
- **Nav** — minimal top bar, command palette (press `/` or `⌘K`), theme / sound / **Plain view** toggles.
- **Recruiter duality** — Plain view, name+role everywhere, résumé ≤2 clicks, SEO meta + JSON-LD + `<noscript>`.

## Files
`index.html` · `assets/css/{tokens,base,pages}.css` · `assets/js/{data,store,audio,light,nav,pages,router,app}.js` · `assets/img/favicon.svg`

## Contact delivery
The contact form opens a pre-filled mail client to `thekrishgangani@gmail.com` (works everywhere, no keys).
For zero-click serverless delivery later, wire EmailJS or a Resend serverless route; mailto stays as fallback.

## Verified
All 8 JS files pass `node --check`; all real assets resolve via `../`; an adversarial multi-agent
review was run and all 6 confirmed findings (contrast, ARIA state, theme-color sync) were fixed.
