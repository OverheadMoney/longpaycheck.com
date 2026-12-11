# The Long Paycheck — Episode 25 (Run the Number)
## Your First 2027 Check: The 3.6% Raise, Minus Medicare, and the Age the Money Ends

Publish: Fri Jan 1, 2027, 6:00 AM PT. Runtime target ~5:35 (928 words). All annual figures official; the runway is a stated-assumption scenario.

## Official figures (verified Dec 10, 2026)
- SSA, Oct 14, 2026: 2027 COLA 3.6%. SSA 2027 COLA fact sheet: average retired worker $2,095 → $2,170 (+$75); aged couple both receiving $3,238 → $3,355 (+$117). Largest COLA since 2023 (8.7%); 2024 3.2%, 2025 2.5%, 2026 2.8%.
- CMS, Nov 17, 2026 (2027 Parts A & B fact sheet; CMS-8094-N): Part B standard premium $209.40 (2026: $202.90, +$6.50); deductible $292. IRMAA (2025 MAGI, joint / single → total Part B per person): ≤$224,000 / ≤$112,000 → $209.40; >$224,000–$282,000 / >$112,000–$141,000 → $293.10 (+$83.70); >$282,000–$354,000 / >$141,000–$177,000 → $418.80; >$354,000–$424,000 / >$177,000–$212,000 → $544.40; >$424,000–$750,000 / >$212,000–$500,000 → $670.00; ≥$750,000 / ≥$500,000 → $711.80 (+$502.40).
- SSA-44 (Medicare Income-Related Monthly Adjustment Amount – Life-Changing Event); MAGI for IRMAA = AGI (Form 1040 line 11) + tax-exempt interest (line 2a).

## Computed (calc.py)
- Worker: deposit $1,892.10 → $1,960.60, +$68.50; Part B took $6.50 of the $75 (8.7%).
- Couple: two premiums $405.80 → $418.80; deposit $2,832.20 → $2,936.20, +$104 (Part B 11.1% of $117).
- $1,500 benefit: → $1,554 (+$54); deposit $1,297.10 → $1,344.60 (+$47.50).
- IRMAA tier 1, couple: +$83.70 each = $167.40/mo vs the $117 raise → deposit down $50.40 (said as "fifty dollars").
- Runway (couple 67, $400,000 at 5% monthly, spend $5,000 rising 3%, SS $3,355 rising by the COLA, two Part B rising 5%/yr off the top; gap year one $2,063.80 ≈ 6.2% draw): COLA 3% → 85.8; COLA 2% → 83.7; no COLA → 81.4; (COLA 3.6% every year → 87.8; Part B +8%/yr → 84.5).

## Timeline as scenes (anim ep25.js)
World: a winter porch mailbox in snow with two letters (SSA COLA notice, CMS premium notice); a bank-app deposit screen; a 1040 page with line 11 highlighted; the runway as a row of New Year calendar pages. No cards/felt (Ep24), no envelopes-on-table (Ep23).
- 0:00 Cold open: deposit screen, "JAN 2027 · SOCIAL SECURITY" line; "+3.6%" chip; "$75" lands; a red "−$6.50 MEDICARE PART B" line slides in under it. 1 s silence, cut.
- Premise: three tokens THE DEPOSIT · THE LINE · THE GAP; disclaimer 5 s.
- Section 1 THE CHECK: mailbox with the SSA letter pulled out; counter $2,095 → $2,170 (+$75 pill); couple $3,238 → $3,355 (+$117). Second letter (CMS): $202.90 → $209.40 (+$6.50). Deposit ledger: benefit − Part B = deposit for worker ($1,960.60, +$68.50, "9¢ of every raise dollar"), couple (+$104, "11¢"), $1,500 benefit (+$47.50). Check: COLA notice with two gold lines, "subtract".
- Section 2 THE LINE: IRMAA definition card; "2027 premium ← 2025 return" two-year arrow; the six-tier table (joint column) building; $1 over → $293.10 each, $167.40 couple vs $117 raise, "DEPOSIT −$50" stamp; top tier $711.80. Check: 1040 page, line 11 + line 2a highlighted, "$224,000 joint / $112,000 single"; SSA-44 chip.
- Section 3 THE GAP: assumptions list; gap bar: spend $5,000 − deposit $2,936 = $2,064 from savings; three runways (age axis 67–90): COLA 3% → 86, COLA 2% → 84, none → 81; "4½ years from one line" hero. Fiduciary line. Check: spend − deposit = gap.
- Close: three lines recap; "the month to read it"; subscribe/cadence; 1.5 s; tagline; music fades 8–10 s.
Heroes: $75/−$6.50 (cold open), $1,960.60, $167.40 vs $117, the 86/84/81 trio, tagline. Dip under the trio.

## Visual beat list
"first check": deposit line. "Medicare takes": red deduction line. "the other letter": second envelope from the mailbox. "straight out of the check": arrow from benefit to premium. "COLA notice": letter with two gold lines. "tax return you filed two years ago": calendar pages 2025 → 2027. "one dollar over": a single $1 crossing a red line. "sold a house, converted an IRA, took a big withdrawal": three small icons (house key, IRA folder, withdrawal slip). "line eleven": 1040 highlight. "one-page form": SSA-44 sheet. "fill the gap": savings bar pouring into the gap. "calendar pages": year pages tearing to 86/84/81. "read it": the notice unfolded.

## Set pieces used
Cold open: bank deposit screen with the deduction line. Surcharge: the $1 crossing the red line on a 1040. Close: the mailbox with both letters and the three ages on calendar pages. (Ep24: felt table, deck of cards. Ep23: Christmas table, envelopes, runways.)

## Music bed
bed.wav, 30 LU under, enters at the premise, dip 40% × 4 s under the 86/84/81 trio, swells into $1,960.60, $167.40, the trio, tagline; fade over final 10 s.

## Shorts (15–25 s, number first)
- A "$75 RAISE." / "$6.50 GOES BACK." — cold open + deposit ledger. Facebook Thu Dec 31 noon, YT/IG/TT Fri Jan 1 noon.
- B "$1 OVER THE LINE." / "−$50 A MONTH." — IRMAA beat. Sat Jan 2 noon.
- C "NO RAISE: 81." / "FULL RAISE: 86." — runway beat. Sun Jan 3 noon.
Pinned comment: "Full episode, with the deposit, the surcharge lines and the runway run line by line: https://youtu.be/VIDEO_ID"

## Metadata
Title: Your First 2027 Social Security Check: The 3.6% Raise, Minus Medicare, and the Age the Money Ends
Thumbnail: A navy "3.6% RAISE." / "$6.50 TAKEN BACK."; B yellow "$75 RAISE." / "SEE THE DEPOSIT."; C red table: RAISE $117 / SURCHARGE $167 / DEPOSIT −$50.
Tags: social security cola 2027, 3.6 percent cola, medicare part b premium 2027, irmaa 2027, social security january 2027, how much will my social security check be, cola 2027 increase, medicare premium deducted from social security, irmaa brackets 2027, ssa-44, retirement income 2027, will my money last, social security raise 2027, the long paycheck

## Refresh list
- COLA % and average benefits: SSA fact sheet, each October.
- Part B premium, deductible, IRMAA tiers: CMS fact sheet, each November.
- IRMAA lookback year and 1040 line numbers: check each January.

## Sources
- SSA press release Oct 14, 2026 and 2027 COLA fact sheet (ssa.gov/cola).
- CMS fact sheet "2027 Medicare Parts A & B Premiums and Deductibles," Nov 17, 2026 (CMS-8094-N).
- SSA Form SSA-44; IRS Form 1040 lines 11 and 2a.
