# Paul Brooks — Portfolio

A static portfolio with a real-time sculptural chrome-and-glass hero, an editorial project gallery, and accessible project detail dialogs. The existing GitHub Pages workflow deploys the repository without a build step.

## Beat sync for video editors

[Open the free Phonon Beat Sync Calculator](https://pauldotdev.github.io/beat-sync/#0-2-1) to rehearse a cut, copy a soundtrack prompt or share your timing with a collaborator. No account or audio upload required.

### Four shots in 15 seconds

At 120 BPM, 15 seconds fits 7½ bars of 4/4. If you can choose the tempo, 128 BPM gives you eight complete bars. Start on the first downbeat and cut every two bars. Try filming a loop with a locked camera and a single prop.

| Shot | Start | 24 fps | 30 fps | Action |
| --- | ---: | ---: | ---: | --- |
| 1 | 0 s | 0 | 0 | A paper plane lands on a desk. |
| 2 | 3.75 s | 90 | 113 | A hand unfolds a map. |
| 3 | 7.50 s | 180 | 225 | A dotted line draws itself back to the desk. |
| 4 | 11.25 s | 270 | 338 | Refold and launch the plane out of frame. |
| End | 15 s | 360 | 450 | Loop to the landing. |

Frames count from zero at the exact rates shown. Half frames round up. The end is the first frame outside the clip. Round each cut from its absolute timestamp to avoid cumulative drift. For existing music, check the actual downbeats by ear. The calculator plans a tempo and does not analyze recordings.

For a slower rhythm, try [three five-second shots at 96 BPM](https://pauldotdev.github.io/beat-sync/#0-1-1). Created for Phonon with AI assistance.

### Try the cut with editable music

[Download Fifteen Seconds and hear the three previews](https://pauldotdev.github.io/beat-sync/fifteen-seconds/?utm_source=github&utm_medium=readme&utm_campaign=fifteen_seconds). Import **Night Ferry** at 128 BPM for the paper plane sequence above. Set the range from bar 1 to the start of bar 9. Mute the keys and cut only to the kick, then bring the keys back. Do the offbeats make you want to change a cut?

### Free practice material

| What to practice | Start here |
| --- | --- |
| Keep the last bell ringing across an eight-second video loop | [Glasshouse · compare two edits and export a WAV](https://pauldotdev.github.io/beat-sync/loop/?utm_source=github&utm_medium=readme&utm_campaign=glasshouse) |
| Hear two different meters in six steady clicks | [Six Pulses · listening quiz](https://pauldotdev.github.io/beat-sync/six-pulses/?utm_source=github&utm_medium=readme&utm_campaign=meter) |
| Hear how rounding loses eight frames in 15 seconds | [Beat Drift · stereo test and Resolve markers](beat-sync/resolve-drift/) |
| Make a sound arrive six frames before the picture | [The First Loaf · Premiere timing guide](beat-sync/first-loaf/) |
| Fit a theme around an interview without trimming speech | [Podcast intro calculator · Audacity labels](https://pauldotdev.github.io/beat-sync/podcast/) |
| Test whether the music changes what a viewer thinks happened | [The Last Bus? · three mixes](https://pauldotdev.github.io/beat-sync/last-bus/) |
| Hear why a count and a rate can move in opposite directions | [Newsroom lab · audio and CSV](https://pauldotdev.github.io/beat-sync/ridership/) |

These resources were made for Phonon with AI assistance.

## Source

- `index.html` — portfolio content, navigation, gallery, experience, toolkit, résumé, and contact links.
- `cinematic.css` — responsive layout, typography, reduced-motion and print styles.
- `portfolio.js` — navigation, scroll progress, four project dialogs, and focus restoration.
- `rendering.js` — procedural sculpture, HDR reflection environment, physical chrome and glass materials, planar reflection, soft shadows, pointer controls, and rendering lifecycle.
- `assets/` — locally hosted Three.js **0.180.0** modules and Reflector (MIT; license included), artwork, and favicon.

Open `index.html` directly from disk or serve the repository with any static HTTP server. The page loads `assets/sculpture.bundle.js`, a classic self-contained script that works with both `file://` and HTTP. Keep the assets folder next to index.html. Google Fonts is the only external presentation dependency; system fonts are used when offline. No server, API key, package install, or build step is needed to view the page.

When editing rendering.js or its Three.js dependencies, run `npm ci` once and then `npm run build` to regenerate the checked-in bundle. The GitHub Pages deployment continues to serve the prepared files directly.

## Rendering behavior

The sculpture uses a continuous surface with 720 longitudinal and 64 radial segments. Chrome and Glass buttons switch real physical materials; the glass uses transmission, thickness, attenuation, and dispersion. A generated HDR studio environment supplies reflections. High detail includes a blurred planar reflection and shadow maps. Light detail lowers pixel density and disables the reflected floor and shadows.

Idle rotation completes one revolution per minute. It stops while the pointer is held and resumes after a short handoff delay; pausing preserves the current orientation. Rendering stops when the sculpture is offscreen or the page is hidden. Reduced-motion preferences start the sculpture paused. Pointer dragging and the keyboard-accessible Rotate button still work while paused. Without WebGL2 or the rendering module, static fallback artwork and all portfolio content remain available.

The gallery artwork is conceptual, not a product screenshot. Original PNGs are retained; the page loads optimized WebP copies (~142–147 KB each). See `ART-DIRECTION.md` for asset provenance and generation prompts.

## Verification

Browser checks cover six viewport widths (320–1440 px), Chrome/Glass visual changes, rotation, detail switching, reduced-motion stability, all four project dialogs, Escape and focus restoration, mobile navigation, anchor targets, artwork loading, missing-module fallback, unavailable-WebGL fallback, and console errors. Browser verification scripts and screenshots are local in ignored `.preview/`.

Changes are local until committed and deployed through the existing GitHub Pages workflow.


The finishing pass includes active section navigation, project-dialog artwork and next-project controls, larger readable text, a native résumé disclosure, résumé-only print styling, and explicit contact actions. Résumé links expand the disclosure before navigation. All enhancements preserve direct file:// support.

A brief branded loading screen appears on every load and refresh. It fades after the first 3D frame (with a 550 ms minimum) and releases after 2.2 seconds even if scripts fail. Reduced motion removes its animation and minimum delay; with JavaScript disabled it stays hidden. Any keyboard input dismisses it immediately.
