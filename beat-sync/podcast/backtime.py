"""Put a fixed-tempo theme before a locked speech cue. Python 3.10+."""
import argparse
import array
import math
import sys
import wave
from fractions import Fraction
from pathlib import Path
from tempfile import TemporaryDirectory

def plan(rate, voice, bpm, bars):
    """Round absolute sample boundaries once. Times are decimal strings."""
    v, tempo = Fraction(voice), Fraction(bpm)
    if not (0 < v <= 600 and 30 <= tempo <= 300 and bars in (1, 2, 4, 8)):
        raise ValueError('Use a voice cue up to 600 seconds, 30–300 BPM and 1, 2, 4 or 8 bars.')
    times = [v - (bars - i) * 240 / tempo for i in range(bars + 1)]
    if times[0] < 0:
        raise ValueError('Theme starts before zero. Choose fewer bars or a later cue.')
    return [round(t * rate) for t in times]

def pcm(samples):
    if sys.byteorder == 'big':
        samples.byteswap()
    return samples.tobytes()

def demo(path):
    """Original muted bell and bass phrase. Four two-second bars."""
    rate = 48000
    data = array.array('h')
    notes = [(110, 440, 523.25), (87.31, 349.23, 440),
             (98, 392, 493.88), (82.41, 329.63, 415.30)]
    for bass, a, b in notes:
        for i in range(2 * rate):
            t = i / rate
            beat = t % 0.5
            f = (a, b, a, 1.5 * a)[int(2 * t)]
            bell = math.exp(-7 * beat) * (math.sin(math.tau*f*beat)
                    + .14*math.sin(math.tau*2.01*f*beat))
            low = math.sin(math.tau*bass*t)*math.exp(-2*t)
            env = min(1, beat/.002, (.5-beat)/.012)
            data.append(round(env * (7100*bell + 8200*low)))
    with wave.open(str(path),'wb') as w:
        w.setparams((1,2,rate,0,'NONE','not compressed'))
        w.writeframes(pcm(data))

def build(source, destination, voice='18.75', bpm='120', bars=4):
    with wave.open(str(source),'rb') as src:
        channels, width, rate, frames, encoding, _ = src.getparams()
        if width != 2 or channels not in (1,2) or encoding != 'NONE' or not 8000 <= rate <= 192000:
            raise ValueError('Use 16-bit PCM WAV, mono or stereo, 8–192 kHz.')
        points = plan(rate,voice,bpm,bars)
        start, fade, end = points[0], points[-2], points[-1]
        if frames < end - start:
            raise ValueError('Source is too short for the requested number of bars.')
        destination = Path(destination)
        with TemporaryDirectory(dir=destination.parent) as staging:
            temp = Path(staging)
            with wave.open(str(temp/'music.wav'),'wb') as out:
                out.setparams((channels,2,rate,0,'NONE','not compressed'))
                for pos in range(0,start,rate):
                    out.writeframesraw(bytes(min(start-pos, rate)*2*channels))
                for pos in range(start,end,8192):
                    n = min(8192,end-pos)
                    data = array.array('h',src.readframes(n))
                    if len(data) != channels*n:
                        raise ValueError('Truncated WAV.')
                    if sys.byteorder == 'big':
                        data.byteswap()
                    for j in range(max(0,fade-pos),n):
                        gain = (end-1-pos-j)/(end-1-fade)
                        for c in range(channels):
                            k = j*channels+c
                            data[k] = round(data[k]*gain)
                    out.writeframesraw(pcm(data))
            rows = []
            for i, p in enumerate(points):
                label = 'Voice in / music out' if i == bars else f'Bar {i+1}'
                if i == 0:
                    label += ' / theme in'
                if i == bars-1:
                    label += ' / fade starts'
                rows.append(f'{p/rate:.6f}\t{p/rate:.6f}\t{label}\n')
            (temp/'cues.txt').write_text(''.join(rows),encoding='utf-8')
            destination.mkdir()
            for name in ('music.wav','cues.txt'):
                (temp/name).rename(destination/name)
    return points

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination',type=Path,help='New output folder')
    parser.add_argument('--theme',type=Path,help='16-bit PCM WAV starting on beat one')
    parser.add_argument('--voice',default='18.75',help='Seconds from project zero')
    parser.add_argument('--bpm',default='120')
    parser.add_argument('--bars',type=int,default=4)
    args = parser.parse_args()
    try:
        if args.theme:
            build(args.theme,args.destination,args.voice,args.bpm,args.bars)
        else:
            if (args.voice,args.bpm,args.bars)!=('18.75','120',4):
                parser.error('For custom timing, supply --theme.')
            with TemporaryDirectory() as folder:
                path = Path(folder)/'dry.wav'
                demo(path)
                build(path,args.destination)
                (args.destination/'dry.wav').write_bytes(path.read_bytes())
    except (OSError,ValueError,ZeroDivisionError,wave.Error,EOFError) as exc:
        parser.error(str(exc) or 'Invalid WAV.')
    print('Ready:', args.destination)

if __name__ == '__main__':
    main()
