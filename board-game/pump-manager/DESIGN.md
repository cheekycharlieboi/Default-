# Armstrong – Pump Manager The Game: design draft

Status: first draft, for the 2D prototype. Every number in here is a starting value to tune by playing.
Ideas marked **[gap]** are suggestions filling gaps in the original brief; everything else is from the brief.

---

## 1. The game in one paragraph

2–4 players share one grid. Each owns an Armstrong pump on the edge of the board and builds a pipe network
(in their own colour) out to customers around the edge. Every round, a pool of common dice is rolled and
players draft them one at a time: pipe dice extend networks, upgrade dice improve pumps, pipes and controls.
Each turn is a short, fixed-length "shift" in which your network runs live: customers pay credits for the flow
they get, your pump burns energy and can be damaged if it runs badly. Most credits at the end wins.

---

## 2. Rounds and turns

**Round**
1. Roll the dice pool (size depends on player count, see §8).
2. Players draft one die per turn, in **snake order** (1-2-3-4-4-3-2-1…) **[gap]** so the first pick is not
   always an advantage. The first player moves one seat each round.
3. The round ends when the pool is empty.
4. Show the energy price for the next round (see §6).

**Turn: a fixed "shift" of 15 seconds [gap]**
- While it is your turn, your pump and network run live: energy drains, your pool tops up, credits come in and
  damage builds up. The clock stops for you when your turn ends (as in the brief).
- During the shift you: pick one die, place or use it, and adjust your sliders (pump Hz, valves, top-up rate).
- The shift is always the full 15 seconds, even if you pick fast, so every player gets the same running time.
  If you don't pick a die in time, you get the leftover die the next player is least likely to want (lowest
  value), or it is discarded. **[gap]**
- Other players watch your shift and your pump curve.

*Why fixed length:* it keeps turns quick, makes earnings fair, and means only one device (the active player's)
changes anything at a time, which suits Netlify (§10).

**Game end [gap]:** after a fixed number of rounds (6 to start with). Most credits wins.
Tie-break: highest pump health.

---

## 3. The board

- Square grid; one pipe per square; pipes can't cross. **[gap]** This makes blocking part of the game.
- Pumps sit on the edge, spread evenly (one per side with 4 players).
- Customers sit on the edge between pumps. Each customer is **2 squares wide**, so two networks can connect to
  it at the same time **[gap]**.
- Board size and customer count by player count: see §8.

**Customers**
| Field | Example |
|---|---|
| Contract flow | 4–14 l/s (larger contracts are placed further from pumps) |
| Minimum pressure at the inlet | 50–150 kPa |
| Pay rate | credits per l/s per shift |

Customers are dealt at random each game from a set of named sites (e.g. "Unit 401", "Hospital", "Data centre").

---

## 4. Dice

**Pipe dice** (6 faces) **[gap]**: straight, straight, bend, bend, tee, 2× straight.
All pipe from dice is **small** pipe. Place it joined to an open end of your own network; you may rotate it.

**Upgrade dice** (6 faces) **[gap]**:
| Face | Effect |
|---|---|
| Pump upgrade | You may buy your next pump (credits: see §5). Without the credits you can still take the die to deny it to others. |
| Large pipe | Swap up to 2 of your small sections for large. |
| Large pipe | (second face, so it is common) |
| Control valve | Place a valve on one of your sections. |
| Maintenance | Restore 40 pump health. |
| Smart control | Buy **Design Envelope** or **BMS panel** (§7). |

Mix in each roll **[gap]**: about two pipe dice for every upgrade die (exact counts in §8).

---

## 5. Pumps

All three run on the same rules: a head–flow curve, efficiency that peaks at a best efficiency point (BEP), and
the affinity laws for speed (flow ∝ Hz, head ∝ Hz²).

| | Small end suction | 4300 VS with inverter | Tango (multi-motor) |
|---|---|---|---|
| Speed | Fixed, 60 Hz only | Slider 25–60 Hz | Slider 25–60 Hz, plus how many motors run (1–2) **[gap]** |
| Curve at 60 Hz (per motor) | H = 300 − 3.0 Q² | H = 450 − 0.9 Q² | H = 550 − 0.8 Q² |
| Shut-off head | 300 kPa | 450 kPa | 550 kPa |
| Flow at BEP (60 Hz) | 6 l/s | 14 l/s | 16 l/s per motor |
| Peak efficiency | 55 % | 70 % | 80 % |
| Upgrade cost **[gap]** | start | 40 credits | 100 credits |

- The fixed-speed pump always runs on its 60 Hz curve, so it often pushes more flow than the contracts pay for
  (over-producing), which wastes energy. Valves can throttle it, but throttling wastes energy too.
- Tango motors run in parallel: at a given head, flow = flow of one motor × motors running.
- **Power (kW)** = flow (l/s) × head (kPa) ÷ efficiency ÷ 1000. (l/s × kPa = W, so this is real.)

**Damage [gap for the thresholds]**
- Each pump has 100 health.
- Running below 40 % of BEP flow, or above 120 % of BEP flow (both scaled to the current Hz), costs health
  every second; the further out, the faster. Running near zero flow (dead-heading) costs the most.
- At 0 health the pump stops until you take a Maintenance die. **[gap]**
- Upgrading to a new pump resets health to 100.

---

## 6. Energy

Each **player** has an energy pool (kWh) that powers their pump. *(The brief says "each customer"; this draft
assumes it meant each player. Check.)*

- The **top-up slider** sets how fast energy is bought from the national grid; bought energy costs credits.
- **Energy price changes every round [gap]** (e.g. cheap / normal / peak, shown one round ahead). That gives
  the pool a purpose: fill up when it is cheap, run on your reserve when it is dear.
- An empty pool stops the pump.
- Usage, top-up and damage only run during your own shift (from the brief).

---

## 7. Valves and smart controls

- **Control valve:** sits on one of your sections; a slider (0–100 % open) adds resistance so a branch takes
  only what its customer needs. Throttling costs pump energy.
- **Design Envelope** (VS pumps only): sets the Hz for you to the lowest speed that still meets your contracts,
  staying out of the damage zones.
- **BMS panel:** sets all your valves for you so each customer gets its contract flow and no more.
- Cost **[gap]**: 30 credits each, bought with the Smart control die.

---

## 8. Scaling by player count [gap]

| Players | Board | Customers | Dice per round (pipe + upgrade) | Picks each per round |
|---|---|---|---|---|
| 2 | 9 × 9 | 5 | 4 + 2 | 3 |
| 3 | 11 × 11 | 7 | 6 + 3 | 3 |
| 4 | 13 × 13 | 9 | 8 + 4 | 3 |

A solo practice mode against the clock (same rules, no opponents) is useful for the prototype and for learning.

---

## 9. Hydraulics: how the game works out flow

Semi-real, worked out instantly from the board and the sliders:

- **Pipe loss per section:** h = r × Q², with r = 0.50 kPa/(l/s)² for small pipe and 0.08 for large.
  *(Large pipe has about one sixth of the loss, which is close to real life for a 1.5× bigger bore.)*
- **Customer:** takes flow only once the pressure at its inlet is above its minimum; more pressure → more flow.
- **Valve:** extra resistance set by its slider.
- The phone solves the network: it finds the point where the pump curve meets the system curve (the
  **duty point**, the red dot) and how the flow splits between branches.
- **Two players on one customer:** a non-return valve at every inlet keeps the two networks hydraulically separate.
  The customer pays each player for their share of the contract flow, in proportion to what each delivers
  **[gap]**. The full-supply bonus goes to whichever player delivers the most, when the total meets the contract.

**Payment per shift [gap]**
- Pay rate × flow delivered, up to the contract flow. Flow over the contract earns nothing.
- Full-supply bonus: +50 % if the contract is fully met (≥ 95 %).

**The pump-curve panel** (in front of each player)
- Axes: flow (l/s) across, head (kPa) up.
- Pump curve at the current Hz (plus faint 30/40/50/60 Hz lines for VS pumps).
- Efficiency contours, with the damage zones shaded.
- System curve for the network as it is set now.
- Power curve (kW) on a second axis.
- Red duty-point dot.
- Hz slider for VS pumps; motor count for Tango.

---

## 10. Netlify fit

This matches how Pipes & Ladders already works, using the same kind of server function and Netlify Blobs:
- Only the active player's device changes the game. It saves its actions (die picked, where it went,
  slider settings) as the shift runs.
- Other devices check about once a second and replay those actions. Every device runs the same hydraulics,
  so only actions travel, not the flow results.
- 15-second shifts with a 1-second check rate feel live enough for watching. No extra live-connection
  service is needed.

---

## 11. Open questions to settle by play-testing

1. Is a 15-second shift right? Too short to set sliders, or too long to wait through?
2. Does the fixed-speed pump earn too little to ever catch up? (Maybe a cheaper first upgrade.)
3. Should players be allowed to cut or block rivals deliberately, or should there be a "crossover" pipe face?
4. 6 rounds: enough for 4300 → Tango to happen in most games?
5. Do networks need loops, or are branches (tees) enough? (Branches only is much simpler to solve and explain.)
