# Ep25: the first 2027 check, and what the raise does to the runway
avg26, avg27 = 2095, 2170
cpl26, cpl27 = 3238, 3355
pb26, pb27 = 202.90, 209.40
print("worker raise", avg27-avg26, "net26", avg26-pb26, "net27", avg27-pb27, "net raise", round((avg27-pb27)-(avg26-pb26),2))
print("couple raise", cpl27-cpl26, "two Part B 26", 2*pb26, "27", 2*pb27, "net26", cpl26-2*pb26, "net27", cpl27-2*pb27, "net raise", round((cpl27-2*pb27)-(cpl26-2*pb26),2))
print("Part B share of worker raise", round(6.50/75*100,1), "%; of couple raise", round(13/117*100,1), "%")
low26 = 1500; low27 = round(low26*1.036)
print("low benefit", low26, "->", low27, "raise", low27-low26, "net", low26-pb26, "->", low27-pb27, round((low27-pb27)-(low26-pb26),2))
print("IRMAA tier1 couple surcharge/mo", 2*83.70, "vs couple raise", cpl27-cpl26)
print("hold-harmless breakpoint: benefit where 3.6% = $6.50 ->", round(6.5/0.036,2))

# Runway: couple 67, $400,000 at 5%, spending $6,000/mo rising 3%/yr; SS $3,355 rising by COLA; Part B x2 rising 5%/yr off the top
def run(cola, pb_growth=0.05, spend0=6000, ss0=3355, pb0=2*209.40, bal=400000, infl=0.03, r=0.05, maxy=40):
    m=(1+r)**(1/12); spend, ss, pb = spend0, ss0, pb0
    for y in range(maxy):
        for mo in range(12):
            gap = spend - (ss - pb)
            bal -= gap
            if bal <= 0: return 67 + y + mo/12
            bal *= m
        spend *= 1+infl; ss *= 1+cola; pb *= 1+pb_growth
    return None
for name, cola in [("COLA keeps up (3%)", .03), ("COLA 2.5% avg", .025), ("COLA 2%", .02), ("COLA 3.6% every year", .036)]:
    a = run(cola); print(f"{name:24s} -> money ends at {a if a is None else round(a,1)}")
print("year-1 gap/mo", 6000-(3355-418.80), "= draw rate", round((6000-(3355-418.80))*12/400000*100,1), "%")
