# Ep27: the 4% rule on 2027 numbers. $750,000 at 67, 40/60 balanced.
P=750000
for r in (0.04,0.041,0.033): print("rate",r,"year1",P*r, "month",P*r/12)
# Year-1 draw $30,000 (4%); with 2027 avg couple SS $3,355/mo = $40,260/yr -> total income
print("SS couple yr",3355*12, "total",30000+3355*12)
# Morningstar inflation 2.43% -> year 2 draw
print("yr2 draw",30000*1.0243, "yr10",30000*1.0243**9, "yr30",30000*1.0243**29)
# Runway sim: constant real draw, portfolio return r, inflation i; age money ends
def run(P,rate,ret,inf,bad=None,yrs=40):
    bal=P; draw=P*rate; y=0
    while bal>0 and y<yrs:
        g = bad if (bad is not None and y==0) else ret
        bal = (bal-draw)*(1+g); y+=1; draw*=1+inf
    return y, bal
for lab,ret in (("5%",0.05),("6%",0.06),("4%",0.04)):
    for rate in (0.04,0.041,0.05):
        y,b=run(P,rate,ret,0.0243); print(lab,rate,"years",y,"left",round(b))
# bad first year -20%
for rate in (0.04,0.05):
    y,b=run(P,rate,0.05,0.0243,bad=-0.20); print("bad1st -20%",rate,"years",y,"left",round(b))
# Skip the raise for 2 yrs after a loss
def run2(P,rate,ret,inf,bad,skip):
    bal=P; draw=P*rate; y=0
    while bal>0 and y<40:
        g = bad if y==0 else ret
        bal=(bal-draw)*(1+g); y+=1
        if y>skip: draw*=1+inf
    return y, round(bal)
print("bad1st, skip raise 2y, 4%",run2(P,0.04,0.05,0.0243,-0.20,2))
print("bad1st, skip raise 2y, 5%",run2(P,0.05,0.05,0.0243,-0.20,2))
# $30,000 at 2.43% for 30 years: total withdrawn
print("total withdrawn 30y", sum(30000*1.0243**k for k in range(30)))
