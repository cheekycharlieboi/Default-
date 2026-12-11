# Armstrong – Pump Manager The Game: design draft

Status: second draft (turn based), for the 2D prototype. Every number in here is a starting value to tune by playing.
Ideas marked **[gap]** are suggestions filling gaps in the original brief; everything else is from the brief.

---

## 1. The game in one paragraph

2–4 players share one grid. Each owns an Armstrong pump on the edge of the board and builds a pipe network
(in their own colour) out to customers around the edge. Every round, a pool of common dice is rolled and
players draft them one at a time: pipe dice extend networks, upgrade dice improve pumps, pipes and controls.
The game is **turn based**: when you press Finished, your network runs for one "shift": customers pay credits
for the flow they get, your pump burns energy and can be damaged if it runs badly. Most credits at the end wins.

---

## 2. Rounds and turns

**Round**
1. Roll the dice pool (size depends on player count, see §8).
2. Players draft one die per turn, in **snake order** (1-2-3-4-4-3-2-1…) **[gap]** so the first pick is not
   always an advantage. The first player moves one seat each round.
3. The round ends when the pool is empty.
4. Show the energy price for the next round (see §6).

**Your turn (turn based)**
1. **Choose a die** from the pool.
2. **Play it** if it is a pipe section (place it on the board), or use it if it is an upgrade.
3. **Make adjustments:** pump Hz, Tango motors, valve sliders, energy top-up rate.
4. **Press Finished.** Your network runs for one shift and your three pools change by the figures shown.

No timer. Only your own shift is settled on your turn, so nothing changes for you while others play.

**Your three pools**
| Pool | Shown as | |
|---|---|---|
| Credits | gold coins with the Armstrong "A" | the score |
| Energy | blue cubes | powers your pump |
| Damage | number (0–100) **[gap: token to decide]** | how worn your pump is |

Each pool shows its current number, and **under it a +/− figure**: how that pool would change if you pressed
Finished right now. Every change you make (a pipe, the Hz slider, a valve, the top-up rate) updates those
figures straight away, so you can try settings and see the effect before committing.

**Game end [gap]:** after a fixed number of rounds (6 to start with). Most credits wins.
Tie-break: lowest damage.

---

## 3. The board

- Square grid.
- **Crossing:** two different players' straight pipes may cross in one square at right angles.
- **No parallel running:** two pipes may not share a square running the same way, **except** in the square
  directly in front of a customer's site, where two players' pipes can sit side by side to both connect.
- A player's network may not cross itself **[gap: assumed]**.
- **Branches, no loops:** a network can split with a tee, but a branch may never join back into the same network.
- Pumps sit on the edge, spread evenly (one per side with 4 players).
- Customers sit on the edge between pumps, one square each. Two networks can connect to the same customer
  through the shared square in front of it.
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
| Maintenance | Remove 40 damage. |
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
- Damage starts at 0. At 100 the pump stops until you take a Maintenance die. **[gap]**
- Running below 40 % of BEP flow, or above 120 % of BEP flow (both scaled to the current Hz), adds damage
  each shift; the further out, the more. Running near zero flow (dead-heading) adds the most.
- Upgrading to a new pump resets damage to 0.

---

## 6. Energy

Each **player** has an energy pool (kWh) that powers their pump. *(The brief says "each customer"; this draft
assumes it meant each player. Check.)*

- The **top-up slider** sets how fast energy is bought from the national grid; bought energy costs credits.
- **Energy price changes every round [gap]** (e.g. cheap / normal / peak, shown one round ahead). That gives
  the pool a purpose: fill up when it is cheap, run on your reserve when it is dear.
- An empty pool stops the pump.
- Usage, top-up and damage are only settled when you press Finished.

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

**Payment per shift (when you press Finished) [gap]**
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

Turn based, so it works exactly like Pipes & Ladders: one server function plus Netlify Blobs, devices checking
every second or two. Only the active player's device writes. It saves the turn's actions (die, where it went,
settings) when Finished is pressed; every device runs the same hydraulics, so only actions travel.

---

## 11. Open questions to settle by play-testing

1. Does the fixed-speed pump earn too little to ever catch up? (Maybe a cheaper first upgrade.)
2. 6 rounds: enough for 4300 → Tango to happen in most games?
3. What does damage look like as a pool (e.g. red tokens, a gauge)?
4. Can a player cross their own network (assumed no)?
