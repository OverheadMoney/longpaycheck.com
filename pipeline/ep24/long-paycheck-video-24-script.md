# The Long Paycheck — Episode 24 (Run the Number)
## Same Returns, Different Order: $500,000 at 65 Runs Out at 87, 93 or Never

Publish: Tue Dec 29, 2026, 6:00 AM PT. Runtime target 5:00–5:30 (840 words). No `[NEEDS FIGURE]` placeholders: the worked example is a stated-assumption scenario; the two real-world anchors are S&P 500 total returns for 2008 and 2022.

## The computed math (calc.py / calc2.py in /home/claude/ep24)

Assumptions, stated aloud: a couple, 65, $500,000 on top of Social Security; draw $2,000/month ($24,000 in year one), raised 3% a year; monthly withdrawals; returns compounded monthly from annual rates. The deck: 30 annual returns, 29 at +7%, one at −25%. Arithmetic mean 5.93%.

| Order of the −25% year | No withdrawals, end of year 30 | With the draw: money runs out |
|---|---|---|
| Year 1 | $2,667,846 | age 87.1 |
| Year 10 | $2,667,846 | age 92.8 |
| Year 20 | $2,667,846 | never; $184,975 left at 95 |
| Year 30 | $2,667,846 | never; $397,984 left at 95 |
| (29 × 7%, no bad year) | $3,806,128 | never; $578,393 left at 95 |

Year-one detail (bad year first): balance at the first anniversary $354,393 (vs $510,099 if year one had been +7%); $24,000 withdrawn during the down year. Recovery from −25% needs +33.3% (1/0.75); at 7% that is 4.25 years (1.07^4.25 ≈ 1.333).

Draw rate: $24,000 / $500,000 = 4.8%.

The lever (bad year first, everything else the same):
- Skip the 3% raise for the three years after a down year → runs out at 90.1 (from 87.1).
- Draw $1,800/month from the start (raised 3%) → runs out at 91.2.
- Tested and left out of the narration (honest but needs its own episode): a two-year cash bucket earning 0% makes it slightly worse (85.7) because the cash misses the 7% years.

Real-world anchors: S&P 500 total return 2008 ≈ −37%, 2022 ≈ −18% (S&P Dow Jones Indices; stated as "about" in the narration).

## Timeline as scenes (anim ep24.js)

World: a dark green felt table top, a deck of thirty year-cards (navy backs, a gold year number), one red card. No kitchen, no envelopes, no runways (Ep23), no statement pages (Ep22).

- 0:00 Cold open. Three rows of thirty cards dealt face-down fast; in row one the red card is first, row two tenth, row three twentieth. "$500,000" lands top; beside row one "GONE AT 87" stamps; beside row three "NEVER RUNS OUT". One second of silence after "at all." with a cut to black-felt.
- 0:20 Premise. Three lines fade in: WHY ORDER BEATS AVERAGE · THE AGE IT ENDS, THREE WAYS · ONE LEVER. Disclaimer line (5 s): "Educational only. Not financial, tax or legal advice."
- 0:41 Section 1 — THE DECK. Thirty cards fan out; 29 flip to "+7%"; one flips red "−25%". Inserts: a small 2008 card (−37%) and 2022 card (−18%) slide in and out. "5.93%" average pill.
- 1:10 No-withdrawal run: three rows shuffle into different orders; one counter above each counts to $2,667,846; the three totals lock and a "SAME TO THE DOLLAR" stamp. Hold 4 s.
- 1:40 How to check: a statement line "Withdrawals / Distributions ….. $0" highlighted gold.
- 1:55 Section 2 — THE DRAW (part 2 starts). Assumptions card: $500,000 · $2,000/mo · +3%/yr · 7% / −25%.
- 2:15 Bad year first: a balance bar drains from $500,000 to $354,393 over the first year while twelve small "$2,000" chips leave the bar; "−$24,000 sold on the way down" caption.
- 2:35 Recovery: a line from 75 climbs to 100 at 7% a year with "4 years" bracket; chips keep leaving. "EMPTY AT 87" stamp.
- 2:55 Bad year tenth: cushion grows nine bars, dip, "93". Bad year twentieth: "$184,975 at 95".
- 3:15 Hero: three ages side by side 87 · 93 · STILL THERE AT 95 with "same average: 5.93%" under them (dip the bed here).
- 3:35 How to check: "$24,000 ÷ $500,000 = 4.8%" worked on screen.
- 3:55 Section 3 — THE LEVER. The red card is held face up; a "$2,000 → no raise ×3 yrs" card; the age ticks 87 → 90. Then "$1,800 from day one" card; 87 → 91. "+$200/mo at the start = 4 years at the end".
- 4:35 Fiduciary line: a pen on a blank "your draw ___ your balance ___" form.
- 4:50 Close: the deck squared up face-down, the red card somewhere inside it, unknown. Pattern recap three ages. Subscribe/cadence. 1.5 s. Tagline card; music fades 8–10 s; end screen over it.

Heroes for stills/swells: $2,667,846 lock (1:30), $354,393 (2:25), the 87/93/95 trio (3:15), 87→91 (4:25), tagline.

## Visual beat list
- "five hundred thousand dollars": the number lands top-left (cold open).
- "thirty years of returns": thirty cards dealt.
- "bad year first / twentieth": the red card's position highlighted in each row.
- "the deck": fan of cards. "two thousand eight / twenty twenty-two": two labeled cards slide in.
- "no withdrawals": a padlock icon on the balance counter.
- "pull the last statement … withdrawals or distributions": statement line insert, gold highlight.
- "two thousand dollars a month": twelve chips leaving the bar.
- "sold on the way down": chips leaving while the bar is falling, chips tinted red.
- "getting back to even": the recovery line climbing to 100.
- "first five years": a bracket over the first five cards of the row.
- "divide it by the balance": the 4.8% division worked.
- "skips the three percent raise": a "+3%" tag crossed out three times.
- "eighteen hundred a month": the chip relabels $2,000 → $1,800.
- "write down what you would stop raising": the pen-on-form insert.
- "the bad year is in your deck somewhere": squared deck, one red edge barely showing.

## Set pieces used
Cold open: three dealt rows on green felt with the red card in different slots. Running out: the draining balance bar with chips leaving during the fall. Close: the squared deck, red card hidden inside. (Ep23: Christmas table, envelopes, runways. Ep22: statement pages, calendar, ladder.)

## Music bed
bed.wav from the locked ElevenLabs takes, 30 LU under voice, −6 dB shelf above 2.5 kHz, ducking under speech. Cold open dry; bed enters at the premise. Dip to 40% for 4 s under the 87/93/95 trio; +1.5 dB swells into $2,667,846, $354,393, the trio, 87→91 and the tagline. Fade over the final 10 s, never silent mid-episode.

## Shorts (15–25 s, number first)
- A (hook: "$500,000. ONE BAD YEAR." / "GONE AT 87, OR NEVER."): cold open cut, three rows, 87 vs never. Facebook Mon Dec 28 noon, YT/IG/TT Tue Dec 29 noon.
- B (hook: "SAME RETURNS." / "SAME $2,667,846."): the no-withdrawal shuffle, three counters lock. Wed Dec 30 noon.
- C (hook: "SKIP THE RAISE." / "87 BECOMES 90."): the lever beat. Thu Dec 31 noon (posts itself; the pass runs Sun Jan 3).
Pinned comment on each: "Full episode, with the deck dealt three ways and the lever run line by line: https://youtu.be/VIDEO_ID"

## Metadata
Title: Same Returns, Different Order: $500,000 at 65 Runs Out at 87, 93 or Never
Thumbnail (A navy / B yellow / C red): line one "ONE BAD YEAR." line two "GONE AT 87." Object: a fanned deck with one red card.
Tags: sequence of returns risk, retirement withdrawal rate, 4 percent rule, will my money last, retiring in a bear market, 500000 retirement, safe withdrawal rate, retirement planning 2027, first years of retirement, bad first year retirement, retirement income planning, running out of money in retirement, the long paycheck, sequence risk explained

## Refresh list
- S&P 500 total return 2008 and 2022 (S&P Dow Jones Indices): historical, no refresh.
- No annual figures (brackets, premiums) used; the scenario is assumption-based and evergreen.

## Sources
- S&P Dow Jones Indices, S&P 500 annual total returns (2008 −37.0%, 2022 −18.1%).
- Worked example computed in /home/claude/ep24/calc.py and calc2.py (stated assumptions).
