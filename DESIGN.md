## Case study structural rebuild — live reference anatomy
At the owner's request, inspected the reference page's DOM and inline stylesheet as design evidence. Its actual structure uses a 1160px container, a 1.15/.85 hero grid with 56px gap, metadata inside the intro column, then a 200px sticky contents rail with a 72px gap and an 800px maximum reading column. The portfolio now follows those proportions instead of the previous 1600px spread and oversized body type. Instrument Serif remains the available heading face; the reference's custom Ortica asset was not copied. The shared site navigation and actual Syakir project content remain. Improvements: factual workflow accordions, live contents tracking and reading progress, screenshots grouped by public website/dashboard/supporting functions, one lead screenshot with smaller supporting views, mobile sticky section navigation, and a full-size viewer with previous/next controls, arrow keys, image position and background-scroll lock. Screenshots remain contained and all demo disclosures remain. Replaced accumulated case-study CSS with a consolidated responsive stylesheet. No tests, builds or local browser checks were run, in accordance with the owner's preference.
## Case study motion refinement from the live reference
The owner supplied https://fachri-ak-portfolio.vercel.app/cekat-ai-website.html. Read-only inspection of that reference showed light Inter body text, an Ortica/Instrument Serif heading stack, and individual opacity/32px vertical/6px blur reveals with 0.9–1.2 second cubic-bezier(.16,1,.3,1) timing. This portfolio uses available Instrument Serif rather than copying the site's custom font. Case-study elements now reveal individually over 1.2 seconds with bounded staggering; screenshot containers do not receive nested parent reveals. Motion cleans up on route changes and preference changes, skips for reduced motion and reveals focused controls immediately. Typography and section breathing room follow the supplied editorial direction. The user's portfolio was not opened or tested; only the external reference was inspected, as requested.
## My Projects: folder directory and editorial case studies
The latest user screenshots define this page: white space, large serif titles, a preview beside the introduction, project facts, a full-width screenshot and a left-hand contents rail beside the article. One actual system is one folder: SociHR, Traceoo and Facility Database. The directory uses physical folder tabs and a gently lifting screenshot to communicate opening a collection. Energy 2, rhythm 3, motion 2. Muted folder colors separate collections; green is reserved for interaction and emphasis. Categories filter the real three projects. Each existing project hash now opens only that project's case study. Contents controls scroll within the article without changing the hash route. Copy uses supplied facts only; no invented years, results or client testimonials. Facility Database has a clearly labelled notes cover until screenshots are supplied. Existing public landing screenshots and fictional-data screenshots retain their disclosures. Full-size screenshot dialogs, keyboard focus, responsive layouts and reduced-motion styles are included. Implementation only: no builds, tests or browser checks, per the user's instruction.
# @syaakiirr: hero study

## Portrait scale adjustment
The owner found both portraits too small, but approved the right-hand About text. Hero sizing is increased by up to 18% while retaining the navbar clearance boundary. About keeps its right column unchanged and expands the left portrait to a 290–380px presentation on a pale teal panel, with contour arcs and a small racing accent. The surrounding background fades from pale teal into white behind the existing text. No tests or build were run.

## Hero clearance and About replacement
The owner requested a smaller hero portrait and rejected the driver-dossier About section. The portrait rectangle now respects the actual navbar bottom with a 20px gap and a viewport-width cap; navbar resizing updates the rectangle for both portrait textures together. The fallback portrait is smaller too. About is now a white, open two-column personal introduction: “Hi, I’m Syakir.” with a small portrait signature, short factual biography, education/internship details, tools and a compact contact row. The oversized second portrait, slogan, dark panel and oversized SY monogram are removed. Existing facts, language toggle and contact destinations are preserved. No build or tests were run at the owner's request.

## Current Gallery: complete replacement
The owner rejected both earlier wall variants. `GALLERY-DESIGN.md` is the current route contract and supersedes all Gallery sections below. The new implementation uses `gallery-editorial.css`: a compact Oswald Gallery heading, immediate large screenshot, spacious flat compositions, two clearly labelled phone studies and consistent cool-paper ground. Seven supplied/safe screenshots lead the page. No new project titles, project-link overlays, browser mock chrome, arbitrary rotations or perspective effects are rendered. One-time curtain reveals and native scroll-timeline image settling replace the old pointer camera and JavaScript scroll animation. Below is historical context, not the active Gallery specification. Source implementation completed without running a build, tests or visual review, as instructed by the user.

## 3D gallery exhibition
The owner proposed a 3D gallery. The continuous wall now uses CSS perspective with screenshot planes at distinct depths and angles, layered device edges, directional reflections and bounded camera tilt from mouse movement. Scroll moves the perspective origin with the viewport, while individual planes drift and tilt at different rates. The content remains static, readable images rather than project links. Mobile reduces depth and motion; reduced motion uses a static composition. No new renderer dependency was introduced and no build or tests were run, following the owner's instruction.

## Continuous visual gallery
The owner removed the project-directory concept from Gallery. Both screenshot collections now share one uninterrupted pale background and a single asymmetric grid; internal grouping uses display:contents with no headings, dividers or project labels. Existing names embedded in screenshots remain untouched. Images are non-interactive figures with no project links or hover blur. A phone at either end of the composition and varied screenshot scale establish visual rhythm. One-time entrances and scroll-linked depth drift and rotation provide movement, reduced on phones and disabled with reduced motion. Demo-data and phone-concept disclosures remain. No build or tests were run, per the owner's instruction.

## Dedicated Gallery and footer
The owner requested a separate Gallery inspired by the supplied phone-and-artwork composition. The new #/gallery route presents SociHR and Traceoo as two full-width project sections, each with a labelled mobile layout concept, existing safe screenshots and a typographic side panel. Phone content is explicitly a concept because actual mobile screenshots were not provided. Hover or keyboard focus blurs the composition and reveals See my project; touch gets a persistent link label. Links use the existing project folder routes while the future detailed case-study page is deferred. Staggered screen entrances and bounded pointer parallax provide motion, with reduced-motion support. The shared dark footer carries contact, social links and a back-to-top control. No build or testing was performed, following the owner's instruction.

## About redesign
The owner authorised a new concept for About. The replacement uses an editorial driver-dossier composition: a large original portrait against deep green-black, a pale paper canvas, expressive paired sans/serif heading, and a structured biography with education and internship facts. This removes the central futuristic dashboard montage and the three equal columns. The portrait establishes identity; factual rows help clients scan background; a bottom contact bar gives WhatsApp priority while retaining Instagram and TikTok. Existing EN/BM content support and anchor destinations are retained. Motion is a restrained heading, portrait and fact-row entrance. No build or testing was run, per the owner's instruction.

## Stronger transition VFX
At the owner's request, both the opening scan and local cursor ribbon now carry secondary energy bands, drifting light shards, stronger directional RGB separation and a small boundary refraction wave. These layers are restricted to the transition envelope and portrait alpha so the face stays readable and the background stays clean. RGB displacement is capped; reduced motion disables the added effects. Signed Gaussian bands use multiplication instead of GLSL pow with a negative base. No build or runtime testing was performed, per the owner's request.

## Organic VFX brush revision
The owner rejected the circular cursor mask. The current reveal uses a directionally stretched, noise-displaced ribbon with six trailing points and a capped 150-pixel wake. Its tapered boundary carries RGB separation, subtle refraction and cyan filaments; the same turbulence shapes the opening transition. The effect stays local, follows the pointer and fades on exit. This replaces the circular mask described below. No build or visual testing was performed at the owner's request.

## Local reveal and opening sequence
The owner's latest correction supersedes the full-head hover scan: the helmet now reveals only inside a soft cursor-sized mask (48–105 CSS pixel radius), with RGB separation and cyan VFX around that local boundary. Moving the cursor moves the reveal rather than changing the entire head. Opening and Replay first scan the helmet into view, briefly hold it, then scan into the normal portrait over roughly three seconds before enabling cursor reveal. Dev Mode remains the explicit full-helmet override. Reduced motion skips the opening and pointer VFX. No tests or build were run, per the owner's instruction.

## Combined helmet and RGB interaction
The owner requested that the helmet remain part of the mouse interaction. Hover within the portrait's face region now advances a soft vertical scan into the helmet, holding the helmet while the pointer remains there and reversing on exit. A cyan scan edge is restricted to the portrait silhouette; directional RGB separation continues to react to pointer movement throughout the transition. Dev Mode still locks the helmet on for keyboard and touch users. Reduced motion disables the hover scan and RGB displacement. This supersedes the button-only helmet behaviour below. No testing or build was run at the owner's request.

## Motion revision, 25 October 2026
The owner rejected the staggered opening and painted helmet effect. The hero now introduces grouped content with short, coordinated fades and an eight-pixel identity settle. The portrait appears directly over 1.1 seconds, without the automatic helmet wipe. Mouse motion produces a local, velocity-driven RGB channel split (up to 16 CSS pixels) that decays at rest. Each channel is alpha-composited against the background to preserve the cutout edges. The Dev Mode button retains a smooth explicit helmet crossfade. Below the fold, the heading masks and rotating folder entrances were removed in favour of shorter travel. Gallery interactions are unchanged. No runtime tests or build were run, following the owner's instruction.

## Full-page motion, 22 October 2026
The owner has since expanded the portfolio to About, project folders, the orbit gallery and My Projects, and requested motion throughout. The earlier hero-only scope below is historical.

- The hero introduces the wordmark, name, metadata and telemetry panels in sequence to reinforce the racing composition without changing the portrait shader.
- Section headings reveal through a short mask; biography and contact content arrive from their respective sides to explain the three-column composition.
- The supplied About portrait has restrained desktop scroll parallax, keeping its caption and surrounding text stable.
- Folder entrances use a small rotation and stagger to suggest physical files; the existing folder-opening interaction remains responsible for the screenshots.
- Gallery headers and footer join the page rhythm while orbit cards keep their own animation controller and two-second gathering delay.
- Project collection entrances extend the same visual language to the destination page. A thin teal progress line communicates position in the long page.
- Entrances run once per mounted page. Focus completes an active entrance, content stays visible without animation setup, and reduced-motion preferences disable the added choreography and parallax.
- No build, runtime tests or visual checks were run, as explicitly requested by the owner. Visual timing remains for the owner's review.

## Current scope, 21 October 2026
The owner explicitly paused all below-the-fold work. Only the hero is rendered. The previous full-page draft is retained under `drafts/` and is not imported into the application.

The owner's 3-second `website references.mp4` is the primary composition reference: small upper-left wordmark; centred navigation; name at left beside the face; three metadata rows underneath; large central portrait; two open corner-bracket panels at right; replay/profile/social actions along the bottom. The original supplied Kimi prompt provides detailed typography and interaction dimensions.

ENERGY 4 / RHYTHM 2 / MOTION 4. This is a single-screen portrait composition. Normal portrait on rest, a top-to-bottom cyan dissolve at entry, liquid reveal of the developer-visor image following recent pointer movement, subtle portrait parallax and rolling contours. Explicit Dev Mode toggle provides a keyboard/touch equivalent. Reduced motion removes automatic animation and cursor effects.

## Owner-confirmed identity
Main name: @syaakiirr. Metadata: Malaysia, IT Intern, Nafza Bakti Enterprise. The latter two use already confirmed facts, as the owner authorised choosing the remaining rows. The panel values 03 systems, 03 dashboards, 01 developer come from the owner's statements.

## Visual choices
- Ice-white / near-black / cyan carry the owner's reference palette. Small cyan labels use a darker teal for contrast.
- Oswald 700 gives the reference's condensed name; Space Grotesk provides compact readable metadata.
- Open corner strokes reproduce the reference panels without filled cards.
- Background contours repeat the supplied visual language, kept at low contrast so the portrait leads.
- The user's own normal and visor portraits replace the reference driver. Their original files remain unchanged. Blue-screen masking, registration and compositing happen in the website's shader.
- Modal profile/project links make the hero navigation functional without introducing lower sections.
- The bottom profile button follows the reference's chamfered frame and cyan corner strokes.

## Additional references
https://impeccable.style/designing/ and https://www.tasteskill.dev/ were consulted for hierarchy, responsive composition and interactive checks. Their generic defaults do not supersede the owner's reference.




## Services section redesign, 28 December 2026
The owner asked for the "Already have a website?" section to be tidier and better looking. One invented bakery site is drawn in CSS/SVG and shown before and after with a draggable divider: outdated for maintenance, broken for AI repairs, a generic purple template for redesigns. The three services sit in an accordion beside it (one open at a time); on phones the comparison opens inside the chosen service. It is captioned as an illustration, not client work. Energy 2, rhythm 3, motion 2: the divider sweeps once when a service opens and stays still with reduced motion.

## Services that repair themselves, 29 December 2026
After looking at jiro.build, 21st.dev and React Bits, the owner chose Services and the footer; the hero stays as it is. All of this is written for the site in plain CSS and WebGL; no component library was added.
- Services: the before/after divider is replaced by one bakery drawing whose parts move from fault to finished as the slider is dragged. Before/after buttons play the whole change for visitors who do not drag. A short nudge shows that it can be dragged. The drawing assembles from tiles when a service opens.
- The dark band repeats the hero's contour field. It redraws only on cursor movement (scroll-linked redraws lagged on the owner's Intel UHD 620 laptop), with no idle animation, and stays still with reduced motion.
- Footer: a dark teal version with a full-width wordmark was tried and rejected on 30 December. The owner prefers the earlier white, minimal footer, which is restored. Do not replace it.

## Growing film and portrait card, 30 December 2026
The owner picked two ideas from 21st.dev and React Bits. Both are rewritten in plain CSS and React; no library was added.
- In motion: the portfolio film grows from a framed preview to the full window. The page keeps its normal scroll (the original takes over the wheel); the stage is sticky and only transform and opacity change. Reduced motion shows a still frame.
- About: the portrait sits on a card that tilts and shows a foil of contour rings around him. It animates only while the pointer is on it, plus one turn on arrival. No backdrop blur or stacked filters, because of the owner's Intel UHD 620 laptop.

## Colour grid, paper plane, turning words and grain, 30 December 2026
Four more ideas the owner picked from React Bits, rewritten without a library.
- Projects: the folders are replaced by a grid of grey screenshots that turn to colour around the cursor. The owner's helmet hops at random between the four cards landing anywhere on a card, spills colour over the card with the same ink as SociHR's light and dark switch (`src/inkSpill.ts`), then draws it back before it leaves; it may pick any of the four, on screen or not, as the owner asked. The owner removed the pause button; reduced motion still keeps it still. The grey copies are files, so nothing is filtered while moving.
- Contact: a message box whose paper plane icon flies out of the button, then opens WhatsApp with the text filled in. The site itself sends nothing, so the button says "WhatsApp opened", never "Sent".
- Services heading: "I can fix it / redesign it / look after it" runs through once when it appears, then follows the open service.
- In motion only: a still grain tile that jumps about, with no blend mode, to stay light on the owner's laptop.

## Services as a repair workshop, 30 December 2026
The owner chose this over the list with one comparison. Rewritten from React Bits' Status Mark, Stepper, Rewrite Diff, Tear Ticket and Glare Hover in plain CSS and React; no motion library, because this section once lagged on the owner's laptop.
- Five job tickets in a rack (new website, business system, maintenance, repair, redesign); the open one lies beside them. Only the open ticket's demo is in the page.
- A ticket's status is the real state of its demo: New, In progress or In repair, Done. The line saying the tickets are examples was removed at the owner's request, so never add client names or counts to them.
- Repair keeps the self-repairing bakery site. The slider also drives three code corrections beside it. The maintenance version of that site was replaced by the checklist.
- Glare Hover is on the rack tickets, where it reads as light on card and shows they can be pressed.
- The mint stub is the WhatsApp link. It tears off along the holes before WhatsApp opens.
- Mono type is only for job numbers, statuses and code.
- Every open ticket is the same size, and so are the five in the rack. The size is a minimum height in `services.css` that fits the longest ticket (maintenance or redesign); if the copy grows, check the heights again. The drag labels under the comparison were removed at the owner's request.

## Project film cards, 30 December 2026
- Four films in two equal columns: SociHR and Hasanah Gold (landscape, words below), then Traceoo and FM Data (portrait, words beside). This replaced one wide card next to two narrow ones, whose words and buttons never lined up.
- The picture is the play button and carries the length. The words keep one action, the case study, as a button at the owner's request: "See how I built it", no arrow, a teal plate inside the hero's corner brackets (`.frame-button`).
