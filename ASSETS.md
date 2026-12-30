# Current hero assets

- `public/images/syakir-clean-v2.png`: transparent portrait generated from the owner's original `gambar 1.jpeg`. Revised on 2026-10-22 to keep the back/top hair compact and avoid added flyaway strands.
- `public/images/syakir-helmet.png`: generated graphite helmet and cyan visor variant based on the first transparent portrait. Framing and suit are aligned with the normal portrait.
- Original user photographs and earlier generated versions are preserved. The old `syakir-dev.png` is no longer loaded by the hero.
- Image edits used the built-in imagegen tool. Prompts requested original identity, pose, crop, suit and natural alpha edges; the helmet prompt requested a full-face graphite shell, cyan seams and visor, no logos.
- `src/HeroScene.tsx` uses the PNG alpha channels, premultiplied layer blending, a merged cursor trail with noisy edges, and an eased full-mode transition. No runtime blue-screen keying.
- Oswald and Space Grotesk: Google Fonts. Interface icons and Malaysia flag: project SVG.

## Verification, 2026-10-22

- Production build: passed (TypeScript and Vite).
- Browser visual checks: normal portrait, pointer reveal and full helmet mode at 1440 x 900; mobile portrait at 390 x 844.
- Earlier layout assets are retained in `drafts/` and are not imported.
`public/images/syakir-cartoon.png`: imagegen editorial cartoon based on the original user portrait; suit and folded arms, transparent background. Used in the new bilingual introduction section.
`public/images/syakir-developer-dashboard.png`: unmodified user-provided Futuristic Developer Portfolio Dashboard.png; replaces the cartoon in the introduction section.
`public/images/projects/`: six unmodified screenshots from the user-provided SociHR and Traceoo manuals. Used in interactive project folders and screenshot galleries; local draft only.
The My Gallery section reuses manual screenshots and adds socihr-dashboard-detail, socihr-report-detail and traceoo-dashboard-detail from the corresponding user manual folders. Category filters, staggered image entrance and image lightbox implemented. No testing performed, per user instruction.

## Demo-only public screenshots
All original manual screenshot copies were removed from public/images/projects and the previous dist/images/projects. Originals remain in user-provided manual folders and ignored draft backups. Five AI-edited demo images now use explicit fictional data and permanent DEMO DATA banners. Source interfaces are real project references, but edits may alter visual details; portfolio copy discloses this. Gallery and project folders both use demo assets. No browser/effect testing or build performed, per user preference.
New user-supplied SociHR public landing and technology screenshots are copied unchanged as socihr-landing.png and socihr-technology.png. The video-player screenshot is not used because it includes personal/record-like content. Gallery previews link to #/projects/<id>; the My Projects page lists all three confirmed projects. Internal screenshots remain demo-only. No testing or build run.
Orbit gallery: four unmodified user screenshots from socihr/ copied as socihr-orbit-home, socihr-orbit-intro, socihr-orbit-workspace and socihr-orbit-technology. Gallery renders only these four images, grouped by project ID. Scroll-entry orbit formation, depth projection, hover grouping, drag/arrow rotation and project navigation implemented. No build, browser checks or tests run, at user request.

## Traceo Overview screenshots (2026-10-28)
- Replaced all previous placeholder/demo Traceo images with the complete collection of 21 authentic screenshots from `traceo overview/` into `public/images/projects/`:
  - `traceoo-00-landing-1` to `traceoo-00-landing-6`: HD landing page views (Live Register, 3 JV types, features, core capabilities, contact & footer).
  - `traceoo-01-dashboard-1` and `traceoo-01-dashboard-2`: Executive Dashboard and Capital/Risk distribution analytics.
  - `traceoo-02-facilities-1`, `traceoo-02-application-1` to `3`: Facilities Directory, facility financing overview, payments/expenses ledger, and Follow-up Chronology.
  - `traceoo-03-collateral-1`: Settled collateral and land asset tracking.
  - `traceoo-04-summary-jv-1` and `traceoo-04-summary-jv-2`: JV & Land Financing Folio and detailed Company JV 1 ledger.
  - `traceoo-05-approval-1` and `traceoo-05-calendar-1`: Pending approvals review queue and Follow-up Calendar.
  - `traceoo-06-ai-assistant-1`: Smart AI facility assistant.
  - `traceoo-07-audit-trail-1` and `traceoo-07-audit-trail-2`: Security audit trail logs and modal detail view.
  - `traceoo-08-users-1`: User management and role access control.
- Overwrote legacy aliases (`traceoo-dashboard-demo.png`, `traceoo-ai-demo.png`, `traceoo-followup-demo.png`) with matching HD authentic screenshots to prevent broken references.
- Updated `projectLibrary.ts`, `ProjectFolders.tsx`, and `GalleryPage.tsx`. Production build verified.

## Traceo & FM Data refresh (2026-12-27)
Replaces the 2026-10-28 Traceo set and the earlier FM Data set. All in-app data is fictional.
- Traceo: landing captured from the live site; in-app screens from `Traceo/docs/user-manual/img/`. The approval queue was removed because the feature no longer exists.
- FM Data: captured from the current `facility/public` source using the mock data in `facility/docs/user-manual/source/fake-supabase.js`. The dashboard capture merges similar statuses into five.
- FM Data now lives at `mf-facilitybank.netlify.app`; the old address returns 404.
- `scripts/frame-fmdata.ps1` and `sistem FM Data/` belong to the old set. Do not rerun the script: it would overwrite the new images.

## Hasanah Gold screenshots (28 December 2026)
`hasanah-*.png`: 13 captures of https://hasanahgold.onrender.com at 1440 x 900. The home page reviews section is left out on purpose because its reviews are samples.
- `syakir-clean-v2.webp` and `syakir-helmet.webp` (2026-12-29): the two hero portraits re-encoded at the same 1086 x 1448 size for faster loading. The site serves these; the PNG files are kept as originals.
- `mediaslayer-home.webp` (2026-12-29): top of https://mediaslayer.netlify.app at 1440 wide, used under Website maintenance.

## Hasanah Gold film (30 December 2026)
`videos/hasanah-gold.mp4` (1280 x 720, 30 fps, 28 s) and its poster come from `HS Gold/promo-videos/09-dari-skrin`; the 1080p master is `HS Gold/promo-videos/output/09-hasanah-gold-dari-skrin-vo.mp4`. Approved by the owner. Voice and sound effects were made on a free ElevenLabs plan: keep the elevenlabs.io credit, and regenerate them on a paid plan before any commercial use.

## Portfolio film (30 December 2026)
`videos/portfolio.mp4` (1600 x 900, 30 fps, 41 s) and its poster come from `portfolio-film/13-komputer-bengkel`; the 1080p60 master is `portfolio-film/out/13-komputer-bengkel.mp4`. It shows public pages only, never a system's inside. Sound effects were made on a free ElevenLabs plan: keep the elevenlabs.io credit, and regenerate them on a paid plan before any commercial use.

## Project grid and grain (30 December 2026)
`images/projects/chroma/*.webp` are the four public landing pages, 1120 x 630, each with a grey copy. Traceoo's plain page background is extended a little at both sides so its headline is not cut. `images/grain.png` is generated noise, 200 x 200.
`images/helmet-hop.webp` is the owner's own helmet, cut from the picture already used in the hero and the film.
