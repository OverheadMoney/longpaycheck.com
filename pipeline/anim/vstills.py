"""Contact sheet of a vertical short: python3 vstills.py NAME t1,t2,... OUT.jpg (uses vshort's page + cfg, no audio)."""
import sys, json, asyncio, os
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import vshort, shorts
name, ts, out = sys.argv[1], [float(x) for x in sys.argv[2].split(',')], sys.argv[3]
V = vshort.VSHORTS[name]; shorts.SHORTS['_v'] = dict(ep=V['ep'], cuts=V.get('cuts') or [V['cut']], hook=V['hook']); shorts.TAIL = V.get('tail', 2.5)
cfg, cuts, E = shorts.build('_v'); cfg['loop'] = bool(V.get('loop'))
html = vshort.PAGE.replace('VSCENE', V['scene']).replace('CFGJSON', json.dumps(cfg)); page = f'{HERE}/_vstill_{name}.html'; open(page, 'w').write(html)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files']); pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + page); await pg.evaluate('document.fonts.ready'); await pg.evaluate('window.FONTS_READY || 0'); ims = []
        for t in ts:
            try: await pg.evaluate(f'frame({t})')
            except Exception as e: errs.append(f'{t}: {e}')
            await pg.screenshot(path=f'{HERE}/_vs.png'); ims.append(Image.open(f'{HERE}/_vs.png').resize((360, 640)))
        cols = min(6, len(ims)); rows = (len(ims) + cols - 1) // cols; c = Image.new('RGB', (cols * 360, rows * 640))
        for k, (im, t) in enumerate(zip(ims, ts)):
            c.paste(im, ((k % cols) * 360, (k // cols) * 640)); ImageDraw.Draw(c).text(((k % cols) * 360 + 6, (k // cols) * 640 + 4), str(t), fill=(255, 255, 0))
        c.save(out, quality=85); print('dur', round(cfg['dur'], 2), 'speech', round(cfg['speech'], 2), 'errors', errs[:5]); await b.close()
asyncio.run(main())
