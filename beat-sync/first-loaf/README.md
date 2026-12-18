# The first loaf

**A 15-second sound editing exercise for Premiere · 24 fps**

Can you make someone look toward the bakery door before they see it? Try two cuts with identical pictures. Change only the moment the bell rings.

[Get the six-shot timing guide](first-loaf.srt) · [Preview the 96 BPM rhythm](https://pauldotdev.github.io/beat-sync/#0-1-0)

## Set up the edit

Open the SRT link and choose **Download raw file** on GitHub. In Premiere, [import it as media](https://helpx.adobe.com/uk/premiere/desktop/add-text-images/insert-captions/import-caption-file-from-third-party-service.html) and drop it at the start of a 24.00 fps sequence. Each temporary caption gives you one shot. Use your own footage, stills or just the captions over a matte for a first pass. Add a door chime you have permission to use.

| Seconds from start | Frame | Picture |
| ---: | ---: | --- |
| 0 | 0 | Wide shot of the dark bakery. Lights flick on. |
| 2.5 | 60 | Flour hits the bench. |
| 5 | 120 | Look straight down as the baker folds dough. |
| 7.5 | 180 | From the side, a tray slides into the oven. |
| 10 | 240 | A close shot holds on the first loaf as it comes off the tray. |
| 12.5 | 300 | Cut wide to the first customer walking in. |
| 15 | 360 | End boundary. Frame 359 is the last picture. |

## Run a blind comparison

1. **A.** Line up the first clear attack of the bell with the customer at frame 300. Trim any silence before the ring.
2. **B.** Duplicate the sequence. Move the bell alone six frames earlier to frame 294 (12.25 seconds). Let it ring across the picture cut. This is a J-cut. The audience hears the next scene while the loaf is still on screen.
3. Hide the guide captions when you have pictures. Play both versions without naming them. Ask a viewer, “When did you first expect someone to come in?” If they heard an oven timer, try a double chime with a little door movement underneath. Keep the timing fixed while you test the new sound.

## Add music last

At 96 BPM, four beats take 2.5 seconds. The six shots fill six bars. Try the rhythm preview above or use this starting prompt in [Phonon](https://phonon.studio/?utm_source=github&utm_medium=tutorial&utm_campaign=first_loaf).

> A bakery waking up. Muted piano and brushed snare in 4/4 at 96 BPM. Start on the downbeat. Six bars, 15 seconds. Thin out the piano in bar five. Leave room for a door chime. No bells, voices or pickup.

Check the actual downbeats against the picture. Generated music can drift. Lower the music if it masks the bell and compare again. Remove the practice captions before delivery and add any accessibility captions separately. Check the [current plan and usage terms](https://phonon.studio/pricing) before commercial use.

A Phonon Studio resource, created with AI assistance. The SRT contains shot instructions only. Its six consecutive intervals were checked with FFprobe and converted to WebVTT with FFmpeg for a second timing check. Premiere import was not tested directly.
