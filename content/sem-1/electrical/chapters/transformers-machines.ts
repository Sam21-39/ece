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
          graph: { kind: 'device', preset: 'transformer', values: { V1: 230, N1: 460, N2: 24 }, caption: String.raw`Change the turns: the secondary voltage follows $V_2 = V_1 N_2/N_1$. The core carries the flux from one coil to the other.` },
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
            caption: String.raw`First curve: flux $\Phi$. Second curve: induced EMF $e = -N\,d\Phi/dt$. The EMF lags the flux by $90^\circ$ and is largest where the flux changes fastest (at the zero crossings).`,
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
          graph: { kind: 'device', preset: 'transformer', values: { V1: 230, N1: 460, N2: 24 }, caption: String.raw`$460$ to $24$ turns steps $230\ \text{V}$ down to $12\ \text{V}$ ($K = 0.0522$). The readout also gives $\Phi_m = 2.25\ \text{mWb}$, the earlier example.` },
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
          graph: { kind: 'device', preset: 'transformer', values: { V1: 2200, N1: 1000, N2: 100 }, caption: String.raw`$2200/220\ \text{V}$ with $N_1 = 1000$: $N_2 = 100$ turns.` },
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
            slider: { label: 'power factor', sym: String.raw`\cos\phi`, min: 0.2, max: 1, step: 0.05, value: 0.8 },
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
        {
          text: String.raw`Approximate formula from the equivalent circuit. Let $\varepsilon_r = \dfrac{I_2 R_{eq}}{V_2} \times 100$ (per cent resistance) and $\varepsilon_x = \dfrac{I_2 X_{eq}}{V_2} \times 100$ (per cent reactance) at full load, both referred to the same side. At a fraction $x$ of full load and power factor $\cos\phi$:
$$\%\ \text{reg} \approx x\,(\varepsilon_r \cos\phi \pm \varepsilon_x \sin\phi)$$
Use $+$ for a lagging pf and $-$ for a leading pf. Example: $\varepsilon_r = 2\%$, $\varepsilon_x = 4\%$, full load. At 0.8 lagging: $2(0.8) + 4(0.6) = 4.0\%$. At 0.8 leading: $1.6 - 2.4 = -0.8\%$ (the voltage rises).`,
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
          graph: { kind: 'device', preset: 'dcmotor', values: { V: 230, Ia: 20, Ra: 0.5 }, caption: String.raw`The labelled parts. The sliders use $E_b = V - I_aR_a$ from later in this lesson: $230 - 20 \times 0.5 = 220\ \text{V}$.` },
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
          graph: { kind: 'device', preset: 'rotating', values: { f: 50, P: 4 }, caption: String.raw`Three fields that only pulse add up to one field of constant size that turns. 4 poles at $50\ \text{Hz}$: $N_s = 1500$ rpm.` },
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
            slider: { label: 'R2/X2', sym: String.raw`(R_2/X_2)`, min: 0.05, max: 1, step: 0.05, value: 0.2 },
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
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'transformers-machines-s02',
      prompt: String.raw`A 2200/220 V transformer has 1000 turns on the primary. How many turns are on the secondary?`,
      answer: '100',
      unit: 'turns',
      tol: 0.01,
      solution: [String.raw`$N_2 = N_1 \times V_2/V_1 = 1000 \times 220/2200 = 100$ turns.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'transformers-machines-s06',
      prompt: String.raw`A transformer's secondary voltage is 240 V at no load and 230 V at full load. Find the % regulation using $\frac{V_{NL} - V_{FL}}{V_{NL}} \times 100$.`,
      answer: '4.167',
      unit: '%',
      tol: 0.01,
      solution: [String.raw`$\frac{240 - 230}{240} \times 100 = \frac{10}{240} \times 100 = 4.17\%$.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'transformers-machines-s12',
      prompt: String.raw`A stepper motor has a step angle of $1.8^\circ$. How many steps make one full revolution?`,
      answer: '200',
      unit: 'steps',
      tol: 0.01,
      solution: [String.raw`Steps $= 360^\circ/1.8^\circ = 200$.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'medium',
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
      type: 'long', level: 'medium',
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
      type: 'long', level: 'medium',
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
    // ───────── Added: medium ─────────
    {
      type: 'mcq', level: 'medium',
      id: 'transformers-machines-m11',
      prompt: String.raw`A 4-pole, 50 Hz induction motor runs at 1470 rpm. The frequency of the rotor current is`,
      choices: ['1 Hz', '2 Hz', '49 Hz', '0.02 Hz'],
      answer: 0,
      solution: [String.raw`$N_s = 120 \times 50/4 = 1500$ rpm.`, String.raw`$s = (1500 - 1470)/1500 = 0.02$.`, String.raw`$f_2 = sf = 0.02 \times 50 = 1$ Hz.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'transformers-machines-m12',
      prompt: String.raw`A transformer has iron loss 400 W and full-load copper loss 900 W. Its efficiency is maximum at what fraction of full load?`,
      choices: [String.raw`$4/9$`, String.raw`$1/2$`, String.raw`$2/3$`, String.raw`$3/4$`],
      answer: 2,
      solution: [String.raw`Maximum efficiency when $x^2 P_{cu,FL} = P_i$.`, String.raw`$x = \sqrt{400/900} = \sqrt{4/9} = 2/3$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s13',
      prompt: String.raw`A DC shunt generator supplies 50 A at a terminal voltage of 220 V. Field resistance is $110\ \Omega$ and armature resistance $0.1\ \Omega$. Find the generated EMF.`,
      answer: '225.2',
      unit: 'V',
      tol: 0.01,
      solution: [
        String.raw`Field current: $I_{sh} = 220/110 = 2$ A.`,
        String.raw`Armature current (generator: supplies load and field): $I_a = 50 + 2 = 52$ A.`,
        String.raw`$E = V + I_a R_a = 220 + 52 \times 0.1 = 225.2$ V.`,
      ],
    },
    // ───────── Added: hard ─────────
    {
      type: 'mcq', level: 'hard',
      id: 'transformers-machines-m13',
      prompt: String.raw`A 4-pole, lap-wound DC generator gives 200 V. If it is rewound wave with the same conductors, flux and speed, the EMF becomes`,
      choices: ['100 V', '200 V', '400 V', '800 V'],
      answer: 2,
      solution: [String.raw`$E = \dfrac{P\Phi ZN}{60A}$, so $E \propto 1/A$ with everything else fixed.`, String.raw`Lap: $A = P = 4$. Wave: $A = 2$.`, String.raw`$E_{\text{wave}} = 200 \times \dfrac{4}{2} = 400$ V (but the current capacity halves).`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'transformers-machines-m14',
      prompt: String.raw`The rotor current of a 6-pole, 50 Hz induction motor has frequency 2.5 Hz. The rotor speed is`,
      choices: ['1000 rpm', '975 rpm', '950 rpm', '900 rpm'],
      answer: 2,
      solution: [String.raw`$s = f_2/f = 2.5/50 = 0.05$.`, String.raw`$N_s = 120 \times 50/6 = 1000$ rpm.`, String.raw`$N = 1000(1 - 0.05) = 950$ rpm.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'transformers-machines-s14',
      prompt: String.raw`A 100 kVA transformer has iron loss 1 kW and full-load copper loss 1.5 kW. Find its efficiency (%) at three-quarter load, 0.9 power factor.`,
      answer: '97.34',
      unit: '%',
      tol: 0.01,
      solution: [
        String.raw`$x = 0.75$: output $= 0.75 \times 100 \times 0.9 = 67.5$ kW.`,
        String.raw`Copper loss $= x^2 P_{cu,FL} = 0.5625 \times 1.5 = 0.844$ kW; iron loss $= 1$ kW.`,
        String.raw`$\eta = \dfrac{67.5}{67.5 + 1 + 0.844} \times 100 = \dfrac{67.5}{69.344} \times 100 = 97.34\%$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'transformers-machines-s15',
      prompt: String.raw`A 230 V DC shunt motor ($R_a = 0.5\ \Omega$) runs at 1000 rpm with armature current 20 A. The load rises and the armature current becomes 40 A. Assuming constant flux, find the new speed.`,
      answer: '954.5',
      unit: 'rpm',
      tol: 0.01,
      solution: [
        String.raw`$E_{b1} = 230 - 20 \times 0.5 = 220$ V; $E_{b2} = 230 - 40 \times 0.5 = 210$ V.`,
        String.raw`With $\Phi$ constant, $N \propto E_b$: $N_2 = 1000 \times \dfrac{210}{220} = 954.5$ rpm.`,
        String.raw`Only about 4.5% drop: a shunt motor is nearly constant-speed.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'transformers-machines-s16',
      prompt: String.raw`A 220 V DC series motor (total resistance of armature and field $0.5\ \Omega$) runs at 800 rpm taking 20 A. Find its speed when it takes 40 A, assuming flux proportional to current.`,
      answer: '380.95',
      unit: 'rpm',
      tol: 0.01,
      solution: [
        String.raw`$E_{b1} = 220 - 20 \times 0.5 = 210$ V; $E_{b2} = 220 - 40 \times 0.5 = 200$ V.`,
        String.raw`$N \propto E_b/\Phi$ and $\Phi \propto I$: $\dfrac{N_2}{N_1} = \dfrac{E_{b2}}{E_{b1}} \times \dfrac{I_1}{I_2}$.`,
        String.raw`$N_2 = 800 \times \dfrac{200}{210} \times \dfrac{20}{40} = 380.95$ rpm. Doubling the load current roughly halves the speed.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'transformers-machines-s17',
      prompt: String.raw`A 10 kVA transformer has efficiency 98% at full load and also 98% at half load, both at unity power factor. Find its iron loss in watts.`,
      answer: '68.03',
      unit: 'W',
      tol: 0.01,
      hint: String.raw`Write total losses at each load as $P_i + x^2 P_c$ and solve the two equations.`,
      solution: [
        String.raw`Full load: losses $= \dfrac{10000}{0.98} - 10000 = 204.08$ W $= P_i + P_c$.`,
        String.raw`Half load: losses $= \dfrac{5000}{0.98} - 5000 = 102.04$ W $= P_i + 0.25P_c$.`,
        String.raw`Subtract: $0.75P_c = 102.04 \Rightarrow P_c = 136.05$ W.`,
        String.raw`$P_i = 204.08 - 136.05 = 68.03$ W.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'transformers-machines-s18',
      prompt: String.raw`A transformer has 1.5% resistance and 3.5% reactance (at full load). Find its approximate full-load regulation, in per cent, at 0.8 power factor lagging.`,
      answer: '3.3',
      unit: '%',
      tol: 0.01,
      hint: String.raw`$\%\ \text{reg} \approx \varepsilon_r\cos\phi + \varepsilon_x\sin\phi$ for a lagging load.`,
      solution: [String.raw`$\cos\phi = 0.8$, so $\sin\phi = 0.6$.`, String.raw`$\%\ \text{reg} \approx 1.5 \times 0.8 + 3.5 \times 0.6 = 1.2 + 2.1 = 3.3\%$.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l06',
      prompt: String.raw`On a 10 kVA single-phase transformer, the open-circuit test reads 200 W and the short-circuit test (at rated current) reads 350 W.`,
      parts: [
        { prompt: String.raw`Efficiency (%) at full load, 0.8 power factor.`, answer: '93.57', unit: '%', tol: 0.01 },
        { prompt: String.raw`Efficiency (%) at half load, unity power factor.`, answer: '94.56', unit: '%', tol: 0.01 },
        { prompt: String.raw`Load (kVA) at which efficiency is maximum.`, answer: '7.559', unit: 'kVA', tol: 0.01 },
        {
          prompt: String.raw`Why does the open-circuit test give the iron loss and the short-circuit test give the copper loss?`,
          model: String.raw`Open-circuit test: rated voltage is applied to one winding with the other open. Rated voltage means rated flux, so the full iron loss occurs. The no-load current is only a few percent of rated, so the copper loss ($I_0^2R$) is negligible; the wattmeter reads iron loss. Short-circuit test: one winding is shorted and a small voltage (a few percent of rated) is raised until rated current flows. Rated current gives full-load copper loss, but the low voltage means very low flux, so the iron loss (which depends on $B_m^2$) is negligible; the wattmeter reads full-load copper loss.`,
          points: ['OC test at rated voltage: rated flux, full iron loss', 'OC no-load current small, copper loss negligible', 'SC test at rated current: full-load copper loss', 'SC applied voltage small, flux and iron loss negligible'],
        },
      ],
      solution: [
        String.raw`$P_i = 200$ W (OC), $P_{cu,FL} = 350$ W (SC).`,
        String.raw`(a) Output $= 10000 \times 0.8 = 8000$ W; $\eta = 8000/(8000 + 550) = 93.57\%$.`,
        String.raw`(b) $x = 0.5$: output $5000$ W, $P_{cu} = 0.25 \times 350 = 87.5$ W; $\eta = 5000/5287.5 = 94.56\%$.`,
        String.raw`(c) $x = \sqrt{200/350} = 0.7559$; load $= 7.559$ kVA.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transformers-machines-l07',
      prompt: String.raw`A 4-pole, 50 Hz three-phase induction motor delivers 7.5 kW of mechanical output at 4% slip.`,
      parts: [
        { prompt: String.raw`Synchronous speed.`, answer: '1500', unit: 'rpm', tol: 0.01 },
        { prompt: String.raw`Rotor speed.`, answer: '1440', unit: 'rpm', tol: 0.01 },
        { prompt: String.raw`Output (shaft) torque.`, answer: '49.74', unit: 'N m', tol: 0.01 },
        { prompt: String.raw`Rotor current frequency.`, answer: '2', unit: 'Hz', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $N_s = 120 \times 50/4 = 1500$ rpm.`,
        String.raw`(b) $N = 1500(1 - 0.04) = 1440$ rpm.`,
        String.raw`(c) $\omega = 2\pi \times 1440/60 = 150.8$ rad/s; $T = P/\omega = 7500/150.8 = 49.74$ N m.`,
        String.raw`(d) $f_2 = sf = 0.04 \times 50 = 2$ Hz.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Magnetic circuit "Ohm's law"`, back: String.raw`$\Phi = \dfrac{\text{MMF}}{\text{reluctance}} = \dfrac{NI}{S}$, with $S = \dfrac{l}{\mu_0\mu_r A}$ (AT/Wb).` },
    { front: String.raw`Faraday and Lenz`, back: String.raw`$e = -N\dfrac{d\Phi}{dt}$: a changing flux linkage induces an EMF that opposes the change.` },
    { front: String.raw`Transformer EMF equation`, back: String.raw`$E = 4.44\,fN\Phi_m$ (RMS).` },
    { front: String.raw`Transformation ratio`, back: String.raw`$\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1} = \dfrac{I_1}{I_2} = k$. Frequency unchanged; will not work on DC.` },
    { front: String.raw`Transformer losses`, back: String.raw`Iron (core) loss: constant, hysteresis (cut by silicon steel) + eddy (cut by laminations). Copper loss: $\propto$ load$^2$.` },
    { front: String.raw`Efficiency at load fraction x`, back: String.raw`$\eta = \dfrac{xS\cos\phi}{xS\cos\phi + P_i + x^2P_{cu,FL}}$. Maximum when $x^2P_{cu,FL} = P_i$, i.e. $x = \sqrt{P_i/P_{cu,FL}}$.` },
    { front: String.raw`OC and SC tests`, back: String.raw`Open-circuit test (rated voltage) gives iron loss. Short-circuit test (rated current, low voltage) gives full-load copper loss.` },
    { front: String.raw`Voltage regulation`, back: String.raw`$\dfrac{V_{NL} - V_{FL}}{V_{NL}} \times 100\%$; small is good.` },
    { front: String.raw`DC machine EMF`, back: String.raw`$E = \dfrac{P\Phi ZN}{60A}$; lap $A = P$, wave $A = 2$.` },
    { front: String.raw`DC motor equations`, back: String.raw`$E_b = V - I_aR_a$; $N \propto E_b/\Phi$; $T = \dfrac{P\Phi ZI_a}{2\pi A} = \dfrac{E_bI_a}{\omega}$. Generator: $E = V + I_aR_a$.` },
    { front: String.raw`DC motor types`, back: String.raw`Shunt: nearly constant speed (lathes, fans). Series: high starting torque, never start on no load (traction, cranes). Compound: mix.` },
    { front: String.raw`Synchronous speed and slip`, back: String.raw`$N_s = \dfrac{120f}{P}$, $s = \dfrac{N_s - N}{N_s}$, $N = N_s(1 - s)$, rotor frequency $f_2 = sf$.` },
    { front: String.raw`Single-phase induction motor`, back: String.raw`Not self-starting (pulsating field). Fix: auxiliary winding with phase shift (split-phase, capacitor-start), cut out by a centrifugal switch.` },
    { front: String.raw`Stepper and BLDC`, back: String.raw`Stepper: one step per pulse, step angle $= 360^\circ/\text{steps per rev}$. BLDC: PM rotor, electronic commutation with Hall sensors.` },
  ],
  examSet: [
    {
      id: 'transformers-machines-ex1', marks: 5,
      prompt: String.raw`Derive the EMF equation of a single-phase transformer.`,
      model: String.raw`The applied voltage is sinusoidal, so the core flux is $\Phi = \Phi_m\sin\omega t$ with $\omega = 2\pi f$.

The flux goes from $0$ to $\Phi_m$ in a quarter cycle, i.e. in $\dfrac{1}{4f}$ seconds. Average rate of change $= \dfrac{\Phi_m}{1/(4f)} = 4f\Phi_m$ Wb/s.

So the average EMF per turn $= 4f\Phi_m$ V. For a sine wave, RMS $= 1.11 \times$ average (form factor), so the RMS EMF per turn $= 1.11 \times 4f\Phi_m = 4.44f\Phi_m$.

For $N_1$ and $N_2$ turns: $E_1 = 4.44fN_1\Phi_m$, $E_2 = 4.44fN_2\Phi_m$, so $\dfrac{E_2}{E_1} = \dfrac{N_2}{N_1} = k$.

(Alternatively $e = -N\dfrac{d\Phi}{dt} = -N\omega\Phi_m\cos\omega t$, peak $2\pi fN\Phi_m$, RMS $= \dfrac{2\pi}{\sqrt{2}}fN\Phi_m = 4.44fN\Phi_m$.)`,
      points: [String.raw`Sinusoidal flux $\Phi_m\sin\omega t$`, String.raw`Flux changes by $\Phi_m$ in $1/(4f)$ s: average EMF per turn $4f\Phi_m$`, String.raw`Form factor 1.11 gives RMS $4.44f\Phi_m$ per turn`, String.raw`$E_1 = 4.44fN_1\Phi_m$, $E_2 = 4.44fN_2\Phi_m$`, String.raw`$E_2/E_1 = N_2/N_1$`],
    },
    {
      id: 'transformers-machines-ex2', marks: 5,
      prompt: String.raw`Classify DC motors according to their field connection. Give the speed and torque behaviour and one application of each.`,
      model: String.raw`Separately excited: field fed from a separate DC source; speed easily controlled; used in drives needing fine control.

Shunt motor: field in parallel with the armature, so field current and flux are nearly constant. Speed falls only slightly with load (nearly constant speed); moderate starting torque. Uses: lathes, fans, blowers, machine tools.

Series motor: field in series with the armature, so $\Phi \propto I_a$ (unsaturated) and $T \propto I_a^2$. Very high starting torque; speed falls sharply as load rises and becomes dangerously high at no load, so it must never be started without load. Uses: electric traction, cranes, hoists, starter motors.

Compound motor (cumulative): both shunt and series fields; high starting torque with a definite no-load speed. Uses: presses, shears, rolling mills, elevators.`,
      points: [String.raw`Shunt: field across armature, nearly constant speed`, String.raw`Series: field in series, $T \propto I_a^2$, high starting torque`, String.raw`Series motor must not run on no load`, String.raw`Compound: combines both features`, String.raw`One correct application each`],
    },
    {
      id: 'transformers-machines-ex3', marks: 5,
      prompt: String.raw`A 4-pole, 50 Hz three-phase induction motor has a full-load slip of 5%. Find (i) the synchronous speed, (ii) the full-load rotor speed, (iii) the rotor current frequency, (iv) the speed of the rotor field relative to the rotor and (v) relative to the stator.`,
      model: String.raw`(i) $N_s = \dfrac{120f}{P} = \dfrac{120 \times 50}{4} = 1500$ rpm.
(ii) $N = N_s(1 - s) = 1500 \times 0.95 = 1425$ rpm.
(iii) $f_2 = sf = 0.05 \times 50 = 2.5$ Hz.
(iv) Rotor currents at $f_2$ make a field rotating relative to the rotor at $\dfrac{120f_2}{P} = \dfrac{120 \times 2.5}{4} = 75$ rpm $(= sN_s)$.
(v) Relative to the stator: $N + 75 = 1425 + 75 = 1500$ rpm, i.e. synchronous speed, so stator and rotor fields are stationary relative to each other and give steady torque.`,
      points: [String.raw`$N_s = 1500$ rpm`, String.raw`$N = 1425$ rpm`, String.raw`$f_2 = 2.5$ Hz`, String.raw`Rotor field 75 rpm relative to rotor`, String.raw`1500 rpm relative to stator (fields locked together)`],
    },
    {
      id: 'transformers-machines-ex4', marks: 15,
      prompt: String.raw`(a) What are the losses in a transformer? On what does each depend and how is each reduced? [5]
(b) A 100 kVA single-phase transformer has iron loss 1.2 kW and full-load copper loss 1.8 kW. Find (i) the efficiency at full load, 0.8 power factor lagging, (ii) the efficiency at half load, 0.8 power factor, (iii) the kVA load for maximum efficiency and (iv) the maximum efficiency at unity power factor. [10]`,
      model: String.raw`(a) Iron (core) loss: in the core because the flux alternates. Hysteresis loss $\propto B_m^{1.6}f$, reduced by using silicon steel (narrow hysteresis loop). Eddy-current loss $\propto B_m^2f^2t^2$, reduced by thin insulated laminations. Iron loss is practically constant at all loads.
Copper loss: $I_1^2R_1 + I_2^2R_2$ in the windings, varies as the square of the load; reduced by using thick copper conductors of low resistance.

(b) (i) Output $= 100 \times 0.8 = 80$ kW; losses $= 1.2 + 1.8 = 3$ kW; $\eta = \dfrac{80}{83} \times 100 = 96.39\%$.
(ii) $x = 0.5$: output $= 40$ kW; copper loss $= 0.25 \times 1.8 = 0.45$ kW; $\eta = \dfrac{40}{40 + 1.2 + 0.45} \times 100 = 96.04\%$.
(iii) $x = \sqrt{1.2/1.8} = 0.8165$; load $= 81.65$ kVA.
(iv) Copper loss $=$ iron loss $= 1.2$ kW; output $= 81.65$ kW; $\eta_{\max} = \dfrac{81.65}{81.65 + 2.4} \times 100 = 97.14\%$.`,
      points: [String.raw`Hysteresis loss reduced by silicon steel`, String.raw`Eddy loss reduced by laminations`, String.raw`Iron loss constant, copper loss $\propto$ load$^2$`, String.raw`$\eta_{FL} = 96.39\%$`, String.raw`$\eta_{1/2} = 96.04\%$`, String.raw`Max efficiency at 81.65 kVA`, String.raw`$\eta_{\max} = 97.14\%$`],
    },
    {
      id: 'transformers-machines-ex5', marks: 15,
      prompt: String.raw`(a) Derive the torque equation of a DC motor. [6]
(b) A 220 V DC shunt motor has armature resistance $0.2\ \Omega$ and field resistance $110\ \Omega$. On no load it takes 5 A from the supply and runs at 1000 rpm. At full load it takes 52 A. Assuming constant flux, find the full-load speed and the torque developed in the armature at full load. [9]`,
      model: String.raw`(a) Voltage equation: $V = E_b + I_aR_a$. Multiply by $I_a$: $VI_a = E_bI_a + I_a^2R_a$. Here $VI_a$ is the input to the armature, $I_a^2R_a$ the copper loss, so $E_bI_a$ is the electrical power converted to mechanical power.
Mechanical power $= T\omega = T\dfrac{2\pi N}{60}$. So $T\dfrac{2\pi N}{60} = E_bI_a = \dfrac{P\Phi ZN}{60A}I_a$.
Cancel $N/60$: $T = \dfrac{P\Phi ZI_a}{2\pi A} = 0.159\dfrac{P\Phi ZI_a}{A}$ N m, so $T \propto \Phi I_a$.

(b) $I_{sh} = 220/110 = 2$ A.
No load: $I_{a0} = 5 - 2 = 3$ A, $E_{b0} = 220 - 3 \times 0.2 = 219.4$ V.
Full load: $I_a = 52 - 2 = 50$ A, $E_b = 220 - 50 \times 0.2 = 210$ V.
$N = 1000 \times \dfrac{210}{219.4} = 957.2$ rpm.
$T = \dfrac{E_bI_a}{\omega} = \dfrac{210 \times 50}{2\pi \times 957.2/60} = \dfrac{10500}{100.23} = 104.8$ N m.`,
      points: [String.raw`$V = E_b + I_aR_a$, multiplied by $I_a$`, String.raw`$E_bI_a$ is the gross mechanical power`, String.raw`$T\omega = E_bI_a$ gives $T = P\Phi ZI_a/(2\pi A)$`, String.raw`Field current 2 A, armature currents 3 A and 50 A`, String.raw`$E_b$ 219.4 V and 210 V`, String.raw`Full-load speed 957.2 rpm`, String.raw`Torque 104.8 N m`],
    },
  ],
};

export default chapter;
