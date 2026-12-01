"""Long Paycheck sound-design layer: synthesized SFX (no licensing), cues pulled from the scene file.
Usage: python3 sfx.py SCENES.js DURATION OUT.wav [--t0 A --t1 B]
Cues:  scene start -> soft whoosh;  countTo(t, T0, v, dur) -> tick train;  back(P(t, T0 -> soft pop;
       a scene that draws sob( / page( / check( -> paper slide at its start.
Level: SFX bus peaks about -26 dBFS, i.e. well under the narration (-3 dBFS peaks) and under the music bed's dips.
"""
import re, sys, argparse, numpy as np, wave
SR = 48000
rng = np.random.default_rng(7)

def env(n, a, r):
    e = np.ones(n); a = max(1, int(a * SR)); r = max(1, int(r * SR))
    e[:a] = np.linspace(0, 1, a); e[-r:] *= np.linspace(1, 0, r) ** 2
    return e

def bandnoise(n, lo, hi):
    x = rng.standard_normal(n); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, n)

def norm(x, db):
    return x / (np.abs(x).max() + 1e-9) * 10 ** (db / 20)

def tick():                         # soft wooden tick for count-ups
    n = int(.035 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1850 * t) * np.exp(-t * 140) + .4 * bandnoise(n, 2500, 6000) * np.exp(-t * 300)
    return norm(x, -30)

def whoosh(d=.55):                  # filtered air sweep for scene changes
    n = int(d * SR); x = np.zeros(n); seg = 512
    for i in range(0, n, seg):
        k = i / n; lo = 300 + 1800 * np.sin(np.pi * k); x[i:i + seg] = bandnoise(seg * 4, lo, lo * 2.2)[:len(x[i:i + seg])]
    return norm(x * env(n, d * .55, d * .45), -35)   # -3 dB (William, Oct 4 2026)

def pop():                          # soft pop/thump for cards landing
    n = int(.18 * SR); t = np.arange(n) / SR
    f = 180 * np.exp(-t * 18) + 70
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) + .25 * bandnoise(n, 1500, 5000) * np.exp(-t * 90)
    return norm(x, -27)

def paper(d=.45):                   # paper slide for documents
    n = int(d * SR); x = bandnoise(n, 1800, 9000) * (0.6 + 0.4 * np.abs(np.sin(np.linspace(0, 18, n))))
    return norm(x * env(n, .08, .25), -33)

def cues(js, t0, t1):
    src = open(js).read(); out = []
    starts = [(float(m.group(1)), m.start()) for m in re.finditer(r'^(?:S|scene)\(\s*([0-9.]+)\s*,', src, re.M)]
    for i, (a, pos) in enumerate(starts):
        body = src[pos: starts[i + 1][1] if i + 1 < len(starts) else len(src)]
        if a > 0.5: out.append((a - .12, 'whoosh'))
        if re.search(r'\b(sob|page|check)\(', body): out.append((a + .15, 'paper'))
    for m in re.finditer(r'countTo\(t,\s*([0-9.]+)\s*,\s*[0-9.]+\s*(?:,\s*([0-9.]+))?\)', src):
        s = float(m.group(1)); d = float(m.group(2) or 1.2)
        k = 0.0
        while k < d * .85:          # ticks slow down as the ease-out lands
            out.append((s + k, 'tick')); k += .045 + .11 * (k / d) ** 1.5
    for m in re.finditer(r'back\(P\(t,\s*([0-9.]+)', src):
        out.append((float(m.group(1)) + .08, 'pop'))
    return sorted(c for c in out if t0 <= c[0] < t1)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('js'); ap.add_argument('dur', type=float); ap.add_argument('out')
    ap.add_argument('--t0', type=float, default=0); ap.add_argument('--t1', type=float, default=1e9); a = ap.parse_args()
    t1 = min(a.t1, a.dur); n = int((t1 - a.t0) * SR) + SR
    bus = np.zeros(n); lib = {'tick': tick, 'whoosh': whoosh, 'pop': pop, 'paper': paper}
    cl = cues(a.js, a.t0, t1)
    for t, kind in cl:
        s = lib[kind](); i = int((t - a.t0) * SR)
        if i < 0: continue
        bus[i:i + len(s)] += s[:max(0, n - i)]
    bus = np.clip(bus, -1, 1)[:int((t1 - a.t0) * SR)]
    st = np.stack([bus, bus], 1); st[:, 1] = np.roll(bus, 12)   # tiny width
    with wave.open(a.out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
    from collections import Counter
    print('cues', dict(Counter(k for _, k in cl)), 'samples', len(bus))

if __name__ == '__main__': main()
