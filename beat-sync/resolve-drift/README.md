# Why the last cut lands early

**A 15-second listening test for music video editors** · 128 BPM · 24 fps · 4/4

[Download the two WAVs, marker EDL and frame sheet](https://pauldotdev.github.io/beat-sync/resolve-drift/Beat-Drift.zip) · [Read the frame sheet](frames.csv)

Play **Split.wav** on headphones at low volume. The first click sounds centered. By the last bar, the low tick on your right comes well before the high tick on your left. Both sides began on the same sample. What moved?

The left channel keeps musical time. The right repeats a cut every 11 frames. That sounds reasonable for a 128 BPM track at 24 fps, where each beat lasts 11.25 frames. But the missing quarter-frame adds up to a full frame every four beats. After 32 intervals the right grid would loop at frame 352. The music loops at 360. The files stop before the next downbeat.

## Try a sneaker reveal in DaVinci Resolve

1. Make a fresh **24 fps** timeline starting at **01:00:00:00**. Skip 23.976 for this test. Put **Guide.wav** at the very start. It has a higher click at the start of each bar.
2. In the Media Pool, right-click the timeline and choose **Timelines → Import → Timeline Markers from EDL**. Choose **Grid.edl**. The intended result is 32 markers, with green downbeats. The file structure and times were checked programmatically. Desktop import is untested. If the menu or results differ, use the timecodes below or in the CSV.
3. Try these four shots. On the first pass, cut at the early frames. On the second pass, move each cut to the musical grid. Keep the guide in place.

| Picture | Repeating 11 frames | Musical grid | Timeline timecode |
| --- | ---: | ---: | --- |
| Box slides into the light | 0 | 0 | 01:00:00:00 |
| Lid pops open | 88 | 90 | 01:00:03:18 |
| Lace snaps tight | 176 | 180 | 01:00:07:12 |
| Heel hits the floor | 264 | 270 | 01:00:11:06 |
| Loop boundary, excluded | 352 | 360 | 01:00:15:00 |

Watch the heel. Keeping the foot in the air until frame 270 gives the landing weight. For a deliberate anticipation, show the shoe at 264 and let it make contact at 270. Mute the guide before exporting.

## Apply it to another song

Count beats from zero. Multiply the beat index by 60 and the frame rate, then divide by BPM. Round that result once to the nearest frame, taking ties upward. The first four gaps here are **11, 12, 11, 11** frames. Together they cover exactly 45 frames. If the recording changes tempo, follow the waveform and check each downbeat by ear.

Try [planning a different cut in Beat Sync](https://pauldotdev.github.io/beat-sync/) or [open Phonon Studio](https://phonon.studio/?utm_source=github&utm_medium=editing_lesson&utm_campaign=beat_drift) with this starting prompt.

> Eight bars at 128 BPM in 4/4. Open on a dry kick with no pickup. Add a cardboard thump at bar three, a tight shaker at bar five and one heavy bass hit at bar seven. Leave room for shoe sounds. No vocals.

Check the actual tempo and usage rights of any music you choose. The test tones were synthesized directly for the exercise.

Made for Phonon Studio with AI assistance. The included clicks, marker file and timing sheet are free to use and adapt in personal and commercial edits. No credit required.
