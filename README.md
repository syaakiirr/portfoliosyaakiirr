# @syaakiirr hero

React + TypeScript + Vite. The current iteration is deliberately hero-only, matching the owner's video reference. The earlier full-page draft is saved under `drafts/` and not rendered.

```sh
npm install
npm run dev
```

```sh
npm run check
npm run build
npm run preview
```

## Files
- `src/App.tsx`: hero layout, EN/BM copy, metadata, navigation and compact dialogs.
- `src/HeroScene.tsx`: WebGL portrait composition, blue-screen masking, cursor trail, opening dissolve and parallax.
- `src/styles.css`: reference-based layout and responsive rules.
- `public/images/`: the owner's two unmodified photos.
- `PRODUCT.md`: confirmed personal/project facts.
- `DESIGN.md`: current scope and design decisions.
- `QA.md`: verification results.

## Interactions
- Move the pointer over the portrait to reveal the developer-visor image briefly.
- Replay Reveal restarts the top-to-bottom dissolve.
- Dev Mode toggles the complete visor portrait; this works with touch and keyboard too.
- View Profile and Profile open the native profile dialog. Selected Work opens a compact list of the three actual project links.
- EN/BM switches the text and remembers the language locally.
- Escape closes the native dialog or mobile menu. Reduced-motion users receive a static portrait unless they deliberately use Dev Mode.

No database, API key or backend is needed. Production output is `dist/`. The site remains a local draft; the `noindex, nofollow` meta tag stays in place until public launch. Company project disclosure still needs the owner's unit-head check before publication.
