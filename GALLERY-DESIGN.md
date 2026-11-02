# Gallery direction contract

## Current owner direction: Farline light table

2026-10-29: Installed and applied the REA workflow. Static analysis of the live site's captured gallery bundle and source-backed implementation changes are recorded in drafts/rea-farline/FINDINGS.md. Added explicit gather/deal phases, origin-aware focus animation and centered zoom steps. Hero dissolve and diagonal page transitions were removed at the owner's request.

Latest revision: inspected the live Farline gallery at a 1370 × 900 desktop viewport. Match the original full-viewport canvas, 176px base print width with seeded variations, 540 × 520 clear zone, outward-sorted staggered cells, Anton 138px headline at (60,162), narrow 340px body copy, 6px print mats, hover-only captions, top-left brand pill, top-right frame counter and bottom glass navigation dock. The earlier large-card layout and shared top navbar/footer are replaced on this route. Scroll pans the table, dragging coasts with friction, and screenshots retain their own aspect ratios. Project filters and portfolio navigation destinations use Syakir's content. Website testing remains deferred to the owner.

The supplied Farline screenshot and LightTable/GalleryFilter source supersede the earlier carousel directions below. Implemented in GalleryPage.tsx and gallery-diary.css using native React, without Framer runtime or CMS dependencies.

White tabletop, oversized condensed Gallery title, small monospace controls, white photographic mats and irregular print angles. Shadows communicate lifted paper; the filter pills follow the supplied reference. Existing site navigation and footer remain shared with the portfolio.

Project filters use the existing projectLibrary: All, SociHR, Traceoo and FM Data. Counts derive from the actual collection. Project images are interleaved on the opening spread. Images use contain so whole interfaces remain visible, and the dialog shows the full image with previous/next navigation.

Motion: one staggered deal from a stack on entry/filter changes, hover lift, direct pointer dragging, eased reset/zoom and a brief dialog entrance. No perpetual motion. Reduced motion disables animation and transitions. On touch screens vertical gestures retain page scrolling; horizontal dragging explores the table, and full-image navigation provides access to the filtered collection. Keyboard focus brings each print into view.

Validation: no build, automated tests or browser/visual preview performed, following the owner's standing instruction for the website. Visual acceptance remains with the owner.

Latest fit correction: carousel previews use object-fit:contain, centred on a pale background. The entire original widescreen image is visible inside the taller card without cropping or distortion. This supersedes the cover-crop description below; the full-image dialog remains unchanged.

## Superseding owner reference: My Build Diary
The owner supplied a centered gallery reference with pill filters and overlapping image cards. This replaces the editorial composition below. The active Gallery now uses gallery-diary.css, a centered My Build Diary heading, content-type filters, a large front card with smaller adjacent cards, arrow/keyboard/swipe navigation and a native image dialog. No project-navigation links are present. Responsive previews fill their shapes using aspect-preserving cover crops with image-specific focal points; clicking the centre image shows the uncropped original contained within the viewport. Demo-data disclosure remains outside cropped previews and in the dialog. No build or tests were run at the owner's request.

Mode: Experience. ENERGY 3 / RHYTHM 3 / MOTION 2.

Thesis: show the actual interfaces at a readable scale in one continuous image-led portfolio. The owner rejected the scattered 3D wall, angled screenshots, visible project segmentation and project-link overlays.

World: retain the site's cool paper, dark ink and teal navigation. Use the existing condensed Oswald display voice for a compact Gallery heading. No ornamental browser chrome, perspective, rotating planes, shadows behind every screenshot or extra project names.

Composition: a full-width opening screenshot, a wide detail paired with a narrow phone study, an offset report, a second full-width screenshot, then a reversed detail/phone pairing and final technology image. Identical page ground and no section dividers keep it continuous.

Motion: a single reveal language opens each composition through a clip mask. Native CSS view timelines add a small image settle where supported. No camera following the mouse, perpetual motion or scrolling interception. Reduced motion renders the complete static composition.

Truth: use supplied landing pages and safe demo screenshots only. Phone studies are expressly screenshot compositions, not proof of mobile responsiveness. Existing screenshot branding stays embedded; there are no added project labels or links.

References: local antislop core/UI instructions; Impeccable SKILL.md, new-work and craft-floor from the official repository; tasteskill.dev/docs. The Impeccable launcher is absent. Taste Skill file URLs returned 404; official documentation is the available reference. User-directed implementation proceeds without a new approval round. No build, runtime or visual testing per the owner's persistent instruction; no verification pass claimed.
