import type { Chapter } from '../../../types';

// One small network is reused across lessons 2-5 so the student sees every method give the same answer:
// 10 V source between A (+) and G; 2 Ω between A and B; 4 Ω between B and G; 2 Ω between B and C; 6 V source between C (+) and G.
const NET = String.raw`Nodes A, B, C and a bottom node G (ground, $0\ \text{V}$).
- A $10\ \text{V}$ source between A and G, with $+$ at A.
- $R_1 = 2\ \Omega$ between A and B.
- $R_2 = 4\ \Omega$ between B and G.
- $R_3 = 2\ \Omega$ between B and C.
- A $6\ \text{V}$ source between C and G, with $+$ at C.`;

const chapter: Chapter = {
  id: 'dc-circuits',
  title: 'DC circuits',
  blurb: 'Sources, Ohm, KCL and KVL, mesh and nodal analysis, superposition, Thevenin, Norton, maximum power, star-delta, RC and RL transients.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'basics',
      title: 'Ohm, series-parallel, sources, KCL and KVL',
      steps: [
        {
          text: String.raw`Ohm's law: the current through a resistor is proportional to the voltage across it.
$$V = IR$$
Example: $12\ \text{V}$ across $4\ \Omega$ gives $I = 12/4 = 3\ \text{A}$.`,
        },
        {
          text: String.raw`Series: the same current flows through each resistor, and resistances add.
$$R_{\text{eq}} = R_1 + R_2 + R_3$$
$2, 3, 5\ \Omega$ in series across $20\ \text{V}$: $R_{\text{eq}} = 10\ \Omega$, $I = 20/10 = 2\ \text{A}$.`,
        },
        {
          text: String.raw`Voltage divider: each resistor in series gets a share of the voltage in proportion to its resistance, $V_k = I R_k$.
$$V_2 = 2 \times 2 = 4\ \text{V}, \quad V_3 = 2 \times 3 = 6\ \text{V}, \quad V_5 = 2 \times 5 = 10\ \text{V}$$
Check: $4 + 6 + 10 = 20\ \text{V}$. For two resistors: $V_1 = V\dfrac{R_1}{R_1 + R_2}$.`,
        },
        {
          text: String.raw`Parallel: the same voltage is across each resistor, and reciprocals add.
$$\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2}, \qquad \text{for two: } R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}$$
$6\ \Omega \parallel 3\ \Omega = \dfrac{6 \times 3}{6 + 3} = \dfrac{18}{9} = 2\ \Omega$.`,
        },
        {
          text: String.raw`Current divider (two branches): the current splits, more going through the smaller resistance.
$$I_1 = I \frac{R_2}{R_1 + R_2}$$
$9\ \text{A}$ into $6\ \Omega \parallel 3\ \Omega$: $I_6 = 9 \times \dfrac{3}{9} = 3\ \text{A}$, $I_3 = 9 \times \dfrac{6}{9} = 6\ \text{A}$.`,
        },
        {
          text: String.raw`Sources.
- Ideal voltage source: fixed voltage whatever the current. Internal resistance $0$.
- Ideal current source: fixed current whatever the voltage. Internal resistance infinite.
- Practical voltage source (a battery): EMF $E$ in series with a small internal resistance $r$.`,
        },
        {
          text: String.raw`Practical source example: $E = 12\ \text{V}$, $r = 0.5\ \Omega$, load $R = 5.5\ \Omega$.
$$I = \frac{E}{R + r} = \frac{12}{5.5 + 0.5} = \frac{12}{6} = 2\ \text{A}$$
Terminal voltage: $V = E - Ir = 12 - 2 \times 0.5 = 11\ \text{V}$. It falls as the load current rises.`,
        },
        {
          text: String.raw`Source conversion: a voltage source $E$ in series with $R$ is the same, as seen from outside, as a current source $E/R$ in parallel with the same $R$.
$12\ \text{V}$ in series with $4\ \Omega$ $\;\Longleftrightarrow\;$ $3\ \text{A}$ in parallel with $4\ \Omega$.`,
        },
        {
          text: String.raw`Kirchhoff's current law (KCL): at any node, total current entering = total current leaving. (Charge cannot pile up.)
Example: $5\ \text{A}$ enters a node; $2\ \text{A}$ and $1\ \text{A}$ leave by two branches. The third branch carries
$$5 - 2 - 1 = 2\ \text{A} \text{ leaving}.$$`,
        },
        {
          text: String.raw`Kirchhoff's voltage law (KVL): around any closed loop, the sum of voltage rises = the sum of voltage drops. (Energy is conserved.)
Sign rule: going through a source from $-$ to $+$ is a rise; going through a resistor in the direction of current is a drop $IR$.`,
        },
        {
          text: String.raw`KVL example: a $20\ \text{V}$ source with $2\ \Omega$ and $3\ \Omega$ in one loop, current $I$.
$$20 = 2I + 3I = 5I \quad \Rightarrow \quad I = 4\ \text{A}$$`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'mesh-nodal',
      title: 'Mesh and nodal analysis',
      steps: [
        {
          text: String.raw`We now solve one network by several methods. Read it carefully:
${NET}
So the left loop is: 10 V source, $R_1$, $R_2$. The right loop is: $R_2$, $R_3$, 6 V source. $R_2$ is shared.`,
        },
        {
          text: String.raw`Nodal analysis: pick a reference node (G $= 0$). Unknown node voltages are the other nodes not fixed by a source. Here $V_A = 10\ \text{V}$ and $V_C = 6\ \text{V}$ are fixed by the sources, so only $V_B$ is unknown. With $n$ nodes we need at most $n - 1$ KCL equations.`,
        },
        {
          text: String.raw`KCL at B: write every current leaving B as (voltage at B $-$ voltage at the other end)/resistance, and set the total to $0$.
$$\frac{V_B - 10}{2} + \frac{V_B - 0}{4} + \frac{V_B - 6}{2} = 0$$`,
        },
        {
          text: String.raw`Multiply every term by $4$ to clear fractions:
$$2(V_B - 10) + V_B + 2(V_B - 6) = 0$$
$$2V_B - 20 + V_B + 2V_B - 12 = 0$$
$$5V_B - 32 = 0 \quad \Rightarrow \quad V_B = 6.4\ \text{V}$$`,
        },
        {
          text: String.raw`Branch currents:
- In $R_1$ (A to B): $\dfrac{10 - 6.4}{2} = 1.8\ \text{A}$.
- In $R_2$ (B to G): $\dfrac{6.4}{4} = 1.6\ \text{A}$.
- In $R_3$ (B to C): $\dfrac{6.4 - 6}{2} = 0.2\ \text{A}$ (it flows into the $+$ of the 6 V source, charging it).
Check KCL: $1.8 = 1.6 + 0.2$ ✓.`,
        },
        {
          text: String.raw`Mesh analysis: give each window (mesh) its own clockwise current. Mesh 1 (left) current $i_1$, mesh 2 (right) current $i_2$. The shared resistor $R_2$ carries $i_1 - i_2$ (downward, B to G). Then apply KVL to each mesh.`,
        },
        {
          text: String.raw`Mesh 1, going clockwise: up through the 10 V source ($-$ to $+$, rise of $10$), then A to B through $R_1$ (drop $2i_1$), then B to G through $R_2$ (drop $4(i_1 - i_2)$).
$$10 = 2i_1 + 4(i_1 - i_2) \quad \Rightarrow \quad 6i_1 - 4i_2 = 10$$`,
        },
        {
          text: String.raw`Mesh 2, clockwise: B to C through $R_3$ (drop $2i_2$), C down to G through the 6 V source ($+$ to $-$, a drop of $6$), then G up to B through $R_2$ (drop $4(i_2 - i_1)$).
$$0 = 2i_2 + 6 + 4(i_2 - i_1) \quad \Rightarrow \quad -4i_1 + 6i_2 = -6$$`,
        },
        {
          text: String.raw`Solve the pair with Cramer's rule (determinants, as in maths).
$$\Delta = \begin{vmatrix} 6 & -4 \\ -4 & 6 \end{vmatrix} = 36 - 16 = 20$$
$$i_1 = \frac{\begin{vmatrix} 10 & -4 \\ -6 & 6 \end{vmatrix}}{20} = \frac{60 - 24}{20} = 1.8\ \text{A}, \qquad i_2 = \frac{\begin{vmatrix} 6 & 10 \\ -4 & -6 \end{vmatrix}}{20} = \frac{-36 + 40}{20} = 0.2\ \text{A}$$`,
        },
        {
          text: String.raw`Current in $R_2 = i_1 - i_2 = 1.8 - 0.2 = 1.6\ \text{A}$, and $V_B = 4 \times 1.6 = 6.4\ \text{V}$. Same as nodal ✓.
Which to choose? Mesh: unknowns = number of meshes (good with voltage sources). Nodal: unknowns = nodes $- 1$ (good with current sources).`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'superposition',
      title: 'Superposition theorem',
      steps: [
        {
          text: String.raw`Superposition: in a linear circuit with several sources, the current (or voltage) in any element = the sum of the currents due to each source acting alone. While one source acts, the others are "killed":
- a voltage source is replaced by a short circuit,
- a current source is replaced by an open circuit.
(Keep any internal resistance in place.)`,
        },
        {
          text: String.raw`Same network as before:
${NET}
Find the current in $R_2$ by superposition.`,
        },
        {
          text: String.raw`Step 1: only the 10 V source. Short the 6 V source, so C is joined to G. Now $R_2$ (B to G) and $R_3$ (B to C = G) are in parallel:
$$R_2 \parallel R_3 = \frac{4 \times 2}{4 + 2} = \frac{4}{3}\ \Omega$$
Total seen by the 10 V source: $2 + \dfrac{4}{3} = \dfrac{10}{3}\ \Omega$, so $I = 10 \div \dfrac{10}{3} = 3\ \text{A}$.`,
        },
        {
          text: String.raw`Voltage at B: $3 \times \dfrac{4}{3} = 4\ \text{V}$. Current in $R_2$:
$$I_2' = \frac{4}{4} = 1\ \text{A (downward)}$$`,
        },
        {
          text: String.raw`Step 2: only the 6 V source. Short the 10 V source, so A is joined to G. Now $R_1$ and $R_2$ are in parallel:
$$R_1 \parallel R_2 = \frac{2 \times 4}{2 + 4} = \frac{4}{3}\ \Omega$$
Total: $2 + \dfrac{4}{3} = \dfrac{10}{3}\ \Omega$, so $I = 6 \div \dfrac{10}{3} = 1.8\ \text{A}$.`,
        },
        {
          text: String.raw`Voltage at B: $1.8 \times \dfrac{4}{3} = 2.4\ \text{V}$. Current in $R_2$:
$$I_2'' = \frac{2.4}{4} = 0.6\ \text{A (downward)}$$`,
        },
        {
          text: String.raw`Step 3: add (both are downward):
$$I_2 = 1 + 0.6 = 1.6\ \text{A}$$
Same as mesh and nodal ✓. If the two parts were in opposite directions, we would subtract.`,
        },
        {
          text: String.raw`Warning: superposition works for currents and voltages, not for power, because power $I^2R$ is not linear. Here $(1)^2 \times 4 + (0.6)^2 \times 4 = 5.44\ \text{W}$, but the true power is $(1.6)^2 \times 4 = 10.24\ \text{W}$.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'thevenin-norton',
      title: "Thevenin's and Norton's theorems",
      steps: [
        {
          text: String.raw`Thevenin's theorem: any linear two-terminal network, however complicated, can be replaced (as seen from those two terminals) by one voltage source $V_{\text{th}}$ in series with one resistance $R_{\text{th}}$.
- $V_{\text{th}}$ = open-circuit voltage between the terminals (load removed).
- $R_{\text{th}}$ = resistance between the terminals with all sources killed.`,
        },
        {
          text: String.raw`Same network again:
${NET}
Treat $R_2$ as the "load" between B and G. Find the Thevenin equivalent seen from B and G.`,
        },
        {
          text: String.raw`Step 1, $V_{\text{th}}$: remove $R_2$. Now one loop: 10 V source, $R_1$, $R_3$, 6 V source. The sources oppose, so the net drive is $10 - 6 = 4\ \text{V}$ through $2 + 2 = 4\ \Omega$:
$$I = \frac{10 - 6}{4} = 1\ \text{A} \quad \text{(from A through B to C)}$$`,
        },
        {
          text: String.raw`Voltage at B (open circuit):
$$V_{\text{th}} = V_B = 10 - 1 \times 2 = 8\ \text{V}$$
Check from the other side: $6 + 1 \times 2 = 8\ \text{V}$ ✓.`,
        },
        {
          text: String.raw`Step 2, $R_{\text{th}}$: kill both sources (short them). Looking in from B: $R_1$ goes to G (through the shorted 10 V source) and $R_3$ goes to G (through the shorted 6 V source). They are in parallel:
$$R_{\text{th}} = 2 \parallel 2 = \frac{2 \times 2}{2 + 2} = 1\ \Omega$$`,
        },
        {
          text: String.raw`Step 3: put the load back on the equivalent circuit:
$$I_2 = \frac{V_{\text{th}}}{R_{\text{th}} + R_2} = \frac{8}{1 + 4} = 1.6\ \text{A}$$
Same answer again ✓. Now changing the load is easy: for a $7\ \Omega$ load, $I = 8/(1 + 7) = 1\ \text{A}$.`,
        },
        {
          text: String.raw`Norton's theorem: the same network can also be replaced by a current source $I_N$ in parallel with $R_N$.
- $I_N$ = short-circuit current between the terminals.
- $R_N = R_{\text{th}}$.
- Link: $I_N = \dfrac{V_{\text{th}}}{R_{\text{th}}}$.`,
        },
        {
          text: String.raw`Norton for our network: short B to G. Then $R_1$ carries $10/2 = 5\ \text{A}$ into B and $R_3$ carries $6/2 = 3\ \text{A}$ into B. All of it goes through the short:
$$I_N = 5 + 3 = 8\ \text{A}$$
Check: $V_{\text{th}}/R_{\text{th}} = 8/1 = 8\ \text{A}$ ✓.`,
        },
        {
          text: String.raw`Load current from Norton (current divider between $R_N$ and $R_2$):
$$I_2 = 8 \times \frac{1}{1 + 4} = 1.6\ \text{A}$$`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'maxpower-stardelta',
      title: 'Maximum power transfer and star-delta',
      steps: [
        {
          text: String.raw`Maximum power transfer: a source with Thevenin values $V_{\text{th}}, R_{\text{th}}$ gives the most power to a load when
$$R_L = R_{\text{th}}$$`,
        },
        {
          text: String.raw`Why? Load power:
$$P = I^2 R_L = \left(\frac{V_{\text{th}}}{R_{\text{th}} + R_L}\right)^2 R_L$$
If $R_L$ is tiny, $I$ is big but $R_L$ is tiny, so $P$ is small. If $R_L$ is huge, $I$ is tiny. In between there is a peak. The graph uses $V_{\text{th}} = 8\ \text{V}$; move the slider to change $R_{\text{th}}$ and watch the peak sit at $R_L = R_{\text{th}}$.`,
          graph: {
            kind: 'plot',
            fns: ['64*x/(k+x)^2'],
            xRange: [0, 10],
            yRange: [0, 20],
            slider: { label: 'R_th (Ω)', min: 1, max: 5, step: 0.5, value: 1 },
            caption: String.raw`Load power $P$ (W) against $R_L$ (Ω) for $V_{\text{th}} = 8$ V. Peak at $R_L = R_{\text{th}}$.`,
          },
        },
        {
          text: String.raw`Put $R_L = R_{\text{th}}$:
$$P_{\max} = \left(\frac{V_{\text{th}}}{2R_{\text{th}}}\right)^2 R_{\text{th}} = \frac{V_{\text{th}}^2}{4R_{\text{th}}}$$
Our network: $V_{\text{th}} = 8\ \text{V}$, $R_{\text{th}} = 1\ \Omega$, so $P_{\max} = \dfrac{64}{4 \times 1} = 16\ \text{W}$ with $R_L = 1\ \Omega$.`,
        },
        {
          text: String.raw`At maximum power, the same current flows through $R_{\text{th}}$ and $R_L$, which are equal, so half the power is wasted inside the source. Efficiency is only $50\%$. That is fine in electronics (amplifier to speaker), but power systems are run far from this point for high efficiency.`,
        },
        {
          text: String.raw`Star and delta. Three resistors joined to three nodes A, B, C:
- Delta ($\Delta$): one resistor between each pair: $R_{AB}$, $R_{BC}$, $R_{CA}$.
- Star (Y): one resistor from each node to a common centre point N: $R_A$, $R_B$, $R_C$.
Some networks (like a bridge) have no series or parallel pairs; changing a delta into a star unlocks them.`,
        },
        {
          text: String.raw`Delta to star: each star resistor = product of the two delta resistors touching that node $\div$ sum of all three.
$$R_A = \frac{R_{AB}R_{CA}}{R_{AB} + R_{BC} + R_{CA}}, \quad R_B = \frac{R_{AB}R_{BC}}{\Sigma}, \quad R_C = \frac{R_{BC}R_{CA}}{\Sigma}$$`,
        },
        {
          text: String.raw`Example: $R_{AB} = 2\ \Omega$, $R_{BC} = 3\ \Omega$, $R_{CA} = 5\ \Omega$. Sum $= 10\ \Omega$.
$$R_A = \frac{2 \times 5}{10} = 1\ \Omega, \quad R_B = \frac{2 \times 3}{10} = 0.6\ \Omega, \quad R_C = \frac{3 \times 5}{10} = 1.5\ \Omega$$`,
        },
        {
          text: String.raw`Star to delta: each delta resistor = sum of the two star resistors at its ends + their product $\div$ the third.
$$R_{AB} = R_A + R_B + \frac{R_A R_B}{R_C}$$
Check with the example: $1 + 0.6 + \dfrac{1 \times 0.6}{1.5} = 1.6 + 0.4 = 2\ \Omega$ ✓.`,
        },
        {
          text: String.raw`Equal resistors (balanced): a delta of $R$ each becomes a star of $R/3$ each; a star of $R$ each becomes a delta of $3R$ each. A delta of $9\ \Omega$ each becomes a star of $3\ \Omega$ each.`,
        },
      ],
    },
    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'transients',
      title: 'RC and RL transients',
      steps: [
        {
          text: String.raw`When a DC supply is switched onto a circuit with a capacitor or inductor, the current and voltages do not jump to their final values. They change smoothly for a short time (the transient), then settle (steady state).`,
        },
        {
          text: String.raw`Two rules for the instant of switching:
- A capacitor's voltage cannot change suddenly. An uncharged capacitor acts like a short circuit at $t = 0^+$, and like an open circuit in DC steady state.
- An inductor's current cannot change suddenly. An inductor with no current acts like an open circuit at $t = 0^+$, and like a short circuit in DC steady state.`,
        },
        {
          text: String.raw`RC charging: a DC source $V$, a resistor $R$ and an uncharged capacitor $C$ in series, switch closed at $t = 0$. The capacitor voltage is
$$v_C(t) = V\left(1 - e^{-t/\tau}\right), \qquad \tau = RC$$
$\tau$ is the time constant (in seconds, when $R$ is in Ω and $C$ in F).`,
          graph: {
            kind: 'plot',
            fns: ['10*(1-e^(-x/k))', '10*e^(-x/k)'],
            xRange: [0, 5],
            yRange: [0, 11],
            slider: { label: 'τ = RC (s)', min: 0.2, max: 2, step: 0.1, value: 1 },
            caption: String.raw`$V = 10$ V. Rising curve: $v_C$. Falling curve: $v_R$ (proportional to current $i$). They always add to 10 V.`,
          },
        },
        {
          text: String.raw`The current is largest at the start and dies away:
$$i(t) = \frac{V}{R}e^{-t/\tau}$$
At $t = 0$, $i = V/R$ (the capacitor acts as a short). As $t \to \infty$, $i \to 0$ (open circuit).`,
        },
        {
          text: String.raw`Example: $V = 10\ \text{V}$, $R = 10\ \text{k}\Omega$, $C = 100\ \mu\text{F}$.
$$\tau = RC = 10\,000 \times 100 \times 10^{-6} = 1\ \text{s}$$
At $t = \tau$: $v_C = 10(1 - e^{-1}) = 10(1 - 0.368) = 6.32\ \text{V}$, that is $63.2\%$ of the final value.`,
        },
        {
          text: String.raw`At $t = 5\tau$: $v_C = 10(1 - e^{-5}) = 10(1 - 0.0067) = 9.93\ \text{V}$ (over $99\%$). Rule of thumb: the transient is over after about $5\tau$.`,
        },
        {
          text: String.raw`RC discharging: a capacitor charged to $V$ discharges through $R$:
$$v_C(t) = V e^{-t/\tau}$$
After one $\tau$ it has fallen to $36.8\%$ of $V$.`,
        },
        {
          text: String.raw`RL circuit: a DC source $V$, resistor $R$ and inductor $L$ in series, switch closed at $t = 0$. The current grows as
$$i(t) = \frac{V}{R}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{L}{R}$$
Same shape as the RC charging curve.`,
          graph: {
            kind: 'plot',
            fns: ['3*(1-e^(-x/k))', '3'],
            xRange: [0, 3],
            yRange: [0, 3.5],
            slider: { label: 'τ = L/R (s)', min: 0.1, max: 1, step: 0.05, value: 0.5 },
            caption: String.raw`$i(t)$ in A for $V/R = 3$ A. Bigger $L$ (bigger $\tau$) means slower growth.`,
          },
        },
        {
          text: String.raw`Example: $V = 12\ \text{V}$, $R = 4\ \Omega$, $L = 2\ \text{H}$.
Final current: $12/4 = 3\ \text{A}$. Time constant: $\tau = 2/4 = 0.5\ \text{s}$.
At $t = 0.5\ \text{s}$: $i = 3(1 - e^{-1}) = 3 \times 0.632 = 1.90\ \text{A}$.`,
        },
        {
          text: String.raw`Inductor voltage: $v_L = L\dfrac{di}{dt} = V e^{-t/\tau}$. It is the full $V$ at the instant of switching (open circuit) and falls to $0$ (short circuit). In RL decay (source removed and the coil shorted through $R$): $i(t) = I_0 e^{-t/\tau}$.`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m01',
      prompt: String.raw`Kirchhoff's current law is based on conservation of`,
      choices: ['energy', 'charge', 'momentum', 'power'],
      answer: 1,
      solution: [String.raw`Charge cannot pile up at a node, so current in = current out.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m02',
      prompt: String.raw`Kirchhoff's voltage law is based on conservation of`,
      choices: ['charge', 'mass', 'energy', 'flux'],
      answer: 2,
      solution: [String.raw`Going round a loop and back to the start, the net energy gained per unit charge is zero.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m03',
      prompt: String.raw`The internal resistance of an ideal current source is`,
      choices: ['zero', 'infinite', 'equal to the load', String.raw`$1\ \Omega$`],
      answer: 1,
      solution: [String.raw`An ideal current source gives the same current to any load, so none of it may bypass through an internal path: internal resistance is infinite. (An ideal voltage source has zero.)`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m04',
      prompt: String.raw`To find $R_{\text{th}}$, the independent sources are replaced as follows:`,
      choices: ['voltage sources open, current sources short', 'voltage sources short, current sources open', 'both shorted', 'both opened'],
      answer: 1,
      solution: [String.raw`A killed voltage source has $0$ V (short); a killed current source has $0$ A (open).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m05',
      prompt: String.raw`Under maximum power transfer conditions, the efficiency is`,
      choices: ['25%', '50%', '75%', '100%'],
      answer: 1,
      solution: [String.raw`$R_L = R_{\text{th}}$, so equal power is lost in $R_{\text{th}}$ and delivered to $R_L$: $50\%$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m06',
      prompt: String.raw`A delta of three $9\ \Omega$ resistors is converted to star. Each star resistor is`,
      choices: [String.raw`$27\ \Omega$`, String.raw`$9\ \Omega$`, String.raw`$4.5\ \Omega$`, String.raw`$3\ \Omega$`],
      answer: 3,
      solution: [String.raw`$R_Y = \dfrac{9 \times 9}{9 + 9 + 9} = \dfrac{81}{27} = 3\ \Omega$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m07',
      prompt: String.raw`The superposition theorem can be used to find`,
      choices: ['power in a resistor directly', 'currents and voltages in a linear circuit', 'currents in a circuit with a diode', 'only the total power of all sources'],
      answer: 1,
      solution: [String.raw`It needs linearity. Power ($I^2R$) is not linear, so it cannot be superposed.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m08',
      prompt: String.raw`In an RC charging circuit, the time constant is the time taken for the capacitor voltage to reach`,
      choices: ['36.8% of the final value', '50% of the final value', '63.2% of the final value', '100% of the final value'],
      answer: 2,
      solution: [String.raw`$v_C(\tau) = V(1 - e^{-1}) = 0.632V$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m09',
      prompt: String.raw`A circuit has $5$ nodes. Nodal analysis needs at most how many independent equations?`,
      choices: ['3', '4', '5', '6'],
      answer: 1,
      solution: [String.raw`One node is the reference, so $5 - 1 = 4$ equations.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m10',
      prompt: String.raw`An uncharged capacitor, at the instant a DC supply is switched on, behaves like`,
      choices: ['an open circuit', 'a short circuit', 'a current source', 'an inductor'],
      answer: 1,
      solution: [String.raw`Its voltage cannot jump, so at $t = 0^+$ it is still $0$ V: a short circuit.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'dc-circuits-m11',
      prompt: String.raw`The Norton equivalent circuit is`,
      choices: ['a voltage source in series with a resistance', 'a current source in parallel with a resistance', 'a current source in series with a resistance', 'a voltage source in parallel with a resistance'],
      answer: 1,
      solution: [String.raw`Norton: $I_N$ in parallel with $R_N$. Thevenin: $V_{\text{th}}$ in series with $R_{\text{th}}$.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s01',
      prompt: String.raw`Find the equivalent resistance of $4\ \Omega$, $6\ \Omega$ and $12\ \Omega$ in parallel.`,
      answer: '2',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$\dfrac{1}{R} = \dfrac{1}{4} + \dfrac{1}{6} + \dfrac{1}{12} = \dfrac{3 + 2 + 1}{12} = \dfrac{6}{12} = \dfrac{1}{2}$.`, String.raw`$R = 2\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s02',
      prompt: String.raw`$2\ \Omega$ and $6\ \Omega$ are in series across $24\ \text{V}$. Find the voltage across the $6\ \Omega$ resistor.`,
      answer: '18',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`Voltage divider: $V_6 = 24 \times \dfrac{6}{2 + 6} = 24 \times 0.75 = 18\ \text{V}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s03',
      prompt: String.raw`At a node, $8\ \text{A}$ enters by one wire, $3\ \text{A}$ leaves by a second and $2\ \text{A}$ leaves by a third. Find the current leaving by the fourth wire.`,
      answer: '3',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`KCL: in = out, $8 = 3 + 2 + I$, so $I = 3\ \text{A}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s04',
      prompt: String.raw`A cell of EMF $6\ \text{V}$ and internal resistance $0.2\ \Omega$ feeds a $2.8\ \Omega$ load. Find the terminal voltage.`,
      answer: '5.6',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$I = \dfrac{6}{2.8 + 0.2} = \dfrac{6}{3} = 2\ \text{A}$.`, String.raw`$V = E - Ir = 6 - 2 \times 0.2 = 5.6\ \text{V}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s05',
      prompt: String.raw`A $20\ \text{V}$ source in series with $5\ \Omega$ is converted to an equivalent current source in parallel with $5\ \Omega$. Find the source current.`,
      answer: '4',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`$I = E/R = 20/5 = 4\ \text{A}$, in parallel with $5\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s06',
      prompt: String.raw`A network has $V_{\text{th}} = 12\ \text{V}$ and $R_{\text{th}} = 3\ \Omega$. Find the maximum power it can deliver to a load.`,
      answer: '12',
      unit: 'W',
      tol: 0.01,
      solution: [String.raw`$P_{\max} = \dfrac{V_{\text{th}}^2}{4R_{\text{th}}} = \dfrac{144}{12} = 12\ \text{W}$, at $R_L = 3\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s07',
      prompt: String.raw`Find the time constant of $R = 4.7\ \text{k}\Omega$ in series with $C = 220\ \mu\text{F}$.`,
      answer: '1.034',
      unit: 's',
      tol: 0.01,
      solution: [String.raw`$\tau = RC = 4700 \times 220 \times 10^{-6} = 1.034\ \text{s}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s08',
      prompt: String.raw`$20\ \text{V}$ DC is switched onto $R = 10\ \Omega$ in series with $L = 0.5\ \text{H}$. Find the current after one time constant.`,
      answer: '1.264',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`Final current $= 20/10 = 2\ \text{A}$; $\tau = 0.5/10 = 0.05\ \text{s}$.`, String.raw`At $t = \tau$: $i = 2(1 - e^{-1}) = 2 \times 0.632 = 1.264\ \text{A}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s09',
      prompt: String.raw`A delta has $R_{AB} = 6\ \Omega$, $R_{BC} = 4\ \Omega$, $R_{CA} = 10\ \Omega$. Find the star resistance $R_A$ at node A.`,
      answer: '3',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`Sum $= 6 + 4 + 10 = 20\ \Omega$.`, String.raw`$R_A = \dfrac{R_{AB}R_{CA}}{\Sigma} = \dfrac{6 \times 10}{20} = 3\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s10',
      prompt: String.raw`A network has $V_{\text{th}} = 15\ \text{V}$ and $R_{\text{th}} = 5\ \Omega$. Find the Norton current $I_N$.`,
      answer: '3',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`$I_N = V_{\text{th}}/R_{\text{th}} = 15/5 = 3\ \text{A}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'dc-circuits-s11',
      prompt: String.raw`Mesh analysis applies KVL to each mesh. Which law is applied at each node in nodal analysis? (short name)`,
      answer: 'KCL',
      text: true,
      accept: ["Kirchhoff's current law", 'Kirchhoff current law', 'Kirchhoffs current law', 'current law'],
      solution: [String.raw`Nodal analysis writes KCL (current in = current out) at each non-reference node.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
      id: 'dc-circuits-l01',
      prompt: String.raw`Nodal analysis. Nodes A, B and ground G. A $12\ \text{V}$ source is between A and G ($+$ at A). $3\ \Omega$ is between A and B. $6\ \Omega$ is between B and G. A $1\ \text{A}$ current source between G and B drives $1\ \text{A}$ into node B.`,
      parts: [
        { prompt: String.raw`(a) Find $V_B$.`, answer: '10', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(b) Find the current in the $6\ \Omega$ resistor.`, answer: '1.667', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Find the power delivered by the $12\ \text{V}$ source.`, answer: '8', unit: 'W', tol: 0.01 },
      ],
      solution: [
        String.raw`KCL at B (currents leaving B $=$ current entering from the source): $\dfrac{V_B - 12}{3} + \dfrac{V_B}{6} = 1$.`,
        String.raw`Multiply by $6$: $2(V_B - 12) + V_B = 6 \Rightarrow 3V_B - 24 = 6 \Rightarrow V_B = 10\ \text{V}$.`,
        String.raw`(a) $V_B = 10\ \text{V}$.`,
        String.raw`(b) $I_6 = 10/6 = 1.667\ \text{A}$.`,
        String.raw`Current in $3\ \Omega$ from A to B: $(12 - 10)/3 = 0.667\ \text{A}$. Check KCL: $0.667 + 1 = 1.667$ ✓.`,
        String.raw`(c) The $12\ \text{V}$ source supplies $0.667\ \text{A}$: $P = 12 \times \tfrac{2}{3} = 8\ \text{W}$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-circuits-l02',
      prompt: String.raw`Mesh analysis. Nodes A, B, C and ground G. A $24\ \text{V}$ source between A and G ($+$ at A); $4\ \Omega$ between A and B; $12\ \Omega$ between B and G; $2\ \Omega$ between B and C; $4\ \Omega$ between C and G. Take clockwise mesh currents $i_1$ (left mesh: source, $4\ \Omega$, $12\ \Omega$) and $i_2$ (right mesh: $12\ \Omega$, $2\ \Omega$, $4\ \Omega$).`,
      parts: [
        { prompt: String.raw`(a) Find $i_1$.`, answer: '3', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(b) Find $i_2$.`, answer: '2', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Find the voltage of node B.`, answer: '12', unit: 'V', tol: 0.01 },
      ],
      solution: [
        String.raw`Mesh 1: $24 = 4i_1 + 12(i_1 - i_2) \Rightarrow 16i_1 - 12i_2 = 24$.`,
        String.raw`Mesh 2: $0 = 2i_2 + 4i_2 + 12(i_2 - i_1) \Rightarrow -12i_1 + 18i_2 = 0 \Rightarrow i_1 = 1.5\,i_2$.`,
        String.raw`Substitute: $16(1.5\,i_2) - 12i_2 = 24 \Rightarrow 24i_2 - 12i_2 = 24 \Rightarrow 12i_2 = 24$.`,
        String.raw`(b) $i_2 = 2\ \text{A}$. (a) $i_1 = 1.5 \times 2 = 3\ \text{A}$.`,
        String.raw`(c) $12\ \Omega$ carries $i_1 - i_2 = 1\ \text{A}$, so $V_B = 12 \times 1 = 12\ \text{V}$. Check via the right path: $(2 + 4) \times 2 = 12\ \text{V}$ ✓.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-circuits-l03',
      prompt: String.raw`Thevenin. Nodes A, B, C and ground G. A $36\ \text{V}$ source between A and G ($+$ at A); $6\ \Omega$ between A and B; $3\ \Omega$ between B and G; $2\ \Omega$ between B and C. A load $R_L$ is connected between C and G.`,
      parts: [
        { prompt: String.raw`(a) Find $V_{\text{th}}$ between C and G.`, answer: '12', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(b) Find $R_{\text{th}}$ between C and G.`, answer: '4', unit: 'Ω', tol: 0.01 },
        { prompt: String.raw`(c) Find the load current when $R_L = 8\ \Omega$.`, answer: '1', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(d) Find the maximum power that can be given to $R_L$.`, answer: '9', unit: 'W', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) With $R_L$ removed, no current flows in the $2\ \Omega$, so $V_C = V_B$. $V_B$ is a divider: $36 \times \dfrac{3}{6 + 3} = 12\ \text{V}$.`,
        String.raw`(b) Short the source: $6 \parallel 3 = \dfrac{18}{9} = 2\ \Omega$, then in series with $2\ \Omega$: $R_{\text{th}} = 4\ \Omega$.`,
        String.raw`(c) $I = \dfrac{12}{4 + 8} = 1\ \text{A}$.`,
        String.raw`(d) $R_L = 4\ \Omega$: $P_{\max} = \dfrac{12^2}{4 \times 4} = \dfrac{144}{16} = 9\ \text{W}$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-circuits-l04',
      prompt: String.raw`Superposition. Nodes A, B and ground G. A $10\ \text{V}$ source between A and G ($+$ at A); $5\ \Omega$ between A and B; $10\ \Omega$ between B and G; a $2\ \text{A}$ current source between G and B driving current into B.`,
      parts: [
        { prompt: String.raw`(a) Current in the $10\ \Omega$ resistor due to the $10\ \text{V}$ source alone.`, answer: '2/3', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(b) Current in the $10\ \Omega$ resistor due to the $2\ \text{A}$ source alone.`, answer: '2/3', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Total current in the $10\ \Omega$ resistor.`, answer: '4/3', unit: 'A', tol: 0.01 },
        {
          prompt: String.raw`(d) Show by numbers that the power in the $10\ \Omega$ resistor cannot be found by adding the powers due to each source.`,
          model: String.raw`True power: $(4/3)^2 \times 10 = 17.78\ \text{W}$. Powers from each source alone: $(2/3)^2 \times 10 = 4.44\ \text{W}$ each, sum $8.89\ \text{W}$. These are not equal because power depends on $I^2$, which is not linear: $(I' + I'')^2 \neq I'^2 + I''^2$. So superposition is used for currents (or voltages) first, and power is calculated from the total.`,
          points: ['True power from total current $\\approx 17.78$ W', 'Sum of separate powers $\\approx 8.89$ W', 'Power depends on $I^2$, not linear', 'Find total current first, then power'],
        },
      ],
      solution: [
        String.raw`(a) Current source opened: $10\ \text{V}$ drives $5 + 10 = 15\ \Omega$: $I' = 10/15 = 0.667\ \text{A}$ (downward in $10\ \Omega$).`,
        String.raw`(b) Voltage source shorted: $5\ \Omega$ and $10\ \Omega$ are in parallel from B to G. Current divider: $I'' = 2 \times \dfrac{5}{5 + 10} = 0.667\ \text{A}$ (downward).`,
        String.raw`(c) Same direction: $0.667 + 0.667 = 1.333\ \text{A}$. Check by nodal: $\dfrac{V_B - 10}{5} + \dfrac{V_B}{10} = 2 \Rightarrow V_B = 40/3$, $I = 4/3\ \text{A}$ ✓.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'dc-circuits-l05',
      prompt: String.raw`RC charging. A $10\ \text{V}$ DC source is switched at $t = 0$ onto $R = 100\ \text{k}\Omega$ in series with an uncharged $C = 10\ \mu\text{F}$.`,
      parts: [
        { prompt: String.raw`(a) Time constant.`, answer: '1', unit: 's', tol: 0.01 },
        { prompt: String.raw`(b) Initial current in mA.`, answer: '0.1', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`(c) Capacitor voltage at $t = 2\ \text{s}$.`, answer: '8.647', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(d) Time at which the capacitor voltage reaches $9\ \text{V}$.`, answer: '2.303', unit: 's', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $\tau = RC = 100\,000 \times 10 \times 10^{-6} = 1\ \text{s}$.`,
        String.raw`(b) At $t = 0$ the capacitor is a short: $i = 10/100\,000 = 10^{-4}\ \text{A} = 0.1\ \text{mA}$.`,
        String.raw`(c) $v_C = 10(1 - e^{-2}) = 10(1 - 0.1353) = 8.647\ \text{V}$.`,
        String.raw`(d) $9 = 10(1 - e^{-t}) \Rightarrow e^{-t} = 0.1 \Rightarrow t = \ln 10 = 2.303\ \text{s}$.`,
      ],
    },
  ],
};

export default chapter;
