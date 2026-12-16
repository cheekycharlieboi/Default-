# Armstrong – Booster Manager The Game: design

(Renamed from Pump Manager: the game is really about booster sets supplying buildings. The page is still at
`/pump-manager/`.)

Status: rules as built in the 2D draft (`board-game/public/pump-manager/index.html`). Numbers are starting values
to tune by playing.

---

## 1. The game in one paragraph

2–4 players share one grid. Each places an Armstrong pump on the edge of the board and builds a pipe network
(in their own colour) out to customers around the edge. Each round, every player in turn chooses a **job role**
(pipe fitter, engineer, contract manager, quality inspector, accountant); everyone performs that role, and the
player who chose it gets a bonus. When every player has chosen, every network runs for one shift: customers pay
credits for their flow, pumps burn energy, and a pump run far from its best flow loses damage tokens. The game
ends after **15 rounds** (or when only one player is left in); leftover energy, the longest route and two bonuses
are turned into credits, and the most credits wins.

---

## 2. Set-up

- Board and customers by player count:

  | Players | Board | Customers |
  |---|---|---|
  | 2 | 7 × 7 | 5 |
  | 3 | 9 × 9 | 7 |
  | 4 | 11 × 11 | 9 |

- Customers start in small groups (one space apart inside a group), with the groups spread round the edge, so
  there is room for every pump.
- **The end:** the game ends after **15 rounds** (the header shows "round n/15"), or earlier when only one player
  is left in (they win). After round 15, for each player still in:
  - leftover **energy** becomes credits, 1 per energy, rounded down to one decimal place;
  - their **longest route**, the most squares in a row through their own pipes, scores **1 credit per square**;
  - the longest route of all gets a **bonus of 10 credits**;
  - the most **patents** left unspent gets a **bonus of 10 credits** (patents are worth nothing else);
  - a bonus is shared equally on a tie.
  The most credits wins (a tie shares the win). The result shows the breakdown.
- **Pumps start off.** The first time a player's pipes reach a customer, their pump is started for them and
  they are told: "you have made your first connection so your pump has been started".
- Each player chooses a spot on the edge for their pump. There must be **at least three spaces** round the
  edge between a pump and any customer (a corner counts as a space).
- Each player starts with 20 credits, 15 energy, 100 damage tokens, no patents and the small end suction pump.

---

## 3. Rounds and job roles

- There is always **one more role than players**: 2 players use pipe fitter, engineer and contract manager;
  3 players add the quality inspector; 4 players add the accountant.
- A round: starting with the **lead** player and going clockwise, each player chooses one role not yet taken
  this round. Once a role is chosen, **everyone (still in) performs it at the same time**, the chooser with the
  **bonus**. When everyone has pressed Done, all the actions are applied in turn order starting with the
  chooser, and the next player chooses. The round ends once every player has chosen a role.
- **Clashes (pipe fitter only):** if two players' pipes want the same square, the player earlier in turn order
  (from the chooser) keeps it. Each later player takes back the clashing piece plus any piece they laid this go
  that would be cut off without it, and must re-place **those same pieces** (not the die they left unused).
  A piece returned from a double is re-placed as a single. Re-placing can clash again; after three retakes
  any piece that still won't fit is lost.
- **End of the round:** every network runs one shift at once. The role nobody took gets **5 credits** put on
  it, **6** more if it is left again the next round, then 7, and so on (back to 5 once someone takes it); they build up until someone takes that role and collects them. The lead moves one seat clockwise, and
  any contracts that have ended close.
- **Pump and valve settings** (on/off, speed, pumps running on a twin or triple set, valves, energy top-up) can be changed **at any time
  in the round**, not just on your go. Credits, energy and damage only change at the end of the round, using
  the settings as they are then.
- Pressing **Done** with something left unused (dice, influence, an unfitted valve, a plug) asks you to check
  first.
- **Done timer:** once the game sees nothing more you can do (every usable die placed, no influence with an option
  left to spend it on, and so on), the Done button counts down **20 seconds** and then presses itself; it flashes for the last 10 seconds. Any
  change to your go (placing or turning a pipe, a purchase…) starts the count again from 20. **I'm still
  thinking** stops the count for the rest of that go. You can press Done yourself at any time. The count waits
  while a message or the roles cover the game.
- You can change your mind until you press **Done**: **start over** puts your action back to where it began
  (keeping your pump settings). Once chosen, a role can't be swapped (everyone has started on it).

| Role | Everyone | Bonus for the chooser |
|---|---|---|
| Pipe fitter | The four pipe dice are rolled once (the same dice for everyone). Each player places up to three of them. | Place all four. |
| Engineer | Buy one tech, or produce a patent instead. | A patent, then optionally one tech. |
| Contract manager | 2 influence to spend on contracts. | 3 influence. |
| Quality inspector (3–4 players) | Repair 15 damage tokens (never above 100) and plug one open pipe end. | A second plug. |
| Accountant (4 players) | Receive 8 credits. | Receive 10 credits (25 % more). |

**Contract manager options**

Each option can be used **once per go**.

| Influence | Option |
|---|---|
| 1 | Renew: a contract lasts 2 more rounds. |
| 1 | Negotiate: a contract's rate (credits per l/s) goes up 10 %, rounded up to the next 0.1, but never above the top of the range a new contract can have at that point in the game (1.6 × (1 + 0.5 × min(1.5, round ÷ 20)): 1.6 at the start). |
| 1 | New customer at a random spot: every free spot on the edge has an equal chance (only the corners and the squares with a pump are excluded; it can go right next to another customer or a pump). |
| 2 | New customer on the edge you choose (top, right, bottom or left), at a random free spot along it. |
| 3 | New customer at the spot you choose. |

New customers get a random flow, head and rate. Before a random placement (1 or 2 influence) a warning says it
**cannot be undone**; start over keeps it.

Everyone's contract actions are applied together in turn order, so they add up: two renews on one customer
give +4 rounds, two negotiates raise its rate twice. If two players put a new site on the same space (chosen
or random), just the one site is placed.

New sites are never on one of the four corner squares (this holds for every customer, at the start and when one
moves). The three-space gap between pumps and customers only applies when the pumps are placed at the start: new
customers from the contract manager, and customers that move, can go right next to a pump (not on its square). The board holds at most its starting number of
customers plus one per player; once it is full, no new contracts until one closes. Unused influence is lost.

**Your three pools**

| Pool | Shown as |
|---|---|
| Credits | gold coins with the Armstrong "A" (the score) |
| Energy | blue cubes |
| Damage tokens | red tokens: start at 100, count down; at 0 you are out |

Under each pool is a **+/− figure**: how it will change in the shift at the end of this round, with your settings as they are now. Every change you make
updates it straight away. Warnings show when your pump would switch off for lack of energy (this round or
next), or when you would go bankrupt (this round or, at this rate, next).

- **Out of the game:** at 0 damage tokens, or bankrupt (credits below 0). Your pipes become free to claim.
- **Energy:** if your energy plus top-up can't cover a whole shift, your pump switches off for that shift.

---

## 4. Pipe dice and techs

Four pipe dice, 24 faces in all: 9 straights, 9 bends, 2 tees, 2 double straights and 2 double bends.

| Die | Faces |
|---|---|
| 1 | straight, straight, bend, bend, tee, double straight |
| 2 | straight, straight, bend, bend, tee, double bend |
| 3 | straight, straight, bend, bend, double straight, double bend |
| 4 | straight, straight, straight, bend, bend, bend |

The second pipe of a double straight or double bend must join on to the first. If the first was stacked on
your own pipe to make a tee (or cross), the second must join on to the new side it made. Tapping a die you have used
takes it back (with any dice you used after it).

**Techs (engineer)**

| Tech | Cost |
|---|---|
| Next booster (one step at a time, no skipping) | see section 7 |
| Pump manager: sets your speed and how many pumps of a twin/triple set run (inverter boosters only) | 15 credits + 1 patent |
| BMS panel: sets your valves for you | 12.5 credits |
| Control valve on a join of your pipes (or an end), on any piece: on a tee you choose which side | 5 credits |
| Pipe upgrade: make any of your sections a bigger DN size (see section 5) | the price difference between the sizes |

Patents are used up when spent.

**Tech market** (opens when the engineer is chosen; it has its own tab)

Techs are shown as pictures with their price underneath. Everyone buys at the same time:

- The first buyer of a tech pays the full price; then the price drops 10 % for the next buyer, and so on.
- If several players buy the same tech in the same go, they all pay the lower price: with n buyers, each
  pays price × 0.9^(n−1), and the price afterwards is price × 0.9^n.
- Pipe upgrades are the exception: paid by size, no discount and no stock.
- **Stock:** the single booster + inverter and the twin booster are unlimited. The triple booster, pump manager and BMS panel are limited to
  one fewer than the number of players. Control valves have a pool of 4 × players (16 in a
  4-player game), each purchase using one. If more players buy in the same go than there is stock, they all
  get it and the limit is ignored (the stock just runs out).

---

## 5. Pipes and the board

- **Scale:** each square is **25 m** of pipe.
- **Pipe sizes** are DN nominal sizes. Every pipe is laid as **DN65**; the engineer's pipe upgrade makes sections
  bigger, up to DN300. Thicker lines on the board are bigger sizes.
- **Friction** is in Pa per metre (Darcy–Weisbach for steel pipe, inside diameters from schedule 40), and grows
  with the square of the flow. A section's loss = Pa/m × 25 m: e.g. 150 m (6 squares) at 100 Pa/m is 15 kPa.
  Good design is **50–300 Pa/m** (green); under 50 blue (oversized), 300–600 amber, over 600 red.

| DN | Inside mm | Upgrade price from DN65 | Pa/m at 2 l/s | 5 l/s | 10 l/s | 20 l/s | 40 l/s |
|---|---|---|---|---|---|---|---|
| 65 | 68.9 | 0 | 45 | 284 | 1134 | 4536 | 18144 |
| 80 | 80.9 | 2 | 20 | 122 | 489 | 1956 | 7823 |
| 100 | 105.3 | 4 | 5 | 31 | 123 | 492 | 1969 |
| 125 | 129.7 | 6 | 2 | 10 | 41 | 166 | 662 |
| 150 | 155.1 | 9 | 1 | 4 | 16 | 65 | 260 |
| 200 | 206.5 | 13 | 0 | 1 | 4 | 15 | 58 |
| 250 | 260.4 | 18 | 0 | 0 | 1 | 4 | 17 |
| 300 | 309.7 | 24 | 0 | 0 | 0 | 2 | 7 |

- **Pipe upgrade (engineer):** pick "pipe upgrade" in the market, tap one of your sections, then pick its size
  from the list. The list shows only sizes from the section's size up (you can't go down), each with its Pa/m at
  the flow the section carries now (colour coded), its kPa over the 25 m, and the cost: the price difference
  between the section's size now and the new size. Do as many sections as you can pay for; picking a section
  again lets you change its size (or put it back). Paid when everyone is done.

- Pipes must join your own network exactly once (no loops). Tees make branches.
- **Stacking:** a pipe placed on your own pipe makes a tee or a cross (crosses only come from stacking). Valves
  stay where they are when you stack.
- **Bend on a bend:** a bend placed on the bend at the end of your pipe makes a tee, so the pipe can carry on in
  a straight line. The new side can be either of the bend's two free sides: tap it again to switch. (A bend
  always adds exactly one side, so it can't make a cross.)
- **Valves on a customer connection:** a valve can also go where your pipe crosses the edge of the board into a
  customer: tap just off the edge, by the customer. Tapping there later opens that valve's slider.
- **No valve taps while placing pipes:** while you are placing pieces from the pipe dice, a tap that doesn't
  place or turn a piece does nothing (it no longer opens the valves tab by accident).
- **Double dice:** the first piece can be turned by tapping it, like any other piece (this takes the second
  piece back off, to be placed again).
- **Valves and plugs sit on joins**, not in the middle of a piece: the join between two of your pipes, between a
  pipe and a customer or your pump, or an open end. A valve shuts off (or throttles) everything beyond its join,
  so on a tee you choose which branch it controls. Plugs only go on open ends.
- **Crossing:** two players' straights may cross in one square at right angles.
- **No parallel running:** two pipes may not share a square, except in the square directly in front of a
  customer, where two players can sit side by side to both connect.
- **Ownership:** a pipe belongs to whoever's pump it is joined to. Pieces cut off from every pump belong to no
  one (grey); anyone can join to them and claim them. Cut-off pieces already touching a player's network go to
  that player.
- **Open ends (3 and 4 players only):** while your pump runs, any pipe end that points to an empty square (or a
  square without a matching pipe of yours) spills water that pays nothing. An open end has a height like a
  building (10 m for now; a **temporary slider** in the pump curve tab, local and test games only, sets it from 0
  to 60 m to find the best value) and spills nothing below it; at 20 kPa over its height it spills 6 l/s (flow ∝
  √(pressure over its height)). A plug, or a closed control valve anywhere upstream, stops it. A pipe end pointing
  **off the edge of the board** is capped and does not spill. In a 2 player game open ends don't spill.
- **Plugs** (from the quality inspector) cap one open end. A plug comes out when a pipe is built on that square
  (stacked to make a tee or cross) or joined on to that end.

---

## 6. Customers and contracts

Each customer is a **building with a height** (m), set when it is placed and linked to its type: e.g. a school 8–15
m, a hospital 20–40 m, an office tower 40–90 m, a residential tower 50–100 m (20 types). Early in the game only
the lower types turn up and heights are capped (25 m at the start, rising through the game).

- **Start pressure** = height × 9.81 kPa: below it no water reaches the taps (no flow).
- **Full pressure** = start + the pressure the taps need (100–200 kPa): the full contract flow.
- **Max pressure** = start + the most the taps will take (250–450 kPa over the height). Above it the building is
  **overloaded** and pays half (shared in proportion to flow), with no bonus.
- Flow = contract × √((pressure − start) ÷ tap pressure needed). More pressure gives more flow; over-supply earns
  nothing extra.
- **On the board**, by each customer: a box with its letter, height (m) and l/s delivered / contract; next to it,
  in kPa, ▲ start, ▼ max and ● the pressure it gets now (amber short, green full, red overloaded, grey none).
- **Contracts tab:** kPa start (height m) · full · max, and now.
- Contract flow 2–5 l/s at the start, growing through the game. Pay rate per l/s scales with the pressure the
  building needs (taller buildings pay more per l/s).

- Payment per shift: rate × flow delivered, up to the contract flow. Over-supply earns nothing.
- Full-supply bonus: +50 % of the contract's value when the total supply is at least 95 % of the contract and
  you supply the most.
- Two players on one customer are paid in proportion to their share.
- Rates are shown red / amber / green (worst to best) in the contracts table.
- **Duration:** every contract (including those at the start) lasts **3 to 7 rounds**.
- **When a contract ends:** the customer closes. If there are more sites than at the start, it closes for good. In the three squares in front of the old site (the square in
  front and one either side along the edge) DN65 pipes are destroyed with their valves, and bigger pipes are
  knocked down to DN65 (keeping their valves). This can cut networks. Otherwise the customer reopens anywhere else on the
  edge but a corner, even right next to another customer or a pump.
- Contracts grow as the rounds go by: flow about double and rates about +50 % by round 20, and a little more after.

---

## 7. Boosters (the Armstrong booster range)

All boosters follow a head–flow curve, the affinity laws for speed (flow ∝ Hz, head ∝ Hz²), and an efficiency that
peaks at the best efficiency point (BEP). Twin and triple sets run 1, 2 (or 3) pumps in parallel. The names are
placeholders for the real range.

| | Single booster (fixed speed) | Single booster + inverter | Twin booster | Triple booster |
|---|---|---|---|---|
| Speed | Fixed 50 Hz (no inverter) | 25–60 Hz | 25–60 Hz, 1–2 pumps | 25–60 Hz, 1–3 pumps |
| Curve at 60 Hz (per pump) | H = 720 − 8.5 Q² | H = 760 − 8.2 Q² | H = 950 − 9 Q² | H = 1250 − 6.5 Q² |
| Flow at BEP (60 Hz, per pump) | 5.5 l/s | 5.8 l/s | 6.5 l/s | 9 l/s |
| Peak efficiency | 55 % | 58 % | 70 % | 80 % |
| Damage edge (lowest efficiency line) | 40 % | 43 % | 50 % | 60 % |
| Cost | start | 10 credits | 42 credits + 2 patents | 84 credits + 3 patents |

The starting booster is picked to suit DN65 pipe: its 3–5 l/s runs at about 100–300 Pa/m, and at 50 Hz it gives
500 kPa at no flow, enough for the first (up to 25 m) buildings.

Pumps are upgraded in order; you can't skip one. The damage edge sits one efficiency line (5 points) in from where
it first was, so the red zones on both sides of the curve are wider.

- **Power** = motor losses + flow × head ÷ efficiency.
- **Damage:** running below the lowest efficiency line (either side of best efficiency) loses damage tokens
  each shift: 2, rising to 10 at zero flow. At 0 tokens you are out; your pipes become free to claim.
- A new pump resets damage tokens to 100; the quality inspector repairs 15 (never above 100).

---

## 8. Energy

- Each player's energy pool powers their pump. An empty pool stops the pump part-way through the shift.
- The top-up slider buys energy each shift at the round's price: cheap 0.5, normal 1, peak 1.5 credits per
  cube. The next round's price is shown.

---

## 9. Screen (phone)

- **The whole game fits on a phone screen without scrolling**, and so does every tab: the board takes whatever
  space is left and shrinks to fit; the pump curve chart does the same inside its tab.
- **Top (always visible):** one line in the player's colour: name, role and round, with the menu button on the
  right (no "bonus" there, so it never wraps). Under it, its own **info bar**, centred: what to do now, any
  option buttons, and **start over / done** (with the done timer and "i'm still thinking"). Under it credits, energy and damage, each with its +/− for the
  round-end shift, then the **energy top-up bar**.
- **Middle:** the board, then the pipe dice (shown only for the pipe fitter).
- **History:** what everyone did (who, what, what they got or paid), newest at the top; older lines run off the
  bottom. On a phone it is a tab; on a screen 1100 px or wider it is a column down the left, and the game and its
  panels move over to make room. There is no summary pop-up after each go.
- **End of round:** a table pops up with, for each player: credits (income from customers, cost of energy,
  credits spent in the market, sum, now), energy (bought, used, sum, now) and damage tokens (repaired, incurred,
  sum, now), with units (credits, cubes, tokens) under the column headings. "Now" is what the player has after
  the round. On a wide screen (720 px and up) it is one wide table with a gap between the three groups; on a
  narrower screen it is three tables (credits, energy, damage tokens) stacked with a space between them.
- **Test game (temporary):** a button on the start screen starts a 4-player game on one phone, with no other
  players. Buttons 1–4 in the top bar switch whose view you see; you can act for whoever you are viewing (a go
  half done is put back when you switch). After a done, the view goes back to whoever is next.
- **Valves** are drawn last on the board, so they are always in front of pipes, pumps and customers.
- **Bottom tabs:** pump curve (pump on/off, speed, pumps running and the chart), valves (sliders), market,
  contracts, players (with who has finished their go), history, roles. Tapping the open tab closes it, so none need be open.
- **Contracts tab:** the customers you supply come first, with a total row (l/s they need, l/s you deliver and
  what they pay), then the other customers.
- **Engineer:** the market opens on its own when your engineer go starts (buying a valve or a pipe upgrade closes it
  so you can tap the board).
- Tapping your pump on the board opens tab 1; tapping one of your valves opens tab 2 on that valve.
- **Roles:** when you choose, the role tiles hover over the game, stacked vertically. Tap outside them to look at
  the board; the roles tab brings them back (and shows who took what during the round).
- **Wider screens (720 px and up):** the game stays a phone-width column on the left (up to 560 px) and the tabs
  turn into fixed panels to its right, left-most tab first (pump curve, valves, market, contracts, players),
  filling columns of about 340–480 px top to bottom. Only panels that fit whole are fixed, so there is still no
  scrolling; the rest stay as tabs, and a fixed tab's button goes away. Roles stays a pop-up. The layout is
  re-checked every time the screen redraws, so a panel that grows too long (more valves, more contracts) goes
  back to being a tab.

---

## 10. Hydraulics

- Pipe loss per section: Pa/m (section 5) × 25 m ÷ 1000 kPa; = k × Q² with k from the DN size.
- Customer: no flow below start (height × 9.81 kPa); flow = contract × √((h − start) ÷ tap pressure).
- Open end: no flow below its height × 9.81; 6 l/s at 20 kPa over it.
- Valve: 0 % is closed, 100 % fully open; extra resistance in between, on the branch beyond its join.
- The device solves the network to find the **duty point** (red dot) where the pump curve meets the system curve.
- **System curve:** starts on the head axis at the lowest static head of the connected customers, not at 0, 0
  (with an open end, at its height).
- **Needed point (index run):** the total contract flow of your connected customers, at the head of the index
  run: the worst combination of a building's head needed plus the pipe losses on the way to it (valves open,
  spills left out). Shown as a hollow circle on the chart.

**Pump-curve panel:** pump curve at the current speed (plus 30/40/50/60 Hz for variable speed pumps), efficiency
lines in 5 % steps with the lowest (damage edge) in red and the damage zone shaded, system curve, power curve,
duty point.

---

## 11. Netlify fit

Live on the same site as Pipes & Ladders (**board-game-7x7.netlify.app**), at `/pump-manager/`. The site opens on a game picker; each game has an "← other games" link back to it.

- One server function (`netlify/functions/pump.mjs`, at `/pm-api/...`) plus Netlify Blobs (store `pumpmanager`).
- **Start screen:** the same look as Pipes & Ladders: the Armstrong banner with "booster manager", nickname,
  number of players, continue/leave game, how to play, then host or join table (no timer or live-scoring
  switches). There is no pass-the-phone mode, apart from the temporary test game (section 9).
- **Host** opens a table with a 4-letter code and a share link. **Join table** lists the tables waiting for
  players (or type a code). The host starts the game when every seat is taken; leaving before then frees the
  seat, and the host leaving closes the table.
- **Game picker:** the site opens on "select a game" with two buttons that look like the two games' banners.
  Each game's start screen has a full-width "← back to game selection" button.
- Each device checks every 1.5 seconds. When you press Done your action is sent; when everyone's is in, any
  device applies them all and saves the new state. A check on the version number makes sure only the first
  save counts.
- Pump and valve settings are sent separately (a moment after each change), so other players see them, and
  they are used at the end of the round.
- The artifact preview can't reach the server, so it only shows the start screen.

---

## 12. Open questions

1. Open ends now take a lot of flow (a small pump spills most of its water through one open end). Is that the
   intended strength?
2. End of game: are 1 credit per route square and 10-credit bonuses for longest route and most patents right?
3. Are 5, 6, 7… credits on the unused role, 15 repair, and 8/10 for the accountant about right?
4. Pipe upgrade prices by DN size, the open end height (use the test slider) and the booster names (placeholders for the real Armstrong range): to settle by playing.
5. The starter pump is now fixed at 50 Hz, so it delivers less than before. Is it still strong enough to reach
   the first customers?
