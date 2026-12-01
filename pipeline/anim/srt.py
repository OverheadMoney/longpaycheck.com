"""Captions from words.json: lines of up to ~42 characters, broken at sentence ends and pauses > 0.6 s.
Usage: python3 srt.py words.json OUT.srt"""
import sys, json
W = json.load(open(sys.argv[1])); out = sys.argv[2]
def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}'
cues, cur = [], []
for i, w in enumerate(W):
    cur.append(w)
    txt = ' '.join(x['w'] for x in cur)
    nxt = W[i + 1] if i + 1 < len(W) else None
    gap = (nxt['s'] - w['e']) if nxt else 9
    if len(txt) >= 42 or w['w'][-1:] in '.?!' or gap > .6 or nxt is None or (len(txt) > 30 and w['w'][-1:] in ',;:'):
        cues.append(cur); cur = []
lines = []
for n, c in enumerate(cues, 1):
    a, b = c[0]['s'], max(c[-1]['e'], c[0]['s'] + .8)
    if n < len(cues): b = min(b, cues[n][0]['s'] - .05)
    lines.append(f'{n}\n{ts(a)} --> {ts(b)}\n{" ".join(x["w"] for x in c)}\n')
open(out, 'w').write('\n'.join(lines))
print(len(cues), 'captions ->', out)
