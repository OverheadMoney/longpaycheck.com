"""Assemble the Long Paycheck voiceover from generated parts (rebuilt Nov 30 2026, same method as Ep6–Ep16).
- trims leading/trailing silence from each part (keeps 0.15 s)
- optional per-part atempo (pace match, measured by measure.py)
- joins parts with GAP s of room tone (sampled from the longest pause of part 1), 10 ms fades at every boundary
- --open-gap: the first pause >= 0.6 s (after the cold-open line) is set to 1.0 s
- --pre-tagline: the last pause >= 0.5 s is set to 1.5 s (William, Oct 10 2026: Ep5's 2.1 s was too long)
- normalises to -3 dBFS peak
Usage: python3 assemble.py --parts part1.mp3 part2.mp3 [--tempo 1:1.0,2:0.98] --out VO.wav [--gap 1.1] [--open-gap] [--pre-tagline]
Reports duration and seam positions."""
import argparse, subprocess, numpy as np, os
SR = 48000
ap = argparse.ArgumentParser()
ap.add_argument('--parts', nargs='+', required=True); ap.add_argument('--tempo', default='')
ap.add_argument('--out', required=True); ap.add_argument('--gap', type=float, default=1.1)
ap.add_argument('--open-gap', action='store_true'); ap.add_argument('--pre-tagline', action='store_true')
ap.add_argument('--thresh', type=float, default=-45.0)
a = ap.parse_args()
tempo = {int(k): float(v) for k, v in (x.split(':') for x in a.tempo.split(',') if x)}

def load(f, atempo=1.0):
    af = f'atempo={atempo}' if abs(atempo - 1) > 1e-4 else 'anull'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def db(x): return 20 * np.log10(np.abs(x) + 1e-9)
def envelope(x, win=int(.02 * SR)):
    n = len(x) // win * win; e = np.abs(x[:n]).reshape(-1, win).max(1)
    return np.repeat(e, win)

def trim(x, keep=.15):
    e = db(envelope(x)); idx = np.where(e > a.thresh)[0]
    if not len(idx): return x
    s, t = max(0, idx[0] - int(keep * SR)), min(len(x), idx[-1] + int(keep * SR))
    return x[s:t]

def pauses(x, minlen):
    """[(start, end)] of runs under threshold at least minlen seconds"""
    e = db(envelope(x)) <= a.thresh; out = []; i = 0; n = len(e)
    while i < n:
        if e[i]:
            j = i
            while j < n and e[j]: j += 1
            if (j - i) / SR >= minlen: out.append((i, j))
            i = j
        else: i += 1
    return out

def fade(x, ms=10):
    k = int(ms / 1000 * SR); x = x.copy()
    if len(x) > 2 * k: x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k)
    return x

parts = [trim(load(f, tempo.get(i + 1, 1.0))) for i, f in enumerate(a.parts)]
# room tone from the longest pause of part 1
p1 = pauses(parts[0], .3)
if p1:
    s, t = max(p1, key=lambda p: p[1] - p[0]); mid = (s + t) // 2; half = min((t - s) // 2 - int(.02 * SR), int(.2 * SR))
    tone = parts[0][mid - half: mid + half]
else: tone = np.random.default_rng(1).standard_normal(int(.3 * SR)).astype(np.float32) * 1e-4
def room(sec):
    n = int(sec * SR); reps = n // len(tone) + 2
    tiles = [fade(tone, 10) for _ in range(reps)]
    return np.concatenate(tiles)[:n]

def set_pause(x, idx, target):
    s, t = idx; cur = (t - s) / SR
    return np.concatenate([fade(x[:s]), room(target), fade(x[t:])]), target - cur

seams = []; segs = []; pos = 0.0
for i, p in enumerate(parts):
    if i == 0 and a.open_gap:
        c = [q for q in pauses(p, .6)]
        if c: p, d = set_pause(p, c[0], 1.0); print(f'open gap set to 1.0 s (was {1.0 - d:.2f})')
    if i == len(parts) - 1 and a.pre_tagline:
        c = [q for q in pauses(p, .5)]
        if c: p, d = set_pause(p, c[-1], 1.5); print(f'pre-tagline gap set to 1.5 s (was {1.5 - d:.2f})')
    if i > 0: segs.append(room(a.gap)); pos += a.gap
    segs.append(fade(p)); pos += len(p) / SR
    if i < len(parts) - 1: seams.append(round(pos, 2))
y = np.concatenate(segs)
y = y / (np.abs(y).max() + 1e-9) * 10 ** (-3 / 20)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', a.out], input=y.astype(np.float32).tobytes(), check=True)
print(f'duration {len(y) / SR:.2f}s  seams {seams}  peak -3.0 dBFS  -> {a.out}')
