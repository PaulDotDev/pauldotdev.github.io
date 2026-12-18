import tempfile
import unittest
import wave
from array import array
from pathlib import Path
from backtime import build, demo, pcm, plan

class Checks(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.folder = Path(work.name)
        self.src = self.folder/'dry.wav'
        self.dst = self.folder/'result'

    def test_demo(self):
        demo(self.src)
        self.assertEqual(build(self.src,self.dst),[516000,612000,708000,804000,900000])
        with wave.open(str(self.dst/'music.wav')) as w:
            self.assertEqual(w.getnframes(),900000)
            self.assertFalse(any(w.readframes(516000)))
            self.assertTrue(any(w.readframes(96000)))
        self.assertIn('16.750000\t16.750000\tBar 4 / fade starts',(self.dst/'cues.txt').read_text())
        with self.assertRaises(FileExistsError):
            build(self.src,self.dst)

    def test_stereo(self):
        with wave.open(str(self.src),'wb') as w:
            w.setparams((2,2,8000,0,'NONE','not compressed'))
            w.writeframes(pcm(array('h',[15000,-9000])*32000))
        build(self.src,self.dst,'4','120',2)
        with wave.open(str(self.dst/'music.wav')) as w:
            self.assertEqual(w.getnchannels(),2)
            self.assertEqual(w.readframes(16001),pcm(array('h',[15000,-9000])*16001))
            w.setpos(24000)
            self.assertEqual(w.readframes(1),pcm(array('h',[7500,-4500])))
            w.setpos(31999)
            self.assertEqual(w.readframes(1),bytes(4))
        with self.assertRaises(ValueError):
            build(self.src,self.folder/'short','10','120',4)
        self.assertFalse((self.folder/'short').exists())

    def test_grid(self):
        for rate in [8000,44100,48000,96000,192000]:
            for bpm in [30,87.6,96,128,135.2,300]:
                for n in [1,2,4,8]:
                    grid=plan(rate,'70.123',str(bpm),n)
                    for i,p in enumerate(grid):
                        self.assertLessEqual(abs(p-(70.123-(n-i)*240/bpm)*rate),.500001)

    def test_invalid(self):
        for args in [('2','96',1),('601','90',4),('15','0',2),('30','120',3)]:
            with self.assertRaises(ValueError):
                plan(48000,*args)

if __name__=='__main__':
    unittest.main()
