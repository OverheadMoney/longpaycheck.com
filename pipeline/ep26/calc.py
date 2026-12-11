# Ep26 worked example: an example tax-qualified LTC policy vs 2025 CareScout medians
daily=200; pool_days=3*365; pool=daily*pool_days
priv=355; al=6200/30.4167; home_hr=35
print("pool",pool)
# Page 1: elimination period, 90 days
print("wait private room 90d", priv*90)
print("wait assisted living 90d (3 mo)", 6200*3)
# service-day: home care 3 days/wk -> weeks to reach 90 service days
print("service-day weeks", 90/3, "months", 90/3/4.345)
# home care cost during those 30 weeks: 3 days x 6 hrs x $35
print("home care 30 wks", 30*3*6*35)
# Page 2: cap
gap=priv-daily; print("gap/day",gap,"gap/mo",gap*30.4167,"gap/yr",gap*365)
# inflation: policy bought 15 years ago at $130/day
import math
b=130; r3=b*1.03**15; print("130 @3% 15y",r3, "no rider gap/yr",(priv-130)*365)
# 3-year stay totals
oop_ins = priv*90 + gap*pool_days; oop_no = priv*(90+pool_days)
print("3y stay oop insured",oop_ins,"uninsured",oop_no, "policy paid", daily*pool_days)
# Page 3: premium
prem=3600; print("prem +28%",prem*1.28, "+15%",prem*1.15)
# Spine: couple $500,000 at 78 -> survivor
for left in (500000-oop_ins, 500000-oop_no):
    # survivor draws $2,500/mo rising 3%/yr, 5% growth monthly
    bal=left; m=0; draw=2500
    while bal>0 and m<600:
        bal=bal*(1+0.05/12)-draw; m+=1
        if m%12==0: draw*=1.03
    print("left",round(left),"months",m,"years",round(m/12,1),"age",round(78+3+m/12,1))
