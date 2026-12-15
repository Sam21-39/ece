import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'ac-circuits',
  title: 'AC circuits',
  blurb: 'Sinusoids, average and RMS values, phasors, R, L, C and RLC circuits, power and power factor, resonance, three-phase star and delta.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'sinusoids-rms',
      title: 'Sinusoids, average and RMS values',
      steps: [
        {
          text: String.raw`AC voltage changes with time like a sine wave:
$$v(t) = V_m \sin(\omega t)$$
- $V_m$ = peak (maximum) value.
- $\omega$ = angular frequency in rad/s.`,
          graph: {
            kind: 'plot',
            fns: ['k*sin(2*pi*x/20)'],
            legend: [String.raw`v = V_m \sin(2\pi t / 20)`],
            xRange: [0, 40],
            yRange: [-400, 400],
            slider: { label: 'peak V_m (V)', min: 50, max: 350, step: 5, value: 325 },
            caption: String.raw`Horizontal axis: $t$ in ms. At $50$ Hz one cycle takes $20$ ms, so $v = V_m \sin(2\pi \cdot 50\, t)$ with $t$ in seconds is $V_m \sin(2\pi t/20)$ with $t$ in ms. Two full cycles in $40$ ms.`,
          },
        },
        {
          text: String.raw`Frequency $f$: cycles per second (Hz). Time period $T$: time for one cycle.
$$T = \frac{1}{f}, \qquad \omega = 2\pi f$$
Indian mains, $f = 50\ \text{Hz}$: $T = \dfrac{1}{50} = 0.02\ \text{s} = 20\ \text{ms}$, $\omega = 2\pi \times 50 = 314.16\ \text{rad/s}$.`,
        },
        {
          text: String.raw`Average value: over a full cycle a sine wave is positive half the time and negative half the time, so the average is $0$. We therefore define the average over a half cycle:
$$V_{\text{av}} = \frac{2V_m}{\pi} = 0.637\,V_m$$`,
        },
        {
          text: String.raw`RMS (root mean square) value: the steady DC value that would give the same heating in a resistor. Steps: square the wave, take the mean, take the square root.
The mean of $\sin^2$ over a cycle is $\tfrac{1}{2}$ (see the graph: $\sin^2$ swings between $0$ and $1$ around the line $0.5$).`,
          graph: {
            kind: 'plot',
            fns: ['sin(2*pi*x/20)^2', '0.5'],
            xRange: [0, 40],
            yRange: [0, 1.1],
            caption: String.raw`$\sin^2(\omega t)$ averages to exactly $0.5$.`,
          },
        },
        {
          text: String.raw`So
$$V_{\text{rms}} = \sqrt{V_m^2 \times \tfrac{1}{2}} = \frac{V_m}{\sqrt{2}} = 0.707\,V_m$$
When we say "mains is $230\ \text{V}$", that is the RMS value. AC voltmeters and ammeters are marked (calibrated) in RMS values.`,
        },
        {
          text: String.raw`Peak of the $230\ \text{V}$ mains:
$$V_m = \sqrt{2} \times 230 = 1.414 \times 230 = 325.3\ \text{V}$$
Half-cycle average: $0.637 \times 325.3 = 207.1\ \text{V}$.`,
        },
        {
          text: String.raw`Two shape numbers for a sine wave:
$$\text{Form factor} = \frac{V_{\text{rms}}}{V_{\text{av}}} = \frac{0.707V_m}{0.637V_m} = 1.11$$
$$\text{Peak (crest) factor} = \frac{V_m}{V_{\text{rms}}} = \sqrt{2} = 1.414$$`,
        },
        {
          text: String.raw`Example: $v = 100\sin(314t)$. Then $V_m = 100\ \text{V}$, $\omega = 314$, so $f = \dfrac{314}{2\pi} = 50\ \text{Hz}$.
$V_{\text{rms}} = 100/\sqrt{2} = 70.71\ \text{V}$, $V_{\text{av}} = 0.637 \times 100 = 63.66\ \text{V}$.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'phasors',
      title: 'Phasors and the j operator',
      steps: [
        {
          text: String.raw`Two sine waves of the same frequency can be shifted in time. The shift is measured as a phase angle $\phi$:
$$v = V_m\sin(\omega t), \qquad i = I_m\sin(\omega t - \phi)$$
Here $i$ reaches its peak later, so $i$ lags $v$ by $\phi$. Move the slider to change $\phi$ (in degrees).`,
          graph: {
            kind: 'plot',
            fns: ['sin(2*pi*x/20)', '0.6*sin(2*pi*x/20 - k*pi/180)'],
            xRange: [0, 40],
            yRange: [-1.2, 1.2],
            slider: { label: 'phase lag φ (degrees)', sym: String.raw`\phi`, min: -90, max: 90, step: 5, value: 30 },
            legend: [String.raw`v = \sin(2\pi t/20)`, String.raw`i = 0.6\sin(2\pi t/20 - \phi^\circ)`],
            caption: String.raw`Big wave: $v$. Small wave: $i$. Positive $\phi$: $i$ lags; negative $\phi$: $i$ leads.`,
          },
        },
        {
          text: String.raw`Drawing waves every time is slow. A phasor is an arrow that stands for a sine wave:
- length = RMS value,
- angle from the reference (horizontal) axis = phase angle.
Anticlockwise is positive (leading). Phasors of the same frequency can be added like vectors.`,
        },
        {
          text: String.raw`We write phasors as complex numbers using $j$ (engineers use $j$ because $i$ means current), where $j = \sqrt{-1}$, so $j^2 = -1$.
Multiplying by $j$ rotates a phasor $90^\circ$ anticlockwise. Multiplying by $-j$ rotates it $90^\circ$ clockwise.`,
        },
        {
          text: String.raw`Two forms of the same phasor:
- Rectangular: $a + jb$ ($a$ horizontal, $b$ vertical).
- Polar: $r\angle\theta$, with
$$r = \sqrt{a^2 + b^2}, \qquad \theta = \tan^{-1}\frac{b}{a}$$
and back: $a = r\cos\theta$, $b = r\sin\theta$.`,
        },
        {
          text: String.raw`Example: $3 + j4$.
$$r = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$$
$$\theta = \tan^{-1}\frac{4}{3} = 53.13^\circ$$
So $3 + j4 = 5\angle 53.13^\circ$.`,
        },
        {
          text: String.raw`Adding and subtracting: use rectangular form (add the real parts, add the $j$ parts).
Example: $10\angle 0^\circ + 10\angle 90^\circ = 10 + j10$.
$$r = \sqrt{10^2 + 10^2} = 14.14, \quad \theta = \tan^{-1}\frac{10}{10} = 45^\circ$$
So the sum is $14.14\angle 45^\circ$ (not $20$, because they are at right angles).`,
        },
        {
          text: String.raw`Multiplying and dividing: use polar form.
$$(r_1\angle\theta_1)(r_2\angle\theta_2) = r_1r_2\angle(\theta_1 + \theta_2), \qquad \frac{r_1\angle\theta_1}{r_2\angle\theta_2} = \frac{r_1}{r_2}\angle(\theta_1 - \theta_2)$$
Example: $\dfrac{230\angle 0^\circ}{50\angle 53.13^\circ} = 4.6\angle{-53.13^\circ}$.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'rlc',
      title: 'R, L, C and series RLC circuits',
      steps: [
        {
          text: String.raw`Pure resistor across $v = V_m\sin\omega t$: $i = \dfrac{v}{R}$, so current is in phase with voltage ($\phi = 0$).
$$I = \frac{V}{R} \quad \text{(RMS values)}$$`,
        },
        {
          text: String.raw`Pure inductor: it opposes change of current. The current lags the voltage by $90^\circ$. Its opposition is the inductive reactance
$$X_L = \omega L = 2\pi f L \quad (\Omega)$$
It grows with frequency (at DC, $f = 0$, $X_L = 0$).`,
          graph: { kind: 'phasor', preset: 'L', values: { V: 230, f: 50, L: 0.1 }, caption: String.raw`Pure $L$: the current arrow is $90^\circ$ behind $V$. Raise $f$ and $X_L$ grows, so $I$ shrinks. $L = 0.1\ \text{H}$ is the next step's example.` },
        },
        {
          text: String.raw`Example: $L = 0.1\ \text{H}$ at $50\ \text{Hz}$.
$$X_L = 2\pi \times 50 \times 0.1 = 31.42\ \Omega$$
On $230\ \text{V}$: $I = \dfrac{230}{31.42} = 7.32\ \text{A}$, lagging by $90^\circ$. In $j$ form, $Z_L = jX_L$.`,
        },
        {
          text: String.raw`Pure capacitor: current leads the voltage by $90^\circ$. Its opposition is the capacitive reactance
$$X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C} \quad (\Omega)$$
It falls as frequency rises (at DC, $X_C$ is infinite: open circuit). In $j$ form, $Z_C = -jX_C$.`,
          graph: { kind: 'phasor', preset: 'C', values: { V: 230, f: 50, C: 100 }, caption: String.raw`Pure $C$: the current is $90^\circ$ ahead of $V$. Raise $f$ and $X_C$ falls, so $I$ grows.` },
        },
        {
          text: String.raw`Example: $C = 100\ \mu\text{F}$ at $50\ \text{Hz}$.
$$X_C = \frac{1}{2\pi \times 50 \times 100 \times 10^{-6}} = \frac{1}{0.03142} = 31.83\ \Omega$$
On $230\ \text{V}$: $I = 230/31.83 = 7.23\ \text{A}$, leading by $90^\circ$. Memory aid: "CIVIL" — in C, I leads V; V leads I in L.`,
          graph: {
            kind: 'plot',
            fns: ['2*pi*x*0.1', '1/(2*pi*x*100e-6)'],
            xRange: [1, 150],
            yRange: [0, 100],
            points: [{ x: 50.33, y: 31.62, label: 'X_L = X_C' }],
            caption: String.raw`Rising line: $X_L$ for $0.1$ H. Falling curve: $X_C$ for $100\ \mu$F. They cross near $50$ Hz.`,
          },
        },
        {
          text: String.raw`Series RL: $R$ and $L$ in series. Impedance (total opposition):
$$Z = R + jX_L, \qquad |Z| = \sqrt{R^2 + X_L^2}, \qquad \phi = \tan^{-1}\frac{X_L}{R}$$
Current lags voltage by $\phi$ (between $0^\circ$ and $90^\circ$).`,
        },
        {
          text: String.raw`Example: $R = 30\ \Omega$, $X_L = 40\ \Omega$, $230\ \text{V}$.
$$|Z| = \sqrt{30^2 + 40^2} = \sqrt{900 + 1600} = \sqrt{2500} = 50\ \Omega$$
$$I = \frac{230}{50} = 4.6\ \text{A}, \qquad \phi = \tan^{-1}\frac{40}{30} = 53.13^\circ \text{ lagging}$$`,
          graph: { kind: 'phasor', preset: 'RL', values: { V: 230, f: 50, R: 30, L: 0.12732 }, caption: String.raw`$L = 127.3\ \text{mH}$ gives $X_L = 40\ \Omega$ at $50\ \text{Hz}$. $V_R = 138\ \text{V}$ and $V_L = 184\ \text{V}$ add at right angles to $230\ \text{V}$.` },
        },
        {
          text: String.raw`Voltages: $V_R = IR = 4.6 \times 30 = 138\ \text{V}$, $V_L = IX_L = 4.6 \times 40 = 184\ \text{V}$. They do not add to $230$ directly; they are at $90^\circ$:
$$\sqrt{138^2 + 184^2} = \sqrt{19044 + 33856} = \sqrt{52900} = 230\ \text{V} \;✓$$`,
        },
        {
          text: String.raw`Series RC: $Z = R - jX_C$, $|Z| = \sqrt{R^2 + X_C^2}$, current leads by $\phi = \tan^{-1}(X_C/R)$.`,
          graph: { kind: 'phasor', preset: 'RC', values: { V: 230, f: 50, R: 30, C: 79.577 }, caption: String.raw`Same numbers as the RL example but with $X_C = 40\ \Omega$: now the current leads by $53.13^\circ$.` },
        },
        {
          text: String.raw`Series RLC: $L$ and $C$ reactances act in opposite directions, so they subtract:
$$Z = R + j(X_L - X_C), \qquad |Z| = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \phi = \tan^{-1}\frac{X_L - X_C}{R}$$
- $X_L > X_C$: inductive, current lags.
- $X_L < X_C$: capacitive, current leads.
- $X_L = X_C$: resistive, in phase (resonance).`,
        },
        {
          text: String.raw`Example: $R = 8\ \Omega$, $X_L = 10\ \Omega$, $X_C = 4\ \Omega$, supply $100\ \text{V}$.
$$X_L - X_C = 10 - 4 = 6\ \Omega, \qquad |Z| = \sqrt{8^2 + 6^2} = 10\ \Omega$$
$$I = \frac{100}{10} = 10\ \text{A}, \qquad \phi = \tan^{-1}\frac{6}{8} = 36.87^\circ \text{ lagging}$$`,
          graph: { kind: 'phasor', preset: 'RLC', values: { V: 100, f: 50, R: 8, L: 0.031831, C: 795.77 }, caption: String.raw`$X_L = 10\ \Omega$ and $X_C = 4\ \Omega$ at $50\ \text{Hz}$. The element voltages $80$, $100$ and $40\ \text{V}$ add head to tail to $100\ \text{V}$.` },
        },
        {
          text: String.raw`Element voltages: $V_R = 80\ \text{V}$, $V_L = 100\ \text{V}$, $V_C = 40\ \text{V}$. Notice $V_L$ equals the whole supply! Check:
$$\sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{80^2 + 60^2} = \sqrt{6400 + 3600} = 100\ \text{V} \;✓$$`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'power',
      title: 'Power and power factor',
      steps: [
        {
          text: String.raw`Instantaneous power is $p = vi$. With $i$ lagging $v$ by $\phi$, $p$ goes partly negative: for part of each cycle energy flows back from the load (stored in $L$ or $C$) to the source. Move the slider to change $\phi$.`,
          graph: {
            kind: 'plot',
            fns: ['sin(2*pi*x/20)*sin(2*pi*x/20 - k*pi/180)', '0.5*cos(k*pi/180)'],
            xRange: [0, 40],
            yRange: [-1, 1.1],
            slider: { label: 'φ (degrees)', sym: String.raw`\phi`, min: 0, max: 90, step: 1, value: 37 },
            legend: [String.raw`p = \sin(2\pi t/20)\,\sin(2\pi t/20 - \phi^\circ)`, String.raw`P_{\text{avg}} = \tfrac{1}{2}\cos\phi`],
            caption: String.raw`$p(t)$ and its average (straight line) $= \tfrac{1}{2}\cos\phi$ for unit peaks. At $\phi = 90^\circ$ the average is zero.`,
          },
        },
        {
          text: String.raw`Average (real, active) power, in watts:
$$P = VI\cos\phi$$
($V$, $I$ are RMS). Only the resistance uses real power: $P = I^2R$. A pure $L$ or $C$ takes zero average power.`,
        },
        {
          text: String.raw`Power factor:
$$\text{pf} = \cos\phi = \frac{P}{VI} = \frac{R}{|Z|} \quad (R/|Z| \text{ for a series circuit})$$
Say "lagging" for inductive loads (motors, fans, tube-light chokes) and "leading" for capacitive loads.`,
        },
        {
          text: String.raw`Three kinds of power:
- Real power $P = VI\cos\phi$, unit W.
- Reactive power $Q = VI\sin\phi$, unit VAR (volt-ampere reactive): energy shuttling back and forth.
- Apparent power $S = VI$, unit VA.`,
        },
        {
          text: String.raw`Power triangle: $P$ horizontal, $Q$ vertical, $S$ the slanting side.
$$S^2 = P^2 + Q^2, \qquad \cos\phi = \frac{P}{S}$$`,
        },
        {
          text: String.raw`Example: series RLC from before, $V = 100\ \text{V}$, $I = 10\ \text{A}$, $\phi = 36.87^\circ$, so $\cos\phi = 0.8$, $\sin\phi = 0.6$.
$$P = 100 \times 10 \times 0.8 = 800\ \text{W}, \quad Q = 100 \times 10 \times 0.6 = 600\ \text{VAR}, \quad S = 1000\ \text{VA}$$
Check: $P = I^2R = 10^2 \times 8 = 800\ \text{W}$ ✓. $\sqrt{800^2 + 600^2} = 1000$ ✓.`,
          graph: { kind: 'phasor', preset: 'RLC', values: { V: 100, f: 50, R: 8, L: 0.031831, C: 795.77 }, caption: String.raw`Same circuit: $P = 800\ \text{W}$, $Q = 600\ \text{VAR}$, $S = 1000\ \text{VA}$, power factor $0.8$ lagging.` },
        },
        {
          text: String.raw`Why low power factor is bad: for the same real power $P$ at voltage $V$,
$$I = \frac{P}{V\cos\phi}$$
A lower $\cos\phi$ means a larger current. Larger current means more $I^2R$ loss in cables and transformers, bigger voltage drop, and bigger (costlier) equipment. Industries are charged extra for low power factor and fit capacitors to improve it.`,
        },
        {
          text: String.raw`Example: $10\ \text{kW}$ at $230\ \text{V}$.
At pf $1$: $I = 10\,000/230 = 43.5\ \text{A}$. At pf $0.8$: $I = 10\,000/(230 \times 0.8) = 54.3\ \text{A}$. About $25\%$ more current for the same useful power.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'resonance',
      title: 'Series resonance and Q factor',
      steps: [
        {
          text: String.raw`In series RLC, $X_L$ rises with frequency and $X_C$ falls. At one frequency they are equal. That is resonance:
$$X_L = X_C \;\Rightarrow\; 2\pi f_0 L = \frac{1}{2\pi f_0 C} \;\Rightarrow\; f_0 = \frac{1}{2\pi\sqrt{LC}}$$`,
        },
        {
          text: String.raw`At resonance:
- $X_L - X_C = 0$, so $Z = R$: impedance is minimum.
- Current is maximum: $I_0 = V/R$.
- Current is in phase with voltage: pf $= 1$.
Below $f_0$ the circuit is capacitive; above $f_0$ it is inductive.`,
        },
        {
          text: String.raw`Example: $L = 0.1\ \text{H}$, $C = 10\ \mu\text{F}$, $R = 10\ \Omega$, $V = 10\ \text{V}$.
$$LC = 0.1 \times 10 \times 10^{-6} = 10^{-6}, \quad \sqrt{LC} = 10^{-3}$$
$$f_0 = \frac{1}{2\pi \times 10^{-3}} = 159.2\ \text{Hz}, \qquad I_0 = \frac{10}{10} = 1\ \text{A}$$`,
          graph: { kind: 'phasor', preset: 'RLC', values: { V: 10, f: 159.155, R: 10, L: 0.1, C: 10 }, caption: String.raw`Set at resonance, $f_0 = 159.2\ \text{Hz}$: $V$ and $I$ in phase and $I_0 = 1\ \text{A}$. Move $f$ away and the current falls.` },
        },
        {
          text: String.raw`The resonance curve: current against frequency. It has a sharp peak at $f_0$. Move the slider to change $R$: smaller $R$ gives a taller, narrower peak (more selective).`,
          graph: {
            kind: 'plot',
            fns: ['10/sqrt(k^2 + (2*pi*x*0.1 - 1/(2*pi*x*1e-5))^2)'],
            xRange: [20, 400],
            yRange: [0, 2.2],
            slider: { label: 'R (Ω)', sym: String.raw`R`, min: 5, max: 50, step: 1, value: 10 },
            caption: String.raw`$I = V/|Z|$ for $V = 10$ V, $L = 0.1$ H, $C = 10\ \mu$F. The peak is always at $f_0 = 159$ Hz.`,
          },
        },
        {
          text: String.raw`Quality factor $Q$: how sharp the peak is. It is also the voltage magnification at resonance:
$$Q = \frac{X_L}{R} = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$$
Our example: $\sqrt{L/C} = \sqrt{0.1/10^{-5}} = \sqrt{10^4} = 100$, so $Q = 100/10 = 10$.`,
        },
        {
          text: String.raw`Voltage magnification: at resonance, $V_L = V_C = I_0X_L = Q \times V$.
Example: $Q = 10$, $V = 10\ \text{V}$, so $V_L = V_C = 100\ \text{V}$, ten times the supply! They cancel each other, so the supply only sees $R$. High-$Q$ circuits can give dangerous voltages across $L$ and $C$.`,
        },
        {
          text: String.raw`Bandwidth: the half-power frequencies $f_1$ and $f_2$ are where the current falls to $I_0/\sqrt{2}$ (power falls to half).
$$\text{BW} = f_2 - f_1 = \frac{f_0}{Q}$$
Example: $\text{BW} = 159.2/10 = 15.9\ \text{Hz}$. Higher $Q$, narrower band: this is how a radio tunes to one station.`,
        },
        {
          text: String.raw`Parallel resonance (ideal $L$ in parallel with $C$) happens at the same $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$, but there the impedance is maximum and the line current is minimum. It is used in tuned (tank) circuits of oscillators.
For a practical coil (resistance $R$ in series with $L$) in parallel with $C$: $f_0 = \dfrac{1}{2\pi}\sqrt{\dfrac{1}{LC} - \dfrac{R^2}{L^2}}$, and the impedance at resonance (the dynamic impedance) is $Z_D = \dfrac{L}{CR}$, purely resistive.`,
        },
      ],
    },
    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'three-phase',
      title: 'Three-phase supply: star and delta',
      steps: [
        {
          text: String.raw`A three-phase generator has three windings placed $120^\circ$ apart. It produces three equal sine voltages, each shifted by $120^\circ$:
$$v_R = V_m\sin\omega t, \quad v_Y = V_m\sin(\omega t - 120^\circ), \quad v_B = V_m\sin(\omega t - 240^\circ)$$
The order R, Y, B (red, yellow, blue) is the phase sequence.`,
          graph: {
            kind: 'plot',
            fns: ['sin(2*pi*x/20)', 'sin(2*pi*x/20 - 2*pi/3)', 'sin(2*pi*x/20 - 4*pi/3)'],
            xRange: [0, 40],
            yRange: [-1.2, 1.2],
            caption: String.raw`Three phases, $120^\circ$ ($6.67$ ms at $50$ Hz) apart. At every instant they add to zero.`,
          },
        },
        {
          text: String.raw`Why three-phase? For the same power it needs less copper than single-phase, the power delivered is constant (not pulsating), and it makes rotating magnetic fields for induction motors.`,
        },
        {
          text: String.raw`Words:
- Phase voltage $V_{ph}$: across one winding (or one load branch).
- Line voltage $V_L$: between two line wires.
- Phase current $I_{ph}$: through one winding; line current $I_L$: in a line wire.
Balanced load: all three phases have the same impedance.`,
        },
        {
          text: String.raw`Star (Y) connection: one end of each winding is joined at the neutral point N; the other ends go to the lines. Each line wire is in series with one phase, so
$$I_L = I_{ph}, \qquad V_L = \sqrt{3}\,V_{ph}$$
Line voltage leads the phase voltage by $30^\circ$. A star system can give a neutral wire (3-phase 4-wire).`,
        },
        {
          text: String.raw`Indian LT supply is star with neutral: $V_L = 400\ \text{V}$ (often quoted as $415\ \text{V}$).
$$V_{ph} = \frac{400}{\sqrt{3}} = \frac{400}{1.732} = 230.9\ \text{V}$$
That is the $230\ \text{V}$ that a house gets between phase and neutral.`,
        },
        {
          text: String.raw`Delta ($\Delta$) connection: the windings are joined end to end in a closed triangle; lines come from the three corners. Each phase is directly between two lines, so
$$V_L = V_{ph}, \qquad I_L = \sqrt{3}\,I_{ph}$$
No neutral is available.`,
        },
        {
          text: String.raw`Power in a balanced three-phase load (either connection):
$$P = 3V_{ph}I_{ph}\cos\phi = \sqrt{3}\,V_LI_L\cos\phi$$
$\phi$ is the angle between phase voltage and phase current (the load's own angle). Also $Q = \sqrt{3}V_LI_L\sin\phi$, $S = \sqrt{3}V_LI_L$.`,
        },
        {
          text: String.raw`Example: three $10\ \Omega$ resistors in star on $400\ \text{V}$.
$V_{ph} = 230.9\ \text{V}$, $I_{ph} = 230.9/10 = 23.09\ \text{A} = I_L$.
$$P = \sqrt{3} \times 400 \times 23.09 \times 1 = 16\,000\ \text{W} = 16\ \text{kW}$$`,
        },
        {
          text: String.raw`Same three resistors in delta on $400\ \text{V}$:
$V_{ph} = 400\ \text{V}$, $I_{ph} = 400/10 = 40\ \text{A}$, $I_L = \sqrt{3} \times 40 = 69.28\ \text{A}$.
$$P = \sqrt{3} \times 400 \times 69.28 = 48\,000\ \text{W} = 48\ \text{kW}$$
Delta takes three times the power of star for the same resistors. (This is why motors are started in star and run in delta.)`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m01',
      prompt: String.raw`The RMS value of a sinusoidal voltage of peak $V_m$ is`,
      choices: [String.raw`$V_m/2$`, String.raw`$V_m/\sqrt{2}$`, String.raw`$2V_m/\pi$`, String.raw`$\sqrt{2}\,V_m$`],
      answer: 1,
      solution: [String.raw`Mean of $\sin^2$ is $\tfrac12$, so $V_{\text{rms}} = V_m/\sqrt{2} = 0.707V_m$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m02',
      prompt: String.raw`The form factor of a sine wave is`,
      choices: ['1.0', '1.11', '1.414', '0.637'],
      answer: 1,
      solution: [String.raw`$\dfrac{V_{\text{rms}}}{V_{\text{av}}} = \dfrac{0.707}{0.637} = 1.11$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m03',
      prompt: String.raw`In a purely inductive circuit, the current`,
      choices: [String.raw`is in phase with the voltage`, String.raw`leads the voltage by $90^\circ$`, String.raw`lags the voltage by $90^\circ$`, String.raw`lags the voltage by $180^\circ$`],
      answer: 2,
      solution: [String.raw`ELI: in an inductor (L) the voltage E comes before the current I, so current lags by $90^\circ$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m04',
      prompt: String.raw`At series resonance, the impedance of an RLC circuit is`,
      choices: ['maximum', String.raw`minimum and equal to $R$`, 'zero', 'infinite'],
      answer: 1,
      solution: [String.raw`$X_L - X_C = 0$, so $Z = R$, the smallest possible; the current is maximum.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m05',
      prompt: String.raw`The power factor of a pure capacitor is`,
      choices: ['1', '0.707 leading', '0', '0.5 lagging'],
      answer: 2,
      solution: [String.raw`$\phi = 90^\circ$ (current leads), so $\cos 90^\circ = 0$. It takes no average power.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m06',
      prompt: String.raw`In a balanced star connection,`,
      choices: [String.raw`$V_L = V_{ph}$, $I_L = \sqrt{3}I_{ph}$`, String.raw`$V_L = \sqrt{3}V_{ph}$, $I_L = I_{ph}$`, String.raw`$V_L = \sqrt{3}V_{ph}$, $I_L = \sqrt{3}I_{ph}$`, String.raw`$V_L = V_{ph}$, $I_L = I_{ph}$`],
      answer: 1,
      solution: [String.raw`Each line is in series with one phase ($I_L = I_{ph}$), and the line voltage is the difference of two phase voltages $120^\circ$ apart ($\sqrt{3}V_{ph}$).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m07',
      prompt: String.raw`The unit of reactive power is`,
      choices: ['W', 'VA', 'VAR', 'kWh'],
      answer: 2,
      solution: [String.raw`Real power: W. Apparent power: VA. Reactive power: VAR.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m08',
      prompt: String.raw`If the supply frequency is doubled, the reactance of a capacitor`,
      choices: ['doubles', 'halves', 'stays the same', 'becomes four times'],
      answer: 1,
      solution: [String.raw`$X_C = 1/(2\pi fC)$ is inversely proportional to $f$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m09',
      prompt: String.raw`Multiplying a phasor by $j$`,
      choices: [String.raw`rotates it $90^\circ$ anticlockwise`, String.raw`rotates it $90^\circ$ clockwise`, String.raw`rotates it $180^\circ$`, 'doubles its length'],
      answer: 0,
      solution: [String.raw`$j = 1\angle 90^\circ$; multiplying adds $90^\circ$ to the angle and keeps the length.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m10',
      prompt: String.raw`The average value of a sinusoidal voltage over one complete cycle is`,
      choices: [String.raw`$0$`, String.raw`$0.637V_m$`, String.raw`$0.707V_m$`, String.raw`$V_m$`],
      answer: 0,
      solution: [String.raw`The positive and negative halves cancel. That is why the average is defined over a half cycle.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m11',
      prompt: String.raw`In a balanced three-phase system, the phase voltages are displaced from each other by`,
      choices: [String.raw`$60^\circ$`, String.raw`$90^\circ$`, String.raw`$120^\circ$`, String.raw`$180^\circ$`],
      answer: 2,
      solution: [String.raw`$360^\circ/3 = 120^\circ$.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'ac-circuits-m12',
      prompt: String.raw`Increasing the resistance in a series resonant circuit`,
      choices: ['raises Q and narrows the bandwidth', 'lowers Q and widens the bandwidth', 'changes the resonant frequency', 'has no effect on the curve'],
      answer: 1,
      solution: [String.raw`$Q = \dfrac{1}{R}\sqrt{L/C}$ falls, and $\text{BW} = f_0/Q$ rises. $f_0$ depends only on $L$ and $C$.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s01',
      prompt: String.raw`Find the peak value of the $230\ \text{V}$ (RMS) mains voltage.`,
      answer: '325.27',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_m = \sqrt{2} \times 230 = 1.414 \times 230 = 325.3\ \text{V}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s02',
      prompt: String.raw`What is the time period of a $50\ \text{Hz}$ supply, in milliseconds?`,
      answer: '20',
      unit: 'ms',
      tol: 0.01,
      solution: [String.raw`$T = 1/f = 1/50 = 0.02\ \text{s} = 20\ \text{ms}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s03',
      prompt: String.raw`Find the reactance of a $0.2\ \text{H}$ inductor at $50\ \text{Hz}$.`,
      answer: '62.83',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$X_L = 2\pi fL = 2\pi \times 50 \times 0.2 = 62.83\ \Omega$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s04',
      prompt: String.raw`Find the reactance of a $50\ \mu\text{F}$ capacitor at $50\ \text{Hz}$.`,
      answer: '63.66',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$X_C = \dfrac{1}{2\pi fC} = \dfrac{1}{2\pi \times 50 \times 50 \times 10^{-6}} = \dfrac{1}{0.015708} = 63.66\ \Omega$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s05',
      prompt: String.raw`A series circuit has $R = 6\ \Omega$ and net reactance $8\ \Omega$. Find $|Z|$.`,
      answer: '10',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$|Z| = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\ \Omega$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s06',
      prompt: String.raw`For the circuit with $R = 6\ \Omega$ and $|Z| = 10\ \Omega$, find the power factor.`,
      answer: '0.6',
      tol: 0.01,
      solution: [String.raw`$\cos\phi = R/|Z| = 6/10 = 0.6$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s07',
      prompt: String.raw`A load takes $5\ \text{A}$ from $230\ \text{V}$ at power factor $0.8$ lagging. Find the real power.`,
      answer: '920',
      unit: 'W',
      tol: 0.01,
      solution: [String.raw`$P = VI\cos\phi = 230 \times 5 \times 0.8 = 920\ \text{W}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s08',
      prompt: String.raw`Find the resonant frequency of $L = 0.2\ \text{H}$ in series with $C = 50\ \mu\text{F}$.`,
      answer: '50.33',
      unit: 'Hz',
      tol: 0.01,
      solution: [String.raw`$LC = 0.2 \times 50 \times 10^{-6} = 10^{-5}$, $\sqrt{LC} = 3.162 \times 10^{-3}$.`, String.raw`$f_0 = \dfrac{1}{2\pi \times 3.162 \times 10^{-3}} = 50.33\ \text{Hz}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s09',
      prompt: String.raw`A star-connected supply has line voltage $415\ \text{V}$. Find the phase voltage.`,
      answer: '239.6',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_{ph} = V_L/\sqrt{3} = 415/1.732 = 239.6\ \text{V}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s10',
      prompt: String.raw`A balanced delta load draws a line current of $17.32\ \text{A}$. Find the phase current.`,
      answer: '10',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`$I_{ph} = I_L/\sqrt{3} = 17.32/1.732 = 10\ \text{A}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s11',
      prompt: String.raw`Find the half-cycle average value of a sine wave of peak $100\ \text{V}$.`,
      answer: '63.66',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_{\text{av}} = 2V_m/\pi = 200/\pi = 63.66\ \text{V}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s12',
      prompt: String.raw`Write $3 + j4$ in polar form. Give the angle in degrees.`,
      answer: '53.13',
      unit: '°',
      tol: 0.01,
      solution: [String.raw`$\theta = \tan^{-1}(4/3) = 53.13^\circ$ (and $r = 5$), so $3 + j4 = 5\angle 53.13^\circ$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'ac-circuits-s13',
      prompt: String.raw`In a series RLC circuit $X_L > X_C$. Is the circuit inductive or capacitive? (one word)`,
      answer: 'inductive',
      text: true,
      accept: ['inductive circuit', 'lagging'],
      solution: [String.raw`Net reactance $X_L - X_C > 0$, so it behaves like an inductor and the current lags.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'medium',
      id: 'ac-circuits-l01',
      prompt: String.raw`A coil of resistance $30\ \Omega$ and inductance $0.1273\ \text{H}$ is connected to $230\ \text{V}$, $50\ \text{Hz}$.`,
      parts: [
        { prompt: String.raw`(a) Inductive reactance.`, answer: '39.99', unit: 'Ω', tol: 0.01 },
        { prompt: String.raw`(b) Current.`, answer: '4.60', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Power factor.`, answer: '0.600', tol: 0.01 },
        { prompt: String.raw`(d) Real power.`, answer: '635', unit: 'W', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $X_L = 2\pi \times 50 \times 0.1273 = 39.99 \approx 40\ \Omega$.`,
        String.raw`$|Z| = \sqrt{30^2 + 40^2} = \sqrt{2500} = 50\ \Omega$.`,
        String.raw`(b) $I = 230/50 = 4.6\ \text{A}$.`,
        String.raw`(c) $\cos\phi = R/|Z| = 30/50 = 0.6$ lagging.`,
        String.raw`(d) $P = VI\cos\phi = 230 \times 4.6 \times 0.6 = 634.8 \approx 635\ \text{W}$. Check: $I^2R = 4.6^2 \times 30 = 634.8\ \text{W}$ ✓.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'ac-circuits-l02',
      prompt: String.raw`A series RLC circuit has $R = 12\ \Omega$, $X_L = 25\ \Omega$ and $X_C = 9\ \Omega$, connected to $200\ \text{V}$ AC.`,
      parts: [
        { prompt: String.raw`(a) Current.`, answer: '10', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(b) Phase angle (degrees).`, answer: '53.13', unit: '°', tol: 0.01 },
        { prompt: String.raw`(c) Real power.`, answer: '1200', unit: 'W', tol: 0.01 },
        { prompt: String.raw`(d) Voltage across the inductor.`, answer: '250', unit: 'V', tol: 0.01 },
      ],
      solution: [
        String.raw`Net reactance: $25 - 9 = 16\ \Omega$ (inductive). $|Z| = \sqrt{12^2 + 16^2} = \sqrt{144 + 256} = 20\ \Omega$.`,
        String.raw`(a) $I = 200/20 = 10\ \text{A}$.`,
        String.raw`(b) $\phi = \tan^{-1}(16/12) = 53.13^\circ$, current lagging.`,
        String.raw`(c) $P = I^2R = 100 \times 12 = 1200\ \text{W}$ (or $200 \times 10 \times 0.6$).`,
        String.raw`(d) $V_L = IX_L = 10 \times 25 = 250\ \text{V}$, more than the supply.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ac-circuits-l03',
      prompt: String.raw`A series circuit has $R = 5\ \Omega$, $L = 0.1\ \text{H}$ and $C = 25\ \mu\text{F}$, fed from $50\ \text{V}$ of variable frequency.`,
      parts: [
        { prompt: String.raw`(a) Resonant frequency.`, answer: '100.66', unit: 'Hz', tol: 0.01 },
        { prompt: String.raw`(b) Current at resonance.`, answer: '10', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Q factor.`, answer: '12.65', tol: 0.01 },
        {
          prompt: String.raw`(d) State the main features of series resonance.`,
          model: String.raw`At resonance $X_L = X_C$, so the net reactance is zero and the impedance is minimum, equal to $R$. The current is maximum ($V/R$) and in phase with the voltage, so the power factor is unity. The voltages across $L$ and $C$ are equal, opposite and $Q$ times the supply voltage (voltage magnification), which can be dangerous. Below $f_0$ the circuit is capacitive, above it inductive. The sharpness of the current peak is set by $Q$; bandwidth $= f_0/Q$.`,
          points: ['$X_L = X_C$, $Z = R$ (minimum)', 'Current maximum $V/R$', 'Unity power factor (in phase)', '$V_L = V_C = QV$ (voltage magnification)', 'Bandwidth $= f_0/Q$; capacitive below, inductive above $f_0$'],
        },
      ],
      solution: [
        String.raw`(a) $LC = 0.1 \times 25 \times 10^{-6} = 2.5 \times 10^{-6}$, $\sqrt{LC} = 1.581 \times 10^{-3}$. $f_0 = \dfrac{1}{2\pi \times 1.581 \times 10^{-3}} = 100.66\ \text{Hz}$.`,
        String.raw`(b) $Z = R$, so $I_0 = 50/5 = 10\ \text{A}$.`,
        String.raw`(c) $\sqrt{L/C} = \sqrt{0.1/(25 \times 10^{-6})} = \sqrt{4000} = 63.25$. $Q = 63.25/5 = 12.65$.`,
        String.raw`So $V_L = V_C = 12.65 \times 50 = 632.5\ \text{V}$ at resonance.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ac-circuits-l04',
      prompt: String.raw`A balanced star-connected load has impedance $6 + j8\ \Omega$ per phase and is fed from a $400\ \text{V}$, $50\ \text{Hz}$, three-phase supply.`,
      parts: [
        { prompt: String.raw`(a) Phase voltage.`, answer: '230.94', unit: 'V', tol: 0.01 },
        { prompt: String.raw`(b) Line current.`, answer: '23.09', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Total real power in kW.`, answer: '9.6', unit: 'kW', tol: 0.01 },
        {
          prompt: String.raw`(d) Write the line and phase relations for star and for delta.`,
          model: String.raw`Star: line current equals phase current, $I_L = I_{ph}$; line voltage is $\sqrt{3}$ times phase voltage, $V_L = \sqrt{3}V_{ph}$, leading it by $30^\circ$; a neutral is available. Delta: line voltage equals phase voltage, $V_L = V_{ph}$; line current is $\sqrt{3}$ times phase current, $I_L = \sqrt{3}I_{ph}$. In both, $P = \sqrt{3}V_LI_L\cos\phi$.`,
          points: ['Star: $I_L = I_{ph}$', 'Star: $V_L = \\sqrt{3}V_{ph}$', 'Delta: $V_L = V_{ph}$', 'Delta: $I_L = \\sqrt{3}I_{ph}$', '$P = \\sqrt{3}V_LI_L\\cos\\phi$ for both'],
        },
      ],
      solution: [
        String.raw`(a) $V_{ph} = 400/\sqrt{3} = 230.94\ \text{V}$.`,
        String.raw`$|Z_{ph}| = \sqrt{6^2 + 8^2} = 10\ \Omega$, $\cos\phi = 6/10 = 0.6$.`,
        String.raw`(b) $I_{ph} = 230.94/10 = 23.09\ \text{A} = I_L$ (star).`,
        String.raw`(c) $P = \sqrt{3} \times 400 \times 23.09 \times 0.6 = 9600\ \text{W} = 9.6\ \text{kW}$. Check: $3I_{ph}^2R = 3 \times 533.3 \times 6 = 9600\ \text{W}$ ✓.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'ac-circuits-l05',
      prompt: String.raw`A single-phase load takes $10\ \text{kW}$ at power factor $0.8$ lagging from a $230\ \text{V}$ supply.`,
      parts: [
        { prompt: String.raw`(a) Apparent power in kVA.`, answer: '12.5', unit: 'kVA', tol: 0.01 },
        { prompt: String.raw`(b) Reactive power in kVAR.`, answer: '7.5', unit: 'kVAR', tol: 0.01 },
        { prompt: String.raw`(c) Current.`, answer: '54.35', unit: 'A', tol: 0.01 },
        {
          prompt: String.raw`(d) Give the disadvantages of a low power factor and one way to improve it.`,
          model: String.raw`For a fixed power and voltage, $I = P/(V\cos\phi)$, so a low power factor means a larger current. This causes larger $I^2R$ losses in lines and transformers, larger voltage drop (poor regulation), and needs bigger kVA rating of generators, transformers and cables, so cost rises. Supply companies charge penalties for low power factor. It is improved by connecting capacitors (or a synchronous condenser) in parallel with the inductive load, which supply the lagging reactive power locally.`,
          points: ['Larger current for the same power', 'More copper ($I^2R$) losses', 'More voltage drop', 'Larger kVA rating / higher cost', 'Improve with parallel capacitors'],
        },
      ],
      solution: [
        String.raw`(a) $S = P/\cos\phi = 10/0.8 = 12.5\ \text{kVA}$.`,
        String.raw`$\sin\phi = \sqrt{1 - 0.8^2} = 0.6$.`,
        String.raw`(b) $Q = S\sin\phi = 12.5 \times 0.6 = 7.5\ \text{kVAR}$. Check: $\sqrt{10^2 + 7.5^2} = 12.5$ ✓.`,
        String.raw`(c) $I = S/V = 12\,500/230 = 54.35\ \text{A}$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    // ───────── Added: medium ─────────
    {
      type: 'mcq', level: 'medium',
      id: 'ac-circuits-m13',
      prompt: String.raw`$v = 100\sin(314t + 30^\circ)\ \text{V}$ and $i = 5\sin(314t - 15^\circ)\ \text{A}$. The power factor is`,
      choices: ['0.707 lagging', '0.707 leading', '0.966 lagging', '0.259 lagging'],
      answer: 0,
      solution: [String.raw`Phase difference: $30^\circ - (-15^\circ) = 45^\circ$.`, String.raw`The current's angle is smaller, so it lags.`, String.raw`$\cos 45^\circ = 0.707$ lagging.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s14',
      prompt: String.raw`A series RC circuit has $R = 40\ \Omega$ and $X_C = 30\ \Omega$, on $100\ \text{V}$ AC. Find the current.`,
      answer: '2',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`$|Z| = \sqrt{40^2 + 30^2} = \sqrt{2500} = 50\ \Omega$.`, String.raw`$I = 100/50 = 2\ \text{A}$, leading the voltage.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s15',
      prompt: String.raw`A series RLC circuit has $R = 10\ \Omega$, $L = 0.1\ \text{H}$, $C = 10\ \mu\text{F}$. Find its bandwidth in Hz.`,
      answer: '15.915',
      unit: 'Hz',
      tol: 0.01,
      solution: [
        String.raw`$f_0 = \dfrac{1}{2\pi\sqrt{LC}} = \dfrac{1}{2\pi\sqrt{10^{-6}}} = \dfrac{1}{2\pi \times 10^{-3}} = 159.15\ \text{Hz}$.`,
        String.raw`$Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}} = \dfrac{1}{10}\sqrt{10^4} = 10$.`,
        String.raw`$\text{BW} = f_0/Q = 159.15/10 = 15.92\ \text{Hz}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s16',
      prompt: String.raw`A balanced delta load has $20\ \Omega$ per phase on a $400\ \text{V}$ three-phase supply. Find the line current.`,
      answer: '34.64',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`Delta: $V_{ph} = V_L = 400\ \text{V}$.`, String.raw`$I_{ph} = 400/20 = 20\ \text{A}$.`, String.raw`$I_L = \sqrt{3} \times 20 = 34.64\ \text{A}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s17',
      prompt: String.raw`A $10\ \Omega$ resistor and an inductor of reactance $10\ \Omega$ are connected in PARALLEL across $100\ \text{V}$ AC. Find the supply current.`,
      answer: '14.14',
      unit: 'A',
      tol: 0.01,
      hint: String.raw`Branch currents are $90^\circ$ apart, so add them as phasors, not as numbers.`,
      solution: [String.raw`$I_R = 100/10 = 10\ \text{A}$ (in phase); $I_L = 100/10 = 10\ \text{A}$ (lagging $90^\circ$).`, String.raw`$I = \sqrt{10^2 + 10^2} = 14.14\ \text{A}$, not $20\ \text{A}$.`],
    },
    // ───────── Added: hard ─────────
    {
      type: 'mcq', level: 'hard',
      id: 'ac-circuits-m14',
      prompt: String.raw`Three equal impedances are connected first in star, then in delta, to the same three-phase supply. The power taken in delta is`,
      choices: ['the same as in star', String.raw`$\sqrt{3}$ times that in star`, '3 times that in star', 'one third of that in star'],
      answer: 2,
      solution: [String.raw`Star: each phase gets $V_L/\sqrt{3}$. Delta: each phase gets $V_L$.`, String.raw`Phase voltage is $\sqrt{3}$ times larger in delta, so phase current is also $\sqrt{3}$ times larger.`, String.raw`Power $\propto V_{ph}I_{ph}$, so it is $\sqrt{3} \times \sqrt{3} = 3$ times.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'ac-circuits-m15',
      prompt: String.raw`For $L = 0.1\ \text{H}$ and $C = 10\ \mu\text{F}$ in series, at what frequency is $X_L$ twice $X_C$?`,
      choices: [String.raw`$318.3\ \text{Hz}$`, String.raw`$225.1\ \text{Hz}$`, String.raw`$112.5\ \text{Hz}$`, String.raw`$159.2\ \text{Hz}$`],
      answer: 1,
      solution: [String.raw`$\dfrac{X_L}{X_C} = \omega L \cdot \omega C = \omega^2 LC = \left(\dfrac{f}{f_0}\right)^2$.`, String.raw`$f_0 = \dfrac{1}{2\pi\sqrt{10^{-6}}} = 159.15\ \text{Hz}$.`, String.raw`$(f/f_0)^2 = 2 \Rightarrow f = \sqrt{2} \times 159.15 = 225.1\ \text{Hz}$.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'ac-circuits-m16',
      prompt: String.raw`A sine wave, a square wave and a triangular wave all have the same peak value $V_m$. Which has the smallest RMS value?`,
      choices: ['sine', 'square', 'triangular', 'all are equal'],
      answer: 2,
      solution: [String.raw`Square: $V_{\text{rms}} = V_m$ (it sits at the peak all the time).`, String.raw`Sine: $V_m/\sqrt{2} = 0.707V_m$.`, String.raw`Triangular: $V_m/\sqrt{3} = 0.577V_m$, the smallest, since it spends the most time near zero.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'ac-circuits-s18',
      prompt: String.raw`Impedances $3 + j4\ \Omega$ and $-j10\ \Omega$ are connected in parallel across $100\ \text{V}$. Find the supply current.`,
      answer: '13.416',
      unit: 'A',
      tol: 0.01,
      solution: [
        String.raw`Admittances: $\dfrac{1}{3 + j4} = \dfrac{3 - j4}{25} = 0.12 - j0.16\ \text{S}$; $\dfrac{1}{-j10} = j0.1\ \text{S}$.`,
        String.raw`Total: $Y = 0.12 - j0.06\ \text{S}$, $|Y| = \sqrt{0.0144 + 0.0036} = \sqrt{0.018} = 0.1342\ \text{S}$.`,
        String.raw`$I = V|Y| = 100 \times 0.1342 = 13.42\ \text{A}$.`,
        String.raw`(Branch currents are $20\ \text{A}$ and $10\ \text{A}$, but the capacitor cancels part of the coil's lagging current.)`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'ac-circuits-s19',
      prompt: String.raw`A coil takes $2\ \text{A}$ from $20\ \text{V}$ DC, and $5\ \text{A}$ from $100\ \text{V}$, $50\ \text{Hz}$ AC. Find its inductance in mH.`,
      answer: '55.13',
      unit: 'mH',
      tol: 0.01,
      solution: [
        String.raw`On DC only resistance acts: $R = 20/2 = 10\ \Omega$.`,
        String.raw`On AC: $|Z| = 100/5 = 20\ \Omega$.`,
        String.raw`$X_L = \sqrt{20^2 - 10^2} = \sqrt{300} = 17.32\ \Omega$.`,
        String.raw`$L = \dfrac{X_L}{2\pi f} = \dfrac{17.32}{314.16} = 0.05513\ \text{H} = 55.13\ \text{mH}$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'ac-circuits-s20',
      prompt: String.raw`A balanced star-connected load takes $12\ \text{kW}$ at power factor $0.8$ lagging from a $400\ \text{V}$ three-phase supply. Find the resistance per phase.`,
      answer: '8.533',
      unit: 'Ω',
      tol: 0.01,
      solution: [
        String.raw`$I_L = \dfrac{P}{\sqrt{3}V_L\cos\phi} = \dfrac{12\,000}{1.732 \times 400 \times 0.8} = 21.65\ \text{A} = I_{ph}$ (star).`,
        String.raw`Power per phase: $12\,000/3 = 4000\ \text{W} = I_{ph}^2R$.`,
        String.raw`$R = \dfrac{4000}{21.65^2} = \dfrac{4000}{468.75} = 8.533\ \Omega$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ac-circuits-l06',
      prompt: String.raw`Power factor correction. A motor takes $5\ \text{kW}$ at power factor $0.7$ lagging from $230\ \text{V}$, $50\ \text{Hz}$. A capacitor is connected in parallel to raise the power factor to $0.95$ lagging.`,
      parts: [
        { prompt: String.raw`(a) Supply current before correction.`, answer: '31.06', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(b) kVAR rating of the capacitor.`, answer: '3.458', unit: 'kVAR', tol: 0.01 },
        { prompt: String.raw`(c) Capacitance in µF.`, answer: '208.05', unit: 'µF', tol: 0.01 },
        { prompt: String.raw`(d) Supply current after correction.`, answer: '22.88', unit: 'A', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $I_1 = \dfrac{P}{V\cos\phi_1} = \dfrac{5000}{230 \times 0.7} = 31.06\ \text{A}$.`,
        String.raw`$\tan\phi_1 = \tan(\cos^{-1}0.7) = 1.0202$; $\tan\phi_2 = \tan(\cos^{-1}0.95) = 0.3287$.`,
        String.raw`(b) $Q_C = P(\tan\phi_1 - \tan\phi_2) = 5(1.0202 - 0.3287) = 3.458\ \text{kVAR}$.`,
        String.raw`(c) $Q_C = V^2 \omega C \Rightarrow C = \dfrac{3458}{230^2 \times 314.16} = 208.05 \times 10^{-6}\ \text{F}$.`,
        String.raw`(d) $I_2 = \dfrac{5000}{230 \times 0.95} = 22.88\ \text{A}$: the same power with $26\%$ less current.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'ac-circuits-l07',
      prompt: String.raw`A series circuit of $R = 20\ \Omega$, $L = 0.15\ \text{H}$ and $C = 100\ \mu\text{F}$ is connected to $230\ \text{V}$, $50\ \text{Hz}$.`,
      parts: [
        { prompt: String.raw`(a) Impedance $|Z|$.`, answer: '25.177', unit: 'Ω', tol: 0.01 },
        { prompt: String.raw`(b) Current.`, answer: '9.135', unit: 'A', tol: 0.01 },
        { prompt: String.raw`(c) Power factor.`, answer: '0.7944', tol: 0.01 },
        { prompt: String.raw`(d) Voltage across the capacitor.`, answer: '290.79', unit: 'V', tol: 0.01 },
      ],
      solution: [
        String.raw`$X_L = 2\pi \times 50 \times 0.15 = 47.12\ \Omega$; $X_C = \dfrac{1}{2\pi \times 50 \times 100 \times 10^{-6}} = 31.83\ \Omega$.`,
        String.raw`Net $X = 47.12 - 31.83 = 15.29\ \Omega$ (inductive).`,
        String.raw`(a) $|Z| = \sqrt{20^2 + 15.29^2} = 25.18\ \Omega$.`,
        String.raw`(b) $I = 230/25.18 = 9.135\ \text{A}$.`,
        String.raw`(c) $\cos\phi = 20/25.18 = 0.794$ lagging ($\phi = 37.4^\circ$).`,
        String.raw`(d) $V_C = IX_C = 9.135 \times 31.83 = 290.8\ \text{V}$, more than the supply voltage, which is possible because $V_L$ and $V_C$ partly cancel.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`RMS and average of a sine`, back: String.raw`$V_{\text{rms}} = V_m/\sqrt{2} = 0.707V_m$. Half-cycle average $V_{\text{av}} = 2V_m/\pi = 0.637V_m$ (full-cycle average is $0$).` },
    { front: String.raw`Form factor and peak factor (sine)`, back: String.raw`Form factor $= V_{\text{rms}}/V_{\text{av}} = 1.11$. Peak (crest) factor $= V_m/V_{\text{rms}} = 1.414$.` },
    { front: String.raw`Frequency, period, ω`, back: String.raw`$T = 1/f$, $\omega = 2\pi f$. At $50\ \text{Hz}$: $T = 20\ \text{ms}$, $\omega = 314.16\ \text{rad/s}$.` },
    { front: String.raw`Reactances`, back: String.raw`$X_L = 2\pi fL$ (rises with $f$). $X_C = \dfrac{1}{2\pi fC}$ (falls with $f$). Both in ohms.` },
    { front: String.raw`Phase in R, L, C`, back: String.raw`R: in phase. L: current lags $90^\circ$ (ELI). C: current leads $90^\circ$ (ICE).` },
    { front: String.raw`Series impedance`, back: String.raw`$Z = R + j(X_L - X_C)$, $|Z| = \sqrt{R^2 + (X_L - X_C)^2}$, $\phi = \tan^{-1}\dfrac{X_L - X_C}{R}$.` },
    { front: String.raw`Power triangle`, back: String.raw`$P = VI\cos\phi$ (W), $Q = VI\sin\phi$ (VAR), $S = VI$ (VA), $S^2 = P^2 + Q^2$. Power factor $= \cos\phi = R/|Z| = P/S$.` },
    { front: String.raw`j operator and polar form`, back: String.raw`$j = 1\angle 90^\circ$, $j^2 = -1$. $a + jb = r\angle\theta$ with $r = \sqrt{a^2 + b^2}$, $\theta = \tan^{-1}(b/a)$. Multiply: multiply $r$, add angles.` },
    { front: String.raw`Series resonance`, back: String.raw`$X_L = X_C$, $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. $Z = R$ (minimum), $I$ maximum, unity power factor.` },
    { front: String.raw`Q factor and bandwidth`, back: String.raw`$Q = \dfrac{\omega_0 L}{R} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$; $V_L = V_C = QV$ at resonance; $\text{BW} = f_0/Q$.` },
    { front: String.raw`Star connection`, back: String.raw`$V_L = \sqrt{3}V_{ph}$, $I_L = I_{ph}$. Neutral available. $400\ \text{V}$ line gives $231\ \text{V}$ phase.` },
    { front: String.raw`Delta connection`, back: String.raw`$V_L = V_{ph}$, $I_L = \sqrt{3}I_{ph}$.` },
    { front: String.raw`Three-phase power`, back: String.raw`$P = \sqrt{3}V_LI_L\cos\phi = 3V_{ph}I_{ph}\cos\phi$, for star and delta alike.` },
    { front: String.raw`Common mistake: adding AC currents`, back: String.raw`Currents or voltages out of phase add as phasors, not as plain numbers: $10\ \text{A}$ in phase $+ 10\ \text{A}$ at $90^\circ$ gives $14.14\ \text{A}$.` },
  ],
  examSet: [
    {
      id: 'ac-circuits-ex1', marks: 5,
      prompt: String.raw`Derive the RMS value of a sinusoidal current $i = I_m\sin\omega t$. Define form factor and peak factor and find their values for a sine wave.`,
      model: String.raw`RMS value is the steady (DC) current that produces the same heat in a resistor as the AC current over one cycle:
$$I_{\text{rms}}^2 = \frac{1}{2\pi}\int_0^{2\pi} I_m^2\sin^2\theta\,d\theta = \frac{I_m^2}{2\pi}\int_0^{2\pi}\frac{1 - \cos 2\theta}{2}\,d\theta = \frac{I_m^2}{2\pi}\cdot\pi = \frac{I_m^2}{2}$$
So $I_{\text{rms}} = I_m/\sqrt{2} = 0.707I_m$.

Half-cycle average: $I_{\text{av}} = \dfrac{1}{\pi}\int_0^{\pi} I_m\sin\theta\,d\theta = \dfrac{2I_m}{\pi} = 0.637I_m$.

Form factor $= \dfrac{I_{\text{rms}}}{I_{\text{av}}} = \dfrac{0.707}{0.637} = 1.11$. Peak factor $= \dfrac{I_m}{I_{\text{rms}}} = \sqrt{2} = 1.414$.`,
      points: [String.raw`Definition of RMS (equal heating)`, String.raw`Integral of $\sin^2$ using $(1 - \cos 2\theta)/2$`, String.raw`$I_{\text{rms}} = I_m/\sqrt{2}$`, String.raw`$I_{\text{av}} = 2I_m/\pi$ over a half cycle`, String.raw`Form factor 1.11 and peak factor 1.414`],
    },
    {
      id: 'ac-circuits-ex2', marks: 5,
      prompt: String.raw`Show that the average power taken by a pure inductor connected to a sinusoidal supply is zero. Sketch (describe) the voltage, current and power waveforms.`,
      model: String.raw`Let $v = V_m\sin\omega t$. In a pure inductor the current lags by $90^\circ$: $i = I_m\sin(\omega t - 90^\circ) = -I_m\cos\omega t$.

Instantaneous power: $p = vi = -V_mI_m\sin\omega t\cos\omega t = -\dfrac{V_mI_m}{2}\sin 2\omega t$.

This is a sine wave at twice the supply frequency with zero mean, so over one cycle $P_{\text{av}} = 0$.

Waveforms: $v$ is a sine, $i$ is the same shape shifted $90^\circ$ to the right, and $p$ alternates positive and negative at $2f$ with equal areas. In the positive quarter cycles the inductor stores energy in its magnetic field ($\tfrac12Li^2$); in the negative quarters it returns it to the supply. Power factor $= \cos 90^\circ = 0$.`,
      points: [String.raw`Current lags voltage by $90^\circ$`, String.raw`$p = vi = -\tfrac12V_mI_m\sin 2\omega t$`, String.raw`Average of $\sin 2\omega t$ over a cycle is zero`, String.raw`Energy stored and returned each quarter cycle`, String.raw`Waveforms: $p$ at double frequency with equal positive and negative areas`],
    },
    {
      id: 'ac-circuits-ex3', marks: 5,
      prompt: String.raw`A resistor of $30\ \Omega$ is in series with a capacitor of $79.58\ \mu\text{F}$ across $230\ \text{V}$, $50\ \text{Hz}$. Find the impedance, current, power factor and power. Draw the phasor diagram.`,
      model: String.raw`$X_C = \dfrac{1}{2\pi \times 50 \times 79.58 \times 10^{-6}} = 40\ \Omega$.
$|Z| = \sqrt{30^2 + 40^2} = 50\ \Omega$.
$I = 230/50 = 4.6\ \text{A}$.
$\cos\phi = 30/50 = 0.6$ leading ($\phi = 53.13^\circ$, current leads the voltage).
$P = VI\cos\phi = 230 \times 4.6 \times 0.6 = 634.8\ \text{W}$ (check $I^2R = 21.16 \times 30 = 634.8\ \text{W}$).

Phasor diagram: take $I$ as reference along the horizontal axis; $V_R = IR = 138\ \text{V}$ along $I$; $V_C = IX_C = 184\ \text{V}$ drawn $90^\circ$ behind $I$ (downwards); $V = 230\ \text{V}$ is their resultant, $53.13^\circ$ behind $I$.`,
      points: [String.raw`$X_C = 40\ \Omega$`, String.raw`$|Z| = 50\ \Omega$`, String.raw`$I = 4.6$ A`, String.raw`pf 0.6 leading`, String.raw`$P = 634.8$ W`, String.raw`Phasor diagram with $V_C$ lagging $I$ by $90^\circ$`],
    },
    {
      id: 'ac-circuits-ex4', marks: 15,
      prompt: String.raw`(a) For a series RLC circuit, derive the resonant frequency. Define the quality factor and bandwidth, and explain why resonance is called voltage magnification. [6]
(b) A coil of resistance $10\ \Omega$ and inductance $0.2\ \text{H}$ is in series with a capacitor across a $100\ \text{V}$, $50\ \text{Hz}$ supply. Find the capacitance for resonance at $50\ \text{Hz}$, the current at resonance, the Q factor, the voltage across the coil's inductance and the bandwidth. [9]`,
      model: String.raw`(a) $Z = R + j(\omega L - \tfrac{1}{\omega C})$. Resonance when the reactive part is zero: $\omega_0 L = \dfrac{1}{\omega_0 C} \Rightarrow \omega_0 = \dfrac{1}{\sqrt{LC}}$, $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$.
At resonance $Z = R$ (minimum), $I_0 = V/R$ (maximum) and the power factor is unity.
Quality factor $Q = \dfrac{V_L}{V} = \dfrac{I_0\omega_0L}{I_0R} = \dfrac{\omega_0L}{R} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$.
Bandwidth: the range between the half-power frequencies $f_1$ and $f_2$ (where $I = I_0/\sqrt{2}$): $\text{BW} = f_2 - f_1 = \dfrac{R}{2\pi L} = f_0/Q$.
Voltage magnification: $V_L = V_C = QV$, which can be many times the supply voltage, though they cancel each other.

(b) $C = \dfrac{1}{\omega_0^2L} = \dfrac{1}{314.16^2 \times 0.2} = 50.66\ \mu\text{F}$.
$I_0 = V/R = 100/10 = 10\ \text{A}$.
$Q = \dfrac{\omega_0L}{R} = \dfrac{62.83}{10} = 6.283$.
$V_L = I_0X_L = 10 \times 62.83 = 628.3\ \text{V}$ ($= QV$).
$\text{BW} = f_0/Q = 50/6.283 = 7.96\ \text{Hz}$.`,
      points: [String.raw`$X_L = X_C$ gives $f_0 = 1/(2\pi\sqrt{LC})$`, String.raw`$Z = R$, current maximum, unity pf`, String.raw`$Q = \omega_0L/R$ and BW $= f_0/Q$`, String.raw`Voltage magnification $V_L = V_C = QV$`, String.raw`$C = 50.66\ \mu$F`, String.raw`$I_0 = 10$ A and $Q = 6.283$`, String.raw`$V_L = 628.3$ V`, String.raw`BW $= 7.96$ Hz`],
    },
    {
      id: 'ac-circuits-ex5', marks: 15,
      prompt: String.raw`(a) For a balanced delta-connected load, derive the relation between line current and phase current with a phasor diagram, and write the expression for total power. [7]
(b) Three identical coils, each of impedance $8 + j6\ \Omega$, are connected in delta to a $400\ \text{V}$, $50\ \text{Hz}$ three-phase supply. Find the phase current, line current, power factor, total active power, reactive power and apparent power. [8]`,
      model: String.raw`(a) In delta each phase sits directly across two lines, so $V_L = V_{ph}$. At each line terminal KCL gives the line current as the phasor difference of two phase currents, e.g. $\bar{I}_R = \bar{I}_{RY} - \bar{I}_{BR}$. The two phase currents are equal in size and $120^\circ$ apart, so their difference is $2I_{ph}\cos 30^\circ = \sqrt{3}I_{ph}$, lagging the phase current by $30^\circ$ (phasor diagram: $\bar{I}_{RY}$ and $-\bar{I}_{BR}$ with $60^\circ$ between them, resultant along the bisector).
So $I_L = \sqrt{3}I_{ph}$. Total power $P = 3V_{ph}I_{ph}\cos\phi = 3V_L\dfrac{I_L}{\sqrt{3}}\cos\phi = \sqrt{3}V_LI_L\cos\phi$.

(b) $|Z_{ph}| = \sqrt{8^2 + 6^2} = 10\ \Omega$, $V_{ph} = 400\ \text{V}$.
$I_{ph} = 400/10 = 40\ \text{A}$; $I_L = \sqrt{3} \times 40 = 69.28\ \text{A}$.
$\cos\phi = 8/10 = 0.8$ lagging.
$P = 3I_{ph}^2R = 3 \times 1600 \times 8 = 38.4\ \text{kW}$.
$Q = 3I_{ph}^2X = 3 \times 1600 \times 6 = 28.8\ \text{kVAR}$.
$S = \sqrt{3} \times 400 \times 69.28 = 48\ \text{kVA}$ (check $\sqrt{38.4^2 + 28.8^2} = 48$).`,
      points: [String.raw`$V_L = V_{ph}$ in delta`, String.raw`Line current as phasor difference of two phase currents`, String.raw`$I_L = 2I_{ph}\cos 30^\circ = \sqrt{3}I_{ph}$ with phasor diagram`, String.raw`$P = \sqrt{3}V_LI_L\cos\phi$`, String.raw`$I_{ph} = 40$ A, $I_L = 69.28$ A`, String.raw`pf 0.8 lagging`, String.raw`$P = 38.4$ kW, $Q = 28.8$ kVAR, $S = 48$ kVA`],
    },
  ],
};

export default chapter;
