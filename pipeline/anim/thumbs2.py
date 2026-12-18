"""Long Paycheck thumbnails v2 (Oct 4 2026): photoreal hero object + huge figure. No character.
Usage: python3 thumbs2.py OUTDIR [name ...]
A = navy cinematic (full-bleed hero photo, figure in gold, red-block tension tag)
B = gold split (Payday Gold slab with angled edge over the hero photo)
C = red data (Signal Red ground, white figure, one honest data visual)
Hero photos: /home/claude/thumbs/hero/epNN.png (1280x720, object in right half, navy studio ground, no text)."""
import sys, os, asyncio
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else 'thumbs'
os.makedirs(OUT, exist_ok=True)
NAVY, GOLD, CREAM, RED, BLOCK, INK, WHITE = '#12284C', '#F2B632', '#FBF6EA', '#D7352B', '#C62B22', '#0E1726', '#FFFFFF'
HERO = 'file:///home/claude/thumbs/hero/{}.png'

def T(x, y, s, size, fill, anchor='start', ls=0, fit=0, extra=''):
    f = f' data-fit="{fit}"' if fit else ''
    return f'<text x="{x}" y="{y}" font-family="Anton" font-size="{size}" fill="{fill}" text-anchor="{anchor}" letter-spacing="{ls}"{f} {extra}>{s}</text>'
def R(x, y, w, h, fill, rx=0, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" rx="{rx}" {extra}/>'
def rule(x, y, w, fill, th=12):
    return R(x, y - th / 2, w, th, fill, 3) + R(x, y - th * 1.75, th, th * 3.5, fill) + R(x + w - th, y - th * 1.75, th, th * 3.5, fill)
def tag(x, y, s, size, bg=BLOCK, fg=WHITE, pad=24):
    # width measured in the browser (data-tag), placeholder width here
    return (f'<g data-tag="{pad}"><rect x="{x}" y="{y - size * 0.98}" width="10" height="{size * 1.24}" fill="{bg}" rx="4" filter="url(#sh)"/>'
            + T(x + pad, y, s, size, fg) + '</g>')
def hero(name, dx=0, scale=1.0):
    w, h = 1280 * scale, 720 * scale
    return f'<image href="{HERO.format(name)}" x="{1280 - w + dx}" y="{(720 - h) / 2}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice"/>'

DEFS = f'''<defs>
<filter id="sh" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#000" flood-opacity="0.55"/></filter>
<filter id="glow" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="0" stdDeviation="22" flood-color="{GOLD}" flood-opacity="0.35"/><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity="0.6"/></filter>
<linearGradient id="fadeL" x1="0" x2="1"><stop offset="0" stop-color="#081733" stop-opacity="0.96"/><stop offset="0.42" stop-color="#0A1C3C" stop-opacity="0.82"/><stop offset="0.62" stop-color="#0A1C3C" stop-opacity="0"/></linearGradient>
<radialGradient id="vig" cx="0.6" cy="0.5" r="0.85"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
</defs>'''

def A(photo, l1, l2, dx=0, scale=1.0, size1=230):
    s = R(0, 0, 1280, 720, NAVY) + hero(photo, dx, scale)
    s += R(0, 0, 1280, 720, 'url(#fadeL)') + R(0, 0, 1280, 720, 'url(#vig)')
    s += T(60, 330, l1, size1, GOLD, ls=-3, fit=640, extra='filter="url(#glow)"')
    s += tag(64, 480, l2, 104)
    s += rule(66, 610, 300, GOLD)
    return s

def B(photo, l1, l2, dx=0, scale=1.0, size1=230):
    s = R(0, 0, 1280, 720, NAVY) + hero(photo, dx, scale) + R(0, 0, 1280, 720, 'url(#vig)')
    s += f'<polygon points="0,0 760,0 640,720 0,720" fill="{GOLD}" filter="url(#sh)"/>'
    s += f'<polygon points="752,0 772,0 652,720 632,720" fill="{INK}" opacity="0.9"/>'
    s += T(50, 320, l1, size1, INK, ls=-3, fit=600)
    s += tag(56, 470, l2, 96)
    s += rule(58, 600, 280, INK)
    return s

# ---- C: red data, no character (Ep1-3 carried over from thumbs.py, polished; Ep4 new) ----
def C_ep1():
    s = R(0, 0, 1280, 720, RED)
    s += T(50, 250, '$500K', 260, WHITE, ls=-3, extra='filter="url(#sh)"')
    s += T(1230, 175, '÷ 30', 130, GOLD, anchor='end') + T(1230, 250, 'YEARS', 72, GOLD, anchor='end')
    X = lambda a: 90 + (a - 62) * 34
    Y = lambda v: 640 - v * 0.00062
    pts, bal = [], 500000
    for a in range(62, 96):
        pts.append(f'{X(a):.0f},{Y(max(bal, 0)):.0f}')
        bal = bal * 1.03 - 30000 * (1.03 ** (a - 62))
        if bal < 0:
            pts.append(f'{X(a + 1):.0f},{Y(0):.0f}'); zero = a + 1; break
    s += R(80, 638, 1140, 8, CREAM, 3)
    s += f'<polyline points="{" ".join(pts)}" fill="none" stroke="{GOLD}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" filter="url(#sh)"/>'
    s += f'<circle cx="{X(zero):.0f}" cy="{Y(0):.0f}" r="30" fill="{INK}" stroke="{GOLD}" stroke-width="8"/>'
    s += T(X(zero) + 70, Y(0) - 40, 'AGE ?', 110, WHITE)
    s += T(80, 700, '62', 40, CREAM) + T(1220, 700, '95', 40, CREAM, anchor='end')
    return s

def C_ep2():
    s = R(0, 0, 1280, 720, RED)
    s += R(60, 70, 820, 170, GOLD, 8, 'filter="url(#sh)"') + T(850, 205, '$450K', 150, INK, anchor='end')
    s += R(60, 280, 1160, 170, NAVY, 8, 'filter="url(#sh)"') + T(1190, 415, '$40K/YR', 150, WHITE, anchor='end')
    s += T(1060, 215, '?', 170, WHITE, anchor='middle')
    s += T(60, 640, 'ONE SIGNATURE.', 160, WHITE, ls=-1)
    return s

def C_ep3():
    s = R(0, 0, 1280, 720, RED)
    s += T(50, 230, '$0 A MONTH.', 210, WHITE, ls=-3, extra='filter="url(#sh)"')
    X = lambda a: 120 + (a - 65) * 52
    s += R(100, 600, 1080, 8, CREAM, 3)
    for a in (65, 70, 75, 80, 85):
        s += T(X(a), 660, str(a), 40, CREAM, anchor='middle')
    s += R(X(65) - 60, 330, 120, 250, '#0B1B36', 4, 'filter="url(#sh)"') + R(X(65) - 57, 333, 34, 244, GOLD, 2)
    s += T(X(65) + 90, 420, 'OPEN', 56, GOLD)
    s += R(X(80) - 60, 330, 120, 250, INK, 4, 'filter="url(#sh)"') + R(X(80) - 57, 333, 114, 244, CREAM, 2) + f'<circle cx="{X(80) + 40}" cy="455" r="8" fill="{INK}"/>'
    s += T(X(80) + 90, 420, 'AGE 80?', 72, WHITE)
    return s

def C_ep4():
    # Decade race: COLAs +35.5% vs Part B +66.6% (2016-2026). Bars to scale.
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 210, '10 YEARS.', 190, WHITE, ls=-2, extra='filter="url(#sh)"')
    full = 1100
    w1, w2 = full * 35.5 / 66.6, full
    s += R(60, 290, w1, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 395, 'RAISE', 82, INK) + T(60 + w1 - 24, 395, '+35%', 82, INK, anchor='end')
    s += R(60, 480, w2, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 585, 'MEDICARE', 82, WHITE) + T(60 + w2 - 24, 585, '+67%', 82, GOLD, anchor='end')
    return s

def C_ep17():
    # two tax bills to scale: the couple $802 vs the survivor $3,558 (2027, federal)
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 200, 'ONE CHECK STOPS.', 170, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2 = full * 802 / 3558, full
    s += R(60, 280, w1, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 385, 'TAX', 82, INK) + T(60 + w1 + 30, 385, '$802', 82, WHITE)
    s += R(60, 470, w2, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 575, 'TAX · ALONE', 82, WHITE) + T(60 + w2 - 24, 575, '$3,558', 82, GOLD, anchor='end')
    s += T(60, 690, 'SAME HOUSE. SAME BILLS.', 60, CREAM)
    return s

def C_ep18():
    # three bars: what the index made, what the contract paid, what it costs to leave (year two, $200,000 example)
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'NEVER LOSES MONEY.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2, w3 = full, full * 14000 / 24000, full * 17120 / 24000
    s += R(60, 240, w1, 120, NAVY, 8, 'filter="url(#sh)"') + T(90, 325, 'INDEX MADE', 64, WHITE) + T(60 + w1 - 24, 325, '$24,000', 64, GOLD, anchor='end')
    s += R(60, 390, w2, 120, GOLD, 8, 'filter="url(#sh)"') + T(90, 475, 'YOU GOT', 64, INK) + T(60 + w2 + 30, 475, '$14,000', 64, WHITE)
    s += R(60, 540, w3, 120, INK, 8, 'filter="url(#sh)"') + T(90, 625, 'TO LEAVE', 64, WHITE) + T(60 + w3 + 30, 625, '$17,120', 64, WHITE)
    s += T(60, 700, 'ONE CONTRACT. $200,000. YEAR TWO.', 40, CREAM)
    return s

def C_ep19():
    # the 0% bracket that isn't $0: first $20,000 of gain costs $1,035; the next $65,000 costs $675
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, '0% ISN’T $0.', 170, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2 = 420, full
    s += R(60, 250, w1, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 355, 'FIRST $20K', 70, INK) + T(60 + w1 + 30, 355, 'COSTS $1,035', 70, WHITE)
    s += R(60, 440, w2, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 545, 'NEXT $65K', 70, WHITE) + T(60 + w2 - 24, 545, 'COSTS $675', 70, GOLD, anchor='end')
    s += T(60, 690, 'THE 0% CAPITAL-GAINS BRACKET · 2027', 44, CREAM)
    return s

def C_ep20():
    # the reverse mortgage: year-one check vs year-20 balance on a $500,000 house
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'THE $535,000 PAGE.', 160, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2 = 420, full
    s += R(60, 250, w1, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 355, 'YEAR 1', 70, INK) + T(60 + w1 + 30, 355, 'YOU GET $101,000', 70, WHITE)
    s += R(60, 440, w2, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 545, 'YEAR 20', 70, WHITE) + T(60 + w2 - 24, 545, 'YOU OWE $535,000', 70, GOLD, anchor='end')
    s += T(60, 690, 'REVERSE MORTGAGE · $500,000 HOUSE · READ LINE BY LINE', 44, CREAM)
    return s

def C_ep21():
    # pension vs lump sum: the monthly check for life vs the cash that runs out at 85
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'PENSION OR LUMP SUM?', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2 = full, 760
    s += R(60, 250, w1, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 355, 'PENSION', 70, WHITE) + T(60 + w1 - 24, 355, '$2,400/MO · FOR LIFE', 70, GOLD, anchor='end')
    s += R(60, 440, w2, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 545, 'LUMP SUM', 70, INK) + T(60 + w2 + 30, 545, 'GONE AT 85', 70, WHITE)
    s += T(60, 690, '$400,000 · DRAWING $2,400 A MONTH AT 4%', 44, CREAM)
    return s

def C_ep22():
    # the inherited IRA: what the kids see on the statement vs what the IRS takes in year ten
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'YOUR KIDS INHERIT IT.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2 = full, 820
    s += R(60, 250, w1, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 355, 'THE STATEMENT', 70, WHITE) + T(60 + w1 - 24, 355, '$500,000', 70, GOLD, anchor='end')
    s += R(60, 440, w2, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 545, 'YEAR 10 TAX', 70, INK) + T(60 + w2 + 30, 545, '$160,358', 70, WHITE)
    s += T(60, 690, 'THE 10-YEAR RULE · READ LINE BY LINE', 44, CREAM)
    return s

def C_ep23():
    # the Christmas gift: cash vs IRA price for the same $40,000
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'ONE GIFT. THREE PRICES.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    full = 1100; w1, w2 = 760, full
    s += R(60, 250, w1, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 355, 'FROM CASH', 70, INK) + T(60 + w1 + 30, 355, '$40,000', 70, WHITE)
    s += R(60, 440, w2, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 545, 'FROM AN IRA', 70, WHITE) + T(60 + w2 - 24, 545, '$51,282', 70, GOLD, anchor='end')
    s += T(60, 690, '$40,000 TO THE KIDS · RUN THE NUMBER FIRST', 44, CREAM)
    return s

def C_ep24():
    # same deck, three orders: 87 / 93 / never
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'SAME RETURNS. THREE ENDINGS.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    w1, w2 = 560, 1100
    s += R(60, 250, w1, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 355, 'BAD YEAR FIRST', 70, WHITE) + T(60 + w1 + 30, 355, 'GONE AT 87', 70, WHITE)
    s += R(60, 440, w2, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 545, 'BAD YEAR TWENTIETH', 70, INK) + T(60 + w2 - 24, 545, 'NEVER', 70, INK, anchor='end')
    s += T(60, 690, '$500,000 AT 65 · THE ORDER DECIDES', 44, CREAM)
    return s

def C_ep25():
    # the raise vs the surcharge: deposit down $50
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'THE RAISE. THE SURCHARGE.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    w1, w2 = 640, 1100
    s += R(60, 250, w1, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 355, 'COLA RAISE', 70, WHITE) + T(60 + w1 + 30, 355, '+$117', 70, WHITE)
    s += R(60, 440, w2, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 545, 'IRMAA, $1 OVER THE LINE', 70, INK) + T(60 + w2 - 24, 545, '−$167', 70, INK, anchor='end')
    s += T(60, 690, 'JANUARY 2027 · DEPOSIT DOWN $50', 44, CREAM)
    return s

def C_ep26():
    # the LTC policy: what it pays vs what the room costs, and the wait
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'THE WAIT. THE CAP. THE PREMIUM.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    w1, w2 = 700, 1100
    s += R(60, 250, w1, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 355, '90-DAY WAIT', 70, WHITE) + T(60 + w1 + 30, 355, '$31,950', 70, WHITE)
    s += R(60, 440, w2, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 545, 'THE GAP, EVERY YEAR', 70, INK) + T(60 + w2 - 24, 545, '$56,575', 70, INK, anchor='end')
    s += T(60, 690, 'LONG-TERM-CARE INSURANCE · READ LINE BY LINE', 44, CREAM)
    return s

def C_ep27():
    # the 4% rule run: calm vs bad first year
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'SAME 4%. TWO ENDINGS.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    w1, w2 = 1100, 760
    s += R(60, 250, w1, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 355, 'CALM FIRST YEAR', 70, WHITE) + T(60 + w1 - 24, 355, 'LASTS TO 106', 70, GOLD, anchor='end')
    s += R(60, 440, w2, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 545, 'BAD FIRST YEAR', 70, INK) + T(60 + w2 + 30, 545, 'GONE AT 93', 70, WHITE)
    s += T(60, 690, '$750,000 AT 67 · THE 2027 NUMBERS', 44, CREAM)
    return s

def C_ep28():
    # the same IRA, two tax bills
    s = R(0, 0, 1280, 720, RED)
    s += T(60, 180, 'SAME IRA. TWO BILLS.', 150, WHITE, ls=-2, fit=1160, extra='filter="url(#sh)"')
    w1, w2 = 760, 1100
    s += R(60, 250, w1, 150, GOLD, 8, 'filter="url(#sh)"') + T(90, 355, 'PAY NOW', 70, INK) + T(60 + w1 + 30, 355, '$97,506', 70, WHITE)
    s += R(60, 440, w2, 150, NAVY, 8, 'filter="url(#sh)"') + T(90, 545, 'PAY LATER', 70, WHITE) + T(60 + w2 - 24, 545, '$183,150', 70, GOLD, anchor='end')
    s += T(60, 690, 'ROTH CONVERSIONS · THE 2027 NUMBERS', 44, CREAM)
    return s

THUMBS = {
    'ep28-A-navy':   lambda: A('ep28', '$1,000,000 IRA.', '$183,150 TAX.', dx=120, size1=180),
    'ep28-B-yellow': lambda: B('ep28', 'ROTH CONVERSION.', 'THE 12% ROOM.', dx=180, size1=180),
    'ep28-C-red':    C_ep28,
    'ep27-A-navy':   lambda: A('ep27', '4% OF $750,000.', 'GONE AT 93.', dx=120, size1=190),
    'ep27-B-yellow': lambda: B('ep27', 'THE 4% RULE.', 'NOW IT\'S 4.1%.', dx=180, size1=200),
    'ep27-C-red':    C_ep27,
    'ep26-A-navy':   lambda: A('ep26', 'POLICY PAYS $200.', 'ROOM COSTS $355.', dx=120, size1=170),
    'ep26-B-yellow': lambda: B('ep26', 'FIRST 90 DAYS.', 'POLICY PAYS $0.', dx=180, size1=190),
    'ep26-C-red':    C_ep26,
    'ep25-A-navy':   lambda: A('ep25', '3.6% RAISE.', '$6.50 TAKEN BACK.', dx=120, size1=190),
    'ep25-B-yellow': lambda: B('ep25', '$75 RAISE.', 'SEE THE DEPOSIT.', dx=180, size1=200),
    'ep25-C-red':    C_ep25,
    'ep24-A-navy':   lambda: A('ep24', 'ONE BAD YEAR.', 'GONE AT 87.', dx=120, size1=190),
    'ep24-B-yellow': lambda: B('ep24', '$500,000 AT 65.', '87, OR NEVER.', dx=180, size1=190),
    'ep24-C-red':    C_ep24,
    'ep23-A-navy':   lambda: A('ep23', '$40,000 TO THE KIDS.', 'RUNS OUT AT 88.', dx=120, size1=170),
    'ep23-B-yellow': lambda: B('ep23', 'GIFT TAX?', 'THE BILL IS $0.', dx=180, size1=230),
    'ep23-C-red':    C_ep23,
    'ep22-A-navy':   lambda: A('ep22', '$500,000 IRA.', '$160,000 TO THE IRS.', dx=120, size1=180),
    'ep22-B-yellow': lambda: B('ep22', '10 YEARS.', 'MISS ONE: 25%.', dx=180, size1=220),
    'ep22-C-red':    C_ep22,
    'ep21-A-navy':   lambda: A('ep21', '$2,400 A MONTH.', 'OR $400,000?', dx=120, size1=190),
    'ep21-B-yellow': lambda: B('ep21', '$400,000.', 'EMPTY AT 85.', dx=180, size1=220),
    'ep21-C-red':    C_ep21,
    'ep20-A-navy':   lambda: A('ep20', '$500K HOUSE.', '$101K CHECK.', dx=120, size1=200),
    'ep20-B-yellow': lambda: B('ep20', '$101K OUT.', '$535K OWED.', dx=180, size1=210),
    'ep20-C-red':    C_ep20,
    'ep18-A-navy':   lambda: A('ep18', '$17,120', 'TO LEAVE IN YEAR 2.', dx=120, size1=260),
    'ep18-B-yellow': lambda: B('ep18', 'NEVER LOSES', 'MONEY. $17,120 TO LEAVE.', dx=180, size1=200),
    'ep18-C-red':    C_ep18,
    'ep19-A-navy':   lambda: A('ep19', '0% ISN’T $0.', 'SELL $85,000 OF GAINS.', dx=120, size1=200),
    'ep19-B-yellow': lambda: B('ep19', '0% ISN’T $0.', 'THE $1,035 SURPRISE.', dx=180, size1=210),
    'ep19-C-red':    C_ep19,
    'ep17-A-navy':   lambda: A('ep17', 'ONE CHECK STOPS.', 'TAX BILL × 4.', dx=140, size1=180),
    'ep17-B-yellow': lambda: B('ep17', 'ONE CHECK', 'STOPS. TAX × 4.', dx=200, size1=210),
    'ep17-C-red':    C_ep17,
    'ep01-A-navy':   lambda: A('ep01', '$500K.', 'AT 62.', dx=60),
    'ep01-B-yellow': lambda: B('ep01', '$500K', 'AT 62.', dx=90),
    'ep01-C-red':    C_ep1,
    'ep02-A-navy':   lambda: A('ep02', '$450K.', 'FOR LIFE?', dx=40),
    'ep02-B-yellow': lambda: B('ep02', '$450K', 'FOR LIFE?', dx=60),
    'ep02-C-red':    C_ep2,
    'ep03-A-navy':   lambda: A('ep03', '$0 PREMIUM.', 'ONE BAD YEAR.', dx=200, size1=190),
    'ep03-B-yellow': lambda: B('ep03', '$0 PLAN.', 'ONE BAD YEAR?', dx=120, size1=200),
    'ep03-C-red':    C_ep3,
    'ep04-A-navy':   lambda: A('ep04', '+$72', 'WHAT’S LEFT?', dx=110, size1=300),
    'ep04-B-yellow': lambda: B('ep04', '+$72', 'WHAT’S LEFT?', dx=0, size1=300),
    'ep04-C-red':    C_ep4,
}

HTML = '''<!doctype html><html><head><style>
@font-face{font-family:Anton;src:url(file:///home/claude/anim/Anton-Regular.ttf)}
body{margin:0}text{text-rendering:geometricPrecision}</style></head><body><svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720">DEFS BODY</svg>
<script>
window.fitAll = () => {
  document.querySelectorAll('text[data-fit]').forEach(t => {
    const max = +t.dataset.fit; let fs = +t.getAttribute('font-size');
    while (t.getBBox().width > max && fs > 60) { fs -= 4; t.setAttribute('font-size', fs); }
  });
  document.querySelectorAll('g[data-tag]').forEach(g => {
    const pad = +g.dataset.tag, t = g.querySelector('text'), r = g.querySelector('rect');
    r.setAttribute('width', t.getBBox().width + pad * 2);
  });
};
</script></body></html>'''

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files', '--font-render-hinting=none'])
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        for name, fn in [(k, v) for k, v in THUMBS.items() if len(sys.argv) < 3 or k in sys.argv[2:]]:
            path = '/home/claude/anim/_thumb2.html'
            open(path, 'w').write(HTML.replace('DEFS', DEFS).replace('BODY', fn()))
            await pg.goto('file://' + path); await pg.evaluate('document.fonts.ready')
            await pg.evaluate('fitAll()'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'{OUT}/{name}.png')
        await b.close()
asyncio.run(main())
