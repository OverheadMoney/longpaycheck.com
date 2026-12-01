"""Smooth renderer: no font hinting + subpixel glyph positioning, geometricPrecision text,
2x supersampling (lanczos downscale), optional temporal subframes (motion blur) via SUB env.
Usage: python3 render2.py scenes.js t0 t1 out.mp4 [--dpr 2] [--sub 1] [--legacy]"""
import sys, subprocess, asyncio, argparse, os
HERE = os.path.dirname(os.path.abspath(__file__))
from playwright.async_api import async_playwright
ap = argparse.ArgumentParser(); ap.add_argument('scenes'); ap.add_argument('t0', type=float); ap.add_argument('t1', type=float); ap.add_argument('out')
ap.add_argument('--dpr', type=float, default=2); ap.add_argument('--sub', type=int, default=1); ap.add_argument('--legacy', action='store_true'); ap.add_argument('--crf', default='16'); ap.add_argument('--res', default='1080'); ap.add_argument('--grain', type=float, default=0)
a = ap.parse_args()
FPS = int(__import__("os").environ.get("FPS", "30"))
html = open(os.path.join(HERE, os.environ.get('IDX', 'index.html'))).read().replace('SCENES_FILE', os.path.basename(a.scenes))
if not a.legacy:
    html = html.replace('svg{display:block}', 'svg{display:block}text{text-rendering:geometricPrecision}*{shape-rendering:geometricPrecision}')
PG = os.path.join(HERE, '_page2_' + os.path.basename(a.scenes).replace('.js', '') + f'_{int(a.t0)}.html'); open(PG, 'w').write(html)
async def main():
    args = ['--allow-file-access-from-files']
    if not a.legacy: args += ['--font-render-hinting=none', '--enable-font-antialiasing', '--disable-lcd-text']
    dpr = 1 if a.legacy else a.dpr
    async with async_playwright() as p:
        b = await p.chromium.launch(args=args)
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=dpr)
        await pg.goto('file://' + PG); await pg.evaluate('document.fonts.ready'); await pg.evaluate('window.FONTS_READY || 0'); await pg.wait_for_timeout(200)
        vf = []
        OW, OH = (3840, 2160) if a.res == '2160' else (1920, 1080)
        if not (dpr == 2 and a.res == '2160') and dpr != 1: vf.append(f'scale={OW}:{OH}:flags=lanczos')
        if a.grain: vf.append(f'noise=c0s={a.grain:g}:c0f=t+u,vignette=angle=0.22')
        if a.sub > 1: vf.append(f'tmix=frames={a.sub}'); vf.append(f'select=not(mod(n\\,{a.sub}))'); vf.append(f'setpts=N/{FPS}/TB')
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS * a.sub), '-i', '-',
                               *(['-vf', ','.join(vf)] if vf else []), '-r', str(FPS),
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', a.crf, '-pix_fmt', 'yuv420p', a.out], stdin=subprocess.PIPE)
        n = int(round((a.t1 - a.t0) * FPS)) * a.sub
        for i in range(n):
            await pg.evaluate(f'render({a.t0 + i / (FPS * a.sub)})')
            ff.stdin.write(await pg.screenshot(type='jpeg', quality=95))
            if i % 600 == 0: print(i, n, flush=True)
        ff.stdin.close(); ff.wait(); await b.close()
    print('RENDER_DONE', flush=True)
asyncio.run(main())
