# Sequence of returns: same returns, different order.
# $500,000 at 65, $2,000/mo ($24,000/yr) rising 3%/yr, annual compounding, withdrawals monthly ~ treat as start-of-year annual for clarity? Use monthly.
def run(returns, start=500_000, draw0=2000, infl=0.03, monthly=True, label=""):
    bal=start; draw=draw0; age=65; out=[]
    for y,r in enumerate(returns):
        m=(1+r)**(1/12)
        for mo in range(12):
            bal-=draw
            if bal<=0:
                return (y+mo/12, out)
            bal*=m
        out.append(round(bal))
        draw*=1+infl
    return (None,out)

base=[0.07]*30
import itertools
def seq(crash_year, crash=-0.25):
    s=base[:]; s[crash_year-1]=crash; return s
for name,s in [("no crash",base),("crash yr1",seq(1)),("crash yr10",seq(10)),("crash yr20",seq(20)),("crash yr30",seq(30))]:
    yrs,out=run(s)
    # no-withdrawal growth
    g=500_000
    for r in s: g*=1+r
    avg=sum(s)/len(s)
    print(f"{name:12s} avg {avg*100:.2f}%  no-draw end ${g:,.0f}  with draws: runs out after {yrs if yrs is None else round(yrs,1)} yrs (age {None if yrs is None else round(65+yrs,1)}); bal y5 {out[4]:,} y10 {out[9] if len(out)>9 else 'gone'}  end {out[-1] if yrs is None else 'gone':,}" if yrs is None else f"{name:12s} avg {avg*100:.2f}%  no-draw end ${g:,.0f}  with draws: runs out after {round(yrs,1)} yrs (age {round(65+yrs,1)}); bal y5 {out[4]:,}")
