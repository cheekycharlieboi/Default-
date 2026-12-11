# Armstrong – Pump Manager The Game: design

Status: rules as built in the 2D draft (`board-game/public/pump-manager/index.html`). Numbers are starting values
to tune by playing.

---

## 1. The game in one paragraph

1–4 players share one grid. Each places an Armstrong pump on the edge of the board and builds a pipe network
(in their own colour) out to customers around the edge. Players take turns in order, each choosing one die
from a shared pool: pipe dice extend networks, upgrade dice improve pipes, pumps and controls. After each turn
the player's network runs for one shift: customers pay credits for their flow, the pump burns energy, and a
pump run far from its best flow loses damage tokens. **The first player to reach the credit target (100, 150 or
200, chosen at the start) wins.**

---

## 2. Set-up

- Board and customers by player count:

  | Players | Board | Customers |
  |---|---|---|
  | solo | 9 × 9 | 4 |
  | 2 | 9 × 9 | 5 |
  | 3 | 11 × 11 | 7 |
  | 4 | 13 × 13 | 9 |

- Customers start in small groups (one space apart inside a group), with the groups spread round the edge, so
  there is room for every pump.
- No fixed number of rounds: the game ends when someone reaches the credit target (a safety stop ends it after
  80 rounds, highest credits winning).
- Each player chooses a spot on the edge for their pump. There must be **at least three spaces** round the
  edge between a pump and any customer (a corner counts as a space).
- Each player starts with 20 credits, 15 energy, 100 damage tokens and the small end suction pump.

---

## 3. Turns and rounds

- Turns go strictly in seat order: 1, 2, 1, 2… (or 1, 2, 3, 4, 1, 2…).
- **A round is one turn each.**
- Your turn:
  1. **Choose a die** from the pool.
  2. **Play it:** place a pipe, or use the upgrade.
  3. **Adjust:** pump on/off, speed, Tango motors, valves, energy top-up.
  4. **Press Finished:** your network runs for one shift and your pools change.
- Until you press Finished you can change your mind: tap another die, or another spot for your pipe, without
  resetting. (There is no reset button.)
- Solo: after each of your picks, a rival takes a random die (never the red pump upgrade die).

**Your three pools**

| Pool | Shown as |
|---|---|
| Credits | gold coins with the Armstrong "A" (the score) |
| Energy | blue cubes |
| Damage tokens | red tokens: start at 100, count down; at 0 you are out |

Under each pool is a **+/− figure**: how it would change if you pressed Finished now. Every change you make
updates it straight away. Warnings show when your pump would switch off for lack of energy (this round or
next), or when you would go bankrupt (this round or, at this rate, next).

- **Out of the game:** at 0 damage tokens, or bankrupt (credits below 0). Your pipes become free to claim.
- **Energy:** if your energy plus top-up can't cover a whole shift, your pump switches off for that shift.

---

## 4. Dice

The pool holds:
- **Pipe dice** (white): 2 per player + 1 (3 in solo). Faces: straight, straight, bend, bend, tee, double
  straight (the second straight must join on to the first).
- **Pipework upgrade die** (white, like the pipe dice): large pipe, large pipe, valve, valve, +10 credits, +10 credits.
- **Pump upgrade die** (red): maintenance, valve, pump upgrade ×2, pump manager, BMS panel.

**Fresh dice:** when the red pump upgrade die is the only one left (or none are left), all the dice are rolled
again. So the pipework upgrade die is always taken by someone before a re-roll.

| Face | Effect |
|---|---|
| Large pipe | Swap up to 2 of your small sections for large. |
| Valve | Fit a control valve on one of your straights or bends (not tees or crosses). |
| +10 credits | Take 10 credits. |
| Maintenance | +40 damage tokens (up to 100). |
| Pump upgrade | Buy your next pump (4300: 40 credits, Tango: 100). Resets damage tokens to 100. |
| Pump manager | Buy for 30 credits: sets your pump speed (and Tango motors) for you. Variable speed pumps only. |
| BMS panel | Buy for 30 credits: sets your valves for you. |

Taking a die you can't afford, or don't want, still uses your turn (and keeps it from others).

---

## 5. Pipes and the board

- Pipes must join your own network exactly once (no loops). Tees make branches.
- **Stacking:** a pipe placed on your own pipe makes a tee or a cross (crosses only come from stacking). A pipe
  with a valve can't be stacked on.
- **Crossing:** two players' straights may cross in one square at right angles.
- **No parallel running:** two pipes may not share a square, except in the square directly in front of a
  customer, where two players can sit side by side to both connect.
- **Ownership:** a pipe belongs to whoever's pump it is joined to. Pieces cut off from every pump belong to no
  one (grey); anyone can join to them and claim them. Cut-off pieces already touching a player's network go to
  that player.
- **Open ends:** while your pump runs, any pipe end that points to an empty square (or a square without a
  matching pipe of yours) spills water on the floor. It behaves like a thirsty building that needs only 20 kPa
  and pays nothing: it steals flow and energy but doesn't stop everything. A control valve anywhere upstream,
  closed, stops it. A pipe end pointing **off the edge of the board** is capped and does not spill.

---

## 6. Customers and contracts

Each customer has a contract flow (l/s), a head needed at its inlet (kPa), a pay rate (credits per l/s) and a
duration. At exactly the head needed it takes exactly its contract flow; more head gives more flow; below 60 %
of its head needed (its static part) it takes nothing.

- **Overloaded:** more than 130 % of the flow or the head needed. An overloaded site pays only half the contract
  amount (shared in proportion to flow), with no bonus. Over-supply below that earns nothing extra.
- **Bars:** beside each customer, a flow bar and a head bar (black, with the need marked in white and overload
  in red). A dot shows what is delivered: amber short, green met, red overloaded.

- Payment per shift: rate × flow delivered, up to the contract flow. Over-supply earns nothing.
- Full-supply bonus: +50 % of the contract's value when the total supply is at least 95 % of the contract and
  you supply the most.
- Two players on one customer are paid in proportion to their share.
- Rates are shown red / amber / green (worst to best) in the contracts table.
- **Duration:** every contract (including those at the start) lasts **8 to 14 rounds**.
- **When a contract ends:** the customer closes. In the three squares in front of the old site (the square in
  front and one either side along the edge) small pipes are destroyed with their valves, and large pipes are
  knocked down to small (keeping their valves). This can cut networks. The customer reopens anywhere else on the
  edge, even right next to another customer, but at least three spaces from any pump.
- Contracts grow as the rounds go by: flow about double and rates about +50 % by round 20, and a little more after.

---

## 7. Pumps

All pumps follow a head–flow curve, the affinity laws for speed (flow ∝ Hz, head ∝ Hz²), and an efficiency that
peaks at the best efficiency point (BEP).

| | Small end suction | 4300 VS with inverter | Tango (multi-motor) |
|---|---|---|---|
| Speed | Fixed 60 Hz | 25–60 Hz | 25–60 Hz, 1 or 2 motors |
| Curve at 60 Hz (per motor) | H = 300 − 3.0 Q² | H = 450 − 0.9 Q² | H = 550 − 0.8 Q² |
| Flow at BEP (60 Hz) | 6 l/s | 14 l/s | 16 l/s per motor |
| Peak efficiency | 55 % | 70 % | 80 % |
| Damage edge (lowest efficiency line) | 40 % | 50 % | 60 % |
| Cost | start | 40 | 100 |

- **Power** = motor losses + flow × head ÷ efficiency.
- **Damage:** running below the lowest efficiency line (either side of best efficiency) loses damage tokens
  each shift: 4, rising to 20 at zero flow. At 0 tokens you are out; your pipes become free to claim.
- A new pump resets damage tokens to 100; a maintenance face gives back 40.

---

## 8. Energy

- Each player's energy pool powers their pump. An empty pool stops the pump part-way through the shift.
- The top-up slider buys energy each shift at the round's price: cheap 0.5, normal 1, peak 1.5 credits per
  cube. The next round's price is shown.

---

## 9. Hydraulics

- Pipe loss per section: h = r × Q², r = 0.35 kPa/(l/s)² small, 0.06 large.
- Customer: flow = contract × √((h − 0.6 H) ÷ 0.4 H), H = head needed.
- Open end: flow = 0.35 × √(head there − 20).
- Valve: 0 % is closed, 100 % fully open; extra resistance in between.
- The device solves the network to find the **duty point** (red dot) where the pump curve meets the system curve.
- **System curve:** starts on the head axis at the lowest static head of the connected customers, not at 0, 0
  (with an open end, at 20 kPa).
- **Needed point (index run):** the total contract flow of your connected customers, at the head of the index
  run: the worst combination of a building's head needed plus the pipe losses on the way to it (valves open,
  spills left out). Shown as a hollow circle on the chart.

**Pump-curve panel:** pump curve at the current speed (plus 30/40/50/60 Hz for variable speed pumps), efficiency
lines in 5 % steps with the lowest (damage edge) in red and the damage zone shaded, system curve, power curve,
duty point.

---

## 10. Netlify fit

Turn based, like Pipes & Ladders: one server function plus Netlify Blobs, devices checking every second or two.
Only the active player's device writes; it saves the turn's actions when Finished is pressed. Every device runs
the same hydraulics, so only actions travel. (Not built yet: the draft is pass-the-phone.)

---

## 11. Open questions

1. Are spills too punishing (an open end can take all the pump's flow)?
2. Is 150 credits a good default target?
3. Should a rival in solo ever take the red die?
4. Should the starting money, energy and prices change now there is a +10 credits face?
