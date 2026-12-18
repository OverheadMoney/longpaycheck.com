# The Long Paycheck — Episode 28 production script
## Roth Conversions 2027: Pay $97,506 Now or $183,150 Later on the Same IRA
Series: Run the Number · Target 6:30–7:00 · Publish Tue Jan 12 2027 6:00 AM PT

### The worked example (stated assumptions, computed in calc.py)
Couple, both 66 in 2027 (born 1961 → RMD age 75), married filing jointly, retired. Income $60,000 (pension + interest), Social Security not yet claimed. $1,000,000 in traditional IRAs, growing 5%.

2027 figures (Rev. Proc. 2026-35, Nov 5 2026): MFJ 10% to $25,600; 12% to $104,050; 22% to $218,250; 24% to $416,650. Standard deduction $33,200; additional $1,700 per spouse 65+; senior deduction $6,000 per person 65+, reduced by 6% of MAGI over $150,000 joint (OBBBA, 2025–2028). Single: 12% to $52,025; 22% to $109,125; standard $16,600 + $2,100 + $6,000.

- Deductions: 33,200 + 3,400 + 12,000 = **$48,600**. Taxable before conversion: 60,000 − 48,600 = **$11,400**. Tax $1,140.
- Room to top of 12%: convert **$92,500** → MAGI $152,500 → senior deduction −$150 → taxable exactly $104,050. Tax on conversion: 10% × 14,200 = 1,420 + 12% × 78,450 = 9,414 → **$10,834 = 11.7%**.
- Top of 12% for a 65+ couple always lands at MAGI $152,650 (104,050 + 48,600), so the senior phase-out starts $2,650 before the bracket ends.
- To the top of 22%: convert **$200,236**; tax $35,958 (18.0%); senior deduction lost $6,614 of $12,000. Second slice $107,736: extra tax $25,124; IRMAA tier 1 (2027 lines, joint $224,000; Part B $209.40 → $293.10) = $83.70 × 12 × 2 = **$2,009** for one year (2029 premium) → marginal **25.2%**.
- IRA at 75: 1,000,000 × 1.05^9 = **$1,551,328**; Uniform Lifetime divisor 24.6 → first RMD **$63,062**.
- Survivor (single): RMD 63,062 + pension 40,000 − 24,700 = taxable $78,362, deep into 22% (starts $52,025).
- Nine slices: 92,500 × 9 = **$832,500**. Tax now 10,834 × 9 = **$97,506**. At 22% later **$183,150** (gap **$85,644** = 17.1 months of a $5,000 paycheck). At 24% **$199,800** (gap $102,294).
- Withholding: 20% of 92,500 = $18,500 withheld → **$74,000** lands in the Roth.
- 5-year clock: first Roth opened by a 2027 conversion → clock starts Jan 1 2027 → qualified from **Jan 1 2032** (IRC §408A(d)(2)(B)). Conversions irrevocable since 2018 (TCJA repealed recharacterization of conversions). RMD must be taken before converting (Treas. Reg. §1.408A-4 Q&A-6).

### Scenes (ep28.js — original motion graphics, brand palette)
World this episode: a filing cabinet with two drawers (TRADITIONAL / ROTH) and a staircase of brackets; walls as gates; a wall calendar for the clock. Not used: kitchen, road/sign, desk lamp binder, mailbox, deck of cards, porch.

| Time | Scene | What moves |
|---|---|---|
| 0:00 | Cold open | Cabinet, top drawer "TRADITIONAL · $1,000,000"; a sealed envelope "TAX BILL" slides out; two stamps land: "$97,506 NOW" / "$183,150 LATER"; gap "$85,644 · 17 MONTHS OF PAYCHECK" |
| 0:28 | Premise | Three numbered pills: THE ROOM · THE WALLS · THE CLOCK; disclaimer line 5 s |
| 0:50 | S1 The room | Drawer → drawer arrow; couple card (66 · MFJ · $60,000 · $1,000,000); deductions stack 33,200 + 3,400 + 12,000 = 48,600; staircase 10/12/22/24 with taxable bar at $11,400; bar slides up to $104,050; ROOM $92,500; tax ledger $1,420 + $9,414 = $10,834 (11.7%) |
| 1:56 | Check 1 | Form line: "Line 15 · taxable income"; $104,050 / $52,025 |
| 2:12 | S2 The walls | Gate 1 at $150,000: senior deduction bar shrinking (−6¢/$); marker at $152,500 (−$150); "to the top of 22%": bar to $218,250, slice $107,736, tax $25,124, senior −$6,614; Gate 2 at $224,000: Part B $209.40 → $293.10 ×2 ×12 = $2,009; calendar flips 2027 → 2029; SSA-44 list without "conversion"; stamp 25.2% vs 22% |
| 3:30 | Check 2 | Three lines ruler: $104,050 · $150,000 · $224,000 |
| 3:46 | S3 The clock | Growth bar $1,000,000 → $1,551,328 at 75; RMD $63,062 fills the 12% step; survivor single ladder (22% at $52,025); nine slices stacking $832,500; ledger NOW $97,506 / LATER 22% $183,150 / 24% $199,800; "same rate = no gain" |
| 4:40 | Fine print 1–3 | Withholding split 74,000 / 18,500; RMD-first arrow; wall calendar Jan 1 2027 → Jan 1 2032 |
| 5:50 | Check 3 | "First Roth year + 5" |
| 6:05 | Close | Three numbers; cabinet closes; tagline card, music fade 8–10 s |

Music bed: sparse piano, −30 LU under voice, dip to 40% under "$85,644 … seventeen months" and under "Twenty-five percent."; swells into each number landing; cold open dry; fade across the last 10 s.

### Shorts (15–25 s, number first, loop-seam, all-socials pinned comment)
A (Facebook Mon Jan 11 noon → YT/IG/TT Tue Jan 12): cold open — "$97,506 NOW. $183,150 LATER." → "$85,644 apart"  
B (Wed Jan 13): the room — "$92,500 AT 11.7%" from the staircase  
C (Thu Jan 14): the walls — "THE NEXT $107,736: 25%" (IRMAA + senior deduction)

### Metadata
Title: Roth Conversions 2027: Pay $97,506 Now or $183,150 Later on the Same IRA  
Thumbnails: A navy "$1,000,000 IRA. / $183,150 TAX." · B yellow "ROTH CONVERSION. / THE 12% ROOM." · C red "SAME IRA. TWO BILLS." $97,506 NOW vs $183,150 LATER  
Playlist Run the Number · end screen from Ep27 · AI/altered content No

### Refresh list
Brackets, standard deduction, 65+ additional (Rev. Proc., Oct/Nov each year); senior deduction expires after 2028 (OBBBA); IRMAA lines and Part B premium (CMS, Nov); Uniform Lifetime Table (Pub 590-B); RMD age 75 for births 1960+ (SECURE 2.0).

### Sources
IRS Rev. Proc. 2026-35 (Nov 5 2026); P.L. 119-21 §70103 (senior deduction, 6% phase-out over $150,000 joint); CMS 2027 Part B premium and IRMAA (Nov 17 2026; CMS-8094-N); IRC §408A(d)(2)(B) and (d)(3), Pub 590-A/590-B (5-year rules, Table III divisor 24.6 at 75); Treas. Reg. §1.408A-4 (RMD before conversion); TCJA §13611 (no recharacterization of conversions after 2017); SSA-44 life-changing events.
