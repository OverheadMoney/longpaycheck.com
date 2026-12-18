# Ep28: Roth conversions on 2027 numbers. Couple, both 66 (born 1961 -> RMD age 75), MFJ.
# 2027 (Rev. Proc. 2026-35): brackets MFJ 10% to 25,600; 12% to 104,050; 22% to 218,250; 24% to 416,650
# std ded 33,200 + 1,700 x2 (65+) ; senior deduction 6,000 x2, reduced by 6% of MAGI over 150,000 (OBBBA)
# IRMAA 2027 (CMS Nov 2026): joint 224,000 / 282,000 ...; Part B 209.40 -> 293.10 tier 1
BR=[(25600,.10),(104050,.12),(218250,.22),(416650,.24),(529100,.32),(10**9,.35)]
def tax(ti):
    t=0; lo=0
    for hi,r in BR:
        if ti>lo: t+=(min(ti,hi)-lo)*r
        lo=hi
    return t
def senior(magi, n=2, thr=150000):
    return max(0, 6000*n - max(0, magi-thr)*0.06)
def taxable(income, conv, n=2):
    magi=income+conv
    ded=33200+1700*n+senior(magi,n)
    return max(0,magi-ded), ded, magi
inc=60000
ti0,ded0,_=taxable(inc,0); print('base taxable',ti0,'ded',ded0,'tax',round(tax(ti0)))
room12=104050-ti0; print('room to top of 12%',room12)
ti1,ded1,m1=taxable(inc,room12); t1=tax(ti1)-tax(ti0); print('conv',room12,'taxable',ti1,'tax on conv',round(t1),'eff',round(t1/room12*100,1),'magi',m1)
# to top of 22% (iterate because senior deduction shrinks)
c=0
for _ in range(50):
    ti,ded,m=taxable(inc,c); c+= (218250-ti)
ti2,ded2,m2=taxable(inc,c); t2=tax(ti2)-tax(ti0)
print('conv to top of 22%',round(c),'taxable',ti2,'ded',round(ded2),'magi',round(m2),'tax',round(t2),'eff',round(t2/c*100,1))
slice2=c-room12; dt=t2-t1; irmaa=(293.10-209.40)*12*2
print('second slice',round(slice2),'extra tax',round(dt),'irmaa 1 yr couple',round(irmaa,2),'marginal incl irmaa',round((dt+irmaa)/slice2*100,1))
print('senior ded lost at top of 22%:',round(12000-senior(m2)))
# RMD at 75
bal=1_000_000*1.05**9; rmd=bal/24.6; print('IRA at 75',round(bal),'RMD',round(rmd))
# nine slices
tot=room12*9; print('nine slices',tot,'tax now',round(t1*9),'at 22%',round(tot*.22),'at 24%',round(tot*.24))
print('gap 22',round(tot*.22-t1*9),'gap 24',round(tot*.24-t1*9))
# survivor single 2027: std 16,600 + 2,100 + senior 6,000 (phase 75,000); 12% top 52,025; 22% top 109,125
print('survivor ded',16600+2100+6000)
# 5-year: 2027 conversion -> Jan 1 2032
# withholding example: convert 92,650 with 20% withheld -> 74,120 lands in Roth
print('withheld 20%',round(room12*.2),'lands',round(room12*.8))
# months of paycheck at $5,000
print('gap22 months',round((tot*.22-t1*9)/5000,1))

# ---- figures that appear on screen, printed so audit.py can check them ----
c=0
for _ in range(60):
    ti,ded,m=taxable(inc,c); c+=(104050-ti)
room=c; ti1,ded1,m1=taxable(inc,room); t1=tax(ti1)-tax(ti0)
print('room',round(room),'taxable',round(ti1),'magi',round(m1),'senior cut',round(12000-senior(m1)),'more taxable',round(room+12000-senior(m1)))
print('10% part',round((25600-ti0)*.10),'on',25600-ti0,'12% part',round((104050-25600)*.12),'on',104050-25600,'tax',round(t1))
print('deductions 33200 + 3400 + 12000 = 48600; brackets 25600 104050 218250; chart max 250000; phase-out starts 150000 =', 152650-150000, 'before the bracket top at MAGI', 104050+48600)
print('nine', round(room*9), 'now', round(t1*9), '22%', round(room*9*.22), 'gap', round(room*9*.22-t1*9), '24%', round(room*9*.24))
print('withheld', round(room*.2), 'lands', round(room*.8))
