# The Long Paycheck — Episode 26 (The Fine Print)
## The Long-Term-Care Policy Fine Print: $200 a Day, a 90-Day Wait, and the $4,700-a-Month Gap

Publish: Tue Jan 5, 2027, 6:00 AM PT. Runtime target ~5:50 (1,002 words). Every cost figure is the 2025 national median; the policy is a stated example; the runway is a stated-assumption scenario.

## Official figures (verified Dec 10, 2026)
- CareScout (Genworth) Cost of Care Survey 2025 (released Mar 2, 2026; rates collected Jul–Nov 2025): nursing home private room $355/day ($10,798/mo, $129,575/yr, +1%); semi-private $315/day ($114,975/yr); assisted living $6,200/mo ($74,400/yr, +5%); non-medical caregiver $35/hr ($80,080/yr at 44 hrs/wk, +3%).
- IRC §7702B(c)(2): chronically ill = certified unable to perform ≥2 of 6 ADLs (eating, toileting, transferring, bathing, dressing, continence) for ≥90 days, or needing substantial supervision for severe cognitive impairment. Tax-qualified policies cannot use a medical-necessity trigger.
- NAIC "A Shopper's Guide to Long-Term Care Insurance": elimination period "a type of deductible; the length of time the individual must pay for covered services" (20/30/60/90/100 days); calendar-day vs service-day methods; once-per-lifetime vs per-episode; "guaranteed renewable… is not a guarantee that you can renew at the same premium"; increases apply to all like policies in the state; automatic inflation protection usually a fixed percentage, compound.
- Milliman, "Long-term care rate increase survey," Apr 14, 2025 (2024 filings, 17 insurers, >75% of industry premium ≈ $7B): average approved increase 28%.
- Maryland Insurance Administration, LTC Approved Rates 2025: Lincoln Benefit Life LB-6301 requested 33.8% average, approved 15% (Aug 15, 2025), effective next anniversary after ≥90 days' notice; 2024 filings used 60 days' notice.
- IRS Rev. Proc. 2026-35 (Nov 5, 2026) §3.29: 2027 eligible LTC premiums $500 (≤40), $945 (41–50), $1,890 (51–60), $5,030 (61–70), $6,290 (>70); §3.67: per-diem limitation $445/day. IRC §213(a): medical floor 7.5% of AGI.

## Example policy (stated aloud as an example)
Daily maximum $200; benefit period 3 years → pool $200 × 1,095 = $219,000; elimination period 90 days; 3% compound inflation rider (bought 15 years ago at $130/day: 130 × 1.03^15 = $202.54 ≈ $200); premium $3,600/yr.

## Computed (calc.py)
- Wait: private room 90 × $355 = $31,950; assisted living 3 × $6,200 = $18,600. Service-day: 3 days/wk → 90 service days = 30 weeks ≈ 6.9 months.
- Gap: $355 − $200 = $155/day = $4,715/mo = $56,575/yr. No rider: $355 − $130 = $225/day = $82,125/yr.
- Three-year private-room stay: policy pays $219,000; insured pays $31,950 + $155 × 1,095 = $201,675; no rider $31,950 + $225 × 1,095 = $278,325; uninsured 1,185 × $355 = $420,675.
- Premium: $3,600 × 1.28 = $4,608 (+$1,008); × 1.15 = $4,140.
- Survivor runway (couple 78, $500,000; stay ages 78–81; survivor draws $2,500/mo rising 3%/yr, 5% growth monthly): rider → $298,325 left → 136 months → 92.3; no rider → $221,675 → 98 months → 89.2; lapsed → $79,325 → 34 months → 83.8.

## Timeline as scenes (anim ep26.js)
World: a policy binder on a desk lamp's pool of light at night; the schedule page with four lines; a wall calendar for the 90-day wait; a nursing-home door with a daily price tag; the premium letter in an envelope with a red "+28%" stamp; the survivor's runway as a row of porch lights going out. No mailbox/snow (Ep25), no cards (Ep24).
- 0:00 Cold open: schedule page line "DAILY MAXIMUM $200"; door tag "$355 / DAY"; gap bar; then a calendar with 90 days crossing off and "POLICY PAYS: $0". 1 s silence, cut.
- Premise: three page tokens THE WAIT · THE CAP · THE PREMIUM; disclaimer 5 s.
- Page 1 THE WAIT: ADL six icons, two light up, "90 DAYS" certification; calendar 90 days ticking with a running counter to $31,950; calendar-day vs service-day split (3 aides/wk → 30 weeks). Check: schedule page, "ELIMINATION PERIOD · 90 · days of service" highlighted.
- Page 2 THE CAP: bar $200 vs $355, gap $155/day → $4,715/mo → $56,575/yr; rider line growing $130 → $200 vs flat $130 (gap $225); pool card $200 × 1,095 = $219,000; the stay ledger: policy $219,000 / you $201,675 / uninsured $420,675. Check: four lines on the schedule page + local cost.
- Page 3 THE PREMIUM: "GUARANTEED RENEWABLE" stamp, then "≠ guaranteed premium"; survey card 28%, Maryland 33.8% → 15%; premium $3,600 → $4,608; the letter's four trades; survivor runway trio: 92 / 89 / 84 ("8 years, three pages"). Tax lines card: $5,030 / $6,290, 7.5%, $445. Fiduciary + SHIP line.
- Close: three pages recap; the four numbers to write down; subscribe/cadence; 1.5 s; tagline; music fades 8–10 s.
Heroes: $355 vs $200 and $0 (cold open), $31,950, $201,675, 92/89/84, tagline. Dip under the trio.

## Visual beat list
"nursing home costs": door tag. "pays nothing": calendar + $0. "two of six daily activities": six icons. "clock starts": calendar flips. "aide three days a week": three marked days per week on the calendar. "schedule page": binder page with highlighted line. "rider": a growing bar beside a flat one. "pool of money": a jar with $219,000. "run the whole stay": ledger. "guaranteed renewable": rubber stamp. "letter offers a trade": envelope with four lines. "spouse still at home": a porch light. "lasts to 92": porch light row. "tax lines": 1040 corner. "pull it out": binder opened.

## Set pieces used
Cold open: the schedule page and the door tag. Runway: porch lights going out. Close: the binder open on the desk with four numbers written on a pad. (Ep25: mailbox/snow/letters; Ep24: felt table, cards.)

## Music bed
bed.wav, 30 LU under, enters at the premise, dip 40% × 4 s under the 92/89/84 trio, swells into $31,950, $201,675, the trio, tagline; fade over final 10 s.

## Shorts (15–25 s, number first)
- A "$200 A DAY." / "FIRST 90 DAYS: $0." — cold open + wait counter. Facebook Mon Jan 4 noon, YT/IG/TT Tue Jan 5 noon.
- B "$355 − $200." / "$56,575 A YEAR." — cap beat. Wed Jan 6 noon.
- C "KEEP IT: 92." / "LAPSE: 84." — runway beat. Thu Jan 7 noon.
Pinned comment: "Full episode, with the wait, the cap and the premium clause read line by line: https://youtu.be/VIDEO_ID"

## Metadata
Title: Long-Term Care Insurance Fine Print: $200 a Day, a 90-Day Wait, and the $56,575-a-Year Gap
Thumbnail: A navy "POLICY PAYS $200." / "ROOM COSTS $355."; B yellow "FIRST 90 DAYS." / "POLICY PAYS $0."; C red table: WAIT $31,950 / GAP $56,575/yr / PREMIUM +28%.
Tags: long term care insurance, long term care insurance explained, elimination period long term care, long term care insurance premium increase, ltc insurance fine print, inflation rider long term care, nursing home cost 2025, cost of long term care, long term care insurance worth it, guaranteed renewable, long term care insurance tax deduction 2027, retirement planning long term care, will my money last, the long paycheck
Playlist: The Fine Print. End screen imported from Ep25. AI/altered content: No.

## Refresh list
- Cost of care medians: CareScout survey, each March.
- LTC premium limits and per-diem: Rev. Proc., each November.
- Rate-increase survey: Milliman, each spring; Maryland approved-rates page, ongoing.

## Sources
- CareScout 2025 Cost of Care Survey (carescout.com/cost-of-care; Genworth release Mar 2, 2026).
- 26 U.S.C. §7702B(c)(2); §213(a), (d)(10).
- NAIC, A Shopper's Guide to Long-Term Care Insurance.
- Milliman, Long-term care rate increase survey, Apr 14, 2025.
- Maryland Insurance Administration, Long-Term Care Approved Rates for 2025.
- IRS Rev. Proc. 2026-35, §§3.29, 3.67.
