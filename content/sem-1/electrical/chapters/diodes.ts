import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'diodes',
  title: 'Semiconductors and diodes',
  blurb: 'Energy bands, doping, drift and diffusion, the p-n junction, rectifiers with filters, Zener regulator, LED and photodiode.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'semiconductors',
      title: 'Semiconductors, doping, drift and diffusion',
      steps: [
        {
          text: String.raw`In a solid, the electron energy levels of the atoms merge into bands. Two matter here:
- Valence band: holds the bonding electrons. Usually full.
- Conduction band: electrons here are free to move and carry current.
The gap between them is the forbidden energy gap $E_g$, measured in electron-volts (eV).`,
        },
        {
          text: String.raw`The size of $E_g$ decides the material:
- Conductor (copper): bands overlap, $E_g = 0$. Plenty of free electrons.
- Insulator (diamond, glass): large gap, about 5 eV or more. No electron can jump it at room temperature.
- Semiconductor: small gap, about 1 eV. Silicon: $E_g \approx 1.1$ eV. Germanium: $E_g \approx 0.7$ eV.`,
          graph: { kind: 'chem', preset: 'bands', values: { Eg: 1.1, T: 300 }, caption: String.raw`Try copper, silicon and diamond. A bigger gap leaves fewer electrons in the conduction band.` },
        },
        {
          text: String.raw`Intrinsic (pure) semiconductor. At 0 K a silicon crystal is an insulator: all four valence electrons of each atom are locked in covalent bonds. At room temperature heat breaks a few bonds. Each broken bond gives a free electron and leaves behind a hole (a missing electron, which behaves like a positive charge).`,
        },
        {
          text: String.raw`In an intrinsic semiconductor electrons and holes are made in pairs, so
$$n = p = n_i$$
$n_i$ is the intrinsic carrier concentration. For silicon at 300 K, $n_i \approx 1.5 \times 10^{10}$ per cm³. It rises sharply with temperature.`,
        },
        {
          text: String.raw`Extrinsic semiconductor: add a tiny, controlled amount of impurity (doping).
- n-type: add a pentavalent atom (phosphorus, arsenic, antimony). Four electrons bond, the fifth is free. Donor impurity. Electrons are majority carriers, holes minority.
- p-type: add a trivalent atom (boron, aluminium, gallium, indium). One bond is short of an electron: a hole. Acceptor impurity. Holes are majority carriers, electrons minority.`,
        },
        {
          text: String.raw`A doped crystal is still electrically neutral overall: every free electron in n-type came from a donor atom that is now a fixed positive ion.`,
        },
        {
          text: String.raw`Mass-action law: in equilibrium, at a fixed temperature,
$$n \cdot p = n_i^2$$
Example: silicon doped with $N_D = 10^{16}$ donors per cm³. Nearly every donor gives an electron, so $n \approx 10^{16}$ per cm³. Then
$$p = \frac{n_i^2}{n} = \frac{(1.5 \times 10^{10})^2}{10^{16}} = \frac{2.25 \times 10^{20}}{10^{16}} = 2.25 \times 10^4 \text{ per cm}^3$$
Holes are now very rare.`,
        },
        {
          text: String.raw`Current in a semiconductor flows in two ways. First, drift current: an electric field $E$ pushes holes along the field and electrons against it. Their average speed is $v = \mu E$, where $\mu$ is the mobility. Electrons are more mobile than holes ($\mu_n > \mu_p$).`,
        },
        {
          text: String.raw`Drift current density and conductivity:
$$J_{\text{drift}} = q(n\mu_n + p\mu_p)E, \qquad \sigma = q(n\mu_n + p\mu_p)$$
$q = 1.6 \times 10^{-19}$ C. More carriers or higher mobility gives higher conductivity.`,
        },
        {
          text: String.raw`Second, diffusion current: carriers spread from where they are crowded to where they are fewer, just as a drop of ink spreads in water. No field is needed; only a concentration gradient.
$$J_{n,\text{diff}} = qD_n\frac{dn}{dx}, \qquad J_{p,\text{diff}} = -qD_p\frac{dp}{dx}$$
$D$ is the diffusion constant.`,
        },
        {
          text: String.raw`Einstein relation links the two: $\dfrac{D}{\mu} = V_T = \dfrac{kT}{q}$. At room temperature (300 K) the thermal voltage is
$$V_T = \frac{1.38 \times 10^{-23} \times 300}{1.6 \times 10^{-19}} \approx 0.0259 \text{ V} \approx 26 \text{ mV}$$
We will use $V_T$ again in the diode equation.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'pn-junction',
      title: 'p-n junction, I-V curve and breakdown',
      steps: [
        {
          text: String.raw`Join p-type and n-type silicon in one crystal. Electrons diffuse from n to p and holes from p to n. Near the junction they recombine, leaving fixed ions uncovered: negative acceptor ions on the p side, positive donor ions on the n side.`,
        },
        {
          text: String.raw`This thin region with no free carriers is the depletion region. Its ions set up an electric field and a potential barrier that stops further diffusion. Barrier potential: about 0.7 V for silicon, about 0.3 V for germanium.`,
          graph: { kind: 'device', preset: 'pn', values: { V: 0 }, caption: String.raw`Drag the bias. Forward (p to $+$) narrows the depletion region and current flows past about $0.7\ \text{V}$; reverse widens it.` },
        },
        {
          text: String.raw`Forward bias: p side to $+$, n side to $-$. The applied voltage opposes the barrier, the depletion region narrows, and once the voltage passes the cut-in (knee) voltage (≈ 0.7 V Si, ≈ 0.3 V Ge) current rises steeply.`,
        },
        {
          text: String.raw`Reverse bias: p side to $-$, n side to $+$. The barrier grows and the depletion region widens. Only a tiny reverse saturation current $I_S$ flows, carried by minority carriers (nA for Si, µA for Ge). $I_S$ roughly doubles for every 10 °C rise in temperature.`,
        },
        {
          text: String.raw`The diode equation (Shockley):
$$I = I_S\left(e^{V/(\eta V_T)} - 1\right)$$
$I_S$ = reverse saturation current, $V_T \approx 26$ mV at room temperature, $\eta$ = ideality factor (between 1 and 2).
Forward ($V$ a few tenths of a volt): the exponential is huge, $I \approx I_S e^{V/\eta V_T}$. Reverse ($V$ negative): $e^{V/\eta V_T} \to 0$, so $I \approx -I_S$.`,
          graph: {
            kind: 'plot',
            fns: ['1e-12*(e^(x/(k*0.026))-1)*1000'],
            xRange: [-0.3, 0.9],
            yRange: [-2, 20],
            slider: { label: 'η (ideality factor)', sym: String.raw`\eta`, min: 1, max: 2, step: 0.1, value: 1 },
            caption: String.raw`Diode current in mA against voltage in V, with $I_S = 1$ pA. Almost nothing flows until the knee, then the current shoots up. A larger $\eta$ pushes the knee to a higher voltage.`,
          },
        },
        {
          text: String.raw`Worked example. $I_S = 1$ pA $= 10^{-12}$ A, $\eta = 1$, $V_T = 26$ mV, $V = 0.6$ V.
$$\frac{V}{\eta V_T} = \frac{0.6}{0.026} = 23.08$$
$$I = 10^{-12}(e^{23.08} - 1) = 10^{-12} \times 1.052 \times 10^{10} = 0.0105 \text{ A} = 10.5 \text{ mA}$$`,
        },
        {
          text: String.raw`How steep is it? With $\eta = 1$, raising $V$ by 60 mV multiplies the current by $e^{0.06/0.026} = e^{2.31} \approx 10$. So in the forward region, about every 60 mV gives ten times the current. That is why a silicon diode's forward drop stays close to 0.7 V over a wide range of current.`,
        },
        {
          text: String.raw`Breakdown. If the reverse voltage is made large enough, the reverse current suddenly rises at the breakdown voltage $V_{BR}$. There are two mechanisms.`,
          graph: {
            kind: 'plot',
            fns: ['x > -6 ? 1e-12*(e^(x/0.026)-1)*1000 : (x+6)*20'],
            xRange: [-8, 1],
            yRange: [-30, 30],
            caption: String.raw`Full I-V curve (current in mA, voltage in V) with breakdown at $-6$ V. Forward: steep rise near 0.7 V. Reverse: almost zero current until breakdown, then a near-vertical fall at constant voltage.`,
          },
        },
        {
          text: String.raw`Avalanche breakdown: in a lightly doped junction the depletion region is wide. Minority carriers are accelerated by the field, hit atoms, and knock out more electron-hole pairs (impact ionisation). These new carriers do the same: carrier multiplication, like an avalanche. Happens at higher voltages (above about 6 V). Breakdown voltage rises with temperature (positive temperature coefficient).`,
        },
        {
          text: String.raw`Zener breakdown: in a heavily doped junction the depletion region is very thin, so even a few volts give a very strong field. The field pulls electrons straight out of covalent bonds. Happens at low voltages (below about 5 V). Breakdown voltage falls with temperature (negative temperature coefficient).`,
        },
        {
          text: String.raw`Breakdown does not damage a diode as long as the power $V \times I$ stays within its rating. A Zener diode is built to work in breakdown: its voltage stays almost constant while its current changes. That makes it a voltage reference.`,
        },
        {
          text: String.raw`Approximate models used in circuit problems:
- Ideal diode: a closed switch when forward biased, open when reverse biased.
- Practical (constant-drop) model: a 0.7 V drop (Si) when conducting, open when reverse biased.
- Adding a small forward resistance $r_f$ gives a slightly better model.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'rectifiers',
      title: 'Rectifiers, ripple and capacitor filter',
      steps: [
        {
          text: String.raw`A rectifier turns AC into DC. Every phone charger and adapter starts from 230 V, 50 Hz mains: a transformer steps it down, diodes rectify it, a capacitor smooths it. We take ideal diodes and peak secondary voltage $V_m$.`,
        },
        {
          text: String.raw`Half-wave rectifier: one diode in series with the load resistor $R_L$ across the secondary. In the positive half-cycle the diode conducts and the load sees the sine wave. In the negative half-cycle it is reverse biased and the load sees zero.`,
          graph: {
            kind: 'plot',
            fns: ['max(sin(x), 0)', 'sin(x)'],
            xRange: [0, 12.6],
            yRange: [-1.2, 1.2],
            caption: String.raw`Half-wave output (first curve) against the input sine (second curve), as a fraction of $V_m$. Only the positive halves pass.`,
          },
        },
        {
          text: String.raw`Half-wave results (averages over one full cycle):
$$V_{dc} = \frac{V_m}{\pi}, \qquad I_{dc} = \frac{I_m}{\pi}, \qquad I_{rms} = \frac{I_m}{2}$$
where $I_m = V_m/R_L$. Example: $V_m = 20$ V gives $V_{dc} = 20/\pi = 6.37$ V.`,
        },
        {
          text: String.raw`Ripple factor tells how much AC is left in the output:
$$r = \frac{\text{RMS of AC part}}{\text{DC value}} = \sqrt{\left(\frac{I_{rms}}{I_{dc}}\right)^2 - 1}$$
Half-wave: $I_{rms}/I_{dc} = \frac{I_m/2}{I_m/\pi} = \frac{\pi}{2} = 1.571$, so $r = \sqrt{1.571^2 - 1} = \sqrt{1.467} = 1.21$. More AC than DC: poor.`,
        },
        {
          text: String.raw`Rectification efficiency $\eta = P_{dc}/P_{ac}$:
$$\eta = \frac{I_{dc}^2 R_L}{I_{rms}^2 R_L} = \frac{(I_m/\pi)^2}{(I_m/2)^2} = \frac{4}{\pi^2} = 0.405 = 40.5\%$$
Many books round this to 40.6%.
Peak inverse voltage (PIV), the largest reverse voltage across the diode: $V_m$. Ripple frequency = supply frequency = 50 Hz.`,
        },
        {
          text: String.raw`Full-wave centre-tap rectifier: a centre-tapped secondary and two diodes. Each half of the secondary gives peak $V_m$. In one half-cycle D1 conducts, in the other D2 does, and both push current the same way through $R_L$.`,
          graph: {
            kind: 'plot',
            fns: ['abs(sin(x))', 'sin(x)'],
            xRange: [0, 12.6],
            yRange: [-1.2, 1.2],
            caption: String.raw`Full-wave output: the negative halves are flipped up. There are now two pulses per input cycle, so the ripple frequency is $2f = 100$ Hz.`,
          },
        },
        {
          text: String.raw`Full-wave results:
$$V_{dc} = \frac{2V_m}{\pi}, \qquad I_{rms} = \frac{I_m}{\sqrt 2}$$
$$r = \sqrt{\left(\frac{\pi}{2\sqrt2}\right)^2 - 1} = 0.483, \qquad \eta = \frac{8}{\pi^2} = 81.1\%$$
(Many books print 0.482 and 81.2%; the exact values are 0.4834 and 81.06%.)
Twice the DC of half-wave and much less ripple. Drawback: PIV of each diode $= 2V_m$, and a centre-tapped transformer is needed.`,
        },
        {
          text: String.raw`Bridge rectifier: four diodes in a bridge, no centre tap. In each half-cycle two diodes in series conduct. Same output as the centre-tap ($V_{dc} = 2V_m/\pi$, $r = 0.483$, $\eta = 81.1\%$), but PIV per diode is only $V_m$. Drawback: two diode drops ($2 \times 0.7$ V) in the path.`,
          graph: { kind: 'device', preset: 'bridge', values: { Vrms: 12 }, caption: String.raw`Fed from $12\ \text{V}$ RMS: $V_m = 16.97\ \text{V}$ and $V_{dc} = 10.80\ \text{V}$, as in the next step.` },
        },
        {
          text: String.raw`Worked example. A bridge rectifier is fed from a 12 V (RMS) secondary. Ideal diodes.
$$V_m = \sqrt2 \times 12 = 16.97 \text{ V}$$
$$V_{dc} = \frac{2V_m}{\pi} = \frac{2 \times 16.97}{\pi} = 10.80 \text{ V}$$`,
        },
        {
          text: String.raw`Capacitor filter: put a large capacitor $C$ across $R_L$. It charges to $V_m$ at each peak, then discharges slowly through $R_L$ until the next peak tops it up. The output becomes nearly flat with a small sawtooth ripple.`,
          graph: {
            kind: 'plot',
            fns: ['max(abs(sin(x)), 1 - k*mod(x - pi/2, pi)/pi)', 'abs(sin(x))'],
            xRange: [0, 12.6],
            yRange: [0, 1.2],
            slider: { label: 'ripple (fraction of Vm)', sym: String.raw`r`, min: 0.05, max: 0.5, step: 0.05, value: 0.2 },
            caption: String.raw`Full-wave output with a capacitor filter (sketch). A bigger $C$ or bigger $R_L$ means slower discharge, so a smaller ripple (smaller slider value).`,
          },
        },
        {
          text: String.raw`Peak-to-peak ripple voltage with a capacitor filter (when ripple is small):
$$V_{r(pp)} \approx \frac{I_{dc}}{fC} \ \text{(half-wave)}, \qquad V_{r(pp)} \approx \frac{I_{dc}}{2fC} \ \text{(full-wave)}$$
Ripple factor for full-wave: $r = \dfrac{1}{4\sqrt3\, f C R_L}$ (half-wave: $\dfrac{1}{2\sqrt3\, fCR_L}$).`,
        },
        {
          text: String.raw`Worked example. Full-wave rectifier, 50 Hz mains, load current 100 mA, $C = 1000\ \mu$F.
$$V_{r(pp)} = \frac{I_{dc}}{2fC} = \frac{0.1}{2 \times 50 \times 1000 \times 10^{-6}} = \frac{0.1}{0.1} = 1 \text{ V}$$`,
        },
        {
          text: String.raw`Other filters (full-wave, supply angular frequency $\omega = 2\pi f$):
Inductor (choke) filter: an inductor $L$ in series with $R_L$. It opposes changes in current, so it smooths the current. $r \approx \dfrac{R_L}{3\sqrt2\,\omega L}$, so it works best with a heavy load (small $R_L$), the opposite of the capacitor filter.
LC (choke-input) filter: series $L$ followed by shunt $C$. $r \approx \dfrac{1}{6\sqrt2\,\omega^2 LC}$, which does not depend on the load.
$\pi$ (CLC) filter: shunt $C_1$, series $L$, shunt $C_2$. It gives the smallest ripple and a high output voltage (near $V_m$), but poor regulation when the load changes.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'zener-regulator',
      title: 'Zener diode voltage regulator',
      steps: [
        {
          text: String.raw`Even after filtering, the DC from a rectifier changes when the mains voltage changes or the load changes. A Zener regulator holds the output steady.`,
        },
        {
          text: String.raw`Circuit in words: the unregulated input $V_{in}$ feeds a series resistor $R_S$. After $R_S$, the Zener diode (reverse biased, cathode to the positive side) and the load $R_L$ are connected in parallel to ground. The output is taken across the Zener, so $V_o = V_Z$.`,
        },
        {
          text: String.raw`The three currents. Current through $R_S$:
$$I_S = \frac{V_{in} - V_Z}{R_S}$$
Load current: $I_L = \dfrac{V_Z}{R_L}$. By KCL at the top node, the Zener takes the rest:
$$I_Z = I_S - I_L$$`,
        },
        {
          text: String.raw`Worked example. $V_{in} = 20$ V, $V_Z = 10$ V, $R_S = 200\ \Omega$, $R_L = 1$ kΩ.
$$I_S = \frac{20 - 10}{200} = 0.05 \text{ A} = 50 \text{ mA}$$
$$I_L = \frac{10}{1000} = 10 \text{ mA}, \qquad I_Z = 50 - 10 = 40 \text{ mA}$$
Zener power: $P_Z = V_Z I_Z = 10 \times 0.04 = 0.4$ W.`,
          graph: { kind: 'device', preset: 'zener', values: { Vin: 20, Vz: 10, Rs: 200, RL: 1000 }, caption: String.raw`Same values: $I_S = 50\ \text{mA}$, $I_L = 10\ \text{mA}$, $I_Z = 40\ \text{mA}$. Lower $V_{in}$ until the Zener turns off.` },
        },
        {
          text: String.raw`How it regulates.
- If $V_{in}$ rises: $I_S$ rises, but $V_Z$ stays the same, so $I_L$ stays the same and the extra current goes into the Zener. The extra voltage drops across $R_S$.
- If the load draws more ($R_L$ falls): $I_L$ rises and $I_Z$ falls by the same amount, while $I_S$ and $V_o$ stay the same.`,
        },
        {
          text: String.raw`Limits. The Zener needs at least a small current $I_{Z,min}$ to stay in breakdown, and must not exceed $I_{Z,max} = P_{Z,max}/V_Z$. So the load cannot draw more than $I_S - I_{Z,min}$:
$$R_{L,min} = \frac{V_Z}{I_S - I_{Z,min}}$$`,
        },
        {
          text: String.raw`Worked example. $V_{in} = 24$ V, $V_Z = 12$ V, $R_S = 120\ \Omega$, and the Zener needs at least 10 mA.
$$I_S = \frac{24 - 12}{120} = 0.1 \text{ A} = 100 \text{ mA}$$
$$I_{L,max} = 100 - 10 = 90 \text{ mA}, \qquad R_{L,min} = \frac{12}{0.09} = 133.3\ \Omega$$`,
          graph: { kind: 'device', preset: 'zener', values: { Vin: 24, Vz: 12, Rs: 120, RL: 133.33 }, caption: String.raw`At $R_L = 133.3\ \Omega$ the Zener has just its $10\ \text{mA}$ minimum. A smaller $R_L$ starves it.` },
        },
        {
          text: String.raw`See the regulation. Below breakdown the Zener is off and the circuit is just a divider, $V_o = V_{in}\frac{R_L}{R_S + R_L}$. Once that would exceed $V_Z$, the output clamps at $V_Z$.`,
          graph: {
            kind: 'plot',
            fns: ['min(x*k/(k+0.2), 10)'],
            xRange: [0, 25],
            yRange: [0, 14],
            slider: { label: 'RL (kΩ)', sym: String.raw`R_L`, min: 0.1, max: 5, step: 0.1, value: 1 },
            caption: String.raw`Output voltage against input voltage with $R_S = 200\ \Omega$, $V_Z = 10$ V. With a heavy load (small $R_L$) a larger input is needed before regulation starts.`,
          },
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'led-photodiode',
      title: 'LED and photodiode',
      steps: [
        {
          text: String.raw`Light-emitting diode (LED): a p-n junction that gives out light when forward biased. Electrons crossing into the p side fall from the conduction band into holes in the valence band (recombination). The energy given out, about $E_g$, leaves as a photon of light.`,
        },
        {
          text: String.raw`Colour depends on the band gap. Photon energy $E = hc/\lambda$, so
$$\lambda = \frac{hc}{E_g} \quad\Rightarrow\quad \lambda\ (\text{nm}) \approx \frac{1240}{E_g\ (\text{eV})}$$
Example: $E_g = 1.9$ eV gives $\lambda = 1240/1.9 = 653$ nm, red light.`,
          graph: { kind: 'device', preset: 'led', values: { Eg: 1.9 }, caption: String.raw`$E_g = 1.9\ \text{eV}$ gives $653\ \text{nm}$, red. Slide up for green and blue, down for infrared.` },
        },
        {
          text: String.raw`LED materials are compound semiconductors with a direct band gap: GaAs (infrared, used in TV remotes), GaAsP (red, yellow), GaN (blue; with a phosphor coating, white). Silicon and germanium have an indirect gap: their recombination energy goes mostly into heat, so they are not used for LEDs.`,
        },
        {
          text: String.raw`An LED needs a series resistor to limit current. Forward drop is about 1.8–3.3 V depending on colour.
$$R = \frac{V_{supply} - V_{LED}}{I_{LED}}$$
Example: 5 V supply, red LED drop 2 V, 15 mA: $R = (5 - 2)/0.015 = 200\ \Omega$.`,
        },
        {
          text: String.raw`LED advantages: low power, long life, fast switching, small size. Uses: indicator lamps, displays (seven-segment), LED bulbs and street lights, optical-fibre transmitters, remote controls.`,
        },
        {
          text: String.raw`Photodiode: the reverse process. It is operated in reverse bias. Light falling on the junction gives photons that break bonds and create electron-hole pairs in and near the depletion region. The field sweeps them across, adding to the reverse current.`,
        },
        {
          text: String.raw`So reverse current is proportional to light intensity. The small current that flows in complete darkness is the dark current. The photodiode has a window or lens to let light reach the junction.`,
        },
        {
          text: String.raw`Photodiode uses: light meters, automatic street-light switches, smoke detectors, optical-fibre receivers, remote-control receivers, barcode scanners. An LED and photodiode together make an opto-coupler, which passes a signal while keeping two circuits electrically isolated.`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m01',
      prompt: String.raw`The forbidden energy gap of silicon at room temperature is about`,
      choices: ['0.3 eV', '1.1 eV', '5.5 eV', '0 eV'],
      answer: 1,
      solution: [String.raw`Si: about 1.1 eV. Ge: about 0.7 eV. Insulators: about 5 eV or more. Conductors: bands overlap.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m02',
      prompt: String.raw`Adding phosphorus to pure silicon gives`,
      choices: ['a p-type semiconductor', 'an n-type semiconductor', 'an intrinsic semiconductor', 'an insulator'],
      answer: 1,
      solution: [String.raw`Phosphorus is pentavalent (5 valence electrons). The fifth electron is free, so it is a donor and makes n-type silicon.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m03',
      prompt: String.raw`Diffusion current in a semiconductor is caused by`,
      choices: ['an applied electric field', 'a magnetic field', 'a difference in carrier concentration', 'the barrier potential only'],
      answer: 2,
      solution: [String.raw`Diffusion: carriers move from high to low concentration. Drift is the current due to an electric field.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m04',
      prompt: String.raw`The barrier potential of a silicon p-n junction at room temperature is about`,
      choices: ['0.3 V', '0.7 V', '1.1 V', '6 V'],
      answer: 1,
      solution: [String.raw`About 0.7 V for Si and 0.3 V for Ge.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m05',
      prompt: String.raw`The reverse saturation current of a diode roughly doubles for every`,
      choices: ['1 °C rise', '10 °C rise', '100 °C rise', '10 °C fall'],
      answer: 1,
      solution: [String.raw`$I_S$ is carried by thermally generated minority carriers and roughly doubles for every 10 °C rise in temperature.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m06',
      prompt: String.raw`Zener breakdown occurs mainly in junctions that are`,
      choices: ['lightly doped, with a wide depletion region', 'heavily doped, with a thin depletion region', 'undoped', 'forward biased'],
      answer: 1,
      solution: [String.raw`Heavy doping gives a very thin depletion region, so a few volts produce a field strong enough to pull electrons out of bonds. Avalanche breakdown happens in lightly doped junctions.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m07',
      prompt: String.raw`In a full-wave centre-tap rectifier, the peak inverse voltage across each diode is`,
      choices: [String.raw`$V_m/2$`, String.raw`$V_m$`, String.raw`$2V_m$`, String.raw`$V_m/\pi$`],
      answer: 2,
      solution: [String.raw`When one diode conducts, the other has the full secondary (both halves, $2V_m$ at the peak) across it in reverse. In a bridge rectifier the PIV is only $V_m$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m08',
      prompt: String.raw`A bridge rectifier is fed from 50 Hz mains. The ripple frequency in its output is`,
      choices: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'],
      answer: 2,
      solution: [String.raw`Full-wave rectification gives two output pulses per input cycle, so ripple frequency $= 2 \times 50 = 100$ Hz.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m09',
      prompt: String.raw`The maximum rectification efficiency of a half-wave rectifier is`,
      choices: ['40.5%', '81.1%', '100%', '121%'],
      answer: 0,
      solution: [String.raw`$\eta = 4/\pi^2 = 0.405 = 40.5\%$ (often rounded to 40.6%). Full-wave gives $8/\pi^2 = 81.1\%$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m10',
      prompt: String.raw`A photodiode is normally operated`,
      choices: ['in forward bias', 'in reverse bias', 'with no bias and no light', 'in Zener breakdown'],
      answer: 1,
      solution: [String.raw`In reverse bias the dark current is tiny, so the extra reverse current created by light is easy to detect and is proportional to the light intensity.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m11',
      prompt: String.raw`Silicon is not used to make LEDs because`,
      choices: ['its band gap is zero', 'it is an indirect band-gap material, so recombination gives mostly heat', 'it cannot be doped', 'it conducts only in reverse bias'],
      answer: 1,
      solution: [String.raw`In Si and Ge (indirect gap) the recombination energy goes mostly into heat. Direct-gap compounds like GaAs, GaAsP and GaN emit light efficiently.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'easy',
      id: 'diodes-s01',
      prompt: String.raw`Find the thermal voltage $V_T = kT/q$ at 300 K, in mV. ($k = 1.38 \times 10^{-23}$ J/K, $q = 1.6 \times 10^{-19}$ C)`,
      answer: '25.875',
      unit: 'mV',
      tol: 0.01,
      solution: [String.raw`$V_T = \frac{1.38 \times 10^{-23} \times 300}{1.6 \times 10^{-19}} = \frac{4.14 \times 10^{-21}}{1.6 \times 10^{-19}} = 0.02588$ V $\approx 25.9$ mV.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s02',
      prompt: String.raw`A diode has $I_S = 1$ pA, $\eta = 1$, $V_T = 26$ mV. Find the current at a forward voltage of 0.6 V, in mA.`,
      answer: '10.52',
      unit: 'mA',
      tol: 0.02,
      hint: String.raw`$I = I_S(e^{V/\eta V_T} - 1)$.`,
      solution: [
        String.raw`$V/(\eta V_T) = 0.6/0.026 = 23.08$.`,
        String.raw`$e^{23.08} = 1.052 \times 10^{10}$.`,
        String.raw`$I = 10^{-12} \times 1.052 \times 10^{10} = 0.01052$ A $= 10.5$ mA.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s03',
      prompt: String.raw`Silicon ($n_i = 1.5 \times 10^{10}$ per cm³) is doped with $10^{16}$ donors per cm³. Find the hole concentration, in units of $10^4$ per cm³.`,
      answer: '2.25',
      tol: 0.01,
      solution: [String.raw`$n \approx 10^{16}$. $p = n_i^2/n = (1.5 \times 10^{10})^2/10^{16} = 2.25 \times 10^{20}/10^{16} = 2.25 \times 10^4$ per cm³. Answer: 2.25.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'diodes-s04',
      prompt: String.raw`A half-wave rectifier (ideal diode) has peak output voltage $V_m = 20$ V. Find the DC output voltage.`,
      answer: '6.366',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_{dc} = V_m/\pi = 20/3.1416 = 6.37$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s05',
      prompt: String.raw`A bridge rectifier with ideal diodes is fed from a 12 V (RMS) transformer secondary. Find the DC output voltage.`,
      answer: '10.80',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_m = \sqrt2 \times 12 = 16.97$ V.`, String.raw`$V_{dc} = 2V_m/\pi = 33.94/3.1416 = 10.80$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s06',
      prompt: String.raw`Find the ripple factor of a half-wave rectifier (no filter).`,
      answer: '1.211',
      tol: 0.01,
      solution: [String.raw`$I_{rms}/I_{dc} = \pi/2 = 1.571$.`, String.raw`$r = \sqrt{1.571^2 - 1} = \sqrt{1.467} = 1.21$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'diodes-s07',
      prompt: String.raw`A full-wave rectifier on 50 Hz mains supplies 100 mA through a $1000\ \mu$F filter capacitor. Find the peak-to-peak ripple voltage.`,
      answer: '1',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_{r(pp)} = \frac{I_{dc}}{2fC} = \frac{0.1}{2 \times 50 \times 10^{-3}} = 1$ V.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'diodes-s08',
      prompt: String.raw`In a centre-tap full-wave rectifier each half of the secondary has a peak of 15 V. Find the PIV rating needed for each diode (ideal diodes).`,
      answer: '30',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`PIV $= 2V_m = 2 \times 15 = 30$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s09',
      prompt: String.raw`A Zener regulator has $V_{in} = 20$ V, $V_Z = 10$ V, $R_S = 200\ \Omega$ and $R_L = 1$ kΩ. Find the Zener current in mA.`,
      answer: '40',
      unit: 'mA',
      tol: 0.01,
      solution: [
        String.raw`$I_S = (20 - 10)/200 = 50$ mA.`,
        String.raw`$I_L = 10/1000 = 10$ mA.`,
        String.raw`$I_Z = 50 - 10 = 40$ mA.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'diodes-s10',
      prompt: String.raw`A red LED (forward drop 2 V) is to run at 15 mA from a 5 V supply. Find the series resistor.`,
      answer: '200',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$R = (5 - 2)/0.015 = 3/0.015 = 200\ \Omega$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'diodes-s11',
      prompt: String.raw`An LED material has band gap 1.9 eV. Using $\lambda\ (\text{nm}) = 1240/E_g\ (\text{eV})$, find the wavelength of the emitted light.`,
      answer: '652.6',
      unit: 'nm',
      tol: 0.01,
      solution: [String.raw`$\lambda = 1240/1.9 = 652.6$ nm (red).`],
    },
    {
      type: 'short', level: 'easy',
      id: 'diodes-s12',
      prompt: String.raw`Name the breakdown mechanism caused by impact ionisation and carrier multiplication in a lightly doped junction. (one word)`,
      answer: 'avalanche',
      text: true,
      accept: ['avalanche breakdown'],
      solution: [String.raw`Avalanche breakdown: accelerated carriers knock out more electron-hole pairs, which knock out more, and so on.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'medium',
      id: 'diodes-l01',
      prompt: String.raw`A bridge rectifier with ideal diodes is fed from 230 V, 50 Hz mains through a 10 : 1 step-down transformer. The load is $1$ kΩ.`,
      parts: [
        { prompt: String.raw`Peak secondary voltage $V_m$.`, answer: '32.53', unit: 'V', tol: 0.01 },
        { prompt: String.raw`DC load voltage.`, answer: '20.71', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Ripple frequency at the output.`, answer: '100', unit: 'Hz', tol: 0.01 },
        {
          prompt: String.raw`Describe the working of the bridge rectifier, and give one advantage over the centre-tap rectifier.`,
          model: String.raw`Four diodes D1–D4 form a bridge; the secondary is connected across one diagonal and the load across the other. In the positive half-cycle, D1 and D2 are forward biased and conduct, while D3 and D4 are reverse biased; current flows through the load from top to bottom. In the negative half-cycle, D3 and D4 conduct and D1, D2 are off; current again flows through the load in the same direction. So both halves of the input appear as positive pulses across the load, giving $V_{dc} = 2V_m/\pi$. Advantages: no centre-tapped transformer is needed, and the PIV of each diode is only $V_m$ (half that of the centre-tap circuit).`,
          points: ['Bridge of four diodes; supply and load on opposite diagonals', 'Positive half-cycle: two diodes conduct', 'Negative half-cycle: the other two conduct', 'Load current in the same direction in both halves', 'Advantage: no centre tap or PIV only $V_m$'],
        },
      ],
      solution: [
        String.raw`(a) Secondary RMS $= 230/10 = 23$ V; $V_m = \sqrt2 \times 23 = 32.53$ V.`,
        String.raw`(b) $V_{dc} = 2V_m/\pi = 65.05/3.1416 = 20.71$ V.`,
        String.raw`(c) Full-wave: $2 \times 50 = 100$ Hz.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'diodes-l02',
      prompt: String.raw`A half-wave rectifier with an ideal diode has a peak voltage $V_m = 50$ V across a load of $500\ \Omega$.`,
      parts: [
        { prompt: String.raw`DC load current in mA.`, answer: '31.83', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`RMS load current in mA.`, answer: '50', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`DC output power.`, answer: '0.5066', unit: 'W', tol: 0.01 },
        { prompt: String.raw`Rectification efficiency in %.`, answer: '40.53', unit: '%', tol: 0.01 },
      ],
      solution: [
        String.raw`$I_m = V_m/R_L = 50/500 = 0.1$ A.`,
        String.raw`(a) $I_{dc} = I_m/\pi = 0.1/3.1416 = 0.03183$ A $= 31.83$ mA.`,
        String.raw`(b) $I_{rms} = I_m/2 = 0.05$ A $= 50$ mA.`,
        String.raw`(c) $P_{dc} = I_{dc}^2 R_L = 0.03183^2 \times 500 = 0.5066$ W.`,
        String.raw`(d) $P_{ac} = I_{rms}^2 R_L = 0.05^2 \times 500 = 1.25$ W; $\eta = 0.5066/1.25 = 40.53\%$ ($= 4/\pi^2$).`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'diodes-l03',
      prompt: String.raw`A Zener regulator: input 24 V, Zener voltage 12 V, series resistor $120\ \Omega$.`,
      parts: [
        { prompt: String.raw`Current through the series resistor, in mA.`, answer: '100', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`Zener current when the load is $200\ \Omega$, in mA.`, answer: '40', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`Smallest load resistance if the Zener needs at least 10 mA.`, answer: '133.3', unit: 'Ω', tol: 0.01 },
        {
          prompt: String.raw`Explain how the circuit keeps the output constant when the input voltage rises.`,
          model: String.raw`The Zener works in its breakdown region, where its voltage stays almost constant at $V_Z$ over a wide range of current. If $V_{in}$ rises, the current $I_S = (V_{in} - V_Z)/R_S$ rises. Since the output is held at $V_Z$, the load current $V_Z/R_L$ does not change, so the extra current flows through the Zener ($I_Z = I_S - I_L$ rises). The extra input voltage is dropped across $R_S$, and the output stays at $V_Z$, as long as $I_Z$ stays below its maximum rating.`,
          points: ['Zener in breakdown keeps $V_Z$ nearly constant', '$I_S$ rises with $V_{in}$', 'Load current unchanged; extra current goes into the Zener', 'Extra voltage dropped across $R_S$'],
        },
      ],
      solution: [
        String.raw`(a) $I_S = (24 - 12)/120 = 0.1$ A $= 100$ mA.`,
        String.raw`(b) $I_L = 12/200 = 60$ mA; $I_Z = 100 - 60 = 40$ mA.`,
        String.raw`(c) $I_{L,max} = 100 - 10 = 90$ mA; $R_{L,min} = 12/0.09 = 133.3\ \Omega$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'diodes-l04',
      prompt: String.raw`A silicon diode has $I_S = 10^{-13}$ A and $\eta = 1$. Take $k = 1.380649 \times 10^{-23}$ J/K and $q = 1.602 \times 10^{-19}$ C.`,
      parts: [
        { prompt: String.raw`Thermal voltage at 300 K, in mV.`, answer: '25.85', unit: 'mV', tol: 0.01 },
        { prompt: String.raw`Forward current at 0.65 V (use $V_T = 25.85$ mV), in mA.`, answer: '8.325', unit: 'mA', tol: 0.02 },
        {
          prompt: String.raw`Distinguish between Zener breakdown and avalanche breakdown.`,
          model: String.raw`Zener breakdown happens in heavily doped junctions, whose depletion region is very thin; even a few volts give a very strong field that pulls electrons directly out of covalent bonds (field ionisation). It occurs at low voltages (below about 5 V) and its breakdown voltage decreases with temperature (negative temperature coefficient). Avalanche breakdown happens in lightly doped junctions with a wide depletion region; minority carriers gain enough energy from the field to knock out further electron-hole pairs by collision (impact ionisation), giving carrier multiplication. It occurs at higher voltages (above about 6 V) and its breakdown voltage increases with temperature (positive temperature coefficient).`,
          points: ['Zener: heavy doping, thin depletion region', 'Zener: strong field pulls electrons from bonds', 'Avalanche: light doping, impact ionisation and carrier multiplication', 'Voltage ranges: Zener below about 5 V, avalanche above about 6 V', 'Temperature coefficient: negative for Zener, positive for avalanche'],
        },
      ],
      solution: [
        String.raw`(a) $V_T = \frac{1.380649 \times 10^{-23} \times 300}{1.602 \times 10^{-19}} = 0.02585$ V $= 25.85$ mV.`,
        String.raw`(b) $0.65/0.02585 = 25.15$; $e^{25.15} = 8.32 \times 10^{10}$; $I = 10^{-13} \times 8.32 \times 10^{10} = 8.32 \times 10^{-3}$ A $= 8.3$ mA.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'diodes-l05',
      prompt: String.raw`LEDs and photodiodes.`,
      parts: [
        { prompt: String.raw`An LED with forward drop 2.1 V is to run at 20 mA from a 9 V battery. Find the series resistor.`, answer: '345', unit: 'Ω', tol: 0.01 },
        { prompt: String.raw`A GaN-based LED has band gap 2.8 eV. Find the emitted wavelength using $\lambda\ (\text{nm}) = 1240/E_g$.`, answer: '442.9', unit: 'nm', tol: 0.01 },
        {
          prompt: String.raw`Explain the working of a photodiode and give two uses.`,
          model: String.raw`A photodiode is a p-n junction operated in reverse bias, with a window or lens so that light reaches the junction. In darkness only a tiny reverse current (dark current) flows. When light falls on the junction, photons with energy greater than $E_g$ break covalent bonds and create electron-hole pairs in and near the depletion region. The junction field sweeps electrons to the n side and holes to the p side, increasing the reverse current. This photocurrent is proportional to the light intensity. Uses: light meters, automatic street-light switches, optical-fibre receivers, smoke detectors, remote-control receivers.`,
          points: ['Operated in reverse bias; light reaches the junction', 'Dark current is tiny', 'Photons create electron-hole pairs', 'Field sweeps carriers: reverse current proportional to light', 'Two correct uses'],
        },
      ],
      solution: [
        String.raw`(a) $R = (9 - 2.1)/0.02 = 6.9/0.02 = 345\ \Omega$.`,
        String.raw`(b) $\lambda = 1240/2.8 = 442.9$ nm (blue).`,
        String.raw`(c) See the model answer.`,
      ],
    },
    // ───────── Added: medium ─────────
    {
      type: 'mcq', level: 'medium',
      id: 'diodes-m12',
      prompt: String.raw`A 10 V DC source drives a forward-biased silicon diode in series with $1$ kΩ. Using the constant-drop (0.7 V) model, the current is`,
      choices: ['10 mA', '9.3 mA', '10.7 mA', '0.7 mA'],
      answer: 1,
      solution: [String.raw`The diode takes 0.7 V; the resistor gets $10 - 0.7 = 9.3$ V.`, String.raw`$I = 9.3/1000 = 9.3$ mA.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s13',
      prompt: String.raw`In a centre-tap full-wave rectifier each half of the secondary has a peak of 20 V. Using silicon diodes (0.7 V drop), find the DC output voltage (no filter).`,
      answer: '12.287',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`Peak across the load: $V_m' = 20 - 0.7 = 19.3$ V (one diode conducts at a time).`, String.raw`$V_{dc} = 2V_m'/\pi = 38.6/3.1416 = 12.29$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s14',
      prompt: String.raw`A HALF-wave rectifier on 50 Hz mains supplies 50 mA through a $470\ \mu$F filter capacitor. Find the peak-to-peak ripple voltage.`,
      answer: '2.128',
      unit: 'V',
      tol: 0.01,
      hint: String.raw`Half wave: the capacitor is recharged only once per cycle, so use $f$, not $2f$.`,
      solution: [String.raw`$V_{r(pp)} = \dfrac{I_{dc}}{fC} = \dfrac{0.05}{50 \times 470 \times 10^{-6}} = \dfrac{0.05}{0.0235} = 2.13$ V.`, String.raw`A full-wave rectifier would give half this ripple.`],
    },
    // ───────── Added: hard ─────────
    {
      type: 'mcq', level: 'hard',
      id: 'diodes-m13',
      prompt: String.raw`A diode's reverse saturation current is 10 nA at 25 °C. At 55 °C it is about`,
      choices: ['30 nA', '40 nA', '80 nA', '160 nA'],
      answer: 2,
      solution: [String.raw`$I_S$ doubles for every 10 °C rise.`, String.raw`Rise $= 55 - 25 = 30$ °C, i.e. 3 doublings: $2^3 = 8$.`, String.raw`$I_S = 10 \times 8 = 80$ nA.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'diodes-m14',
      prompt: String.raw`For a forward-biased diode ($\eta = 1$, $V_T = 26$ mV, $I \gg I_S$), how much must the forward voltage rise to increase the current ten times?`,
      choices: ['about 26 mV', 'about 60 mV', 'about 230 mV', 'about 600 mV'],
      answer: 1,
      solution: [String.raw`$I \approx I_Se^{V/V_T}$, so $\dfrac{I_2}{I_1} = e^{(V_2 - V_1)/V_T}$.`, String.raw`$\Delta V = V_T\ln 10 = 26 \times 2.303 = 59.9$ mV.`, String.raw`That is why the forward voltage of a silicon diode stays near 0.6–0.7 V over a wide range of current.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'diodes-s15',
      prompt: String.raw`A Zener regulator has $V_Z = 10$ V, $R_S = 100\ \Omega$ and $R_L = 500\ \Omega$. The input varies from 15 V to 25 V. Find the maximum Zener current in mA.`,
      answer: '130',
      unit: 'mA',
      tol: 0.01,
      solution: [
        String.raw`Worst case for the Zener is the highest input.`,
        String.raw`$I_S = (25 - 10)/100 = 150$ mA.`,
        String.raw`$I_L = 10/500 = 20$ mA (fixed while the Zener regulates).`,
        String.raw`$I_{Z,\max} = 150 - 20 = 130$ mA, so the Zener must handle $10 \times 0.13 = 1.3$ W.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'diodes-s16',
      prompt: String.raw`Design a Zener regulator: $V_{in} = 15$ V, $V_Z = 5.1$ V, load current from 0 to 20 mA, and the Zener needs at least 5 mA. Find the largest allowed series resistance $R_S$.`,
      answer: '396',
      unit: 'Ω',
      tol: 0.01,
      solution: [
        String.raw`The hardest case is full load: $R_S$ must still pass $I_L + I_{Z,\min} = 20 + 5 = 25$ mA.`,
        String.raw`$R_S \le \dfrac{V_{in} - V_Z}{I_L + I_{Z,\min}} = \dfrac{15 - 5.1}{0.025} = \dfrac{9.9}{0.025} = 396\ \Omega$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'diodes-s17',
      prompt: String.raw`A full-wave rectifier on 50 Hz mains must supply 200 mA with peak-to-peak ripple no more than 0.5 V. Find the minimum filter capacitance in µF.`,
      answer: '4000',
      unit: 'µF',
      tol: 0.01,
      solution: [String.raw`$V_{r(pp)} = \dfrac{I_{dc}}{2fC} \Rightarrow C = \dfrac{I_{dc}}{2fV_{r(pp)}}$.`, String.raw`$C = \dfrac{0.2}{2 \times 50 \times 0.5} = \dfrac{0.2}{50} = 4 \times 10^{-3}$ F $= 4000\ \mu$F.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'diodes-m15',
      prompt: String.raw`Which filter gets better (less ripple) as the load current increases?`,
      choices: ['Shunt capacitor filter', 'Series inductor (choke) filter', 'No filter at all', 'A series resistor'],
      answer: 1,
      solution: [String.raw`Choke filter: $r \approx R_L/(3\sqrt2\,\omega L)$, so a smaller $R_L$ (more load current) gives less ripple.`, String.raw`A capacitor filter is the opposite: $r \approx 1/(4\sqrt3\,fCR_L)$ grows as $R_L$ falls.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'diodes-s18',
      prompt: String.raw`A full-wave rectifier on 50 Hz mains feeds a $1$ kΩ load through a $10$ H choke filter. Find the ripple factor, using $r = R_L/(3\sqrt2\,\omega L)$.`,
      answer: '0.07503',
      tol: 0.01,
      solution: [String.raw`$\omega = 2\pi \times 50 = 314.16$ rad/s, so $\omega L = 3141.6\ \Omega$.`, String.raw`$r = \dfrac{1000}{3\sqrt2 \times 3141.6} = \dfrac{1000}{13328} = 0.0750$ (7.5%).`],
    },
    {
      type: 'long', level: 'hard',
      id: 'diodes-l06',
      prompt: String.raw`A bridge rectifier uses silicon diodes (0.7 V each) and is fed from a transformer giving 15 V RMS. The load is $500\ \Omega$ with no filter.`,
      parts: [
        { prompt: String.raw`Peak secondary voltage.`, answer: '21.213', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Peak load voltage.`, answer: '19.813', unit: 'V', tol: 0.01 },
        { prompt: String.raw`DC load voltage.`, answer: '12.613', unit: 'V', tol: 0.01 },
        { prompt: String.raw`DC load current in mA.`, answer: '25.23', unit: 'mA', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $V_m = \sqrt2 \times 15 = 21.21$ V.`,
        String.raw`(b) Two diodes conduct in series in a bridge: $21.21 - 2 \times 0.7 = 19.81$ V.`,
        String.raw`(c) $V_{dc} = 2 \times 19.81/\pi = 12.61$ V.`,
        String.raw`(d) $I_{dc} = 12.61/500 = 25.23$ mA.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'diodes-l07',
      prompt: String.raw`A 12 V source feeds node X through $4$ kΩ. From X to ground there is a $4$ kΩ resistor, and also a silicon diode (forward biased, 0.7 V drop) in series with $1$ kΩ.`,
      parts: [
        { prompt: String.raw`Thevenin voltage seen by the diode branch (diode branch removed).`, answer: '6', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Diode current in mA.`, answer: '1.7667', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`Voltage of node X.`, answer: '2.4667', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Power dissipated in the diode, in mW.`, answer: '1.2367', unit: 'mW', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) Remove the diode branch: $V_{th} = 12 \times \dfrac{4}{4 + 4} = 6$ V; $R_{th} = 4 \parallel 4 = 2$ kΩ.`,
        String.raw`(b) $I_D = \dfrac{6 - 0.7}{2 + 1} = \dfrac{5.3}{3} = 1.767$ mA.`,
        String.raw`(c) $V_X = 0.7 + 1.767 \times 1 = 2.467$ V.`,
        String.raw`Check KCL at X: from source $(12 - 2.467)/4 = 2.383$ mA $=$ $2.467/4 + 1.767 = 0.617 + 1.767$ ✓.`,
        String.raw`(d) $P_D = 0.7 \times 1.767 = 1.237$ mW.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Band gaps`, back: String.raw`Si $\approx 1.1$ eV, Ge $\approx 0.7$ eV; insulators $\gtrsim 5$ eV; in conductors the bands overlap.` },
    { front: String.raw`n-type and p-type`, back: String.raw`n-type: pentavalent donor (P, As, Sb), electrons majority. p-type: trivalent acceptor (B, Al, Ga, In), holes majority.` },
    { front: String.raw`Mass action law`, back: String.raw`$np = n_i^2$. With $N_D$ donors: $n \approx N_D$, $p = n_i^2/N_D$.` },
    { front: String.raw`Drift vs diffusion`, back: String.raw`Drift: carriers moved by an electric field. Diffusion: carriers move from high to low concentration.` },
    { front: String.raw`Barrier potential`, back: String.raw`About 0.7 V (Si), 0.3 V (Ge). Forward bias narrows the depletion region; reverse bias widens it.` },
    { front: String.raw`Diode equation`, back: String.raw`$I = I_S\left(e^{V/\eta V_T} - 1\right)$, $V_T = kT/q \approx 26$ mV at 300 K. $I_S$ doubles every 10 °C.` },
    { front: String.raw`Zener vs avalanche`, back: String.raw`Zener: heavy doping, thin depletion, field ionisation, below about 5 V. Avalanche: light doping, impact ionisation, above about 6 V.` },
    { front: String.raw`Half-wave rectifier`, back: String.raw`$V_{dc} = V_m/\pi$, $I_{rms} = I_m/2$, ripple factor 1.21, efficiency 40.5%, PIV $= V_m$, ripple frequency $f$.` },
    { front: String.raw`Full-wave rectifier`, back: String.raw`$V_{dc} = 2V_m/\pi$, $I_{rms} = I_m/\sqrt2$, ripple factor 0.483, efficiency 81.1%, ripple frequency $2f$.` },
    { front: String.raw`PIV of each diode`, back: String.raw`Half-wave: $V_m$. Centre-tap: $2V_m$. Bridge: $V_m$ (but two diodes conduct, so two drops of 0.7 V).` },
    { front: String.raw`Capacitor filter ripple`, back: String.raw`$V_{r(pp)} \approx \dfrac{I_{dc}}{fC}$ (half-wave), $\dfrac{I_{dc}}{2fC}$ (full-wave). Bigger C or load resistance, less ripple.` },
    { front: String.raw`Zener regulator`, back: String.raw`$I_S = \dfrac{V_{in} - V_Z}{R_S}$, $I_L = V_Z/R_L$, $I_Z = I_S - I_L$. Keep $I_Z$ between $I_{Z,\min}$ and $I_{Z,\max}$.` },
    { front: String.raw`LED`, back: String.raw`Forward biased, direct-gap material (GaAs, GaAsP, GaN). $\lambda\ (\text{nm}) = 1240/E_g\ (\text{eV})$. Series resistor $R = (V_s - V_F)/I_F$.` },
    { front: String.raw`Photodiode`, back: String.raw`Reverse biased; light creates electron-hole pairs, so reverse current rises in proportion to light intensity.` },
  ],
  examSet: [
    {
      id: 'diodes-ex1', marks: 5,
      prompt: String.raw`Explain how the depletion region and barrier potential are formed in an unbiased p-n junction.`,
      model: String.raw`When p-type and n-type regions are joined, there are many free electrons on the n side and many holes on the p side. Because of this concentration difference, electrons diffuse from n to p and holes diffuse from p to n, and they recombine near the junction.

Electrons leaving the n side leave behind fixed positive donor ions; holes leaving the p side leave behind fixed negative acceptor ions. So a thin region on both sides of the junction is emptied of mobile carriers and holds only immobile ions: the depletion region.

These ions create an electric field directed from the n side to the p side, and a potential difference across the junction called the barrier potential (about 0.7 V for Si, 0.3 V for Ge). The field opposes further diffusion and causes a drift current of minority carriers in the opposite direction. Equilibrium is reached when drift and diffusion currents are equal, so the net current is zero.`,
      points: [String.raw`Diffusion of electrons and holes due to concentration difference`, String.raw`Recombination near the junction`, String.raw`Immobile ions left behind form the depletion region`, String.raw`Field from n to p gives barrier potential (0.7 V Si, 0.3 V Ge)`, String.raw`Equilibrium: drift balances diffusion, net current zero`],
    },
    {
      id: 'diodes-ex2', marks: 5,
      prompt: String.raw`Sketch and explain the V-I characteristics of a silicon p-n junction diode. Write the diode current equation.`,
      model: String.raw`Forward bias (p to $+$): below the cut-in (knee) voltage of about 0.7 V the current is very small, because the barrier is not yet overcome. Above it the current rises steeply (exponentially) for a small rise in voltage, limited mainly by the external resistance.

Reverse bias (p to $-$): only a very small, nearly constant reverse saturation current $I_S$ (nA for Si) flows, carried by minority carriers; it rises with temperature. At the breakdown voltage the reverse current rises sharply (Zener or avalanche breakdown); an ordinary diode can be damaged here unless the current is limited.

Equation: $I = I_S\left(e^{V/\eta V_T} - 1\right)$, where $V_T = kT/q \approx 26$ mV at room temperature and $\eta$ is 1 to 2. For large forward $V$, $I \approx I_Se^{V/\eta V_T}$; for reverse $V$, $I \approx -I_S$.`,
      points: [String.raw`Forward: small current below cut-in 0.7 V`, String.raw`Forward: steep exponential rise above cut-in`, String.raw`Reverse: tiny saturation current, temperature dependent`, String.raw`Reverse breakdown with sharp current rise`, String.raw`Diode equation with $V_T = kT/q$`],
    },
    {
      id: 'diodes-ex3', marks: 5,
      prompt: String.raw`A Zener regulator has input 18 V and must give 9 V to a load whose current varies from 0 to 30 mA. The Zener needs at least 5 mA to regulate. Find the series resistor and the maximum power the Zener must dissipate.`,
      model: String.raw`At full load the resistor must pass $I_L + I_{Z,\min} = 30 + 5 = 35$ mA.
$R_S = \dfrac{V_{in} - V_Z}{I_S} = \dfrac{18 - 9}{0.035} = 257.1\ \Omega$ (choose the nearest standard value just below, e.g. $250\ \Omega$ or $240\ \Omega$).

$I_S$ stays at 35 mA (input and $V_Z$ fixed). The Zener is worst off at no load, when all of $I_S$ flows through it: $I_{Z,\max} = 35$ mA.
$P_{Z,\max} = V_ZI_{Z,\max} = 9 \times 0.035 = 0.315$ W, so choose a Zener rated at least 0.5 W.`,
      points: [String.raw`Design at full load: $I_S = I_L + I_{Z,\min} = 35$ mA`, String.raw`$R_S = 257.1\ \Omega$`, String.raw`Worst case for the Zener at no load`, String.raw`$P_{Z,\max} = 0.315$ W`],
    },
    {
      id: 'diodes-ex4', marks: 15,
      prompt: String.raw`(a) With a circuit description and waveforms, explain the working of a centre-tap full-wave rectifier and derive its average output voltage. [7]
(b) Derive the ripple factor and the rectification efficiency of a full-wave rectifier. For $V_m = 30$ V (ideal diodes) and $R_L = 1$ kΩ, find $I_{dc}$, $I_{rms}$, the DC output power and the efficiency. [8]`,
      model: String.raw`(a) The transformer secondary has a centre tap, which is the common return of the load. Diode D1 is connected to one end and D2 to the other; their cathodes join at the top of the load. In the positive half-cycle the upper end is positive, D1 conducts and D2 is reverse biased; current flows through the load from top to bottom. In the negative half-cycle the lower end is positive, D2 conducts and D1 is off; the current again flows through the load in the same direction. Waveforms: input sine; output is a train of positive half-sine pulses, two per input cycle (ripple frequency $2f$).
$V_{dc} = \dfrac{1}{\pi}\int_0^{\pi}V_m\sin\theta\,d\theta = \dfrac{2V_m}{\pi} = 0.637V_m$. Each diode must withstand PIV $= 2V_m$.

(b) $I_{dc} = 2I_m/\pi$, $I_{rms} = I_m/\sqrt2$. Ripple factor $r = \sqrt{(I_{rms}/I_{dc})^2 - 1} = \sqrt{\pi^2/8 - 1} = \sqrt{0.2337} = 0.483$ (often printed as 0.482).
Efficiency $\eta = \dfrac{I_{dc}^2R_L}{I_{rms}^2R_L} = \dfrac{4I_m^2/\pi^2}{I_m^2/2} = \dfrac{8}{\pi^2} = 81.1\%$ (ignoring diode resistance).
Numbers: $I_m = 30/1000 = 30$ mA; $I_{dc} = 2 \times 30/\pi = 19.10$ mA; $I_{rms} = 30/\sqrt2 = 21.21$ mA; $P_{dc} = 0.01910^2 \times 1000 = 0.365$ W; $P_{ac} = 0.02121^2 \times 1000 = 0.45$ W; $\eta = 0.365/0.45 = 81.1\%$.`,
      points: [String.raw`Centre-tap circuit: D1 and D2 conduct in alternate half-cycles`, String.raw`Load current in one direction; output waveform at $2f$`, String.raw`$V_{dc} = 2V_m/\pi$ derived`, String.raw`Ripple factor 0.483 derived`, String.raw`Efficiency $8/\pi^2 = 81.1\%$`, String.raw`$I_{dc} = 19.10$ mA, $I_{rms} = 21.21$ mA`, String.raw`$P_{dc} = 0.365$ W and $\eta \approx 81\%$`],
    },
    {
      id: 'diodes-ex5', marks: 15,
      prompt: String.raw`(a) Distinguish between intrinsic and extrinsic semiconductors. Explain n-type and p-type doping with the help of energy band diagrams, and state the mass action law. [7]
(b) Explain the working of an LED. An LED with forward drop 1.8 V must run at 20 mA from a 12 V supply. Find the series resistor and its power dissipation. If the LED material has band gap 1.97 eV, find the wavelength of the emitted light. [8]`,
      model: String.raw`(a) Intrinsic: pure semiconductor; carriers only from thermally broken bonds, so $n = p = n_i$; low conductivity. Extrinsic: doped with a small amount of impurity, so one carrier type dominates and conductivity rises greatly.
n-type: a pentavalent impurity (P, As) gives one extra electron per atom; it creates donor levels just below the conduction band, which are easily ionised, so electrons are the majority carriers.
p-type: a trivalent impurity (B, Ga) leaves a missing bond (hole); it creates acceptor levels just above the valence band, which take electrons from the valence band, so holes are the majority carriers.
Mass action law: $np = n_i^2$ at a given temperature.

(b) LED: a forward-biased p-n junction of a direct band-gap material (GaAs, GaAsP, GaN). Electrons from the n side recombine with holes in or near the junction, and the energy (about $E_g$) is given out as a photon. The colour depends on $E_g$: $\lambda = hc/E_g$, i.e. $\lambda\ (\text{nm}) = 1240/E_g\ (\text{eV})$.
$R = \dfrac{12 - 1.8}{0.02} = 510\ \Omega$. Power in $R$: $I^2R = 0.02^2 \times 510 = 0.204$ W (a $\tfrac14$ W resistor would run too close to its limit, so use a $\tfrac12$ W resistor).
$\lambda = 1240/1.97 = 629.4$ nm (red-orange).`,
      points: [String.raw`Intrinsic vs extrinsic distinguished`, String.raw`n-type: donor level just below conduction band`, String.raw`p-type: acceptor level just above valence band`, String.raw`Mass action law $np = n_i^2$`, String.raw`LED: forward-biased recombination gives photons; direct-gap material`, String.raw`$R = 510\ \Omega$, $P = 0.204$ W`, String.raw`$\lambda = 629.4$ nm`],
    },
  ],
};

export default chapter;
