"""Long Paycheck vertical shorts from the animated episodes.
Usage: python3 shorts.py NAME [NAME...]   (names from SHORTS below)
Each short = list of (start, end) cuts on the episode timeline. Picture = the episode's own
scenes (16:9) in the middle of a 1080x1920 frame; hook on top; word captions below; end card."""
import sys, json, subprocess, asyncio, os
from playwright.async_api import async_playwright
FPS = 60; TAIL = 2.5; DPR = 1.5
EP = {
 'ep27': dict(scenes='ep27b.js', words='/home/claude/ep27/words.json', mix='/home/claude/ep27/audio/LP-ep27-mix.wav',
             bed='/home/claude/ep27/audio/bed.wav', title='The 4% Rule on 2027 Numbers: $750,000, $30,000 a Year, and the Bad First Year', bedstart=14.74),
 'ep28': dict(scenes='ep28b.js', words='/home/claude/ep28/words.json', mix='/home/claude/ep28/audio/LP-ep28-mix.wav',
            bed='/home/claude/ep28/audio/bed.wav', title='Roth Conversions 2027: Pay $97,506 Now or $183,150 Later on the Same IRA', bedstart=23.3),
 'ep26': dict(scenes='ep26b.js', words='/home/claude/ep26/words.json', mix='/home/claude/ep26/audio/LP-ep26-mix.wav',
             bed='/home/claude/ep26/audio/bed.wav', title='Long-Term Care Insurance Fine Print: $200 a Day, a 90-Day Wait, and the $56,575-a-Year Gap', bedstart=11.54),
 'ep25': dict(scenes='ep25b.js', words='/home/claude/ep25/words.json', mix='/home/claude/ep25/audio/LP-ep25-mix.wav',
             bed='/home/claude/ep25/audio/bed.wav', title='Your First 2027 Social Security Check: The 3.6% Raise, Minus Medicare, and the Age the Money Ends', bedstart=14.4),
 'ep24': dict(scenes='ep24b.js', words='/home/claude/ep24/words.json', mix='/home/claude/ep24/audio/LP-ep24-mix.wav',
             bed='/home/claude/ep24/audio/bed.wav', title='Same Returns, Different Order: $500,000 at 65 Runs Out at 87, 93 or Never', bedstart=17.0),
 'ep23': dict(scenes='ep23b.js', words='/home/claude/ep23/words.json', mix='/home/claude/ep23/audio/LP-ep23-mix.wav',
             bed='/home/claude/ep23/audio/bed.wav', title='Giving the Kids $40,000 at Christmas: Your Money Runs Out at 88, Not 90 (and the Gift-Tax Myth)', bedstart=15.7),
 'ep22': dict(scenes='ep22b.js', words='/home/claude/ep22/words.json', mix='/home/claude/ep22/audio/LP-ep22-mix.wav',
             bed='/home/claude/ep22/audio/bed.wav', title='The Inherited IRA 10-Year Rule: $500,000, a $160,000 Tax Bill in Year 10, and the 25% Penalty', bedstart=21.9),
 'ep21': dict(scenes='ep21b.js', words='/home/claude/ep21/words.json', mix='/home/claude/ep21/audio/LP-ep21-mix.wav',
             bed='/home/claude/ep21/audio/bed.wav', title='Pension or Lump Sum: $2,400 a Month vs $400,000, and the Age the Money Runs Out', bedstart=20.0),
 'ep20': dict(scenes='ep20b.js', words='/home/claude/ep20/words.json', mix='/home/claude/ep20/audio/LP-ep20-mix.wav',
             bed='/home/claude/ep20/audio/bed.wav', title='The Reverse Mortgage Fine Print: $500,000 House, $101,000 in Hand, $535,000 Owed', bedstart=13.7),
 'ep19': dict(scenes='ep19b.js', words='/home/claude/ep19/words.json', mix='/home/claude/ep19/audio/LP-ep19-mix.wav',
             bed='/home/claude/ep19/audio/bed.wav', title='0% Isn’t $0: What Selling $85,000 of Stock Gains Really Costs a Retired Couple', bedstart=41.88),
 'ep18': dict(scenes='ep18b.js', words='/home/claude/ep18/words.json', mix='/home/claude/ep18/audio/LP-ep18-mix.wav',
             bed='/home/claude/ep18/audio/bed.wav', title='The “Never Lose Money” Annuity: The Cap, the Missing Dividend and the $17,120 Exit', bedstart=32.78),
 'ep17': dict(scenes='ep17b.js', words='/home/claude/ep17/words.json', mix='/home/claude/ep17/audio/LP-ep17-mix.wav',
             bed='/home/claude/ep17/audio/bed.wav', title='The Widow’s Penalty: One Check Stops, the Tax Bill Goes Up 4×', bedstart=30.92),
 'ep1': dict(scenes='ep1.js', words='/home/claude/ep01/words.json', mix='/home/claude/ep01/music/LP-ep01-mix-v6.wav',
             bed='/home/claude/ep01/music/bed.wav', title='$500,000 at 62: What It Actually Pays You'),
 'ep3': dict(scenes='ep3.js', words='/home/claude/ep03/words.json', mix='/home/claude/ep03/music/LP-ep03-mix.wav',
             bed='/home/claude/ep03/music/bed.wav', title='Medicare Advantage 2027: The $0 Plan', bedstart=10.6),
 'ep2': dict(scenes='ep2.js', words='/home/claude/ep02/words.json', mix='/home/claude/ep02/music/LP-ep02-mix-v3.wav',
             bed='/home/claude/ep02/music/bed.wav', title='Pension vs. Lump Sum: What a $40,000 Pension Is Worth'),
}
SHORTS = {
 'ep1-A': dict(ep='ep1', cuts=[(196.90, 232.15)], hook=['CLAIM AT 62?', '−30%. FOR LIFE.']),
 'ep1-B': dict(ep='ep1', cuts=[(319.40, 353.65)], hook=['SOCIAL SECURITY', 'GETS TAXED.']),
 'ep1-C': dict(ep='ep1', cuts=[(0.0, 8.30), ('4@88', 'not.@109')], hook=['$500,000 AT 62', 'PAYS… THIS?']),
 'ep2-A': dict(ep='ep2', cuts=[(147.30, 178.25)], hook=['SAME MONEY.', 'HALF THE PAYCHECK.']),
 'ep2-B': dict(ep='ep2', cuts=[(333.90, 356.20)], hook=['ONE RATE.', '$70,000 SWING.']),
 'ep3-A': dict(ep='ep3', cuts=[(0.0, 9.25), (262.5, 291.05)], hook=['$0 PLAN.', '$12,250 YEAR?']),
 'ep3-B': dict(ep='ep3', cuts=[(283.7, 310.0)], hook=['TWO CAPS.', 'ONE WINTER.']),
 'ep3-C': dict(ep='ep3', cuts=[(572.1, 607.6)], hook=['THE DOOR', 'THAT CLOSES.']),
 'ep2-C': dict(ep='ep2', cuts=[('Have@494', 'income.@517')], hook=['THE $90,000', 'MISTAKE.']),
}

def resolve(words, c):
    """cut endpoints may be 'word@approx_time' -> exact word start/end"""
    def find(spec, end):
        w, t = spec.split('@'); t = float(t)
        cand = [x for x in words if x['w'].strip().lower() == w.lower() and abs(x['s'] - t) < 4]
        x = min(cand, key=lambda x: abs(x['s'] - t))
        return x['e'] + 0.15 if end else x['s'] - 0.08
    a, b = c
    return (find(a, False) if isinstance(a, str) else a, find(b, True) if isinstance(b, str) else b)

def merge_tokens(ws):
    out = []
    for x in ws:
        w = x['w'].strip()
        if out and (w[:1] in ',.%' or w == '%') and not w[:1].isalpha():
            out[-1] = dict(out[-1], w=out[-1]['w'] + w, e=x['e'])
        else:
            out.append(dict(x, w=w))
    return out

def build(name):
    S = SHORTS[name]; E = EP[S['ep']]
    words = json.load(open(E['words']))
    cuts = [resolve(words, c) for c in S['cuts']]
    # short-time words + segment map
    segs, acc, cw = [], 0.0, []
    for a, b in cuts:
        segs.append([acc, a, b]);
        for x in merge_tokens([x for x in words if x['s'] >= a - 0.02 and x['e'] <= b + 0.05]):
            cw.append(dict(w=x['w'], s=x['s'] - a + acc, e=x['e'] - a + acc))
        acc += b - a
    dur = acc + TAIL
    # caption chunks: up to 3 words / 18 chars, break after sentence ends
    chunks, cur = [], []
    for x in cw:
        if cur and len(' '.join(y['w'] for y in cur + [x])) > 18:
            chunks.append(cur); cur = []
        cur.append(x)
        txt = ' '.join(y['w'] for y in cur)
        if len(cur) >= 3 or len(txt) >= 15 or x['w'][-1:] in '.?!':
            chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    cfg = dict(segs=segs, speech=acc, dur=dur, hook=S['hook'], title=E['title'],
               chunks=[[dict(w=y['w'], s=round(y['s'], 3), e=round(y['e'], 3)) for y in c] for c in chunks])
    return cfg, cuts, E

PAGE = '''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(Anton-Regular.ttf)}@font-face{font-family:Archivo;src:url(Archivo.ttf)}
html,body{margin:0;background:#12284C}text{text-rendering:geometricPrecision}</style></head><body>
<svg id="root" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<rect width="1080" height="1920" fill="#0E1E3C"/>
<g id="top"></g>
<svg x="0" y="600" width="1080" height="694" viewBox="120 0 1680 1080"><rect width="1920" height="1080" fill="#12284C"/><g transform="rotate(0.02 960 540)"><g id="stage"></g></g></svg>
<g id="over"></g></svg>
<script src="lib.js"></script><script src="kit.js"></script><script src="SCENES"></script>
<script>
const CFG = CFGJSON;
const escS = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function epTime(t){ let seg = CFG.segs[0]; for (const s of CFG.segs) if (t >= s[0]) seg = s; return seg[1] + (t - seg[0]); }
function frame(t){
  const sp = Math.min(t, CFG.speech - 1/30);
  render(epTime(sp));
  const endP = clamp((t - CFG.speech) / 0.35);
  let top = '';
  const hp = ease(clamp(t / 0.25));
  top += T(540, 270, 'THE LONG PAYCHECK', {size: 30, fill: C.gold, anchor: 'middle', ls: 8, weight: 700, op: hp});
  top += R(400, 298, 280, 6, {fill: C.gold, op: hp});
  CFG.hook.forEach((h, i) => { top += T(540, 430 + i * 125, escS(h), {font: 'anton', size: h.length > 14 ? 100 : 120, fill: i ? C.gold : C.white, anchor: 'middle', op: hp}); });
  document.getElementById('top').innerHTML = top;
  let o = R(0, 596, 1080, 4, {fill: C.gold, op: .8}) + R(0, 1294, 1080, 4, {fill: C.gold, op: .8});
  // captions
  const ch = CFG.chunks.find(c => t >= c[0].s - 0.05 && t < (CFG.chunks[CFG.chunks.indexOf(c)+1]?.[0].s ?? c[c.length-1].e + 0.4) - 0.05);
  if (ch && t < CFG.speech) {
    const line = ch.map(w => `<tspan fill="${t >= w.s - 0.02 ? C.gold : C.white}">${escS(w.w)}</tspan>`).join(' ');
    const fs = Math.min(78, Math.floor(1650 / ch.map(w => w.w).join(' ').length));
    o += `<text x="540" y="1480" font-family="Archivo" font-weight="900" font-size="${fs}" text-anchor="middle" stroke="#0E1E3C" stroke-width="10" paint-order="stroke">${line}</text>`;
  }
  o += T(540, 1345, 'Educational only. Not financial advice.', {size: 28, fill: C.white, anchor: 'middle', op: .55});
  // end card
  if (endP > 0) {
    o += R(0, 0, 1080, 1920, {fill: '#12284C', op: endP});
    o += T(540, 720, 'WATCH THE FULL EPISODE', {size: 40, fill: C.gold, anchor: 'middle', ls: 6, weight: 800, op: endP});
    o += R(390, 750, 300, 6, {fill: C.gold, op: endP});
    o += T(540, 900, 'Will your money last', {size: 86, fill: C.white, anchor: 'middle', weight: 900, op: endP});
    o += T(540, 1010, 'as long as you do?', {size: 86, fill: C.gold, anchor: 'middle', weight: 900, op: endP});
    o += T(540, 1180, escS(CFG.title), {size: 34, fill: C.white, anchor: 'middle', op: .8 * endP});
    o += T(540, 1260, '@longpaycheck', {size: 40, fill: C.gold, anchor: 'middle', weight: 800, op: endP});
  }
  document.getElementById('over').innerHTML = o;
}
</script></body></html>'''

async def render_video(name, cfg, E, out):
    html = PAGE.replace('SCENES', E['scenes']).replace('CFGJSON', json.dumps(cfg))
    page = f'/home/claude/anim/_short_{name}.html'; open(page, 'w').write(html)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files', '--font-render-hinting=none', '--enable-font-antialiasing', '--disable-lcd-text'])
        pg = await b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=DPR)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + page); await pg.evaluate('document.fonts.ready'); await pg.evaluate('window.FONTS_READY || 0'); await pg.wait_for_timeout(300)
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-', '-vf', 'scale=1080:1920:flags=lanczos',
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
        n = int(round(cfg['dur'] * FPS))
        for i in range(n):
            await pg.evaluate(f'frame({i / FPS})')
            ff.stdin.write(await pg.screenshot(type='jpeg', quality=92))
            if i == 0 and errs: print(name, 'PAGE ERRORS', errs, flush=True)
        ff.stdin.close(); ff.wait(); await b.close()

def build_audio(name, cfg, cuts, E, out):
    parts, fl = [], []
    for k, (a, b) in enumerate(cuts):
        fl += ['-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', E['mix']]
        parts.append(f'[{k}]afade=t=in:d=0.04,afade=t=out:st={b - a - 0.06:.3f}:d=0.06[p{k}]')
    # tail: voice-free music bed, faded
    bed_off = max(0.0, cuts[-1][1] - E.get('bedstart', 20.0 if 'ep01' in E['mix'] else 16.26))
    fl += ['-ss', f'{bed_off:.3f}', '-t', f'{TAIL + 0.5:.2f}', '-i', E['bed']]
    k = len(cuts)
    fo = min(1.0, TAIL * .8)
    parts.append(f'[{k}]volume=2.2dB,afade=t=in:d=0.2,afade=t=out:st={TAIL - fo:.2f}:d={fo:.2f},atrim=0:{TAIL:.2f}[p{k}]')
    chain = ''.join(f'[p{i}]' for i in range(k + 1)) + f'concat=n={k + 1}:v=0:a=1,aresample=48000[o]'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *fl, '-filter_complex', ';'.join(parts) + ';' + chain,
                    '-map', '[o]', '-ac', '2', '-c:a', 'pcm_s16le', out], check=True)

async def main(names):
    os.makedirs('/home/claude/shorts', exist_ok=True)
    for name in names:
        cfg, cuts, E = build(name)
        print(name, 'cuts', [(round(a, 2), round(b, 2)) for a, b in cuts], 'dur', round(cfg['dur'], 2), flush=True)
        if '--plan' in sys.argv: continue
        v = f'/home/claude/shorts/{name}_v.mp4'; a = f'/home/claude/shorts/{name}.wav'
        build_audio(name, cfg, cuts, E, a)
        await render_video(name, cfg, E, v)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', v, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                        '-shortest', '-movflags', '+faststart', f'/home/claude/shorts/LP-{name}-short.mp4'], check=True)
        print(name, 'done', flush=True)

if __name__ == '__main__':
    asyncio.run(main([a for a in sys.argv[1:] if not a.startswith('--')]))
