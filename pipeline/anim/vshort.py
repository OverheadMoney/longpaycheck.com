"""Native vertical shorts (1080x1920) built from a vertical scene file (vrender(t), VDUR, VSOURCES, VCUES).
Usage: python3 vshort.py NAME     (NAME in VSHORTS below)
Same smooth-text renderer settings as render2.py; word captions from the episode's words.json; SFX from VCUES."""
import sys, json, subprocess, asyncio, os, numpy as np, wave
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(__file__))
import shorts, sfx
FPS = 60; DPR = 2; TAIL = 2.5
VSHORTS = {
 'ep23-A': dict(ep='ep23', scene='ep23A_v.js', cuts=[(0.0, 14.1), (15.74, 20.0)], hook=['$40,000 TO THE KIDS.', 'MONEY ENDS AT 88, NOT 90.'], tail=.5, loop=True),
 'ep23-B': dict(ep='ep23', scene='ep23B_v.js', cuts=[(40.24, 64.3)], hook=['GIVE OVER $20,000?', 'THE GIFT TAX IS $0.'], tail=.5, loop=True),
 'ep27-A': dict(ep='ep27', scene='ep27A_v.js', cuts=[(0.0, 14.2)], hook=['$750,000. 4% = $30,000.', 'ONE BAD YEAR: 93.'], tail=.5, loop=True),
 'ep27-B': dict(ep='ep27', scene='ep27B_v.js', cuts=[(166.5, 181.0)], hook=['4%: TO 106.', '5%: TO 95.'], tail=.5, loop=True),
 'ep27-C': dict(ep='ep27', scene='ep27C_v.js', cuts=[(248.72, 265.9)], hook=['SKIP THE RAISE.', '93 BECOMES 95.'], tail=.5, loop=True),
 'ep28-A': dict(ep='ep28', scene='ep28A_v.js', cuts=[(0.0, 22.6)], hook=['$1,000,000 IRA.', 'PAY $97,506 OR $183,150.'], tail=.5, loop=True),
 'ep28-B': dict(ep='ep28', scene='ep28B_v.js', cuts=[(100.7, 124.2)], hook=['ROTH CONVERSION 2027.', 'THE 12% ROOM: $92,500.'], tail=.5, loop=True),
 'ep28-C': dict(ep='ep28', scene='ep28C_v.js', cuts=[(201.0, 216.7)], hook=['$1 OVER $224,000.', 'MEDICARE: +$2,009 A YEAR.'], tail=.5, loop=True),
 'ep26-A': dict(ep='ep26', scene='ep26A_v.js', cuts=[(0.0, 11.0), (67.62, 80.6)], hook=['$200 A DAY.', 'FIRST 90 DAYS: $0.'], tail=.5, loop=True),
 'ep26-B': dict(ep='ep26', scene='ep26B_v.js', cuts=[(113.82, 131.9)], hook=['$355 − $200.', '$56,575 A YEAR.'], tail=.5, loop=True),
 'ep26-C': dict(ep='ep26', scene='ep26C_v.js', cuts=[(268.86, 278.4), (288.82, 296.6)], hook=['KEEP IT: 92.', 'LAPSE: 84.'], tail=.5, loop=True),
 'ep25-A': dict(ep='ep25', scene='ep25A_v.js', cuts=[(0.0, 13.7), (78.38, 87.1)], hook=['$75 RAISE.', '$6.50 GOES BACK.'], tail=.5, loop=True),
 'ep25-B': dict(ep='ep25', scene='ep25B_v.js', cuts=[(156.7, 178.5)], hook=['$1 OVER THE LINE.', '−$50 A MONTH.'], tail=.5, loop=True),
 'ep25-C': dict(ep='ep25', scene='ep25C_v.js', cuts=[(263.32, 287.5)], hook=['NO RAISE: 81.', 'FULL RAISE: 86.'], tail=.5, loop=True),
 'ep24-A': dict(ep='ep24', scene='ep24A_v.js', cuts=[(0.0, 16.3)], hook=['$500,000. ONE BAD YEAR.', 'GONE AT 87, OR NEVER.'], tail=.5, loop=True),
 'ep24-B': dict(ep='ep24', scene='ep24B_v.js', cuts=[(76.8, 99.0)], hook=['SAME RETURNS.', 'SAME $2,667,846.'], tail=.5, loop=True),
 'ep24-C': dict(ep='ep24', scene='ep24C_v.js', cuts=[(233.1, 257.3)], hook=['SKIP THE RAISE.', '87 BECOMES 90.'], tail=.5, loop=True),
 'ep23-C': dict(ep='ep23', scene='ep23C_v.js', cuts=[(212.9, 232.4)], hook=['$40,000 FROM AN IRA', 'COSTS $51,282.'], tail=.5, loop=True),
 'ep22-A': dict(ep='ep22', scene='ep22A_v.js', cuts=[(0.0, 21.2)], hook=['$500,000 IRA. YEAR 10:', '$160,000 TO THE IRS.'], tail=.5, loop=True),
 'ep22-B': dict(ep='ep22', scene='ep22B_v.js', cuts=[(307.74, 328.2)], hook=['NINE MISSED MINIMUMS.', '$41,267 PENALTY.'], tail=.5, loop=True),
 'ep22-C': dict(ep='ep22', scene='ep22C_v.js', cuts=[(183.18, 205.7)], hook=['ONE CHECK IN YEAR 10.', '$160,358 OF TAX.'], tail=.5, loop=True),
 'ep21-A': dict(ep='ep21', scene='ep21A_v.js', cuts=[(0.0, 19.9)], hook=['$2,400 A MONTH OR', '$400,000? EMPTY AT 85.'], tail=.5, loop=True),
 'ep21-B': dict(ep='ep21', scene='ep21B_v.js', cuts=[(96.8, 117.9)], hook=['42% OF MEN REACH 85.', 'THE CASH DOESN’T.'], tail=.5, loop=True),
 'ep21-C': dict(ep='ep21', scene='ep21C_v.js', cuts=[(160.7, 167.4), (175.0, 193.9)], hook=['THE LUMP SUM HAS TO', 'EARN 3.9%. EVERY YEAR.'], tail=.5, loop=True),
 'ep20-A': dict(ep='ep20', scene='ep20A_v.js', cuts=[(0.0, 17.8)], hook=['$500K HOUSE. $101K CHECK.', '$535,000 OWED.'], tail=.5, loop=True),
 'ep20-B': dict(ep='ep20', scene='ep20B_v.js', cuts=[(164.8, 172.6), (183.6, 195.6)], hook=['$19,000 GONE BEFORE', 'THE FIRST DOLLAR.'], tail=.5, loop=True),
 'ep20-C': dict(ep='ep20', scene='ep20C_v.js', cuts=[(325.5, 334.4), (347.0, 355.5)], hook=['12 MONTHS AWAY', 'AND IT’S DUE.'], tail=.5, loop=True),
 'ep19-A': dict(ep='ep19', scene='ep19A_v.js', cuts=[(0.0, 17.3), (17.4, 21.0)], hook=['$0 TAX. SELL $20,000', 'AT 0%. OWE $1,035.'], tail=.5, loop=True),
 'ep19-B': dict(ep='ep19', scene='ep19B_v.js', cuts=[(170.35, 191.5)], hook=['$17,000 OF SOCIAL', 'SECURITY. PULLED IN.'], tail=.5, loop=True),
 'ep19-C': dict(ep='ep19', scene='ep19C_v.js', cuts=[(249.25, 258.9), (261.5, 271.9)], hook=['$85,000 OF GAINS.', '$1,710 OF TAX.'], tail=.5, loop=True),
 'ep18-A': dict(ep='ep18', scene='ep18A_v.js', cuts=[(10.4, 17.2), (266.1, 274.3), (274.86, 283.7)], hook=['$17,120 TO GET', 'YOUR OWN MONEY BACK.'], tail=.5, loop=True),
 'ep18-B': dict(ep='ep18', scene='ep18B_v.js', cuts=[(111.6, 118.9), (194.1, 207.2)], hook=['$15,000 OF DIVIDENDS.', 'NEVER SEEN.'], tail=.5, loop=True),
 'ep18-C': dict(ep='ep18', scene='ep18C_v.js', cuts=[(100.65, 106.8), (207.55, 221.7)], hook=['7% CAP WHEN YOU SIGN.', '4% AT RENEWAL.'], tail=.5, loop=True),
 # Ep7+ rule: loop-seam shorts, no tagline end card, last card = first figure, narration ends ~0.3 s before the cut
 'ep17-A': dict(ep='ep17', scene='ep17A_v.js', cuts=[(7.92, 14.5), (0.0, 7.4), (15.2, 19.9)], hook=['$19,556 A YEAR LESS.', 'SAME HOUSE.'], tail=.5, loop=True),
 'ep17-B': dict(ep='ep17', scene='ep17B_v.js', cuts=[(93.36, 99.2), (85.36, 92.9), (110.7, 119.6)], hook=['ONE CHECK STOPS.', '$16,800 GONE.'], tail=.5, loop=True),
 'ep17-C': dict(ep='ep17', scene='ep17C_v.js', cuts=[(277.78, 279.8), (140.86, 148.9), (281.96, 292.9)], hook=['TAX BILL × 4.', 'HALF THE ROOM.'], tail=.5, loop=True),
 'ep3-B': dict(ep='ep3', scene='ep3B_v.js', cut=(283.7, 310.0), hook=['TWO CAPS.', 'ONE WINTER.']),
}
PAGE = '''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(Anton-Regular.ttf)}@font-face{font-family:Archivo;src:url(Archivo.ttf)}
html,body{margin:0;background:#12284C}text{text-rendering:geometricPrecision}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
<defs><pattern id="paper" patternUnits="userSpaceOnUse" width="512" height="512"><image href="paper.png" width="512" height="512"/></pattern>
<filter id="lift" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#050d1c" flood-opacity=".45"/></filter>
<radialGradient id="glow" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#1d3a66"/><stop offset=".6" stop-color="#12284C" stop-opacity="0"/></radialGradient></defs>
<g transform="rotate(0.02 540 960)"><rect width="1080" height="1920" fill="#12284C"/><g id="bgv"></g><g id="stage"></g><g id="over"></g></g></svg>
<script>window.FX={paper:true,lift:true,depth:true,src:true}</script>
<script src="lib.js"></script><script src="kit.js"></script><script src="VSCENE"></script>
<script>
const CFG = CFGJSON;
const escS = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function frame(t){
  const sp = Math.min(t, CFG.speech - 1/60);
  // far layer: glow + slow ledger lines
  let b = `<rect width="1080" height="1920" fill="url(#glow)" opacity="${.6 + .1*Math.sin(t*.2)}"/>`;
  const dy = (t * 5) % 96; for (let y = -96; y < 2016; y += 96) b += `<rect x="0" y="${y+dy}" width="1080" height="1.5" fill="#F2B632" opacity=".035"/>`;
  document.getElementById('bgv').innerHTML = b;
  document.getElementById('stage').innerHTML = vrender(CFG.loop ? t : sp);
  let o = '';
  const hp = ease(clamp(t / .25));
  o += T(540, 150, 'THE LONG PAYCHECK', {size: 30, fill: C.gold, anchor: 'middle', ls: 8, weight: 700, op: hp});
  o += R(400, 176, 280, 6, {fill: C.gold, op: hp});
  CFG.hook.forEach((h, i) => { o += T(540, 262 + i * 92, escS(h), {font: 'anton', size: 88, fill: i ? C.gold : C.white, anchor: 'middle', op: hp}); });
  const ch = CFG.chunks.find((c, k) => t >= c[0].s - 0.05 && t < (CFG.chunks[k+1]?.[0].s ?? c[c.length-1].e + 0.4) - 0.05);
  if (ch && t < CFG.speech) {
    const fs = Math.min(70, Math.floor(1500 / ch.map(w => w.w).join(' ').length));
    const line = ch.map(w => `<tspan fill="${t >= w.s - 0.02 ? C.gold : C.white}">${escS(w.w)}</tspan>`).join(' ');
    o += `<text x="476" y="1555" font-family="Archivo" font-weight="900" font-size="${fs}" text-anchor="middle" stroke="#0E1E3C" stroke-width="10" paint-order="stroke">${line}</text>`;
  }
  for (const [a, z, txt] of VSOURCES) { if (t >= a && t <= z + .4 && t < CFG.speech) o += T(476, 1625, txt, {size: 22, fill: C.cream, anchor: 'middle', weight: 700, op: .6 * Math.min(clamp((t-a)/.4), clamp((z+.4-t)/.4))}); }
  o += T(476, 1660, 'Educational only. Not financial advice.', {size: 22, fill: C.white, anchor: 'middle', op: .45});
  const endP = CFG.loop ? 0 : clamp((t - CFG.speech) / 0.35);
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

def build_sfx(V, out, dur):
    n = int(dur * sfx.SR); bus = np.zeros(n + sfx.SR)
    lib = {'whoosh': sfx.whoosh, 'pop': sfx.pop, 'paper': sfx.paper, 'tick': sfx.tick}
    for c in V:
        t, kind = c[0], c[1]
        if kind == 'tick-train':
            d = c[2]; k = 0.0; hits = []
            while k < d * .85: hits.append(t + k); k += .045 + .11 * (k / d) ** 1.5
            items = [(h, sfx.tick()) for h in hits]
        else: items = [(t, lib[kind]())]
        for h, s in items:
            i = int(h * sfx.SR); bus[i:i + len(s)] += s[:len(bus) - i]
    bus = np.clip(bus[:n], -1, 1); st = np.stack([bus, np.roll(bus, 12)], 1)
    with wave.open(out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sfx.SR); w.writeframes((st * 32767).astype('<i2').tobytes())

def vcues(scene):
    """evaluate VCUES in node (they may use K and L(...)); lib.js + kit.js + the scene file, with a stub window"""
    HERE = os.path.dirname(os.path.abspath(__file__))
    js = ("globalThis.window = globalThis; " + open(f'{HERE}/lib.js').read() + "\n" + open(f'{HERE}/kit.js').read() + "\n" + open(os.path.join(HERE, scene)).read()
          + "\nconsole.log(JSON.stringify(VCUES));")
    out = subprocess.run(['node', '-e', js], capture_output=True, text=True)
    if out.returncode: raise SystemExit('VCUES eval failed: ' + out.stderr[-800:])
    return json.loads(out.stdout.strip().splitlines()[-1])

async def render_video(name, cfg, scene, out):
    html = PAGE.replace('VSCENE', scene).replace('CFGJSON', json.dumps(cfg))
    page = os.path.join(os.path.dirname(os.path.abspath(__file__)), f'_vshort_{name}.html'); open(page, 'w').write(html)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files', '--font-render-hinting=none', '--enable-font-antialiasing', '--disable-lcd-text'])
        pg = await b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=DPR)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + page); await pg.evaluate('document.fonts.ready'); await pg.evaluate('window.FONTS_READY || 0'); await pg.wait_for_timeout(300)
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-',
                               '-vf', 'scale=1080:1920:flags=lanczos,noise=c0s=4:c0f=t+u,vignette=angle=0.22',
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
        for i in range(int(round(cfg['dur'] * FPS))):
            await pg.evaluate(f'frame({i / FPS})')
            ff.stdin.write(await pg.screenshot(type='jpeg', quality=93))
            if i == 0 and errs: print(name, 'PAGE ERRORS', errs, flush=True)
        ff.stdin.close(); ff.wait(); await b.close()

async def main(name):
    V = VSHORTS[name]; E = shorts.EP[V['ep']]
    shorts.SHORTS['_v'] = dict(ep=V['ep'], cuts=V.get('cuts') or [V['cut']], hook=V['hook']); shorts.TAIL = V.get('tail', TAIL)
    cfg, cuts, E = shorts.build('_v'); cfg['loop'] = bool(V.get('loop'))
    os.makedirs('/home/claude/shorts', exist_ok=True)
    base = f'/home/claude/shorts/LP-{name}-vertical'
    shorts.build_audio(name, cfg, cuts, E, base + '_vo.wav')
    build_sfx(vcues(V['scene']), base + '_sfx.wav', cfg['dur'])
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', base + '_vo.wav', '-i', base + '_sfx.wav', '-filter_complex',
                    '[0][1]amix=inputs=2:normalize=0:duration=first[a]', '-map', '[a]', base + '.wav'], check=True)
    await render_video(name, cfg, V['scene'], base + '_v.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', base + '_v.mp4', '-i', base + '.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-shortest', '-movflags', '+faststart', base + '.mp4'], check=True)
    print(name, 'done', cfg['dur'], flush=True)

if __name__ == '__main__': asyncio.run(main(sys.argv[1]))
