# Accessible Calisthenics Photo Gallery

Final Project — Web Design for Everybody / Interactivity with JavaScript.

This is an AI-assisted development template derived from the previous Interactive Photo Gallery. Review, adapt, and use it only as permitted by your course's academic-integrity policy.

## 1. Included photos

Six photos selected from the supplied `CSS final.rar` archive. Images were resized where needed and saved as JPEG without cropping. Alt descriptions reflect visible poses rather than unverified movement names.

| Original file | Gallery file |
|---|---|
| `calis_02.jpg` | `planche.jpg` |
| `calis_04.jpg` | `handstand.jpg` |
| `calis_03.jpg` | `one-arm-horizontal-hold.jpg` |
| `calis_05.jpg` | `bar-support.jpg` |
| `calis_06.jpg` | `v-sit.jpg` |
| `calis_08.jpeg` | `weighted-pull-up.jpg` |

Unused files: `calis_01.jpg` and `calis_07.jpg` (group training photos). Verify you have permission to use the selected photos.

## 2. Implementation

- `body onload` calls `initializeGallery()`; its console logs and `for` loop set `tabindex="0"` on all six `.preview` images.
- `upDate()` responds to `mouseover` and `focus`; it logs the event and image metadata, and updates the preview background and live caption.
- `unDo()` responds to `mouseout` and `blur`; it restores the default preview when neither mouse nor keyboard interaction remains active. If both are in use, it preserves the still-active image instead of unexpectedly blanking the preview.
- Visible focus outlines, an English document language, a single main heading, a status region, solid high-contrast caption background, and responsive CSS are included.
- No external dependencies, web fonts, or remote image sources.

## 3. Tests completed

- JavaScript syntax (`node --check`): PASS.
- Static checks: six image files, nonempty alt attributes, one h1, document language, onload handler, no hard-coded tabindex: PASS.
- Chromium at 1280, 768, 360 and 320 px: PASS for initialization, all six images, mouseover/out, repeated transitions, Tab and reverse Tab, blur, mixed mouse/keyboard events, visible focus, fresh load, no horizontal overflow, and no JavaScript errors in tested interactions.
- Browser test environment blocked direct navigation. Tests used the same HTML/CSS/JS and six image files embedded into an inline document. Actual hosted resource loading remains to be verified. The six selected photographs were retested using the inline document at all four widths: image decoding, all six hover and keyboard interactions, reverse Tab, mixed interactions, reset, no horizontal overflow, and no JavaScript page errors: PASS.
- Official W3C, WAVE, and axe scans have NOT been performed. Run them after publishing; automated checks do not guarantee full accessibility.

## 4. Deployment and final checks

Upload `index.html`, `css/`, `js/`, and `images/` to the repository root (README optional). Enable GitHub Pages on the main branch, root folder. Open the published page in an incognito window.

1. Verify all six included photos and their accurate alt descriptions.
2. Hover over each, then move the mouse out. Use Tab and Shift+Tab to check all six and the visible focus indicator. With no active interaction, the default message returns.
3. Open the console; verify `Gallery initialization started` and `Tabindex added to 6 images`, with no errors.
4. Run https://validator.w3.org/ for HTML validation.
5. Run https://wave.webaim.org/ for accessibility and contrast checks.
6. Run axe DevTools browser extension for accessibility issues. Aim for zero errors/violations, review any alerts manually, and retest after corrections.
7. Verify course policy before submission. Do not submit AI-assisted work as entirely your own if that is not permitted.

## 5. Visual redesign

The layout was updated to follow the dark green / lime Bodyweight Collective design reference. The new interface includes a compact brand header, editorial typography, a desktop two-column gallery with sticky preview, numbered photo cards, and responsive single-column layout on smaller screens. All six original JPEGs, their alt descriptions, the event handlers, and `js/gallery.js` are unchanged. The original default preview message is retained for the assignment.

Redesign regression tests in Chromium: 1280, 768, 360 and 320 px PASS for image loading (embedded bytes), initialization, all six mouse interactions, forward and reverse keyboard navigation, visible focus, combined keyboard/mouse interaction, reset, no horizontal overflow, and no page errors. Direct file navigation was blocked by the test environment, so tests used the HTML/CSS/JS and images inlined in a browser document. Official W3C, WAVE and axe checks and hosted resource loading remain to be verified.

To upgrade an existing deployment, replace only `index.html` and `css/style.css` (and optionally this README). The image files and JavaScript are identical to the previous Final version.
