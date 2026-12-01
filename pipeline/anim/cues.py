"""Resolve scene cues to narration times. cues.json = {"label": "phrase from the script", ...} in script order;
each phrase is matched forward from the previous cue (so repeated words resolve in order) and the cue time is the
start of the phrase's first word. A value that is a number is kept as-is (absolute seconds).
Usage: python3 cues.py cues.json words.json DURATION cues.js [DURNAME]"""
import sys, json, re
cj, wj, dur, out = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]
durname = sys.argv[5] if len(sys.argv) > 5 else 'DUR'
norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
W = json.load(open(wj)); NW = [norm(x['w']) for x in W]
cues = json.load(open(cj))
K = {}; pos = 0; missing = []
for label, phrase in cues.items():
    if isinstance(phrase, (int, float)): K[label] = float(phrase); continue
    ph = [norm(w) for w in phrase.split() if norm(w)]
    hit = None
    for i in range(max(0, pos - 3), len(W) - len(ph) + 1):
        if NW[i:i + len(ph)] == ph: hit = i; break
    if hit is None:   # fall back: search from the start
        for i in range(0, len(W) - len(ph) + 1):
            if NW[i:i + len(ph)] == ph: hit = i; break
    if hit is None: missing.append((label, phrase)); continue
    K[label] = round(W[hit]['s'], 2); pos = hit
js = 'const K = {\n' + ''.join(f'"{k}": {v},\n' for k, v in K.items()) + '};\n' + f'const {durname} = {dur};\nwindow.WORDS = {json.dumps(W)};\n'
open(out, 'w').write(js)
print(f'{len(K)} cues resolved, {len(missing)} missing'); [print('  MISSING', m) for m in missing]
