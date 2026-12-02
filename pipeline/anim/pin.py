"""Long Paycheck Pinterest pin (1000x1500): hero photo top, big figure, red tag, gold rule, one-line pitch, brand footer.
Usage: python3 pin.py HERO_NAME 'LINE1' 'TAG' 'BODY TEXT' OUT.png [hero_dx]"""
import sys, asyncio, html, os
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
hero, l1, l2, body, out = sys.argv[1:6]
dx = float(sys.argv[6]) if len(sys.argv) > 6 else -760
NAVY, GOLD, RED, INK, WHITE = '#12284C', '#F2B632', '#C62B22', '#0E1726', '#FFFFFF'
E = html.escape
PAGE = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Anton;src:url(file://{HERE}/Anton-Regular.ttf)}}
@font-face{{font-family:Archivo;src:url(file://{HERE}/Archivo.ttf)}}
body{{margin:0}}text{{text-rendering:geometricPrecision}}
.b{{font-family:Archivo;font-weight:600;font-size:36px;color:#fff;line-height:1.38;position:absolute;left:80px;top:1150px;width:840px}}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" style="position:absolute;left:0;top:0">
<defs><filter id="sh" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#000" flood-opacity="0.55"/></filter>
<filter id="glow"><feDropShadow dx="0" dy="0" stdDeviation="22" flood-color="{GOLD}" flood-opacity="0.35"/><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity="0.6"/></filter>
<linearGradient id="fade" x1="0" x2="0" y1="0" y2="1"><stop offset="0.35" stop-color="{NAVY}" stop-opacity="0"/><stop offset="1" stop-color="{NAVY}" stop-opacity="1"/></linearGradient></defs>
<rect width="1000" height="1500" fill="{NAVY}"/>
<image href="file:///home/claude/thumbs/hero/{hero}.png" x="{dx}" y="0" width="1760" height="990" preserveAspectRatio="xMidYMid slice"/>
<rect width="1000" height="1000" fill="url(#fade)"/>
<rect y="990" width="1000" height="510" fill="{NAVY}"/>
<text x="80" y="760" font-family="Anton" font-size="200" fill="{GOLD}" letter-spacing="-4" filter="url(#glow)" id="l1">{E(l1)}</text>
<g id="tag"><rect x="80" y="800" width="10" height="112" fill="{RED}" rx="4" filter="url(#sh)"/><text x="104" y="888" font-family="Anton" font-size="90" fill="{WHITE}" id="l2">{E(l2)}</text></g>
<rect x="80" y="1060" width="300" height="12" fill="{GOLD}" rx="3"/><rect x="80" y="1039" width="12" height="54" fill="{GOLD}"/><rect x="368" y="1039" width="12" height="54" fill="{GOLD}"/>
<text x="80" y="1410" font-family="Anton" font-size="44" fill="{GOLD}" letter-spacing="6">THE LONG PAYCHECK</text>
<text x="80" y="1456" font-family="Archivo" font-weight="700" font-size="26" fill="{WHITE}" opacity=".7">longpaycheck.com · @longpaycheck · educational only, not financial advice</text>
</svg><div class="b">{E(body)}</div>
<script>
const l1=document.getElementById('l1'); let fs=200; while(l1.getBBox().width>840&&fs>90){{fs-=6;l1.setAttribute('font-size',fs);}}
const l2=document.getElementById('l2'); let f2=90; while(l2.getBBox().width>820&&f2>44){{f2-=4;l2.setAttribute('font-size',f2);}}
</script></body></html>'''
async def main():
    p = f'{HERE}/_pin.html'; open(p, 'w').write(PAGE)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--allow-file-access-from-files', '--font-render-hinting=none'])
        pg = await b.new_page(viewport={'width': 1000, 'height': 1500}); await pg.goto('file://' + p); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=out); await b.close(); print('pin ->', out)
asyncio.run(main())
