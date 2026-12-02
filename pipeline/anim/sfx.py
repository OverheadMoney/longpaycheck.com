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

def _K(src):
    m = re.search(r'const K = \{(.*?)\};', src, re.S)
    return {k: float(v) for k, v in re.findall(r'"(\w+)":\s*([0-9.]+)', m.group(1))} if m else {}
def _ev(expr, K):
    """evaluate a time expression: a number, K.name, 'name', or K.name +/- number"""
    e = expr.strip().strip("'\"")
    e = re.sub(r"K\.(\w+)", lambda m: str(K.get(m.group(1), 'nan')), e)
    e = re.sub(r"^([A-Za-z_]\w*)$", lambda m: str(K.get(m.group(1), 'nan')), e)
    try: v = float(eval(e, {'__builtins__': {}}, {}))
    except Exception: return None
    return None if v != v else v
def cues(js, t0, t1):
    src = open(js).read(); K = _K(src); out = []
    starts = []
    for m in re.finditer(r'^(?:S\d*|scene)\(\s*([^,]+),', src, re.M):
        a = _ev(m.group(1), K)
        if a is not None: starts.append((a, m.start()))
    for i, (a, pos) in enumerate(starts):
        body = src[pos: starts[i + 1][1] if i + 1 < len(starts) else len(src)]
        if a > 0.5: out.append((a - .12, 'whoosh'))
        if re.search(r'\b(sob|page|check|benefitCheck|taxReturn|ruleCard|contract|schedTable|letter|coupon)\(', body): out.append((a + .15, 'paper'))
    for m in re.finditer(r'countTo\(t,\s*([^,]+),\s*[0-9.]+\s*(?:,\s*([0-9.]+))?\)', src):
        s0 = _ev(m.group(1), K); d = float(m.group(2) or 1.2)
        if s0 is None: continue
        k = 0.0
        while k < d * .85:
            out.append((s0 + k, 'tick')); k += .045 + .11 * (k / d) ** 1.5
    for m in re.finditer(r'(?:back|stamp)\([^;]*?P\(t,\s*([^,)]+)', src):
        s0 = _ev(m.group(1), K)
        if s0 is not None: out.append((s0 + .08, 'pop'))
    return sorted(set(c for c in out if t0 <= c[0] < t1))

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
