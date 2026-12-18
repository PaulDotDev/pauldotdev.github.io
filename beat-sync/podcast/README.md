# Land the theme on the first word

A podcast editor has locked a host’s entrance at **18.750 seconds**. The producer wants a four-bar sting ahead of it. How do you fit the music without moving the conversation?

[Download the practice kit](https://pauldotdev.github.io/beat-sync/podcast/Backtime.zip) · [Try the browser calculator](https://pauldotdev.github.io/beat-sync/podcast/?utm_source=github&utm_medium=lesson&utm_campaign=locked_voice)

## Listen first

Open **preview.mp3** from the kit. The first 10.75 seconds are intentionally silent. In a real episode the guest finishes speaking here. Skip to 10 seconds to hear the transition. Try saying “Who had the key?” just as the last bell disappears. The preview contains no speech.

At 120 BPM, one beat takes half a second. Four bars of 4/4 take eight seconds. Subtract eight from 18.75 to find the first downbeat. Use the last bar for a two-second fade.

| Time from project start | Action |
| ---: | --- |
| 10.750 s | Start the theme |
| 12.750 s | Second bar |
| 14.750 s | Third bar |
| 16.750 s | Start fading the music |
| 18.750 s | Bring in the host |

## Try the edit in Audacity

1. Start a scratch project. Import **preview.mp3** at project zero. Use **File → Import → Labels** for **cues.txt**. See the [label format guide](https://manual.audacityteam.org/man/importing_and_exporting_labels.html).
2. Check the first downbeat against the label. If your decoder adds MP3 padding, use the WAV example below for exact timing. The preview already has the fade.
3. On another track, record a scratch question at the last marker or place an existing line there. Play from the third bar. Can you hear the first consonant? If the music masks it, try a lower music level before moving the speech.
4. For a faster handoff, keep the same host entrance and use two bars instead. Where will the theme start? Check your answer in the calculator with 18.75 seconds, 120 BPM and two bars.

## Render a music track offline

Unzip the kit. In its folder, run the following with Python 3.10 or newer. No additional packages, uploads or accounts are needed.

```sh
python3 backtime.py practice
```

**practice/dry.wav** is an original eight-second phrase without the final fade. **practice/music.wav** has the leading silence and fade already applied. Import it at zero. **practice/cues.txt** holds the matching markers. To hear the two-bar version, run

```sh
python3 backtime.py short --theme practice/dry.wav --voice 18.75 --bpm 120 --bars 2
```

The shorter version starts at **14.750 seconds** and fades from 16.750. Mute the first version before listening to the second.

For your own episode, substitute a 16-bit PCM WAV beginning on the first downbeat. Use music you have rights to use. Choose mono or stereo, 8–192 kHz, a fixed 30–300 BPM, one, two, four or eight bars, and a voice cue up to ten minutes from zero. Give each run a new output folder. The script takes the opening bars, pads with silence and fades the last bar. It never reads a voice track, detects beats or changes tempo. Check timing by ear for performances that drift.

Run `python3 -m unittest` to check sample positions, stereo levels and input handling. The label file uses Audacity’s documented text format. Desktop import has not been tested.

Created for [Phonon Studio](https://phonon.studio/?utm_source=github&utm_medium=podcast_lesson&utm_campaign=locked_voice) with AI assistance. The original practice phrase and preview are free to use and adapt in podcasts, including commercial episodes. No credit required. This permission covers only these practice sounds.
