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
          text: String.raw`In India, electricity reaches a house as AC (alternating current) at $230\ \text{V}$, $50\ \text{Hz}$, single phase. "$50\ \text{Hz}$" means the voltage goes through $50$ complete cycles every second. In each cycle it is positive for half the time and negative for the other half, so the current reverses direction $100$ times a second.`,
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
          graph: { kind: 'device', preset: 'staircase', caption: String.raw`Tap either switch: each one can turn the lamp on or off, whatever the other is doing.` },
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
            slider: { label: 'k (fuse size)', sym: String.raw`k`, min: 2, max: 20, step: 1, value: 10 },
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
          graph: { kind: 'device', preset: 'rccb', values: { leak: 30, rating: 30 }, caption: String.raw`$5.030\ \text{A}$ out, $5.000\ \text{A}$ back: the $30\ \text{mA}$ difference trips it. Slide the leak below $30\ \text{mA}$ to close it again.` },
        },
        {
          text: String.raw`Example: phase current $5.030\ \text{A}$, neutral current $5.000\ \text{A}$.
$$I_{\text{leak}} = 5.030 - 5.000 = 0.030\ \text{A} = 30\ \text{mA}$$
A $30\ \text{mA}$ RCCB trips. The standard (IS/IEC 61008) allows up to $300$ ms at the rated $30$ mA and $40$ ms at five times it ($150$ mA); real RCCBs usually trip in about $20$–$40$ ms. That is the standard rating for protecting people. $100\ \text{mA}$ or $300\ \text{mA}$ RCCBs are used for protection against fire from leakage.`,
        },
        {
          text: String.raw`ELCB (earth leakage circuit breaker): the older, voltage-operated type has a trip coil connected between the metal body of the equipment and a separate earth electrode. If a fault raises the body voltage (above about $50$ V), current flows through the coil and the breaker trips. It cannot sense leakage that goes to earth by any other path. It is now mostly replaced by the current-operated RCCB, which is why many people still call an RCCB an "ELCB".`,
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
          graph: { kind: 'device', preset: 'earthing', values: { Rbody: 1000 }, caption: String.raw`Wet hand ($1\ \text{k}\Omega$): $230\ \text{mA}$ through the body. Switch on the earth wire to see the next step: a $57.5\ \text{A}$ fault current trips the MCB.` },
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
          text: String.raw`Plate earthing: a copper or galvanised iron (GI) plate (about $60\ \text{cm} \times 60\ \text{cm}$) is buried vertically at a depth of about $1.5$–$3$ m, in moist soil. The pit is filled with alternate layers of charcoal and salt, which keep the soil moist and lower its resistance. A GI wire or strip joins the plate to the earth bus of the house; a pipe from the surface is used to pour water in summer.`,
        },
        {
          text: String.raw`Pipe earthing: a GI pipe with holes is driven vertically into the ground and surrounded by charcoal and salt. It is cheaper than plate earthing and is the most common type for houses. Water poured down the pipe keeps the surrounding soil moist.`,
        },
        {
          text: String.raw`The earth electrode's resistance should be as low as possible: a few ohms at most (below about $5\ \Omega$ is a common target for houses, lower for substations). Dry soil raises it, so earth pits are watered and checked with an earth tester.`,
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
            slider: { label: 'energy stored (Wh)', sym: String.raw`E`, min: 300, max: 2400, step: 100, value: 1200 },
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
      type: 'short', level: 'easy',
      id: 'wiring-safety-s01',
      prompt: String.raw`A person with wet hands (body resistance $1000\ \Omega$) touches a $230\ \text{V}$ phase. Find the body current in mA.`,
      answer: '230',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I = V/R = 230/1000 = 0.23\ \text{A}$.`, String.raw`$0.23\ \text{A} \times 1000 = 230\ \text{mA}$. Very dangerous.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'wiring-safety-s05',
      prompt: String.raw`A fuse is rated $6\ \text{A}$. Its minimum fusing current is $9\ \text{A}$. Find the fusing factor.`,
      answer: '1.5',
      tol: 0.01,
      solution: [String.raw`Fusing factor $= 9/6 = 1.5$.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'wiring-safety-s09',
      prompt: String.raw`Name the device that trips when current leaks from the phase to earth (give its short name).`,
      answer: 'RCCB',
      text: true,
      accept: ['RCD', 'ELCB', 'residual current circuit breaker', 'earth leakage circuit breaker', 'residual current device', 'RCBO'],
      solution: [String.raw`An RCCB (RCD; often called ELCB) compares phase and neutral currents and trips on the difference.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'wiring-safety-s10',
      prompt: String.raw`Express $5$ units (kWh) of electrical energy in megajoules.`,
      answer: '18',
      unit: 'MJ',
      tol: 0.01,
      solution: [String.raw`$1\ \text{kWh} = 3.6\ \text{MJ}$.`, String.raw`$5 \times 3.6 = 18\ \text{MJ}$.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'long', level: 'medium',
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
      type: 'long', level: 'medium',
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
    // ───────── Added: medium ─────────
    {
      type: 'mcq', level: 'medium',
      id: 'wiring-safety-m13',
      prompt: String.raw`A $2\ \text{kW}$ heater and a $1\ \text{kW}$ iron run together on one $230\ \text{V}$ circuit. The smallest standard MCB that will not trip is`,
      choices: [String.raw`$6\ \text{A}$`, String.raw`$10\ \text{A}$`, String.raw`$16\ \text{A}$`, String.raw`$32\ \text{A}$`],
      answer: 2,
      solution: [String.raw`Total power $= 3000\ \text{W}$.`, String.raw`$I = P/V = 3000/230 = 13.04\ \text{A}$.`, String.raw`$6$ and $10\ \text{A}$ are too small; the next standard size is $16\ \text{A}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s12',
      prompt: String.raw`A $12\ \text{V}$, $150\ \text{Ah}$ battery is $40\%$ charged. The charger gives $15\ \text{A}$, but only $80\%$ of the charge put in is stored. How many hours to full charge?`,
      answer: '7.5',
      unit: 'h',
      tol: 0.01,
      solution: [String.raw`Charge still needed: $60\%$ of $150 = 90\ \text{Ah}$.`, String.raw`Effective charging current: $0.8 \times 15 = 12\ \text{A}$.`, String.raw`$t = 90/12 = 7.5\ \text{h}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s13',
      prompt: String.raw`A home uses $120$ units in a month. Tariff: first $100$ units ₹$5$/unit, the rest ₹$6$/unit, plus a fixed charge of ₹$50$. Find the bill in rupees.`,
      answer: '670',
      unit: '₹',
      tol: 0.01,
      solution: [String.raw`First $100$ units: $100 \times 5 = 500$.`, String.raw`Next $20$ units: $20 \times 6 = 120$.`, String.raw`Bill $= 500 + 120 + 50 = 670$ rupees.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'wiring-safety-s14',
      prompt: String.raw`A fault current of $10\ \text{A}$ flows to ground through an earth electrode of resistance $5\ \Omega$, so the appliance body rises above ground. A person ($1000\ \Omega$) standing on the ground touches the body. Find the approximate current through the person in mA.`,
      answer: '50',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`Body voltage above ground: $V = I R_{\text{earth}} = 10 \times 5 = 50\ \text{V}$.`, String.raw`Person current: $50/1000 = 0.05\ \text{A} = 50\ \text{mA}$.`, String.raw`That is dangerous: a low earth resistance (and an RCCB) matters.`],
    },
    // ───────── Added: hard ─────────
    {
      type: 'mcq', level: 'hard',
      id: 'wiring-safety-m14',
      prompt: String.raw`Two cables of equal length: copper $2.5\ \text{mm}^2$ ($\rho = 1.72 \times 10^{-8}\ \Omega\,\text{m}$) and aluminium $4\ \text{mm}^2$ ($\rho = 2.82 \times 10^{-8}\ \Omega\,\text{m}$). Which has the lower resistance?`,
      choices: ['Copper, by about 2%', 'Aluminium, by about 2%', 'Both exactly equal', 'Aluminium, by about 60%'],
      answer: 0,
      solution: [String.raw`$R = \rho L/A$, so with equal $L$ compare $\rho/A$.`, String.raw`Copper: $1.72/2.5 = 0.688$. Aluminium: $2.82/4 = 0.705$.`, String.raw`Copper is lower by $\dfrac{0.705 - 0.688}{0.705} \approx 2.4\%$. Aluminium needs about $1.6$ times the area to match copper.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'wiring-safety-m15',
      prompt: String.raw`Ten $60\ \text{W}$ bulbs are replaced by ten $9\ \text{W}$ LEDs. They run $6$ h a day for $30$ days at ₹$7$ per unit. The monthly saving is about`,
      choices: ['₹113', '₹643', '₹756', '₹64'],
      answer: 1,
      solution: [String.raw`Power saved: $10 \times (60 - 9) = 510\ \text{W} = 0.51\ \text{kW}$.`, String.raw`Energy saved: $0.51 \times 6 \times 30 = 91.8\ \text{kWh}$.`, String.raw`Saving: $91.8 \times 7 = 642.6 \approx 643$ rupees.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'wiring-safety-s15',
      prompt: String.raw`A $3\ \text{kW}$, $230\ \text{V}$ load is $40\ \text{m}$ from the DB. The voltage drop must not exceed $3\%$. Find the minimum copper cross-section in $\text{mm}^2$ ($\rho = 1.72 \times 10^{-8}\ \Omega\,\text{m}$, count phase and neutral).`,
      answer: '2.601',
      unit: 'mm²',
      tol: 0.01,
      solution: [
        String.raw`Current: $I = 3000/230 = 13.04\ \text{A}$.`,
        String.raw`Allowed drop: $0.03 \times 230 = 6.9\ \text{V}$, so $R_{\max} = 6.9/13.04 = 0.529\ \Omega$.`,
        String.raw`Length out and back: $L = 80\ \text{m}$.`,
        String.raw`$A = \dfrac{\rho L}{R} = \dfrac{1.72 \times 10^{-8} \times 80}{0.529} = 2.60 \times 10^{-6}\ \text{m}^2 = 2.60\ \text{mm}^2$.`,
        String.raw`In practice choose the next standard size, $4\ \text{mm}^2$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'wiring-safety-s16',
      prompt: String.raw`A $24\ \text{V}$, $200\ \text{Ah}$ battery bank feeds a $500\ \text{W}$ load through an inverter of efficiency $85\%$. Only $80\%$ of the stored energy may be used. Find the backup time in hours.`,
      answer: '6.528',
      unit: 'h',
      tol: 0.01,
      solution: [String.raw`Stored: $24 \times 200 = 4800\ \text{Wh}$.`, String.raw`Usable at the battery: $0.8 \times 4800 = 3840\ \text{Wh}$.`, String.raw`Reaching the load: $0.85 \times 3840 = 3264\ \text{Wh}$.`, String.raw`$t = 3264/500 = 6.53\ \text{h}$.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'wiring-safety-s17',
      prompt: String.raw`A $230\ \text{V}$ house has its own earth electrode of $20\ \Omega$; the supply neutral is earthed at the substation through $5\ \Omega$. The phase touches an earthed appliance body. Find the touch voltage (body to ground) in V.`,
      answer: '184',
      unit: 'V',
      tol: 0.01,
      hint: String.raw`The fault current returns through both earth resistances in series.`,
      solution: [
        String.raw`Fault loop: $20 + 5 = 25\ \Omega$, so $I_f = 230/25 = 9.2\ \text{A}$.`,
        String.raw`Body voltage $=$ drop in the house electrode: $9.2 \times 20 = 184\ \text{V}$.`,
        String.raw`$9.2\ \text{A}$ will not trip a $16\ \text{A}$ MCB, so the body stays at a deadly voltage. Only an RCCB (it sees $9.2\ \text{A}$ of leakage) clears this fault.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'wiring-safety-m16',
      prompt: String.raw`An air conditioner takes a large current for a moment when its compressor starts. Which MCB type suits its circuit?`,
      choices: ['Type B (trips at 3–5 times rated current)', 'Type C (trips at 5–10 times rated current)', 'A 30 mA RCCB alone', 'A rewirable fuse of twice the rating'],
      answer: 1,
      solution: [String.raw`A Type B MCB may trip on the starting surge, because the surge can exceed 5 times the rated current.`, String.raw`Type C trips magnetically only at 5–10 times rated current, so it rides through the starting current but still clears a short circuit.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'wiring-safety-m17',
      prompt: String.raw`Why has the current-operated RCCB replaced the old voltage-operated ELCB?`,
      choices: [
        'The ELCB trips only when the body voltage rises, and misses leakage that returns to earth by another path',
        'The ELCB cannot carry the normal load current',
        'The RCCB also protects against overload',
        'The RCCB also trips on a short circuit between phase and neutral',
      ],
      answer: 0,
      solution: [String.raw`A voltage-operated ELCB has its trip coil between the equipment body and a separate earth electrode. It trips only if a fault current flows through that coil path.`, String.raw`An RCCB compares phase and neutral current, so it sees any leakage to earth, whatever path it takes (for example through a person). Neither device protects against overload; the MCB does that.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l06',
      prompt: String.raw`A kitchen circuit on $230\ \text{V}$ feeds an induction cooktop ($2\ \text{kW}$), a microwave ($1.2\ \text{kW}$) and a kettle ($1.5\ \text{kW}$), all possibly on together. The DB is $25\ \text{m}$ away and the cable is $4\ \text{mm}^2$ copper ($\rho = 1.72 \times 10^{-8}\ \Omega\,\text{m}$).`,
      parts: [
        { prompt: String.raw`(a) Total current with everything on.`, answer: '20.43', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(b) Choose the MCB from the standard sizes $16$, $25$, $32\ \text{A}$ (smallest that does not trip).`, answer: '25', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Voltage drop in the cable (phase and neutral) at full load.`, answer: '4.393', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(d) Drop as a percentage of $230\ \text{V}$.`, answer: '1.910', unit: '%', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $P = 2000 + 1200 + 1500 = 4700\ \text{W}$; $I = 4700/230 = 20.43\ \text{A}$.`,
        String.raw`(b) $16\ \text{A}$ is below $20.43\ \text{A}$, so the smallest suitable is $25\ \text{A}$ (and $4\ \text{mm}^2$ copper can carry it).`,
        String.raw`(c) $R = \dfrac{1.72 \times 10^{-8} \times 50}{4 \times 10^{-6}} = 0.215\ \Omega$; drop $= 20.43 \times 0.215 = 4.393\ \text{V}$.`,
        String.raw`(d) $\dfrac{4.393}{230} \times 100 = 1.91\%$, within the usual $3\%$ limit.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'wiring-safety-l07',
      prompt: String.raw`RCCB limits. A $30\ \text{mA}$ RCCB protects a $230\ \text{V}$ circuit.`,
      parts: [
        { prompt: String.raw`(a) Find the smallest body resistance for which a person touching the phase (with the return through earth) would carry less than $30\ \text{mA}$. Answer in Ω.`, answer: '7666.7', unit: 'Ω', tol: 0.01 },
        { prompt: String.raw`(b) The phase current is $5.62\ \text{A}$ and the neutral current is $5.60\ \text{A}$. Find the leakage current in mA.`, answer: '20', unit: 'mA', tol: 0.01 },
        {
          prompt: String.raw`(c) A person standing on a dry wooden stool touches the phase with one hand and the neutral with the other. Will the RCCB trip? Explain.`,
          model: String.raw`No. The current goes in through the phase, through the person and back through the neutral, so phase and neutral currents stay equal. The RCCB only measures the difference $I_{\text{phase}} - I_{\text{neutral}}$ (current leaking to earth), which is zero here. To the RCCB the person looks like an ordinary load, so it does not trip; and the MCB does not trip either because the current (a few hundred mA) is far below its rating. An RCCB protects only against phase-to-earth shocks.`,
          points: ['Current returns through the neutral, so phase and neutral currents are equal', 'RCCB senses only the difference (earth leakage)', 'Person acts like a normal load, so no trip', 'MCB does not trip on such a small current'],
        },
      ],
      solution: [
        String.raw`(a) $R = V/I = 230/0.030 = 7667\ \Omega$. Wet skin ($\approx 1000\ \Omega$) is far below this, so the RCCB must act.`,
        String.raw`(b) $5.62 - 5.60 = 0.02\ \text{A} = 20\ \text{mA}$: below $30\ \text{mA}$, so it does not trip (but it is a warning sign).`,
        String.raw`(c) See the model answer.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Indian domestic supply`, back: String.raw`Single phase $230\ \text{V}$, $50\ \text{Hz}$ (phase to neutral). Three-phase line voltage $400\ \text{V}$.` },
    { front: String.raw`Phase, neutral, earth`, back: String.raw`Phase (live) carries the supply, neutral is the return path, earth is a safety path that normally carries no current. Switches and fuses go in the phase.` },
    { front: String.raw`Wiring types`, back: String.raw`Cleat (temporary), casing-capping, batten, conduit (surface or concealed; safest, used in new buildings).` },
    { front: String.raw`Fusing factor`, back: String.raw`$\dfrac{\text{minimum fusing current}}{\text{rated current}}$, always $> 1$.` },
    { front: String.raw`MCB trips`, back: String.raw`Thermal (bimetal) trip: slow, for overload. Magnetic (solenoid) trip: instant, for short circuit. Reset by switching on.` },
    { front: String.raw`RCCB / ELCB`, back: String.raw`Trips when $I_{\text{phase}} - I_{\text{neutral}}$ (leakage to earth) exceeds its rating: $30\ \text{mA}$ for people, $100$/$300\ \text{mA}$ for fire.` },
    { front: String.raw`Effects of body current (50 Hz)`, back: String.raw`$\approx 1\ \text{mA}$ felt; $\approx 10$–$20\ \text{mA}$ cannot let go; $\approx 50$–$100\ \text{mA}$ and above, ventricular fibrillation.` },
    { front: String.raw`Why earthing`, back: String.raw`Keeps exposed metal near earth potential and gives a low-resistance path so a fault current trips the MCB/RCCB quickly. Types: pipe and plate earthing.` },
    { front: String.raw`Energy and units`, back: String.raw`$E = Pt$. $1\ \text{unit} = 1\ \text{kWh} = 3.6\ \text{MJ}$. Convert watts to kW before multiplying by hours.` },
    { front: String.raw`Slab tariff`, back: String.raw`Charge each block of units at its own rate (first 100 at one rate, next 100 at the next, ...), then add fixed charges.` },
    { front: String.raw`Battery energy`, back: String.raw`$E = V \times \text{Ah}$ (Wh). Series: volts add, Ah same. Parallel: Ah add, volts same.` },
    { front: String.raw`Cell voltages`, back: String.raw`Lead-acid $2\ \text{V}$, Ni-Cd $1.2\ \text{V}$, dry (Leclanché) $1.5\ \text{V}$, Li-ion about $3.7\ \text{V}$ per cell.` },
    { front: String.raw`Cable resistance and drop`, back: String.raw`$R = \rho L/A$ with $L$ = out and back ($2\times$ the run), $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$. Drop $= IR$, keep under about $3\%$.` },
  ],
  examSet: [
    {
      id: 'wiring-safety-ex1', marks: 5,
      prompt: String.raw`Explain the working principle of an RCCB (residual current circuit breaker). Why is a $30\ \text{mA}$ RCCB used in houses?`,
      model: String.raw`The phase and neutral wires both pass through a toroidal (ring) core. In a healthy circuit the current going out in the phase equals the current returning in the neutral, so their magnetic fields cancel and the core has no net flux.

If some current leaks to earth (for example through a person or damaged insulation), the neutral current is less than the phase current. The difference (residual current) produces a net flux in the core, which induces a voltage in a sensing (search) coil wound on it. This energises a trip relay that opens both phase and neutral contacts, typically in about $20$–$40\ \text{ms}$ (the standard allows up to $300$ ms at the rated current).

$30\ \text{mA}$ is chosen because currents above roughly $30$–$50\ \text{mA}$ through the body can cause ventricular fibrillation; tripping below this, quickly, protects people. A test button creates an artificial imbalance to check that it works.`,
      points: [String.raw`Phase and neutral pass through a toroidal core`, String.raw`Healthy circuit: equal currents, fluxes cancel`, String.raw`Leakage to earth gives a residual current and net flux`, String.raw`Sensing coil and relay trip both poles quickly`, String.raw`30 mA chosen to stay below the fibrillation level`],
    },
    {
      id: 'wiring-safety-ex2', marks: 5,
      prompt: String.raw`A household uses daily: $3$ fans of $75\ \text{W}$ for $8$ h, $6$ LED lamps of $12\ \text{W}$ for $6$ h and a $1.5\ \text{kW}$ air conditioner for $4$ h. For a $30$-day month find the units consumed and the bill. Tariff: first $100$ units ₹$5$, next $100$ units ₹$6$, above $200$ units ₹$7$, fixed charge ₹$60$.`,
      model: String.raw`Fans: $3 \times 75 \times 8 = 1800\ \text{Wh} = 1.8\ \text{kWh}$.
LEDs: $6 \times 12 \times 6 = 432\ \text{Wh} = 0.432\ \text{kWh}$.
AC: $1.5 \times 4 = 6\ \text{kWh}$.
Daily total $= 8.232\ \text{kWh}$; monthly $= 8.232 \times 30 = 246.96$ units.

Bill: first $100$ units $= 500$; next $100$ units $= 600$; remaining $46.96$ units $\times 7 = 328.72$.
Energy charge $= 1428.72$; with fixed charge, total $=$ ₹$1488.72$.`,
      points: [String.raw`Each appliance's daily energy in kWh`, String.raw`Daily total 8.232 kWh`, String.raw`Monthly units 246.96`, String.raw`Slab-wise charges 500 + 600 + 328.72`, String.raw`Total with fixed charge ₹1488.72`],
    },
    {
      id: 'wiring-safety-ex3', marks: 5,
      prompt: String.raw`What is earthing? Why is it necessary? Briefly describe pipe earthing.`,
      model: String.raw`Earthing means connecting the non-current-carrying metal parts of equipment (body, frame, enclosure) to the general mass of earth through a low-resistance conductor.

Need: (1) if a phase wire touches the metal body, the fault current flows to earth through the earth wire instead of through a person; (2) the large fault current quickly operates the fuse/MCB/RCCB; (3) the body stays near earth potential, so touch voltage is low; (4) it also protects against lightning and static charge.

Pipe earthing: a galvanised iron pipe (about $38\ \text{mm}$ diameter, $2$–$3\ \text{m}$ long) with holes is buried vertically in moist ground, surrounded by alternate layers of charcoal and salt to keep the soil moist and its resistance low. The earth wire is clamped to the top of the pipe in a small chamber, and water is poured through a funnel in dry weather. The earth resistance should be low (a few ohms).`,
      points: [String.raw`Definition: metal parts joined to earth by a low-resistance path`, String.raw`Fault current bypasses the person`, String.raw`Large fault current operates fuse/MCB/RCCB`, String.raw`Pipe earthing: GI pipe buried vertically`, String.raw`Charcoal and salt layers, watering to keep resistance low`],
    },
    {
      id: 'wiring-safety-ex4', marks: 15,
      prompt: String.raw`(a) Compare a rewirable fuse, an MCB and an RCCB as protective devices. [6]
(b) A $2.5\ \text{kW}$, $230\ \text{V}$ load is supplied by a sub-circuit $30\ \text{m}$ from the distribution board, using $2.5\ \text{mm}^2$ copper cable ($\rho = 1.72 \times 10^{-8}\ \Omega\,\text{m}$). Find the load current, the cable resistance (phase and neutral), the voltage drop and its percentage, and the power lost in the cable. Suggest a suitable MCB rating. [9]`,
      model: String.raw`(a) Fuse: a thin wire that melts on overcurrent; cheap; must be rewired after a fault; operating current not precise; gives no earth-leakage protection.
MCB: thermal (bimetal) trip for overload and magnetic trip for short circuit; accurate and fast; reset by a switch; can isolate the circuit; no earth-leakage protection.
RCCB: senses the difference between phase and neutral current; trips at $30\ \text{mA}$ leakage to protect people from shock and fire; does not protect against overload or short circuit (so it is used together with an MCB).

(b) $I = 2500/230 = 10.87\ \text{A}$.
$L = 2 \times 30 = 60\ \text{m}$, $A = 2.5 \times 10^{-6}\ \text{m}^2$: $R = \dfrac{1.72 \times 10^{-8} \times 60}{2.5 \times 10^{-6}} = 0.4128\ \Omega$.
Drop $= 10.87 \times 0.4128 = 4.49\ \text{V}$, i.e. $\dfrac{4.49}{230} \times 100 = 1.95\%$ (acceptable, under $3\%$).
Loss $= I^2R = 10.87^2 \times 0.4128 = 48.8\ \text{W}$.
MCB: next standard size above $10.87\ \text{A}$ and within the cable rating: $16\ \text{A}$.`,
      points: [String.raw`Fuse: melts, must be replaced, imprecise`, String.raw`MCB: thermal and magnetic trips, resettable`, String.raw`RCCB: senses leakage, 30 mA, no overload protection`, String.raw`$I = 10.87$ A`, String.raw`$R = 0.4128\ \Omega$ using 60 m`, String.raw`Drop 4.49 V, 1.95%`, String.raw`Loss 48.8 W`, String.raw`16 A MCB`],
    },
    {
      id: 'wiring-safety-ex5', marks: 15,
      prompt: String.raw`(a) What is an electric shock? Describe the effects of different levels of $50\ \text{Hz}$ current through the human body and the factors that decide how severe a shock is. [5]
(b) A $48\ \text{V}$, $9.6\ \text{kWh}$ battery bank is to be built from $12\ \text{V}$, $100\ \text{Ah}$ batteries. (i) How many batteries are needed and how are they connected? (ii) Find the Ah rating of the bank. (iii) Find the backup time for a $1.2\ \text{kW}$ load if only $80\%$ of the energy may be used and the inverter efficiency is $90\%$. [10]`,
      model: String.raw`(a) An electric shock is the physiological effect of current passing through the body when it becomes part of a circuit. Effects (approximate): $1\ \text{mA}$ just felt; $5$–$10\ \text{mA}$ painful; $10$–$20\ \text{mA}$ muscles contract and the person cannot let go; $50$–$100\ \text{mA}$ and above may cause ventricular fibrillation and death; larger currents cause burns. Severity depends on the size of current (set by voltage and body resistance: wet skin is far lower), the path (hand to hand or hand to foot through the heart is worst), the duration, and the frequency.

(b) (i) Series batteries for $48\ \text{V}$: $48/12 = 4$ in one string. One string stores $48 \times 100 = 4.8\ \text{kWh}$, so $9.6/4.8 = 2$ strings in parallel. Total $4 \times 2 = 8$ batteries.
(ii) Parallel strings add Ah: $2 \times 100 = 200\ \text{Ah}$ (check $48 \times 200 = 9600\ \text{Wh}$).
(iii) Energy to the load $= 9600 \times 0.8 \times 0.9 = 6912\ \text{Wh}$; time $= 6912/1200 = 5.76\ \text{h}$.`,
      points: [String.raw`Definition of shock`, String.raw`Current levels: 1 mA felt, 10–20 mA can't let go, 50–100 mA fibrillation`, String.raw`Factors: current, path, duration, body resistance`, String.raw`4 in series per string`, String.raw`2 strings in parallel, 8 batteries`, String.raw`Bank rating 200 Ah`, String.raw`Backup 5.76 h`],
    },
  ],
};

export default chapter;
