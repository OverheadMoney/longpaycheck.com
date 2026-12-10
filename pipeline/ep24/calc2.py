def run(returns, start=500_000, draw0=2000, infl=0.03, freeze_after_crash=0, cash_years=0, crash_thresh=-0.10):
    cash=draw0*12*cash_years; bal=start-cash; draw=draw0; freeze=0; out=[]
    for y,r in enumerate(returns):
        m=(1+r)**(1/12)
        use_cash = cash>0 and r<crash_thresh
        for mo in range(12):
            if use_cash and cash>=draw: cash-=draw
            else: bal-=draw
            if bal<=0: return (y+mo/12,out)
            bal*=m
        out.append(round(bal+cash))
        if r<crash_thresh and freeze_after_crash: freeze=freeze_after_crash
        if freeze>0: freeze-=1
        else: draw*=1+infl
    return (None,out)
base=[0.07]*30
def seq(k,c=-0.25): s=base[:]; s[k-1]=c; return s
s1=seq(1)
# year-1 detail
bal=500000; m=0.75**(1/12)
for mo in range(12): bal-=2000; bal*=m
print("end of crash year 1 balance:", round(bal))
bal=500000; m=1.07**(1/12)
for mo in range(12): bal-=2000; bal*=m
print("end of steady year 1 balance:", round(bal))
for name,kw in [("baseline",{}),("freeze raises 3 yrs after crash",dict(freeze_after_crash=3)),("2 yrs cash bucket",dict(cash_years=2)),("1 yr cash bucket",dict(cash_years=1)),("draw $1,800",dict(draw0=1800))]:
    yrs,out=run(s1,**kw)
    print(f"{name:34s} -> {'lasts 30+ yrs, end $'+format(out[-1],',') if yrs is None else 'empty at age '+str(round(65+yrs,1))}")
# what if crash is -37% (2008) in year 1
for c in (-0.18,-0.37):
    yrs,out=run(seq(1,c)); print(f"crash {c} yr1 -> {'lasts, end $'+format(out[-1],',') if yrs is None else 'empty at '+str(round(65+yrs,1))}")
    g=500000
    for r in seq(1,c): g*=1+r
    print("  no-draw end",round(g))
# shares sold at the bottom: $24,000 of draws in a year when the balance falls to ~$357k
