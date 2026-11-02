# Farline gallery investigation

Target: https://farline.framer.website/gallery
Date: 2026-10-29
Tool: REA CLI 6.8.0, using the existing bundled Node 24.22.1 runtime.
Installed workflow: C:/Users/syakir/.codex/skills/reverse-engineer-anything/SKILL.md

## Evidence boundary

Downloaded the public page HTML and its nine directly listed JavaScript artifacts. REA analyzed the selected gallery bundle `gl5MsRZwKJv-QwaZ_ek1TgHXUs3RKazQw1H1uNxnM4Q.arRaCOjt.mjs` as inert text. It read 71,855 bytes and reported zero parse failures. This is static analysis, not a browser execution or a visual comparison of the portfolio.

Complete evidence: evidence.json
Summary: summary.json
Parent Evidence ID: ev_fd90c2949829d0bb6814e57695a5f3d22a96eaa5ca77011c5180cfa4a199dd89
Summary Evidence ID: ev_d1648dac187df039429c9df99ddbd544fd334193ec328f582440f525398bfcea
Artifact inventory SHA-256: 9f9d9d8956d60e7eefd75d2ca7bcd19d1de42f4b57741820b49be04d03e13e85

REA reports partial semantic/application graph coverage, eight unselected artifacts, and unresolved dynamic relationships. These limits do not establish absent functionality. No REA MCP registration was added; the installed skill and CLI were used directly.

## Static observations and implementation

The following constants and branches are directly readable in the captured gallery function `Je`, within the selected artifact covered by the Evidence above. They are source observations, not runtime measurements.

| Question | Source observation | Portfolio action |
| --- | --- | --- |
| Print geometry | 176px base width, seeded variation, 6px mat, 5-degree tilt, focal point .66/.48 | Retained existing matching geometry and seeded positioning |
| Filtering | Initial stack hold 780ms; subsequent gathering 560ms; deal 1.1s with stagger bounded to 1.5s | Added explicit stack/spread/settled phases; kept print identity across filtering |
| Camera | Drag velocity normalized to 16ms; friction .93; target easing .2/.16; paper sway | Retained bounded inertia, added paper sway; existing CSS camera easing is an adaptation, not a numerical clone of the original rAF integrator |
| Zoom | Steps .5, .65, .8, 1, 1.2, 1.4, 1.6, zoom anchored at focal viewport coordinates | Matched discrete steps and centered zoom controls |
| Focus | Opens from clicked print bounds; .75s transform; close phase 520ms; desktop width .62, mobile .88, height cap .68 | Added origin-aware open/close animations and corresponding viewport sizing |
| Images | Original clamps ratios and uses cover | Preserved owner's prior requirement for uncropped full screenshots with contain |

## Requested rollback

Removed HeroDissolve, useSlantNavigation and transitions.css. App again uses direct hash route state and normal hero-to-profile document flow. Existing portrait VFX and unrelated section animations remain.

## Outstanding verification

No portfolio build, automated test, browser preview, or visual comparison was run, following the owner's standing instruction. Pixel equality and runtime smoothness remain unverified. This investigation answers the selected gallery mechanics, not the entire Framer runtime.
