import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'wiring-safety',
  title: 'Wiring and electrical safety',
  blurb: 'House supply and wiring, fuses, MCB and RCCB, earthing, electric shock, energy bills, batteries and cables.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'supply-wiring',
      title: 'Supply, wires and wiring types',
      steps: [
        {
          text: String.raw`In India, electricity reaches a house as AC (alternating current) at $230\ \text{V}$, $50\ \text{Hz}$, single phase. "$50\ \text{Hz}$" means the voltage changes direction $50$ times forward and $50$ times back every second.`,
        },
        {
          text: String.raw`Where does it come from? Power stations generate at about $11$ to $25\ \text{kV}$. It is stepped up for long-distance transmission, then stepped down in stages. The last step is the pole or plinth distribution transformer, which gives $3$-phase, $4$-wire supply: $400\ \text{V}$ between any two phases and $230\ \text{V}$ between a phase and the neutral.`,
        },
        {
          text: String.raw`A house usually gets one phase and the neutral (bigger houses may get all three phases). Three wires matter inside the house:
- Phase (line, "live"): at $230\ \text{V}$ AC with respect to earth. Dangerous to touch.
- Neutral: the return path, close to earth potential.
- Earth: a safety wire joined to the metal bodies of appliances and to an earth electrode in the ground. Normally it carries no current.`,
        },
        {
          text: String.raw`Colour code (Indian practice): phase is red (newer installations may use brown), neutral is black (or blue), earth is green or green-yellow. Always test with a tester; never trust colour alone in old wiring.`,
        },
        {
          text: String.raw`Order of things from the pole into the house:
1. Service line from the pole.
2. Energy meter (property of the supply company).
3. Main switch or main MCB, often with an RCCB.
4. Distribution board (DB) with one MCB for each circuit.
5. Separate circuits: lights and fans, $6\ \text{A}$ sockets, $16\ \text{A}$ power sockets, AC, geyser.`,
        },
        {
          text: String.raw`Two golden rules for house wiring:
1. Every switch, fuse and MCB goes in the phase wire, never in the neutral. Then, when the switch is off, the lamp holder is dead and safe to touch.
2. All lamps, fans and sockets are connected in parallel across phase and neutral, so each gets the full $230\ \text{V}$ and each can be switched on its own.`,
        },
        {
          text: String.raw`Why parallel and not series? In series the $230\ \text{V}$ would be shared among all the loads, and if one bulb fuses, every load goes off. In parallel each load sees $230\ \text{V}$ and works independently.`,
        },
        {
          text: String.raw`Types of wiring (from oldest to most used today):
- Cleat wiring: PVC wires held on porcelain cleats. Cheap and quick; used for temporary work.
- Casing-capping: wires laid in a wooden or PVC channel with a cover. Older houses.
- Batten wiring: TRS/CTS (tough-rubber or cab-tyre sheathed) cables clipped on a straight wooden batten.
- Conduit wiring: wires run inside PVC or steel pipes, either on the wall surface or concealed inside the wall. Safest, neat and long-lasting; the normal choice in new buildings.`,
        },
        {
          text: String.raw`Staircase wiring: one lamp controlled from two places (bottom and top of the stairs). It uses two two-way (SPDT) switches joined by two wires. Flipping either switch changes the state of the lamp.`,
        },
        {
          text: String.raw`Sockets in Indian homes are three-pin: the thick top pin is earth, the other two are phase and neutral. The earth pin is longer so it connects first and disconnects last.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'protection',
      title: 'Fuse, MCB and RCCB/ELCB',
      steps: [
        {
          text: String.raw`Two kinds of trouble cause too much current:
- Overload: too many appliances on one circuit, so the current is somewhat above the rated value for a long time. The wire heats slowly.
- Short circuit: phase touches neutral (or earth) directly, the resistance becomes tiny, and a huge current flows at once.`,
        },
        {
          text: String.raw`Heat in a wire is $H = I^2 R t$. Double the current and the heat becomes four times. Too much heat melts insulation and can start a fire. Protective devices cut the supply before that happens.`,
        },
        {
          text: String.raw`Fuse: a short piece of thin wire with a low melting point, placed in the phase wire. When the current is too large, it heats up, melts and breaks the circuit.
- Rewirable (kit-kat) fuse: a porcelain carrier with a replaceable fuse wire. Cheap but not very accurate.
- HRC (high rupturing capacity) cartridge fuse: a silver element inside a sealed body filled with quartz sand, which quenches the arc. Reliable for large fault currents.`,
        },
        {
          text: String.raw`Ratings of a fuse:
- Current rating: the current it carries for ever without melting.
- Minimum fusing current: the smallest current that will melt it.
$$\text{Fusing factor} = \frac{\text{minimum fusing current}}{\text{current rating}}$$
It is always greater than $1$.`,
        },
        {
          text: String.raw`Example: a fuse is rated $10\ \text{A}$ and its minimum fusing current is $15\ \text{A}$.
$$\text{Fusing factor} = \frac{15}{10} = 1.5$$`,
        },
        {
          text: String.raw`A fuse works on an inverse time rule: the bigger the current, the faster it blows. The curve shows the idea (time against current as a multiple of rating; the numbers are only for shape). Near the rating it takes very long; at many times the rating it blows almost instantly.`,
          graph: {
            kind: 'plot',
            fns: ['k/(x^2-1)'],
            xRange: [1, 8],
            yRange: [0, 20],
            slider: { label: 'k (fuse size)', min: 2, max: 20, step: 1, value: 10 },
            caption: String.raw`Inverse time: blowing time falls as current (multiple of rating) rises.`,
          },
        },
        {
          text: String.raw`MCB (miniature circuit breaker): a switch that trips by itself. It has two trips inside:
- Thermal trip: a bimetal strip bends when heated by an overload current for some time. Protects against overload.
- Magnetic trip: a coil (solenoid) pulls a plunger instantly when a very large current flows. Protects against short circuit.
After tripping, you just switch it back on once the fault is removed. No wire to replace.`,
        },
        {
          text: String.raw`MCB tripping curves (instantaneous magnetic trip):
- Type B: trips at $3$ to $5$ times rated current. For homes, lighting.
- Type C: $5$ to $10$ times. For motors, ACs (which take a high starting current).
- Type D: $10$ to $20$ times. For heavy motors, transformers.
Common household ratings: $6, 10, 16, 20, 32\ \text{A}$.`,
        },
        {
          text: String.raw`RCCB (residual current circuit breaker), also called RCD. In a healthy circuit, the current going out in the phase equals the current coming back in the neutral. If some current leaks to earth (through a damaged insulation, or through a person!), the two are no longer equal.
$$I_{\text{leak}} = I_{\text{phase}} - I_{\text{neutral}}$$
The RCCB senses this difference with a small transformer and trips.`,
        },
        {
          text: String.raw`Example: phase current $5.030\ \text{A}$, neutral current $5.000\ \text{A}$.
$$I_{\text{leak}} = 5.030 - 5.000 = 0.030\ \text{A} = 30\ \text{mA}$$
A $30\ \text{mA}$ RCCB trips (within about $30$–$40$ ms). That is the standard rating for protecting people. $100\ \text{mA}$ or $300\ \text{mA}$ RCCBs are used for protection against fire from leakage.`,
        },
        {
          text: String.raw`ELCB (earth leakage circuit breaker): the older, voltage-operated type senses the voltage on the earth wire. It is now mostly replaced by the current-operated RCCB, which is why many people still call an RCCB an "ELCB".`,
        },
        {
          text: String.raw`Who protects against what:
- Fuse: overload and short circuit (one time; must be replaced).
- MCB: overload and short circuit (resettable).
- RCCB: earth leakage and electric shock. It does not protect against overload or short circuit between phase and neutral, so it is always used together with MCBs. (An RCBO combines both in one device.)`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'earthing-shock',
      title: 'Electric shock and earthing',
      steps: [
        {
          text: String.raw`An electric shock happens when current passes through the body. It is the current, not the voltage directly, that harms. But current depends on voltage and the body's resistance:
$$I = \frac{V}{R_{\text{body}}}$$`,
        },
        {
          text: String.raw`Typical effects of $50\ \text{Hz}$ AC through the body (rough values):
- about $1\ \text{mA}$: just felt (tingling).
- $5$–$10\ \text{mA}$: painful.
- about $10$–$20\ \text{mA}$: muscles contract; the person may not be able to let go.
- above about $30\ \text{mA}$: breathing becomes difficult.
- $50$–$100\ \text{mA}$ and more: ventricular fibrillation (the heart only quivers), often fatal.
The damage also depends on how long the current flows and its path (hand to hand or hand to foot across the chest is the worst).`,
        },
        {
          text: String.raw`Body resistance changes a lot. Dry skin can be $100\ \text{k}\Omega$ or more. Wet or sweaty skin can drop to about $1\ \text{k}\Omega$.
Wet hand, $230\ \text{V}$:
$$I = \frac{230}{1000} = 0.23\ \text{A} = 230\ \text{mA}$$
That is far above the fibrillation level. Never touch switches with wet hands.`,
        },
        {
          text: String.raw`Dry hand, $100\ \text{k}\Omega$:
$$I = \frac{230}{100\,000} = 0.0023\ \text{A} = 2.3\ \text{mA}$$
Painful but usually not deadly. The graph shows $I = 230/R$ (current in mA, resistance in kΩ) and the $30\ \text{mA}$ danger line.`,
          graph: {
            kind: 'plot',
            fns: ['230/x', '30'],
            xRange: [0.5, 20],
            yRange: [0, 300],
            points: [{ x: 1, y: 230, label: 'wet 1 kΩ' }],
            caption: String.raw`Body current (mA) against body resistance (kΩ) at 230 V. Below about 7.7 kΩ the current is above 30 mA.`,
          },
        },
        {
          text: String.raw`Earthing means connecting the metal body of an appliance to the ground through a low-resistance wire. Why?
Suppose the phase wire inside an iron touches its metal body. Without earthing, the body sits at $230\ \text{V}$. Anyone who touches it becomes the path to ground.`,
        },
        {
          text: String.raw`With earthing, the fault current takes the earth wire (a few ohms) instead of the person (about a thousand ohms). Example: total fault loop resistance $4\ \Omega$.
$$I_{\text{fault}} = \frac{230}{4} = 57.5\ \text{A}$$
This is far above a $16\ \text{A}$ MCB's rating, so the MCB trips quickly and the supply is cut. The RCCB also sees the leakage and trips.`,
        },
        {
          text: String.raw`Earthing therefore does three jobs:
1. Keeps the metal body of appliances near earth potential, so touching it is safe.
2. Gives a low-resistance path so a large fault current flows and the fuse/MCB/RCCB operates.
3. Protects against lightning and static charge build-up.`,
        },
        {
          text: String.raw`Plate earthing: a copper or galvanised iron (GI) plate (about $60\ \text{cm} \times 60\ \text{cm}$) is buried vertically deep in the ground. The pit is filled with alternate layers of charcoal and salt, which keep the soil moist and lower its resistance. A GI wire or strip joins the plate to the earth bus of the house; a pipe from the surface is used to pour water in summer.`,
        },
        {
          text: String.raw`Pipe earthing: a GI pipe with holes is driven vertically into the ground and surrounded by charcoal and salt. It is cheaper than plate earthing and is the most common type for houses. Water poured down the pipe keeps the surrounding soil moist.`,
        },
        {
          text: String.raw`The earth electrode's resistance should be as low as possible (a few ohms at most). Dry soil raises it, so earth pits are watered and checked with an earth tester.`,
        },
        {
          text: String.raw`Safety precautions:
- Switch off the MCB before any repair, and check with a tester.
- Use three-pin plugs for metal-bodied appliances; never cut off the earth pin.
- Do not touch switches with wet hands; use rubber mats and insulated tools.
- Do not overload sockets with multi-plug adapters.`,
        },
        {
          text: String.raw`If someone gets a shock:
1. Do not touch the person directly.
2. Switch off the supply at once (MCB or main switch). If that is not possible, push them free with dry wood, plastic or a dry cloth while standing on something dry.
3. Check breathing; if absent, start CPR and call for medical help immediately.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'energy-billing',
      title: 'Power, energy and electricity bills',
      steps: [
        {
          text: String.raw`Power is the rate of using energy. For a resistive load:
$$P = VI = I^2R = \frac{V^2}{R}$$
Unit: watt (W). $1\ \text{kW} = 1000\ \text{W}$.`,
        },
        {
          text: String.raw`Energy = power $\times$ time. Electricity companies measure it in kilowatt-hours (kWh), called "units".
$$\text{Energy (kWh)} = \text{Power (kW)} \times \text{time (h)}$$
$1$ unit $= 1\ \text{kWh}$ = energy used by a $1\ \text{kW}$ load running for $1$ hour.`,
        },
        {
          text: String.raw`Converting kWh to joules:
$$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3\,600\,000\ \text{J} = 3.6\ \text{MJ}$$`,
        },
        {
          text: String.raw`Example: a $1500\ \text{W}$ geyser runs $2$ hours a day for $30$ days.
Power in kW: $1500/1000 = 1.5\ \text{kW}$.
Per day: $1.5 \times 2 = 3\ \text{kWh}$.
Month: $3 \times 30 = 90\ \text{kWh} = 90$ units.`,
        },
        {
          text: String.raw`A household example, per day:
- $6$ LED bulbs of $10\ \text{W}$, $5$ h each: $6 \times 10 \times 5 = 300\ \text{Wh} = 0.3\ \text{kWh}$
- $3$ fans of $75\ \text{W}$, $8$ h each: $3 \times 75 \times 8 = 1800\ \text{Wh} = 1.8\ \text{kWh}$
- Fridge (from its star label): $1.5\ \text{kWh}$ per day
- TV $100\ \text{W}$, $4$ h: $100 \times 4 = 400\ \text{Wh} = 0.4\ \text{kWh}$`,
        },
        {
          text: String.raw`Add them up:
$$0.3 + 1.8 + 1.5 + 0.4 = 4.0\ \text{kWh per day}$$
For a $30$-day month:
$$4.0 \times 30 = 120\ \text{units}$$`,
        },
        {
          text: String.raw`Indian tariffs use slabs: the rate per unit rises as you use more. Rates differ by state; we use an example tariff:
- first $100$ units: ₹$5$ per unit
- next $100$ units (101–200): ₹$6$ per unit
- above $200$ units: ₹$7$ per unit`,
          graph: {
            kind: 'plot',
            fns: ['5*min(x,100) + 6*min(max(x-100,0),100) + 7*max(x-200,0)'],
            xRange: [0, 300],
            yRange: [0, 2000],
            points: [{ x: 120, y: 620, label: '120 units' }],
            caption: String.raw`Energy charge (₹) against units for the example slab tariff. The line gets steeper at 100 and 200 units.`,
          },
        },
        {
          text: String.raw`Bill for $120$ units:
- First $100$ units: $100 \times 5 = 500$ rupees
- Remaining $120 - 100 = 20$ units at ₹$6$: $20 \times 6 = 120$ rupees
$$\text{Energy charge} = 500 + 120 = 620\ \text{rupees}$$
Real bills also add a fixed (meter/demand) charge and electricity duty.`,
        },
        {
          text: String.raw`Saving energy: a $10\ \text{W}$ LED gives about the same light as a $60\ \text{W}$ incandescent bulb. Running $5$ h a day for $30$ days, the saving is
$$(60 - 10) \times 5 \times 30 = 7500\ \text{Wh} = 7.5\ \text{units per bulb per month}$$`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'batteries-cables',
      title: 'Batteries and cables',
      steps: [
        {
          text: String.raw`A cell turns chemical energy into electrical energy. A battery is several cells joined together. Two kinds:
- Primary cells: used once, not rechargeable (dry cell, $1.5\ \text{V}$).
- Secondary cells: rechargeable (lead-acid, nickel-cadmium, lithium-ion).`,
        },
        {
          text: String.raw`Nominal voltage of one cell:
- Lead-acid: $2\ \text{V}$
- Nickel-cadmium (Ni-Cd): $1.2\ \text{V}$
- Lithium-ion: about $3.6$–$3.7\ \text{V}$
A $12\ \text{V}$ car or inverter battery is six $2\ \text{V}$ lead-acid cells in series: $6 \times 2 = 12\ \text{V}$.`,
        },
        {
          text: String.raw`Lead-acid cell: positive plate lead dioxide $\ce{PbO2}$, negative plate spongy lead $\ce{Pb}$, electrolyte dilute sulphuric acid $\ce{H2SO4}$. On discharge both plates turn into lead sulphate:
$$\ce{PbO2 + Pb + 2H2SO4 -> 2PbSO4 + 2H2O}$$
Charging reverses it. Water is formed on discharge, so the specific gravity of the acid falls; a hydrometer reading tells the state of charge.`,
        },
        {
          text: String.raw`Capacity is given in ampere-hours (Ah). A $100\ \text{Ah}$ battery can ideally give $10\ \text{A}$ for $10$ h, or $5\ \text{A}$ for $20$ h. Energy stored:
$$\text{Energy (Wh)} = V \times \text{Ah}$$
$12\ \text{V}, 100\ \text{Ah}$: $12 \times 100 = 1200\ \text{Wh} = 1.2\ \text{kWh}$.`,
        },
        {
          text: String.raw`How long will it run a load? Ideally
$$t = \frac{\text{Energy (Wh)}}{\text{Load power (W)}}$$
$1200\ \text{Wh}$ with a $60\ \text{W}$ load: $1200/60 = 20\ \text{h}$. The curve shows hours against load power. (In practice, a lead-acid battery should not be fully drained, so you get less.)`,
          graph: {
            kind: 'plot',
            fns: ['k/x'],
            xRange: [20, 500],
            yRange: [0, 60],
            slider: { label: 'energy stored (Wh)', min: 300, max: 2400, step: 100, value: 1200 },
            caption: String.raw`Backup time (h) $= \text{Wh}/\text{W}$: double the load, half the time.`,
          },
        },
        {
          text: String.raw`Joining batteries:
- Series ($+$ of one to $-$ of the next): voltages add, Ah stays the same. Two $12\ \text{V}, 100\ \text{Ah}$ give $24\ \text{V}, 100\ \text{Ah}$.
- Parallel ($+$ to $+$, $-$ to $-$): voltage stays the same, Ah add. Two $12\ \text{V}, 100\ \text{Ah}$ give $12\ \text{V}, 200\ \text{Ah}$.
Either way, the stored energy doubles: $2400\ \text{Wh}$.`,
        },
        {
          text: String.raw`A cable has three parts:
1. Conductor: copper (better conductor) or aluminium (lighter, cheaper), usually stranded for flexibility.
2. Insulation: PVC (common in houses) or XLPE (cross-linked polyethylene, higher temperature).
3. Sheath/outer cover for mechanical protection; underground cables also have steel armouring.`,
        },
        {
          text: String.raw`Cable size is the conductor's cross-section area in $\text{mm}^2$. A thicker cable has lower resistance and can carry more current without overheating. Typical house sizes: $1.5\ \text{mm}^2$ for lights and fans, $2.5\ \text{mm}^2$ for $16\ \text{A}$ power sockets, $4\ \text{mm}^2$ for AC or geyser circuits (always check the manufacturer's table).`,
        },
        {
          text: String.raw`Resistance of a wire:
$$R = \frac{\rho L}{A}$$
$\rho$ = resistivity (copper: $1.72 \times 10^{-8}\ \Omega\,\text{m}$), $L$ = length in m, $A$ = area in $\text{m}^2$. Note $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.`,
        },
        {
          text: String.raw`Example: a socket $20\ \text{m}$ from the DB, wired with $2.5\ \text{mm}^2$ copper. Current goes out in the phase and back in the neutral, so the total length is $2 \times 20 = 40\ \text{m}$.
$$R = \frac{1.72 \times 10^{-8} \times 40}{2.5 \times 10^{-6}} = 0.2752\ \Omega$$`,
        },
        {
          text: String.raw`At $16\ \text{A}$, the voltage lost in the cable is
$$V_{\text{drop}} = IR = 16 \times 0.2752 = 4.40\ \text{V}$$
As a percentage of $230\ \text{V}$: $\dfrac{4.40}{230} \times 100 = 1.91\%$. Long runs need thicker cable to keep the drop small.`,
        },
        {
          text: String.raw`The MCB must protect the cable: its rating must not be more than the cable's safe current. A $2.5\ \text{mm}^2$ circuit with a $32\ \text{A}$ MCB could overheat before the MCB trips.`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m01',
      prompt: String.raw`Normal single-phase domestic supply in India is`,
      choices: [String.raw`$110\ \text{V}$, $60\ \text{Hz}$`, String.raw`$230\ \text{V}$, $50\ \text{Hz}$`, String.raw`$400\ \text{V}$, $50\ \text{Hz}$`, String.raw`$230\ \text{V}$, $60\ \text{Hz}$`],
      answer: 1,
      solution: [String.raw`India uses $230\ \text{V}$ phase-to-neutral at $50\ \text{Hz}$. $400\ \text{V}$ is the line voltage between two phases.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m02',
      prompt: String.raw`A light switch must be connected in the`,
      choices: ['neutral wire', 'earth wire', 'phase wire', 'either phase or neutral, it does not matter'],
      answer: 2,
      solution: [String.raw`With the switch in the phase, switching off makes the lamp holder dead. A switch in the neutral leaves the holder live even when the lamp is off.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m03',
      prompt: String.raw`An RCCB trips when`,
      choices: ['the load current exceeds its rating', 'the supply voltage falls', 'phase current and neutral current differ by more than its rating', 'the frequency changes'],
      answer: 2,
      solution: [String.raw`It senses the residual current $I_{\text{phase}} - I_{\text{neutral}}$, which is current leaking to earth.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m04',
      prompt: String.raw`The usual RCCB sensitivity for protecting people against electric shock is`,
      choices: [String.raw`$3\ \text{mA}$`, String.raw`$30\ \text{mA}$`, String.raw`$300\ \text{mA}$`, String.raw`$3\ \text{A}$`],
      answer: 1,
      solution: [String.raw`$30\ \text{mA}$ RCCBs are used for personal protection; $100$/$300\ \text{mA}$ for fire protection.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m05',
      prompt: String.raw`In an MCB, protection against short circuit is given by the`,
      choices: ['bimetal strip', 'magnetic (solenoid) trip', 'fuse wire', 'earth leakage coil'],
      answer: 1,
      solution: [String.raw`A short circuit current is very large, and the magnetic trip acts instantly. The bimetal (thermal) trip handles slow overloads.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m06',
      prompt: String.raw`$1\ \text{kWh}$ is equal to`,
      choices: [String.raw`$3600\ \text{J}$`, String.raw`$36\ \text{kJ}$`, String.raw`$3.6\ \text{MJ}$`, String.raw`$1000\ \text{J}$`],
      answer: 2,
      solution: [String.raw`$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3.6 \times 10^6\ \text{J}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m07',
      prompt: String.raw`The fusing factor of a fuse is always`,
      choices: ['less than 1', 'equal to 1', 'greater than 1', 'zero'],
      answer: 2,
      solution: [String.raw`Fusing factor $=$ minimum fusing current / rated current. The fuse must carry its rated current without melting, so the minimum fusing current is larger: factor $> 1$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m08',
      prompt: String.raw`The main purpose of earthing an appliance is to`,
      choices: ['reduce the electricity bill', 'keep its metal body near earth potential and let a fault current operate the protection', 'increase the supply voltage', 'improve the power factor'],
      answer: 1,
      solution: [String.raw`If the phase touches the body, a large current flows through the earth wire, the MCB/RCCB trips, and the body never stays at a dangerous voltage.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m09',
      prompt: String.raw`The nominal voltage of one lead-acid cell is`,
      choices: [String.raw`$1.2\ \text{V}$`, String.raw`$1.5\ \text{V}$`, String.raw`$2\ \text{V}$`, String.raw`$3.7\ \text{V}$`],
      answer: 2,
      solution: [String.raw`Lead-acid: $2\ \text{V}$ per cell. Ni-Cd: $1.2\ \text{V}$. Dry cell: $1.5\ \text{V}$. Li-ion: about $3.7\ \text{V}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m10',
      prompt: String.raw`Staircase wiring (one lamp controlled from two places) uses`,
      choices: ['two one-way switches in series', 'two two-way switches', 'one two-way switch and one fuse', 'two one-way switches in parallel'],
      answer: 1,
      solution: [String.raw`Two two-way (SPDT) switches joined by two wires let either switch change the lamp's state.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m11',
      prompt: String.raw`The safest and neatest wiring, normally used concealed in new buildings, is`,
      choices: ['cleat wiring', 'casing-capping wiring', 'batten wiring', 'conduit wiring'],
      answer: 3,
      solution: [String.raw`Conduit wiring runs the wires inside PVC or steel pipes, giving mechanical and fire protection.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m12',
      prompt: String.raw`A current of about $1\ \text{mA}$ ($50\ \text{Hz}$) through the body is`,
      choices: ['just perceptible', 'enough to cause ventricular fibrillation', 'enough to stop breathing', 'enough to burn the skin'],
      answer: 0,
      solution: [String.raw`About $1\ \text{mA}$ is the threshold of feeling. Fibrillation needs roughly $50$–$100\ \text{mA}$ or more.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s01',
      prompt: String.raw`A person with wet hands (body resistance $1000\ \Omega$) touches a $230\ \text{V}$ phase. Find the body current in mA.`,
      answer: '230',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I = V/R = 230/1000 = 0.23\ \text{A}$.`, String.raw`$0.23\ \text{A} \times 1000 = 230\ \text{mA}$. Very dangerous.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s02',
      prompt: String.raw`With dry skin the body resistance is $50\ \text{k}\Omega$. Find the current in mA at $230\ \text{V}$.`,
      answer: '4.6',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$50\ \text{k}\Omega = 50\,000\ \Omega$.`, String.raw`$I = 230/50\,000 = 0.0046\ \text{A} = 4.6\ \text{mA}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s03',
      prompt: String.raw`A $1500\ \text{W}$ geyser runs $2$ hours a day for $30$ days. How many units (kWh) does it use?`,
      answer: '90',
      unit: 'kWh',
      tol: 0.01,
      solution: [String.raw`$1500\ \text{W} = 1.5\ \text{kW}$.`, String.raw`Per day: $1.5 \times 2 = 3\ \text{kWh}$.`, String.raw`Month: $3 \times 30 = 90\ \text{kWh}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s04',
      prompt: String.raw`A $100\ \text{W}$ TV runs $5$ h a day for $30$ days. At ₹$6.50$ per unit, what is the cost in rupees?`,
      answer: '97.5',
      unit: '₹',
      tol: 0.01,
      solution: [String.raw`Energy $= 0.1\ \text{kW} \times 5 \times 30 = 15\ \text{kWh}$.`, String.raw`Cost $= 15 \times 6.50 = 97.50$ rupees.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s05',
      prompt: String.raw`A fuse is rated $6\ \text{A}$. Its minimum fusing current is $9\ \text{A}$. Find the fusing factor.`,
      answer: '1.5',
      tol: 0.01,
      solution: [String.raw`Fusing factor $= 9/6 = 1.5$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s06',
      prompt: String.raw`How much energy (in kWh) is stored in a $12\ \text{V}$, $150\ \text{Ah}$ battery?`,
      answer: '1.8',
      unit: 'kWh',
      tol: 0.01,
      solution: [String.raw`Energy $= V \times \text{Ah} = 12 \times 150 = 1800\ \text{Wh}$.`, String.raw`$1800/1000 = 1.8\ \text{kWh}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s07',
      prompt: String.raw`The $12\ \text{V}$, $150\ \text{Ah}$ battery supplies a $90\ \text{W}$ load. Ideally, for how many hours?`,
      answer: '20',
      unit: 'h',
      tol: 0.01,
      solution: [String.raw`Energy $= 1800\ \text{Wh}$.`, String.raw`$t = 1800/90 = 20\ \text{h}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s08',
      prompt: String.raw`A socket is $30\ \text{m}$ from the DB, wired with $2.5\ \text{mm}^2$ copper ($\rho = 1.72 \times 10^{-8}\ \Omega\,\text{m}$). Counting both phase and neutral, find the cable resistance in Ω.`,
      answer: '0.4128',
      unit: 'Ω',
      tol: 0.01,
      hint: String.raw`Total length is out and back: $2 \times 30$ m. $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.`,
      solution: [String.raw`$L = 2 \times 30 = 60\ \text{m}$, $A = 2.5 \times 10^{-6}\ \text{m}^2$.`, String.raw`$R = \dfrac{1.72 \times 10^{-8} \times 60}{2.5 \times 10^{-6}} = 0.4128\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s09',
      prompt: String.raw`Name the device that trips when current leaks from the phase to earth (give its short name).`,
      answer: 'RCCB',
      text: true,
      accept: ['RCD', 'ELCB', 'residual current circuit breaker', 'earth leakage circuit breaker', 'residual current device', 'RCBO'],
      solution: [String.raw`An RCCB (RCD; often called ELCB) compares phase and neutral currents and trips on the difference.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s10',
      prompt: String.raw`Express $5$ units (kWh) of electrical energy in megajoules.`,
      answer: '18',
      unit: 'MJ',
      tol: 0.01,
      solution: [String.raw`$1\ \text{kWh} = 3.6\ \text{MJ}$.`, String.raw`$5 \times 3.6 = 18\ \text{MJ}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s11',
      prompt: String.raw`Phase current is $2.045\ \text{A}$ and neutral current is $2.000\ \text{A}$. Find the leakage current in mA.`,
      answer: '45',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I_{\text{leak}} = 2.045 - 2.000 = 0.045\ \text{A} = 45\ \text{mA}$. A $30\ \text{mA}$ RCCB would trip.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l01',
      prompt: String.raw`A house uses, every day: a $2\ \text{kW}$ geyser for $1$ h; $4$ fans of $60\ \text{W}$ for $10$ h each; $8$ LED bulbs of $10\ \text{W}$ for $5$ h each; and a fridge using $1.4\ \text{kWh}$ per day. Take a $30$-day month and the example tariff: first $100$ units ₹$5$/unit, next $100$ units ₹$6$/unit, above $200$ units ₹$7$/unit.`,
      parts: [
        { prompt: String.raw`(a) Energy used per day (kWh).`, answer: '6.2', unit: 'kWh', tol: 0.01 },
        { prompt: String.raw`(b) Units used in the month.`, answer: '186', unit: 'kWh', tol: 0.01 },
        { prompt: String.raw`(c) Energy charge for the month (₹).`, answer: '1016', unit: '₹', tol: 0.01 },
      ],
      solution: [
        String.raw`Geyser: $2 \times 1 = 2\ \text{kWh}$.`,
        String.raw`Fans: $4 \times 60 \times 10 = 2400\ \text{Wh} = 2.4\ \text{kWh}$.`,
        String.raw`LEDs: $8 \times 10 \times 5 = 400\ \text{Wh} = 0.4\ \text{kWh}$.`,
        String.raw`(a) Total per day: $2 + 2.4 + 0.4 + 1.4 = 6.2\ \text{kWh}$.`,
        String.raw`(b) Month: $6.2 \times 30 = 186$ units.`,
        String.raw`(c) First $100$ units: $100 \times 5 = 500$ rupees. Remaining $186 - 100 = 86$ units at ₹$6$: $86 \times 6 = 516$ rupees.`,
        String.raw`Total $= 500 + 516 = 1016$ rupees.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l02',
      prompt: String.raw`The phase wire inside a metal-bodied washing machine touches its body. Supply $230\ \text{V}$.`,
      parts: [
        { prompt: String.raw`(a) The machine is not earthed. A person with wet hands ($1000\ \Omega$) touches it. Find the body current in mA.`, answer: '230', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`(b) Now the machine is properly earthed and the total fault loop resistance is $4\ \Omega$. Find the fault current in A.`, answer: '57.5', unit: 'A', tol: 0.01 },
        {
          prompt: String.raw`(c) Explain how earthing together with an MCB and a $30\ \text{mA}$ RCCB protects the person.`,
          model: String.raw`With earthing, the metal body is joined to the earth electrode by a low-resistance wire. The fault current ($57.5\ \text{A}$) flows through this wire instead of the person, because the person's resistance is hundreds of times higher. This current is far above the MCB rating, so the magnetic trip opens the circuit almost instantly. The current going to earth also makes the phase and neutral currents unequal; the RCCB senses a difference above $30\ \text{mA}$ and trips in a few tens of milliseconds. The body stays near earth potential and the supply is removed quickly, so no dangerous current passes through the person.`,
          points: ['Earth wire gives a low-resistance path, so the body stays near earth potential', 'Fault current flows through the earth wire, not the person', 'Large fault current trips the MCB (magnetic trip)', 'RCCB senses phase–neutral imbalance above 30 mA and trips quickly'],
        },
      ],
      solution: [
        String.raw`(a) $I = 230/1000 = 0.23\ \text{A} = 230\ \text{mA}$, above the fibrillation level.`,
        String.raw`(b) $I_{\text{fault}} = 230/4 = 57.5\ \text{A}$.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l03',
      prompt: String.raw`An inverter bank uses four batteries, each $12\ \text{V}$, $100\ \text{Ah}$. Two are joined in series to make a string; the two strings are joined in parallel.`,
      parts: [
        { prompt: String.raw`(a) Voltage of the bank.`, answer: '24', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(b) Ah capacity of the bank.`, answer: '200', unit: 'Ah', tol: 0.01 },
        { prompt: String.raw`(c) Energy stored (kWh).`, answer: '4.8', unit: 'kWh', tol: 0.01 },
        { prompt: String.raw`(d) Only $80\%$ of the energy may be used. For how many hours can it run a $400\ \text{W}$ load?`, answer: '9.6', unit: 'h', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) Series: voltages add, $12 + 12 = 24\ \text{V}$. Parallel strings keep $24\ \text{V}$.`,
        String.raw`(b) Series keeps $100\ \text{Ah}$; two strings in parallel add: $100 + 100 = 200\ \text{Ah}$.`,
        String.raw`(c) $24 \times 200 = 4800\ \text{Wh} = 4.8\ \text{kWh}$. (Check: $4 \times 1.2 = 4.8$.)`,
        String.raw`(d) Usable: $0.8 \times 4800 = 3840\ \text{Wh}$. Time $= 3840/400 = 9.6\ \text{h}$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l04',
      prompt: String.raw`A $16\ \text{A}$ power socket is $20\ \text{m}$ from the distribution board, wired with $2.5\ \text{mm}^2$ copper cable ($\rho = 1.72 \times 10^{-8}\ \Omega\,\text{m}$). Supply $230\ \text{V}$.`,
      parts: [
        { prompt: String.raw`(a) Resistance of the cable, counting phase and neutral (Ω).`, answer: '0.2752', unit: 'Ω', tol: 0.01 },
        { prompt: String.raw`(b) Voltage drop at $16\ \text{A}$ (V).`, answer: '4.403', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(c) Drop as a percentage of $230\ \text{V}$.`, answer: '1.914', unit: '%', tol: 0.01 },
        {
          prompt: String.raw`(d) Why must the MCB rating of this circuit not exceed the cable's current-carrying capacity?`,
          model: String.raw`The MCB protects the cable. Heat in the cable is $I^2R$. If the MCB rating is higher than what the cable can safely carry, a current that overheats the cable will not trip the MCB, so the insulation can melt and start a fire. So the MCB is chosen equal to or below the cable rating (e.g. $16\ \text{A}$ for $2.5\ \text{mm}^2$, not $32\ \text{A}$).`,
          points: ['Heat in cable is $I^2R$', 'Too large an MCB lets an overheating current flow without tripping', 'Risk of insulation damage or fire', 'MCB rating chosen at or below the cable rating'],
        },
      ],
      solution: [
        String.raw`(a) $L = 2 \times 20 = 40\ \text{m}$; $R = \dfrac{1.72 \times 10^{-8} \times 40}{2.5 \times 10^{-6}} = 0.2752\ \Omega$.`,
        String.raw`(b) $V = IR = 16 \times 0.2752 = 4.403\ \text{V}$.`,
        String.raw`(c) $\dfrac{4.403}{230} \times 100 = 1.914\%$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l05',
      prompt: String.raw`Fuses and MCBs.`,
      parts: [
        { prompt: String.raw`(a) A fuse wire has rated current $8\ \text{A}$ and minimum fusing current $12\ \text{A}$. Find its fusing factor.`, answer: '1.5', tol: 0.01 },
        {
          prompt: String.raw`(b) Compare a rewirable fuse and an MCB.`,
          model: String.raw`A rewirable fuse is a thin wire that melts on overcurrent; it must be rewired after operating, its operating current is not precise, and a wrong (thicker) wire may be fitted. An MCB has a thermal (bimetal) trip for overload and a magnetic trip for short circuit; it trips accurately and quickly, can simply be switched back on after the fault is cleared, and also works as an ordinary switch to isolate a circuit. The fuse is cheaper; the MCB is safer and more convenient.`,
          points: ['Fuse melts and must be replaced; MCB is reset', 'MCB thermal trip for overload', 'MCB magnetic trip for short circuit', 'MCB operation is more accurate/reliable', 'Fuse is cheaper; MCB can be used as a switch'],
        },
      ],
      solution: [String.raw`(a) $12/8 = 1.5$.`, String.raw`(b) See the model answer.`],
    },
  ],
};

export default chapter;
