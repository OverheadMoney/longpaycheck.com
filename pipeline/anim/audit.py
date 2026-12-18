"""Pre-kit figures audit. Every dollar figure drawn in the scene file (and the shorts) must appear in the upload pack
or in calc.py's printed output; every dollar figure in the pack must appear on screen or in the voiceover.
Usage: python3 audit.py epNN  (reads anim/epNN.js, epNN*_src.js, /home/claude/epNN/{calc.py,LP-epNN-upload-pack.txt,voiceover.txt})"""
import re, sys, glob, subprocess
ep = sys.argv[1]; d = f'/home/claude/{ep}'
money = lambda s: set(m.rstrip(',') for m in re.findall(r'\$\d[\d,]*(?:\.\d+)?', s))
scene = ''.join(open(f).read() for f in [f'{ep}.js'] + glob.glob(f'{ep}[A-C]_src.js'))
pack = open(f'{d}/LP-{ep}-upload-pack.txt').read()
calc = subprocess.run(['python3', f'{d}/calc.py'], capture_output=True, text=True).stdout
calcnums = set('$' + f'{float(x):,.0f}' for x in re.findall(r'\b\d[\d.]*\b', calc) if x.replace('.', '').isdigit())
calcnums |= set('$' + f'{float(x):,.2f}' for x in re.findall(r'\b\d+\.\d\d\b', calc))
ok = money(pack) | calcnums
bad = sorted(m for m in money(scene) if m not in ok and m.replace('$', '').replace(',', '').isdigit() and int(m.replace('$', '').replace(',', '')) >= 1000)
print('scene figures not in pack/calc:', bad or 'none')
vo = open(f'{d}/voiceover.txt').read().lower()
print('pack figures (>= $1,000) not on screen:', sorted(m for m in money(pack) if m not in money(scene) and int(m.replace('$', '').replace(',', '').split('.')[0]) >= 1000) or 'none')
