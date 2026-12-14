import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'transformers-machines',
  title: 'Transformers and electrical machines',
  blurb: 'Magnetic circuits, the single-phase transformer, DC machines, induction motors, stepper and BLDC motors.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'magnetic-circuits',
      title: 'Magnetic circuits and induction',
      steps: [
        {
          text: String.raw`Every machine in this chapter works on one idea: a current makes a magnetic field, and a changing magnetic field makes a voltage. First we learn how to count magnetic "push" and "flow", like we count voltage and current in a circuit.`,
        },
        {
          text: String.raw`Wind $N$ turns of wire on an iron ring and pass a current $I$. The magnetic push is the magnetomotive force (MMF):
$$F = NI \quad \text{(unit: ampere-turn, AT)}$$
Example: $N = 500$ turns, $I = 2$ A gives $F = 500 \times 2 = 1000$ AT.`,
        },
        {
          text: String.raw`The "flow" is the magnetic flux $\Phi$ (unit: weber, Wb). Flux per unit area is the flux density:
$$B = \frac{\Phi}{A} \quad \text{(unit: tesla, T = Wb/m}^2\text{)}$$`,
        },
        {
          text: String.raw`The iron opposes the flux a little. This opposition is the reluctance $S$:
$$S = \frac{l}{\mu_0 \mu_r A}$$
$l$ = length of the flux path (m), $A$ = cross-section area (m²), $\mu_0 = 4\pi \times 10^{-7}$ H/m, $\mu_r$ = relative permeability (a few thousand for iron, 1 for air).`,
        },
        {
          text: String.raw`Now the "Ohm's law" of magnetic circuits:
$$\Phi = \frac{F}{S} = \frac{NI}{S}$$
Compare: current = EMF / resistance. So MMF is like EMF, flux is like current, reluctance is like resistance.`,
        },
        {
          text: String.raw`Worked example. A coil of $N = 200$ turns carries $I = 1.5$ A. The core reluctance is $S = 1.5 \times 10^5$ AT/Wb.
$$F = NI = 200 \times 1.5 = 300 \text{ AT}$$
$$\Phi = \frac{F}{S} = \frac{300}{1.5 \times 10^5} = 2 \times 10^{-3} \text{ Wb} = 2 \text{ mWb}$$`,
        },
        {
          text: String.raw`Iron is used for cores because its $\mu_r$ is large, so $S$ is small and a small current gives a big flux. But iron saturates: after a point, more current gives hardly any more flux. The curve of $B$ against magnetising force $H = NI/l$ bends over.`,
          graph: {
            kind: 'plot',
            fns: ['1.6*tanh(x/400)'],
            xRange: [0, 2000],
            yRange: [0, 2],
            caption: String.raw`Shape of a B–H (magnetisation) curve for iron: steep at first, then flat (saturation). $H$ in AT/m on the x-axis, $B$ in T on the y-axis.`,
          },
        },
        {
          text: String.raw`Faraday's law: when the flux linking a coil of $N$ turns changes, a voltage (EMF) is induced:
$$e = -N\frac{d\Phi}{dt}$$
The minus sign is Lenz's law: the induced EMF drives a current that opposes the change in flux.`,
        },
        {
          text: String.raw`Example. The flux in a 100-turn coil rises steadily by 5 mWb in 0.01 s. Size of the average EMF:
$$e = N\frac{\Delta\Phi}{\Delta t} = 100 \times \frac{5 \times 10^{-3}}{0.01} = 100 \times 0.5 = 50 \text{ V}$$`,
        },
        {
          text: String.raw`Two ways to change the flux linkage:
- Statically induced EMF: coil and core stay still, the current (and flux) changes. This is the transformer.
- Dynamically induced EMF: a conductor moves through a field, $e = Blv$ ($l$ = length in the field, $v$ = speed). This is the generator.
Direction for the moving conductor: Fleming's right-hand rule.`,
        },
        {
          text: String.raw`The reverse effect: a current-carrying conductor in a magnetic field feels a force $F = BIl$. Direction: Fleming's left-hand rule. This force is what turns every motor.`,
        },
        {
          text: String.raw`Inductance. A coil whose own changing current induces an EMF in itself has self-inductance
$$L = \frac{N\Phi}{I} = \frac{N^2}{S}$$
If the flux of coil 1 also links coil 2, a changing current in coil 1 induces an EMF in coil 2. That is mutual induction, and it is exactly how a transformer works.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'transformer-emf',
      title: 'Transformer: working and EMF equation',
      steps: [
        {
          text: String.raw`A single-phase transformer has two coils wound on one laminated iron core. The coil connected to the AC supply is the primary ($N_1$ turns). The coil connected to the load is the secondary ($N_2$ turns). The two coils are not connected by wire; energy passes through the magnetic flux.`,
        },
        {
          text: String.raw`Working, step by step:
1. AC voltage $V_1$ drives an alternating current in the primary.
2. This current sets up an alternating flux $\Phi$ in the core.
3. The same flux links the secondary.
4. By Faraday's law, a changing flux induces EMF $E_2$ in the secondary (and a back EMF $E_1$ in the primary).
Frequency does not change: 50 Hz in gives 50 Hz out.`,
        },
        {
          text: String.raw`A transformer does not work on DC. Steady DC gives a constant flux, so $d\Phi/dt = 0$ and no EMF is induced. Worse, with no back EMF only the small winding resistance limits the current, so the primary can burn out.`,
        },
        {
          text: String.raw`EMF equation. Let the flux be sinusoidal: $\Phi = \Phi_m \sin \omega t$, with $\omega = 2\pi f$. The flux goes from $0$ to $\Phi_m$ in a quarter cycle, that is in time $\frac{1}{4f}$.`,
          graph: {
            kind: 'plot',
            fns: ['sin(x)', '-cos(x)'],
            xRange: [0, 12.6],
            yRange: [-1.3, 1.3],
            caption: String.raw`Blue: flux $\Phi$. Second curve: induced EMF $e = -N\,d\Phi/dt$. The EMF lags the flux by $90^\circ$ and is largest where the flux changes fastest (at the zero crossings).`,
          },
        },
        {
          text: String.raw`Average rate of change of flux over that quarter cycle:
$$\frac{\Phi_m - 0}{1/(4f)} = 4f\Phi_m \ \text{Wb/s}$$
So the average EMF in one turn is $4f\Phi_m$ volts.`,
        },
        {
          text: String.raw`For a sine wave, RMS value = form factor × average value, and the form factor is $1.11$:
$$\text{RMS EMF per turn} = 1.11 \times 4f\Phi_m = 4.44 f\Phi_m$$`,
        },
        {
          text: String.raw`Multiply by the number of turns. This is the EMF equation of a transformer:
$$E_1 = 4.44\, f N_1 \Phi_m, \qquad E_2 = 4.44\, f N_2 \Phi_m$$
Since $\Phi_m = B_m A$, you may also see $E = 4.44\, f N B_m A$.`,
        },
        {
          text: String.raw`Worked example. A 230 V, 50 Hz supply is applied to a primary of 460 turns. Find the maximum core flux. (Ideal transformer: $E_1 \approx V_1$.)
$$\Phi_m = \frac{E_1}{4.44 f N_1} = \frac{230}{4.44 \times 50 \times 460}$$
$$= \frac{230}{102120} = 2.25 \times 10^{-3} \text{ Wb} = 2.25 \text{ mWb}$$`,
        },
        {
          text: String.raw`Turns ratio. Divide the two EMF equations: $4.44f\Phi_m$ cancels.
$$\frac{E_2}{E_1} = \frac{N_2}{N_1} = K$$
$K$ is the transformation ratio. $K > 1$: step-up. $K < 1$: step-down (like the 230 V to 12 V adapter of a phone charger).`,
        },
        {
          text: String.raw`In an ideal transformer, power in = power out, so $V_1 I_1 = V_2 I_2$:
$$\frac{I_2}{I_1} = \frac{V_1}{V_2} = \frac{N_1}{N_2} = \frac{1}{K}$$
Voltage goes up, current goes down in the same ratio. The high-voltage winding carries the smaller current.`,
        },
        {
          text: String.raw`Worked example. A 10 kVA, 2000/200 V transformer. Rating is in kVA (not kW) because its losses depend on voltage and current, not on the load power factor.
$$I_1 = \frac{10000}{2000} = 5 \text{ A}, \qquad I_2 = \frac{10000}{200} = 50 \text{ A}$$
Check: $I_2/I_1 = 10 = V_1/V_2$. ✓`,
        },
        {
          text: String.raw`Worked example. A 2200/220 V transformer has 1000 primary turns. Secondary turns:
$$N_2 = N_1 \times \frac{V_2}{V_1} = 1000 \times \frac{220}{2200} = 100 \text{ turns}$$`,
        },
        {
          text: String.raw`Construction notes:
- Core: thin silicon-steel laminations, insulated from each other. Silicon steel cuts hysteresis loss; thin laminations cut eddy-current loss.
- Core type: windings surround the limbs of the core. Shell type: core surrounds the windings.
- On no load, the primary draws only a small current $I_0$ (a few percent of full load) to magnetise the core and supply core loss.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'transformer-losses',
      title: 'Losses, efficiency and regulation',
      steps: [
        {
          text: String.raw`A real transformer is very efficient (often 95–99%), but it does waste some power as heat. There are two kinds of loss.`,
        },
        {
          text: String.raw`1. Core (iron) loss $P_i$: in the iron, because the flux keeps reversing.
- Hysteresis loss: energy used each time the iron is magnetised one way, then the other. $P_h \propto B_m^{1.6} f$ (Steinmetz).
- Eddy-current loss: small circulating currents induced in the core itself. $P_e \propto B_m^2 f^2 t^2$, $t$ = lamination thickness.
Supply voltage and frequency are fixed, so $B_m$ is fixed: iron loss is constant at all loads.`,
        },
        {
          text: String.raw`2. Copper loss $P_{cu}$: heat in the winding resistances, $I_1^2 R_1 + I_2^2 R_2$. It depends on the current squared, so it changes with load.
If the full-load copper loss is $P_{cu,FL}$, at a fraction $x$ of full load:
$$P_{cu} = x^2 P_{cu,FL}$$
Half load ($x = 0.5$) gives one quarter of the full-load copper loss.`,
        },
        {
          text: String.raw`How we measure them:
- Open-circuit (no-load) test: rated voltage on one winding, other winding open. Current is tiny, so the wattmeter reads the iron loss.
- Short-circuit test: one winding shorted, low voltage applied until rated current flows. Flux is tiny, so the wattmeter reads the full-load copper loss.`,
        },
        {
          text: String.raw`Efficiency:
$$\eta = \frac{\text{output}}{\text{output} + \text{losses}}$$
At a fraction $x$ of full load with rating $S$ (VA) and power factor $\cos\phi$:
$$\eta = \frac{x S\cos\phi}{x S\cos\phi + P_i + x^2 P_{cu,FL}}$$`,
        },
        {
          text: String.raw`Worked example. 20 kVA transformer, iron loss 300 W, full-load copper loss 500 W, power factor 0.8. At full load ($x = 1$):
$$\text{output} = 1 \times 20000 \times 0.8 = 16000 \text{ W}$$
$$\text{losses} = 300 + 1^2 \times 500 = 800 \text{ W}$$
$$\eta = \frac{16000}{16000 + 800} = \frac{16000}{16800} = 0.9524 = 95.24\%$$`,
        },
        {
          text: String.raw`Same transformer at half load ($x = 0.5$), power factor 0.8:
$$\text{output} = 0.5 \times 20000 \times 0.8 = 8000 \text{ W}$$
$$P_{cu} = 0.5^2 \times 500 = 125 \text{ W}, \quad \text{losses} = 300 + 125 = 425 \text{ W}$$
$$\eta = \frac{8000}{8425} = 0.9496 = 94.96\%$$`,
        },
        {
          text: String.raw`Plot efficiency against load. It rises, reaches a peak, then falls slowly. Move the slider to change the power factor: a lower power factor lowers the whole curve (same losses, less useful output).`,
          graph: {
            kind: 'plot',
            fns: ['100*x*20*k/(x*20*k + 0.3 + x^2*0.5)'],
            xRange: [0, 1.5],
            yRange: [80, 100],
            slider: { label: 'power factor', min: 0.2, max: 1, step: 0.05, value: 0.8 },
            points: [{ x: 0.7746, y: 95.38, label: 'max at x = 0.775 (pf 0.8)' }],
            caption: String.raw`Efficiency (%) of the 20 kVA transformer against fraction of full load $x$. The peak is always at $x = \sqrt{P_i/P_{cu,FL}} = 0.775$, whatever the power factor.`,
          },
        },
        {
          text: String.raw`Condition for maximum efficiency: copper loss = iron loss.
$$x^2 P_{cu,FL} = P_i \quad\Rightarrow\quad x = \sqrt{\frac{P_i}{P_{cu,FL}}}$$
For our example: $x = \sqrt{300/500} = \sqrt{0.6} = 0.7746$. Load at maximum efficiency $= 0.7746 \times 20 = 15.49$ kVA.`,
        },
        {
          text: String.raw`All-day efficiency. A distribution transformer on a pole stays switched on all 24 hours but is lightly loaded for much of the day. So it is designed with low iron loss, and judged by
$$\eta_{\text{all-day}} = \frac{\text{output energy in 24 h (kWh)}}{\text{input energy in 24 h (kWh)}}$$`,
        },
        {
          text: String.raw`Voltage regulation. As load current rises, the voltage drop in the winding resistance and leakage reactance rises, so the secondary terminal voltage falls. Regulation measures this fall:
$$\%\ \text{regulation} = \frac{V_{NL} - V_{FL}}{V_{NL}} \times 100$$
$V_{NL}$ = secondary voltage at no load, $V_{FL}$ = at full load. Smaller is better.`,
        },
        {
          text: String.raw`Worked example. Secondary voltage is 240 V at no load and 230 V at full load.
$$\%\ \text{reg} = \frac{240 - 230}{240} \times 100 = \frac{10}{240} \times 100 = 4.17\%$$
With a leading (capacitive) power-factor load, the voltage can actually rise with load, so regulation can be negative.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'dc-machines',
      title: 'DC machines',
      steps: [
        {
          text: String.raw`A DC machine can work as a generator (mechanical power in, DC electrical power out) or as a motor (DC electrical in, mechanical out). The same machine does both.`,
        },
        {
          text: String.raw`Main parts:
- Yoke: outer frame, carries flux, gives support.
- Field poles with field winding: produce the main flux $\Phi$ per pole.
- Armature: rotating slotted iron core with conductors (total $Z$).
- Commutator with brushes: a split copper ring that connects the rotating armature to the outside circuit. In a generator it turns the AC induced in the armature into DC at the brushes.`,
        },
        {
          text: String.raw`EMF equation. Let $P$ = number of poles, $\Phi$ = flux per pole (Wb), $Z$ = total armature conductors, $N$ = speed (rpm), $A$ = number of parallel paths.
In one revolution a conductor cuts $P\Phi$ webers in $60/N$ seconds, so EMF per conductor $= \frac{P\Phi N}{60}$.`,
        },
        {
          text: String.raw`Each parallel path has $Z/A$ conductors in series, so
$$E = \frac{P\Phi Z N}{60\,A}$$
Lap winding: $A = P$. Wave winding: $A = 2$.`,
        },
        {
          text: String.raw`Worked example. 4-pole, lap-wound generator, $Z = 480$, $\Phi = 0.02$ Wb, $N = 1000$ rpm. Lap, so $A = P = 4$.
$$E = \frac{4 \times 0.02 \times 480 \times 1000}{60 \times 4} = \frac{38400}{240} = 160 \text{ V}$$
If it were wave wound ($A = 2$), $E = 38400/120 = 320$ V.`,
        },
        {
          text: String.raw`Torque equation (motor). Electrical power converted = $E_b I_a$, mechanical power = $T\omega$ with $\omega = 2\pi N/60$. Set them equal and put in $E_b = P\Phi ZN/(60A)$:
$$T = \frac{P\Phi Z I_a}{2\pi A} \ \text{N m} \approx 0.159\,\frac{P\Phi Z I_a}{A}$$
So $T \propto \Phi I_a$.`,
        },
        {
          text: String.raw`Example. Same machine as a motor ($P = 4$, $A = 4$, $Z = 480$, $\Phi = 0.02$ Wb) with armature current $I_a = 50$ A:
$$T = \frac{4 \times 0.02 \times 480 \times 50}{2\pi \times 4} = \frac{1920}{25.13} = 76.4 \text{ N m}$$`,
        },
        {
          text: String.raw`Back EMF. When the motor armature turns, its conductors cut the field, so an EMF $E_b$ is induced that opposes the supply (Lenz). The armature current is
$$I_a = \frac{V - E_b}{R_a} \quad\Leftrightarrow\quad E_b = V - I_a R_a$$
For a generator the EMF is bigger than the terminal voltage: $E = V + I_a R_a$.`,
        },
        {
          text: String.raw`Example. 230 V shunt motor, $R_a = 0.5\ \Omega$, $I_a = 20$ A:
$$E_b = 230 - 20 \times 0.5 = 230 - 10 = 220 \text{ V}$$
At starting, $N = 0$ so $E_b = 0$ and $I_a = V/R_a = 230/0.5 = 460$ A, far too much. That is why a starter (extra series resistance) is used.`,
        },
        {
          text: String.raw`Speed. From $E_b = P\Phi ZN/(60A)$:
$$N = \frac{60 A E_b}{P\Phi Z} \quad\Rightarrow\quad N \propto \frac{E_b}{\Phi}$$
Weaker field means higher speed.`,
        },
        {
          text: String.raw`Types, by how the field winding gets its current:
- Separately excited: field fed from a separate DC source.
- Shunt: field in parallel with the armature. Nearly constant speed (lathes, fans, pumps).
- Series: field in series with the armature. Very high starting torque (traction, cranes, hoists). Never start a series motor without load: with $I_a$ small the flux is small and the speed can rise dangerously.
- Compound: both a shunt and a series field.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'induction-motors',
      title: 'Induction motors, single-phase, stepper and BLDC motors',
      steps: [
        {
          text: String.raw`The three-phase induction motor is the workhorse of industry: pumps, compressors, lifts, conveyor belts. Stator: three-phase winding. Rotor: either a squirrel cage (bars shorted by end rings) or a wound (slip-ring) rotor.`,
        },
        {
          text: String.raw`Three-phase currents in three windings placed $120^\circ$ apart produce a magnetic field of constant size that rotates. Its speed is the synchronous speed:
$$N_s = \frac{120 f}{P} \ \text{rpm}$$
Example: 4-pole, 50 Hz: $N_s = \frac{120 \times 50}{4} = 1500$ rpm.`,
        },
        {
          text: String.raw`Working:
1. The rotating field cuts the rotor conductors.
2. EMF is induced in them (Faraday), and current flows in the closed rotor circuit.
3. Current in a field feels a force: the rotor turns in the same direction as the field.
Energy reaches the rotor by induction only, with no electrical connection; hence the name.`,
        },
        {
          text: String.raw`The rotor can never reach $N_s$. If it did, there would be no relative motion, no induced EMF, no rotor current and no torque. So it always runs a little slower. Slip measures how much:
$$s = \frac{N_s - N}{N_s}$$
Full-load slip is usually a few percent (about 2–5%).`,
        },
        {
          text: String.raw`Worked example. A 4-pole, 50 Hz motor runs at 1440 rpm.
$$N_s = 1500 \text{ rpm}, \quad s = \frac{1500 - 1440}{1500} = \frac{60}{1500} = 0.04 = 4\%$$
Rotor current frequency: $f_2 = s f = 0.04 \times 50 = 2$ Hz. At standstill $s = 1$, so $f_2 = f$.`,
        },
        {
          text: String.raw`Rotor speed from slip: $N = N_s(1 - s)$. Example: 6-pole, 50 Hz, $s = 3\%$:
$$N_s = \frac{120 \times 50}{6} = 1000 \text{ rpm}, \quad N = 1000 \times (1 - 0.03) = 970 \text{ rpm}$$`,
        },
        {
          text: String.raw`Torque–slip curve. Torque is
$$T \propto \frac{s R_2}{R_2^2 + (sX_2)^2}$$
($R_2$, $X_2$: rotor resistance and standstill reactance). Small slip: $T \propto s$ (straight line, normal running). Large slip: $T \propto 1/s$. Maximum torque comes at $s = R_2/X_2$.`,
          graph: {
            kind: 'plot',
            fns: ['2*k*x/(k^2 + x^2)'],
            xRange: [0, 1],
            yRange: [0, 1.1],
            slider: { label: 'R2/X2', min: 0.05, max: 1, step: 0.05, value: 0.2 },
            caption: String.raw`Torque (as a fraction of maximum) against slip $s$ ($s = 0$ at synchronous speed, $s = 1$ at standstill). Raising $R_2$ moves the peak towards $s = 1$, giving more starting torque, but the peak height stays the same.`,
          },
        },
        {
          text: String.raw`That is why a slip-ring motor can add external resistance in the rotor at starting: more $R_2$ means more starting torque. The squirrel-cage motor is simpler, cheaper and almost maintenance-free.`,
        },
        {
          text: String.raw`Single-phase induction motors (fans, pumps, washing machines at home). A single winding on 230 V, 50 Hz gives a field that only pulsates, it does not rotate. By double-revolving-field theory it equals two equal fields turning in opposite directions, whose torques cancel at standstill. So a single-phase induction motor is not self-starting.`,
        },
        {
          text: String.raw`Fix: add an auxiliary (starting) winding whose current is shifted in phase from the main winding. Two out-of-phase currents in displaced windings give a rotating field.
- Split-phase: auxiliary winding of high resistance.
- Capacitor-start: capacitor in series with the auxiliary winding (larger starting torque); a centrifugal switch cuts it out near full speed.
- Capacitor-start capacitor-run / permanent capacitor: capacitor stays in (ceiling fans).
- Shaded-pole: a copper ring on part of each pole; low torque, for small fans.`,
        },
        {
          text: String.raw`Stepper motor (outline). Turns in fixed steps, one step per input pulse, so position is known without a sensor. Used in printers, CNC machines and 3D printers.
$$\text{step angle} = \frac{360^\circ}{\text{steps per revolution}}$$
Example: step angle $1.8^\circ$ gives $360/1.8 = 200$ steps per revolution. Speed is set by pulse rate.`,
        },
        {
          text: String.raw`BLDC motor (outline). Brushless DC: permanent magnets on the rotor, windings on the stator. An electronic controller switches the stator currents in turn, using Hall sensors to know the rotor position. This electronic commutation replaces the brushes and commutator. Benefits: high efficiency, little maintenance, quiet. Used in energy-saving ceiling fans, drones, electric scooters and computer fans.`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m01',
      prompt: String.raw`The EMF equation of a transformer is`,
      choices: [String.raw`$E = 4.44\, f N \Phi_m$`, String.raw`$E = 1.11\, f N \Phi_m$`, String.raw`$E = 4.44\, N \Phi_m / f$`, String.raw`$E = 2\pi f N \Phi_m$`],
      answer: 0,
      solution: [String.raw`Average EMF per turn $= 4f\Phi_m$; RMS $= 1.11 \times 4f\Phi_m = 4.44 f\Phi_m$; times $N$ turns gives $E = 4.44 fN\Phi_m$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m02',
      prompt: String.raw`Why is a transformer core laminated?`,
      choices: ['To reduce copper loss', 'To reduce eddy-current loss', 'To reduce hysteresis loss', 'To increase the flux'],
      answer: 1,
      solution: [String.raw`Thin insulated laminations break up the paths of the circulating eddy currents. Eddy loss $\propto t^2$, so thin sheets cut it sharply. Hysteresis loss is cut by using silicon steel.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m03',
      prompt: String.raw`A transformer has maximum efficiency when`,
      choices: ['copper loss = iron loss', 'copper loss is zero', 'iron loss is twice the copper loss', 'the load is at unity power factor only'],
      answer: 0,
      solution: [String.raw`Maximum efficiency occurs at the load where the variable (copper) loss equals the constant (iron) loss: $x^2 P_{cu,FL} = P_i$. Power factor does not change where the peak is.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m04',
      prompt: String.raw`If a transformer primary is connected to a DC supply of its rated voltage,`,
      choices: ['it steps the DC down normally', 'the secondary gives AC', 'the primary may burn out, and no EMF is induced in the secondary', 'the output frequency doubles'],
      answer: 2,
      solution: [String.raw`Constant DC gives constant flux, so $d\Phi/dt = 0$: no EMF in either winding. With no back EMF, only the small winding resistance limits the current, which becomes very large and can burn the winding.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m05',
      prompt: String.raw`For a lap-wound DC machine with $P$ poles, the number of parallel paths $A$ is`,
      choices: ['2', String.raw`$P$`, String.raw`$2P$`, String.raw`$P/2$`],
      answer: 1,
      solution: [String.raw`Lap winding: $A = P$. Wave winding: $A = 2$ whatever the number of poles.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m06',
      prompt: String.raw`Which DC motor must never be started without a mechanical load?`,
      choices: ['Shunt motor', 'Separately excited motor', 'Series motor', 'Cumulative compound motor with a strong shunt field'],
      answer: 2,
      solution: [String.raw`In a series motor the field current is the armature current. At no load $I_a$ is small, so $\Phi$ is small, and since $N \propto E_b/\Phi$ the speed can rise to a dangerous value.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m07',
      prompt: String.raw`In a DC generator, the commutator`,
      choices: ['produces the main flux', 'converts the alternating EMF in the armature into DC at the brushes', 'reduces iron loss', 'controls the speed'],
      answer: 1,
      solution: [String.raw`The EMF in each armature conductor alternates as it passes N and S poles. The commutator reverses the connection at the right moment, so the brushes get unidirectional (DC) voltage.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m08',
      prompt: String.raw`An induction motor can never run at synchronous speed because`,
      choices: ['friction is too high', 'there would be no relative motion, so no rotor EMF, current or torque', 'the stator would overheat', 'the supply frequency would change'],
      answer: 1,
      solution: [String.raw`Torque needs rotor current, which needs induced EMF, which needs the field to cut the rotor conductors. At $N = N_s$ there is no relative speed, so torque would be zero.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m09',
      prompt: String.raw`A single-phase induction motor is not self-starting because its single winding produces`,
      choices: ['no flux at all', 'a rotating field in the wrong direction', 'a pulsating field, not a rotating one', 'DC flux'],
      answer: 2,
      solution: [String.raw`One winding on single-phase AC gives a field that grows, shrinks and reverses along one axis. It is equivalent to two equal fields rotating in opposite directions, whose starting torques cancel.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transformers-machines-m10',
      prompt: String.raw`In a BLDC motor, commutation is done by`,
      choices: ['carbon brushes and a commutator', 'slip rings', 'an electronic controller using rotor-position sensing', 'a centrifugal switch'],
      answer: 2,
      solution: [String.raw`BLDC = brushless DC. Permanent-magnet rotor; an electronic controller (often with Hall sensors) switches the stator windings in sequence.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s01',
      prompt: String.raw`A 230 V, 50 Hz supply is applied to a transformer primary of 460 turns. Find the maximum core flux $\Phi_m$ in mWb. (Take $E_1 = V_1$.)`,
      answer: '2.252',
      unit: 'mWb',
      tol: 0.01,
      hint: String.raw`$\Phi_m = E_1/(4.44 f N_1)$.`,
      solution: [
        String.raw`$\Phi_m = \frac{230}{4.44 \times 50 \times 460} = \frac{230}{102120}$`,
        String.raw`$= 2.252 \times 10^{-3}$ Wb $= 2.25$ mWb.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s02',
      prompt: String.raw`A 2200/220 V transformer has 1000 turns on the primary. How many turns are on the secondary?`,
      answer: '100',
      unit: 'turns',
      tol: 0.01,
      solution: [String.raw`$N_2 = N_1 \times V_2/V_1 = 1000 \times 220/2200 = 100$ turns.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s03',
      prompt: String.raw`A 10 kVA, 2000/200 V single-phase transformer. Find the full-load secondary current.`,
      answer: '50',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`$I_2 = \frac{\text{VA rating}}{V_2} = \frac{10000}{200} = 50$ A.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s04',
      prompt: String.raw`A 20 kVA transformer has iron loss 300 W and full-load copper loss 500 W. Find its efficiency (in %) at full load, 0.8 power factor.`,
      answer: '95.24',
      unit: '%',
      tol: 0.01,
      solution: [
        String.raw`Output $= 20000 \times 0.8 = 16000$ W.`,
        String.raw`Losses $= 300 + 500 = 800$ W.`,
        String.raw`$\eta = 16000/16800 \times 100 = 95.24\%$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s05',
      prompt: String.raw`For the transformer in the last question (20 kVA, $P_i = 300$ W, $P_{cu,FL} = 500$ W), at what load (in kVA) is the efficiency maximum?`,
      answer: '15.49',
      unit: 'kVA',
      tol: 0.01,
      solution: [
        String.raw`$x = \sqrt{P_i/P_{cu,FL}} = \sqrt{300/500} = 0.7746$.`,
        String.raw`Load $= 0.7746 \times 20 = 15.49$ kVA.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s06',
      prompt: String.raw`A transformer's secondary voltage is 240 V at no load and 230 V at full load. Find the % regulation using $\frac{V_{NL} - V_{FL}}{V_{NL}} \times 100$.`,
      answer: '4.167',
      unit: '%',
      tol: 0.01,
      solution: [String.raw`$\frac{240 - 230}{240} \times 100 = \frac{10}{240} \times 100 = 4.17\%$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s07',
      prompt: String.raw`Which transformer loss stays the same from no load to full load? (two words)`,
      answer: 'iron loss',
      text: true,
      accept: ['core loss', 'iron losses', 'core losses', 'iron', 'core'],
      solution: [String.raw`Iron (core) loss depends on $B_m$ and $f$, which are fixed by the supply. Copper loss varies as the square of the load.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s08',
      prompt: String.raw`A 4-pole, lap-wound DC generator has 480 armature conductors and flux 0.02 Wb per pole, and runs at 1000 rpm. Find the generated EMF.`,
      answer: '160',
      unit: 'V',
      tol: 0.01,
      solution: [
        String.raw`Lap: $A = P = 4$.`,
        String.raw`$E = \frac{P\Phi ZN}{60A} = \frac{4 \times 0.02 \times 480 \times 1000}{60 \times 4} = \frac{38400}{240} = 160$ V.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s09',
      prompt: String.raw`A 230 V DC shunt motor has armature resistance $0.5\ \Omega$ and takes armature current 20 A. Find the back EMF.`,
      answer: '220',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$E_b = V - I_a R_a = 230 - 20 \times 0.5 = 220$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s10',
      prompt: String.raw`A 4-pole, 50 Hz induction motor runs at 1440 rpm. Find the slip in %.`,
      answer: '4',
      unit: '%',
      tol: 0.01,
      solution: [
        String.raw`$N_s = 120 \times 50/4 = 1500$ rpm.`,
        String.raw`$s = (1500 - 1440)/1500 = 0.04 = 4\%$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s11',
      prompt: String.raw`A coil of 200 turns carries 1.5 A on a core of reluctance $1.5 \times 10^5$ AT/Wb. Find the flux in mWb.`,
      answer: '2',
      unit: 'mWb',
      tol: 0.01,
      solution: [
        String.raw`$F = NI = 200 \times 1.5 = 300$ AT.`,
        String.raw`$\Phi = F/S = 300/(1.5 \times 10^5) = 2 \times 10^{-3}$ Wb $= 2$ mWb.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s12',
      prompt: String.raw`A stepper motor has a step angle of $1.8^\circ$. How many steps make one full revolution?`,
      answer: '200',
      unit: 'steps',
      tol: 0.01,
      solution: [String.raw`Steps $= 360^\circ/1.8^\circ = 200$.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l01',
      prompt: String.raw`A 25 kVA, 2200/220 V, 50 Hz single-phase transformer has 400 turns on the primary. Treat it as ideal.`,
      parts: [
        { prompt: String.raw`Number of secondary turns.`, answer: '40', unit: 'turns', tol: 0.01 },
        { prompt: String.raw`Maximum core flux, in mWb.`, answer: '24.77', unit: 'mWb', tol: 0.01 },
        { prompt: String.raw`Full-load secondary current.`, answer: '113.6', unit: 'A', tol: 0.01 },
        {
          prompt: String.raw`Explain the working principle of a single-phase transformer.`,
          model: String.raw`The primary is connected to an AC supply, so an alternating current flows and sets up an alternating flux in the laminated iron core. This flux links the secondary winding. By Faraday's law of electromagnetic induction (mutual induction), the changing flux induces an EMF $E_2 = 4.44 f N_2 \Phi_m$ in the secondary, and a back EMF in the primary. The ratio $E_2/E_1 = N_2/N_1$ fixes whether the voltage is stepped up or down. The frequency stays the same, and the transformer cannot work on DC since a constant flux induces no EMF.`,
          points: ['AC in primary sets up alternating flux in the core', 'Flux links the secondary (mutual induction)', "Faraday's law: changing flux induces EMF", 'Voltage ratio equals turns ratio', 'Frequency unchanged; does not work on DC'],
        },
      ],
      solution: [
        String.raw`(a) $N_2 = 400 \times 220/2200 = 40$ turns.`,
        String.raw`(b) $\Phi_m = \frac{2200}{4.44 \times 50 \times 400} = \frac{2200}{88800} = 0.02477$ Wb $= 24.77$ mWb.`,
        String.raw`(c) $I_2 = 25000/220 = 113.6$ A.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l02',
      prompt: String.raw`A 50 kVA single-phase transformer has iron loss 500 W and full-load copper loss 800 W.`,
      parts: [
        { prompt: String.raw`Efficiency (%) at full load, 0.8 power factor.`, answer: '96.85', unit: '%', tol: 0.01 },
        { prompt: String.raw`Efficiency (%) at half load, unity power factor.`, answer: '97.28', unit: '%', tol: 0.01 },
        { prompt: String.raw`Load (kVA) at which efficiency is maximum.`, answer: '39.53', unit: 'kVA', tol: 0.01 },
        { prompt: String.raw`Maximum efficiency (%) at unity power factor.`, answer: '97.53', unit: '%', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) Output $= 50000 \times 0.8 = 40000$ W; losses $= 500 + 800 = 1300$ W; $\eta = 40000/41300 = 96.85\%$.`,
        String.raw`(b) $x = 0.5$: output $= 0.5 \times 50000 \times 1 = 25000$ W; $P_{cu} = 0.25 \times 800 = 200$ W; losses $= 700$ W; $\eta = 25000/25700 = 97.28\%$.`,
        String.raw`(c) $x = \sqrt{500/800} = 0.7906$; load $= 0.7906 \times 50 = 39.53$ kVA.`,
        String.raw`(d) At that load copper loss $= 500$ W, total loss $= 1000$ W; output $= 39528$ W; $\eta = 39528/40528 = 97.53\%$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l03',
      prompt: String.raw`A 250 V, 4-pole, wave-wound DC shunt motor has 500 armature conductors, flux 25 mWb per pole and armature resistance $0.4\ \Omega$. It takes an armature current of 30 A.`,
      parts: [
        { prompt: String.raw`Back EMF.`, answer: '238', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Speed.`, answer: '571.2', unit: 'rpm', tol: 0.01 },
        { prompt: String.raw`Torque developed by the armature.`, answer: '119.4', unit: 'N m', tol: 0.01 },
        {
          prompt: String.raw`What is back EMF, and why does a DC motor need a starter?`,
          model: String.raw`When the armature rotates in the field, its conductors cut the flux, so an EMF $E_b = P\Phi ZN/(60A)$ is induced. By Lenz's law it opposes the applied voltage, so it is called back EMF, and the armature current is $I_a = (V - E_b)/R_a$. At the instant of starting the motor is at rest, so $E_b = 0$ and $I_a = V/R_a$, which is very large because $R_a$ is small. A starter adds resistance in series with the armature at starting to limit this current, and cuts it out as the speed and back EMF build up.`,
          points: ['Back EMF is induced as conductors cut the flux', 'It opposes the supply (Lenz), $I_a = (V - E_b)/R_a$', 'At start $E_b = 0$ so current is very large', 'Starter adds series resistance, removed as speed rises'],
        },
      ],
      solution: [
        String.raw`(a) $E_b = V - I_a R_a = 250 - 30 \times 0.4 = 238$ V.`,
        String.raw`(b) Wave: $A = 2$. $N = \frac{60 A E_b}{P\Phi Z} = \frac{60 \times 2 \times 238}{4 \times 0.025 \times 500} = \frac{28560}{50} = 571.2$ rpm.`,
        String.raw`(c) $T = \frac{P\Phi Z I_a}{2\pi A} = \frac{4 \times 0.025 \times 500 \times 30}{2\pi \times 2} = \frac{1500}{12.566} = 119.4$ N m.`,
        String.raw`Check: $E_b I_a/\omega = 238 \times 30/(2\pi \times 571.2/60) = 7140/59.82 = 119.4$ N m. ✓`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l04',
      prompt: String.raw`A 6-pole, 50 Hz three-phase induction motor runs at full load with 3% slip.`,
      parts: [
        { prompt: String.raw`Synchronous speed.`, answer: '1000', unit: 'rpm', tol: 0.01 },
        { prompt: String.raw`Rotor speed at full load.`, answer: '970', unit: 'rpm', tol: 0.01 },
        { prompt: String.raw`Frequency of rotor current at full load.`, answer: '1.5', unit: 'Hz', tol: 0.01 },
        {
          prompt: String.raw`Explain how torque is produced in a three-phase induction motor and why it cannot run at synchronous speed.`,
          model: String.raw`The three-phase stator winding, fed with balanced three-phase currents, produces a magnetic field of constant magnitude rotating at $N_s = 120f/P$. This field cuts the rotor conductors and induces EMF in them; since the rotor circuit is closed, current flows. The current-carrying rotor conductors in the magnetic field experience a force, and the rotor turns in the direction of the field. If the rotor reached $N_s$ there would be no relative motion, so no induced EMF, no rotor current and no torque; so the rotor always runs slightly below $N_s$, and the difference is the slip.`,
          points: ['Three-phase supply gives a rotating magnetic field at $N_s = 120f/P$', 'Field cuts rotor conductors and induces EMF and current', 'Force on current-carrying conductors gives torque in the field direction', 'At $N_s$ no relative motion, so no torque; it runs with slip'],
        },
      ],
      solution: [
        String.raw`(a) $N_s = 120 \times 50/6 = 1000$ rpm.`,
        String.raw`(b) $N = N_s(1 - s) = 1000 \times 0.97 = 970$ rpm.`,
        String.raw`(c) $f_2 = sf = 0.03 \times 50 = 1.5$ Hz.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l05',
      prompt: String.raw`Single-phase, stepper and BLDC motors.`,
      parts: [
        {
          prompt: String.raw`Why is a single-phase induction motor not self-starting? How does a capacitor-start motor overcome this?`,
          model: String.raw`A single winding on single-phase AC produces a pulsating field along one axis, not a rotating field. By double-revolving-field theory, it is equal to two fields of half the amplitude rotating in opposite directions at synchronous speed. At standstill they produce equal and opposite torques, so the net starting torque is zero. In a capacitor-start motor an auxiliary winding, displaced in space from the main winding, is connected through a capacitor. The capacitor makes its current lead the main-winding current by nearly $90^\circ$, so the two windings produce a rotating field and a good starting torque. A centrifugal switch disconnects the auxiliary winding at about 75% of synchronous speed.`,
          points: ['Single winding gives a pulsating, not rotating, field', 'Two opposite rotating fields cancel: zero starting torque', 'Auxiliary winding with capacitor gives phase-shifted current', 'Rotating field gives starting torque', 'Centrifugal switch cuts out the auxiliary winding near full speed'],
        },
        { prompt: String.raw`A stepper motor makes 200 steps per revolution. Find its step angle in degrees.`, answer: '1.8', unit: 'degree', tol: 0.01 },
        {
          prompt: String.raw`Give the basic idea of a BLDC motor and two places where it is used.`,
          model: String.raw`A brushless DC motor has a permanent-magnet rotor and the windings on the stator. Instead of brushes and a commutator, an electronic controller senses the rotor position (for example with Hall sensors) and switches current through the stator windings in sequence, so the stator field keeps pulling the rotor round. Having no brushes, it is efficient, quiet and needs little maintenance. Uses: energy-saving ceiling fans, computer cooling fans, drones, electric scooters.`,
          points: ['Permanent-magnet rotor, windings on stator', 'Electronic commutation replaces brushes and commutator', 'Rotor position sensing (Hall sensors)', 'Two correct applications'],
        },
      ],
      solution: [String.raw`(a) and (c): see the model answers.`, String.raw`(b) Step angle $= 360^\circ/200 = 1.8^\circ$.`],
    },
  ],
};

export default chapter;
