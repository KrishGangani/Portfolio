# KG // LUMEN — Definition of Done (§39)

Honest acceptance checklist for the build. ✅ = verified in code/asset · ◑ = adapted within the
zero-build vanilla constraint · ⛔ = needs a real host / framework / the owner's keys (out of scope here).

## Foundation
- ✅ Canonical palette (light + dark), type, motion tokens in `assets/css/tokens.css` — verbatim hexes
- ✅ Adaptive theme: soft-light default + soft-dark CRED, persisted (`kg.theme`), no-flash, View-Transitions cross-fade, cross-tab sync
- ✅ Self-hosted fonts (vendored woff2, no runtime CDN), preloaded hero + body weights
- ✅ Indigo-only-interactive governance; gold reserved as micro-accent

## Non-negotiables
- ✅ NN-1 Duality: Plain/Recruiter view toggle (`html.plain`), name+role in hero + `<noscript>`
- ✅ NN-2 60fps: transform/opacity-only hot paths; `prefers-reduced-motion` calm fallback
- ✅ NN-3 Warm sound, muted by default, unlock on gesture, volume persists
- ◑ NN-4 Contact delivers: EmailJS wired (real delivery when keys are set) + mailto fallback always works
- ✅ NN-5 A11y: skip-link, visible indigo focus rings, landmarks, ARIA, route live-region, reduced-motion
- ✅ NN-6 Responsive: fluid clamps, safe-area insets, svh, ≥ comfortable touch targets
- ✅ NN-7 Canonical system, no drift (skills use tier chips, never numeric bars)
- ✅ NN-8 Decluttered, generous negative space, one primary action per view
- ◑ NN-9 SEO: per-route JSON-LD + meta + full-text `<noscript>` (true per-route SSR needs a framework)
- ✅ NN-10 Real interactive 3D (avatar, glass sigil, 5 dioramas) with graceful static fallbacks — never a black canvas

## Pages (all present & routed)
- ✅ Home, Work + 5 project pages, About, Skills, Résumé, Process, Journey, **Now (dated freshness stamp)**, Lab, Contact, Devlog (7 posts) + posts, Uses, Endorsements, Style guide, Thanks, Sitemap, 404, Secret

## Media & assets
- ✅ Videos transcoded 662 MB → ~3–5 MB each (WebM+MP4+poster); portrait 4.4 MB → 60 KB WebP / 134 KB JPG
- ✅ Résumé normalized to `assets/docs/krish-gangani-resume.pdf`
- ✅ Lazy-load on view, poster-first, paused off-screen, reduced-motion shows poster only

## Verification performed
- ✅ `node --check` passes on all 10 JS modules (every edit re-checked)
- ✅ Adversarial multi-agent reviews (runtime / refs / a11y+contrast / spec / WebGL r149 / coverage) — all confirmed findings fixed
- ✅ Coverage re-audit of all 40 `prompt.txt` sections (see project memory for the matrix)

## Deferred — needs a real environment (honestly out of reach for a double-click static site)
- ⛔ Per-route SSR/SSG, MDX blog engine, generated OG images — need Next.js + a build/deploy
- ⛔ HTTP security headers (CSP/HSTS), CI gates (lhci/axe/e2e), RUM web-vitals beacon — need a host + pipeline
- ⛔ Zero-click email to the inbox — needs the owner's free EmailJS keys pasted into `index.html` (wired; mailto until then)
- ⛔ A received real test email — requires the keys above + a live send

## To finish the deferred items
1. Create a free EmailJS account → paste Service/Template/Public IDs into `window.KG_EMAILJS` in `index.html`.
2. (Optional) Migrate to Next.js for SSR/headers/CI, or deploy the static site and add `_headers`/CDN rules.
3. Run `scripts/build-assets.mjs` + `scripts/fetch-fonts.mjs` to reproduce optimized media/fonts from source.
