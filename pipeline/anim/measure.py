"""Speaking rate and pause share per part. Usage: python3 measure.py part1.mp3 WORDS1 part2.mp3 WORDS2 ...
WORDS = word count of that part's text. Prints duration, pause time, speaking wpm (excluding pauses) and wpm incl. pauses."""
import sys, subprocess, numpy as np
SR = 48000; TH = -45.0
args = sys.argv[1:]
res = []
for f, n in zip(args[::2], args[1::2]):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32); win = int(.02 * SR); m = len(x) // win * win
    e = 20 * np.log10(np.abs(x[:m]).reshape(-1, win).max(1) + 1e-9)
    idx = np.where(e > TH)[0]; dur = (idx[-1] - idx[0] + 1) * win / SR
    quiet = e[idx[0]:idx[-1] + 1] <= TH
    # pauses: runs >= 0.25 s
    pause = 0.0; i = 0; q = quiet
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if (j - i) * win / SR >= .25: pause += (j - i) * win / SR
            i = j
        else: i += 1
    n = int(n); speak = n / ((dur - pause) / 60); incl = n / (dur / 60)
    res.append((f, dur, pause, speak, incl))
    print(f'{f}: {dur:.1f}s  pause {pause:.1f}s ({100 * pause / dur:.0f}%)  speaking {speak:.0f} wpm  incl. pauses {incl:.0f} wpm')
if len(res) > 1:
    ref = np.mean([r[3] for r in res])
    for f, dur, pause, speak, incl in res:
        print(f'  {f}: {100 * (speak / ref - 1):+.1f}% vs mean -> atempo {ref / speak:.3f} to match' if abs(speak / ref - 1) > .08 else f'  {f}: within 8% of the others, no stretch')
