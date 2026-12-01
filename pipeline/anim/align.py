"""Put the script's own words on whisper's clock. Whisper writes numbers as digits ("$2,071", "3.5%"), so cue
phrases and kinetic lines written in spoken words would not match. Matched words take whisper's times; runs of
unmatched script words are spread evenly over the time whisper's unmatched words covered.
Usage: python3 align.py words_whisper.json voiceover.txt words.json"""
import sys, json, re, difflib
norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
WH = json.load(open(sys.argv[1]))
vo = open(sys.argv[2]).read()
vo = re.sub(r'=====.*?=====', ' ', vo); vo = re.sub(r'\[[^\]]+\]', ' ', vo)
S = [w for w in vo.split() if norm(w)]
a, b = [norm(w) for w in S], [norm(x['w']) for x in WH]
out = [None] * len(S)
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1): out[i1 + k] = {'w': S[i1 + k], 's': WH[j1 + k]['s'], 'e': WH[j1 + k]['e']}
    elif tag in ('replace', 'delete') and i2 > i1:
        if j2 > j1: t0, t1 = WH[j1]['s'], WH[j2 - 1]['e']
        else:
            t0 = WH[j1 - 1]['e'] if j1 > 0 else 0; t1 = WH[j1]['s'] if j1 < len(WH) else t0 + .4 * (i2 - i1)
        n = i2 - i1; d = max(t1 - t0, .05 * n) / n
        for k in range(n): out[i1 + k] = {'w': S[i1 + k], 's': round(t0 + k * d, 2), 'e': round(t0 + (k + 1) * d, 2)}
eq = sum(i2 - i1 for t, i1, i2, _, _ in sm.get_opcodes() if t == 'equal')
json.dump(out, open(sys.argv[3], 'w'))
print(f'script {len(S)} words, whisper {len(WH)}, exact matches {eq} ({100*eq/len(S):.0f}%)')
bad = [(i, out[i]) for i in range(1, len(out)) if out[i]['s'] < out[i - 1]['s'] - .01]
print('non-monotonic', len(bad))
