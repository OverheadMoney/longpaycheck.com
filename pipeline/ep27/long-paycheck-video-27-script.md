# The Long Paycheck — Episode 27 (Run the Number)
## The 4% Rule on 2027 Numbers: $750,000, $30,000 a Year, and the Bad First Year

Publish: Fri Jan 8, 2027, 6:00 AM PT. Runtime 5:27 (849 words). Part 1 sped 2%, part 2 slowed 5% to match pace (177 vs 196 wpm raw).

## Official figures (verified Dec 18, 2026)
- Bengen, JFP Oct 1994: 30-year retirements starting 1926–1976, 50–75% stocks / intermediate Treasuries; max first-year rate that never failed = 4%; worst start 1966.
- Morningstar, State of Retirement Income 2027 (data Sept 30, 2026): base case 4.1% (40% stocks, 30 yrs, 90% success); history 3.3% (2022), 3.9% (2026); 30-yr IG bond return 5.49%, cash 3.83%, inflation 2.43%; best rates at 20–50% equity; TIPS ladder 5.2%.

## Stated-assumption example (calc.py)
$750,000 at 67. Withdrawals rise 2.43%/yr. Growth 5%/yr.
- 4% ($30,000): 39 yrs → 106. 5% ($37,500): 28 yrs → 95. 4.1% = $30,750.
- Year 2 $30,729, yr 10 $37,236, yr 30 $60,188.
- −20% in year 1 then 5%: 4% → 26 yrs → 93; 5% → 20 yrs → 87.
- Bad year 1, 4%, no raise for 2 yrs: 28 yrs → 95.

## Timeline as scenes (anim ep27.js)
World: a two-lane road at dusk with a speed-limit sign; pay stubs; a 1926–1976 year ladder; runway mile markers 67–107; balance curves.
- 0:00 Cold open: $750,000 → stub $30,000/yr ($2,500/mo) → sign 106 → sign 93.
- 0:14 Premise tokens WHERE IT · 2027 · THE HABIT; disclaimer 5 s.
- 0:41 One: year ladder lights 1926→1976 (1966 red), the three conditions, 50–75% stocks pill, SAFE MAX 4% sign.
- 1:17 The rule: $750,000 × 4% = $30,000; stubs yr 2/3/10/30 with "+ inflation, not + 4%"; forget the percentage / not 4% of what's left / a paycheck that gets a raise.
- 1:37 Check: balance × 0.04 + Social Security.
- 1:48 Two: bars 3.3 / 3.9 / 4.1; bonds pay more; card $30,000 vs $30,750 ($750); 40% stocks, more bonds.
- 2:35 Run it: two balance curves (4% green to 106, 5% red to 95); one point = eleven years.
- 3:00 Check: the 2027 assumptions card (5.5 / 3.8 / 2.4); near 5 it applies, cash at 3 it doesn't.
- 3:14 Three: −20%; three runways 106 / 93 / 87; "13 years, nothing else changed"; sold $30,000 at the bottom; every withdrawal in a down year is permanent.
- 4:00 The habit: stub $30,729 vs $30,000; skip the raise; runways 93 vs 95; two flat years buy two more.
- 4:27 Check: two stubs, the difference is your lever; fiduciary line.
- 4:46 Close: SAFE FOR 2027 4.1 sign; the raise the year after the fall; three steps; cadence; tagline.
Heroes: 93 (cold open), 4%, 106, 93 (runway). Dip under the 93 runway.

## Set pieces used
Dusk road + speed-limit sign (cold open, close); pay stubs; year ladder; balance curves. Retired: binder/desk (Ep26), mailbox/snow (Ep25), felt/cards (Ep24).

## Music bed
bed.wav 30 LU under, enters at the premise (14.74), dip 40% × 4 s at 210.5, swells at 12.98, 68.14, 133.64, 171.26, 210.5, 258.8, 324.5; fade over final 10 s.

## Shorts
A "$750,000. 4% = $30,000." / "ONE BAD YEAR: 93." (0–14.2 s). B "4%: TO 106." / "5%: TO 95." (166.5–181.0). C "SKIP THE RAISE." / "93 BECOMES 95." (248.72–265.9).

## Refresh list
- Morningstar base-case rate and assumptions: each December.
- Social Security COLA / average check if quoted: each October.
