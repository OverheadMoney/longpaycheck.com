import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
scenes=sys.argv[1]; out=sys.argv[2]; ts=[float(x) for x in sys.argv[3].split(',')]
HERE=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
import os; COLS=int(os.environ.get('COLS','4')); SW=int(os.environ.get('SW','480')); SH=SW*9//16
html=open(HERE+'/'+os.environ.get('IDX','index.html')).read().replace('SCENES_FILE',scenes)
open(HERE+'/_page.html','w').write(html)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1920,'height':1080})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file://'+HERE+'/_page.html'); await pg.evaluate("document.fonts.ready"); await pg.evaluate('window.FONTS_READY || 0')
        ims=[]
        for t in ts:
            try: await pg.evaluate(f"render({t})")
            except Exception as e: errs.append(f'{t}: {e}')
            await pg.screenshot(path='/tmp/_s.png'); ims.append(Image.open('/tmp/_s.png').resize((SW,SH)))
        cols=COLS; rows=(len(ims)+cols-1)//cols; c=Image.new('RGB',(cols*SW,rows*SH))
        from PIL import ImageDraw
        for k,(im,t) in enumerate(zip(ims,ts)):
            c.paste(im,((k%cols)*SW,(k//cols)*SH)); ImageDraw.Draw(c).text(((k%cols)*SW+6,(k//cols)*SH+4),str(t),fill=(255,255,0))
        c.save(out,quality=85); print('errors',errs[:5]); await b.close()
asyncio.run(main())
