"""Long Paycheck episode mixer with the polish layer (Oct 4 2026).
voice -> master_voice.py chain -> + music bed (starts after the dry cold open; EQ'd soft (-6 dB above 2.5 kHz); levelled
30 LU under the voice and ducked ~4 dB more under speech; 40% dip under the key number; +1.5 dB swell into each hero moment; 10 s fade) -> + SFX bus (sfx.py) -> limiter -> loudnorm to -16 LUFS / -1.5 dBTP.
Usage:
  python3 mix_polish.py --voice VO.wav --sfx sfx.wav --dur 769.5 --music-start 10.6 \
      --dip 404.7:409.0 --swell 404.7 --swell 480.5 --swell 574.1 --out mix.wav [--bed bed.wav]
The bed defaults to the channel's two-take crossfaded bed (ep01/music takeA/takeB), built to length."""
import argparse, subprocess, os
ap = argparse.ArgumentParser()
ap.add_argument('--voice', required=True); ap.add_argument('--sfx'); ap.add_argument('--bed')
ap.add_argument('--dur', type=float, required=True); ap.add_argument('--music-start', type=float, default=10.6)
ap.add_argument('--dip', action='append', default=[]); ap.add_argument('--swell', action='append', type=float, default=[])
ap.add_argument('--out', required=True); ap.add_argument('--no-master', action='store_true')
ap.add_argument('--bed-rel', type=float, default=30.0, help='bed loudness this many LU below the voice (William, Oct 4 2026: 20 was too loud, piano audible)')
ap.add_argument('--swell-db', type=float, default=1.5)
a = ap.parse_args()
run = lambda c: subprocess.run(c, check=True)
work = os.path.splitext(a.out)[0]
D = os.path.dirname(os.path.abspath(__file__))

voice = a.voice
if not a.no_master:
    voice = work + '_voice_mastered.wav'
    run(['python3', f'{D}/master_voice.py', a.voice, voice])

bed = a.bed
if not bed:
    M = '/home/claude/ep01/music/'; bed = work + '_bed.wav'
    run(['ffmpeg', '-y', '-v', 'error', '-i', M + 'takeA.mp3', '-i', M + 'takeB.mp3', '-i', M + 'takeA.mp3', '-i', M + 'takeB.mp3',
         '-filter_complex', '[0][1]acrossfade=d=6:c1=tri:c2=tri[a];[a][2]acrossfade=d=6:c1=tri:c2=tri[b];[b][3]acrossfade=d=6:c1=tri:c2=tri,'
         f'atrim=0:{a.dur - a.music_start + 1:.1f},aresample=48000[o]', '-map', '[o]', '-ac', '2', bed])

S, DUR = a.music_start, a.dur
def lufs(f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float([l for l in r.splitlines() if l.strip().startswith('I:')][-1].split()[1])
# soften the bed before levelling: roll off piano attack/brightness above ~2.5 kHz, thin the low end under the voice
bed_eq = work + '_bed_eq.wav'
run(['ffmpeg', '-y', '-v', 'error', '-i', bed, '-af', 'highshelf=f=2500:g=-6,lowpass=f=6000,highpass=f=90,equalizer=f=300:t=q:w=1:g=-2', bed_eq])
bed_gain = (lufs(voice) - a.bed_rel) - lufs(bed_eq)
print(f'bed gain {bed_gain:+.1f} dB -> {a.bed_rel:.0f} LU under the voice')
def dip(x, y, r=1.0): return f"(0.4+0.6*(1-clip(min((t-({x}-{r}))/{r},(({y}+{r})-t)/{r}),0,1)))"
def swell(x, up=1.5, down=1.2, g=10 ** (a.swell_db / 20)): return f"(1+({g}-1)*clip(min((t-({x}-{up}))/{up},(({x}+{down})-t)/{down}),0,1))"
terms = [dip(*map(float, d.split(':'))) for d in a.dip] + [swell(x) for x in a.swell] + [f"clip((t-{S})/3,0,1)", f"clip(({DUR}-t)/10,0,1)"]
inputs = ['-i', voice, '-i', bed_eq] + (['-i', a.sfx] if a.sfx else [])
# duck the bed a further ~4 dB under speech (voice keys a sidechain compressor), so it only breathes in the pauses
fc = (f"[0]aresample=48000,aformat=channel_layouts=stereo,asplit[v][k];"
      f"[1]adelay={int(S * 1000)}|{int(S * 1000)},volume={bed_gain:.2f}dB,volume='{'*'.join(terms)}':eval=frame[m0];"
      f"[m0][k]sidechaincompress=threshold=0.02:ratio=3:attack=30:release=450:makeup=1[m];")
if a.sfx:
    fc += f"[2]aresample=48000,aformat=channel_layouts=stereo[x];[v][m][x]amix=inputs=3:duration=first:normalize=0"
else:
    fc += f"[v][m]amix=inputs=2:duration=first:normalize=0"
fc += f",alimiter=limit=0.84:level=0:latency=1,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,apad,atrim=0:{DUR}[o]"
run(['ffmpeg', '-y', '-v', 'error', *inputs, '-filter_complex', fc, '-map', '[o]', '-c:a', 'pcm_s16le', a.out])
print('MIX_DONE', a.out)
