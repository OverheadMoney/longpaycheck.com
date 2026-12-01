"""Voice mastering for the narrator, applied to the assembled voiceover before the music/SFX mix.
Chain: 70 Hz high-pass (rumble) -> warmth +2 dB @ 160 Hz -> mud cut -2 dB @ 380 Hz -> presence +1.5 dB @ 3.2 kHz
-> de-ess (5-8 kHz) -> gentle 2.5:1 compression -> air +1 dB shelf @ 10 kHz -> peak ceiling -3 dBFS.
Usage: python3 master_voice.py IN.wav OUT.wav"""
import sys, subprocess
chain = ','.join([
    'highpass=f=70',
    'equalizer=f=160:t=q:w=1.0:g=2',
    'equalizer=f=380:t=q:w=1.2:g=-2',
    'equalizer=f=3200:t=q:w=1.5:g=1.5',
    'deesser=i=0.35:m=0.5:f=0.55:s=o',
    'acompressor=threshold=-21dB:ratio=2.5:attack=8:release=140:makeup=2.5:knee=4',
    'highshelf=f=10000:g=1',
    'alimiter=limit=0.708:attack=3:release=60:level=disabled',
])
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-af', chain, '-ar', '48000', sys.argv[2]], check=True)
print('mastered', sys.argv[2])
