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
            xRange: [0, 40],
            yRange: [-400, 400],
            slider: { label: 'peak V_m (V)', min: 50, max: 350, step: 5, value: 325 },
            caption: String.raw`$v = V_m \sin(2\pi \cdot 50\, t)$ with $t$ in ms. Two full cycles in $40$ ms.`,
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
When we say "mains is $230\ \text{V}$", that is the RMS value. Meters read RMS.`,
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
            slider: { label: 'phase lag φ (degrees)', min: -90, max: 90, step: 5, value: 30 },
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
        },
        {
          text: String.raw`Voltages: $V_R = IR = 4.6 \times 30 = 138\ \text{V}$, $V_L = IX_L = 4.6 \times 40 = 184\ \text{V}$. They do not add to $230$ directly; they are at $90^\circ$:
$$\sqrt{138^2 + 184^2} = \sqrt{19044 + 33856} = \sqrt{52900} = 230\ \text{V} \;✓$$`,
        },
        {
          text: String.raw`Series RC: $Z = R - jX_C$, $|Z| = \sqrt{R^2 + X_C^2}$, current leads by $\phi = \tan^{-1}(X_C/R)$.`,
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
            slider: { label: 'φ (degrees)', min: 0, max: 90, step: 5, value: 37 },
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
$$\text{pf} = \cos\phi = \frac{P}{VI} = \frac{R}{|Z|}$$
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
        },
        {
          text: String.raw`The resonance curve: current against frequency. It has a sharp peak at $f_0$. Move the slider to change $R$: smaller $R$ gives a taller, narrower peak (more selective).`,
          graph: {
            kind: 'plot',
            fns: ['10/sqrt(k^2 + (2*pi*x*0.1 - 1/(2*pi*x*1e-5))^2)'],
            xRange: [20, 400],
            yRange: [0, 2.2],
            slider: { label: 'R (Ω)', min: 5, max: 50, step: 1, value: 10 },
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
          text: String.raw`Parallel resonance (ideal $L$ in parallel with $C$) happens at the same $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$, but there the impedance is maximum and the line current is minimum. It is used in tuned (tank) circuits of oscillators.`,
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
      type: 'mcq', level: 'easy',
      id: 'ac-circuits-m12',
      prompt: String.raw`Increasing the resistance in a series resonant circuit`,
      choices: ['raises Q and narrows the bandwidth', 'lowers Q and widens the bandwidth', 'changes the resonant frequency', 'has no effect on the curve'],
      answer: 1,
      solution: [String.raw`$Q = \dfrac{1}{R}\sqrt{L/C}$ falls, and $\text{BW} = f_0/Q$ rises. $f_0$ depends only on $L$ and $C$.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s01',
      prompt: String.raw`Find the peak value of the $230\ \text{V}$ (RMS) mains voltage.`,
      answer: '325.27',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_m = \sqrt{2} \times 230 = 1.414 \times 230 = 325.3\ \text{V}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s02',
      prompt: String.raw`What is the time period of a $50\ \text{Hz}$ supply, in milliseconds?`,
      answer: '20',
      unit: 'ms',
      tol: 0.01,
      solution: [String.raw`$T = 1/f = 1/50 = 0.02\ \text{s} = 20\ \text{ms}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s03',
      prompt: String.raw`Find the reactance of a $0.2\ \text{H}$ inductor at $50\ \text{Hz}$.`,
      answer: '62.83',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$X_L = 2\pi fL = 2\pi \times 50 \times 0.2 = 62.83\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s04',
      prompt: String.raw`Find the reactance of a $50\ \mu\text{F}$ capacitor at $50\ \text{Hz}$.`,
      answer: '63.66',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$X_C = \dfrac{1}{2\pi fC} = \dfrac{1}{2\pi \times 50 \times 50 \times 10^{-6}} = \dfrac{1}{0.015708} = 63.66\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s05',
      prompt: String.raw`A series circuit has $R = 6\ \Omega$ and net reactance $8\ \Omega$. Find $|Z|$.`,
      answer: '10',
      unit: 'Ω',
      tol: 0.01,
      solution: [String.raw`$|Z| = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\ \Omega$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s06',
      prompt: String.raw`For the circuit with $R = 6\ \Omega$ and $|Z| = 10\ \Omega$, find the power factor.`,
      answer: '0.6',
      tol: 0.01,
      solution: [String.raw`$\cos\phi = R/|Z| = 6/10 = 0.6$.`],
    },
    {
      type: 'short', level: 'medium',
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
      type: 'short', level: 'medium',
      id: 'ac-circuits-s09',
      prompt: String.raw`A star-connected supply has line voltage $415\ \text{V}$. Find the phase voltage.`,
      answer: '239.6',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_{ph} = V_L/\sqrt{3} = 415/1.732 = 239.6\ \text{V}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s10',
      prompt: String.raw`A balanced delta load draws a line current of $17.32\ \text{A}$. Find the phase current.`,
      answer: '10',
      unit: 'A',
      tol: 0.01,
      solution: [String.raw`$I_{ph} = I_L/\sqrt{3} = 17.32/1.732 = 10\ \text{A}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s11',
      prompt: String.raw`Find the half-cycle average value of a sine wave of peak $100\ \text{V}$.`,
      answer: '63.66',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_{\text{av}} = 2V_m/\pi = 200/\pi = 63.66\ \text{V}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s12',
      prompt: String.raw`Write $3 + j4$ in polar form. Give the angle in degrees.`,
      answer: '53.13',
      unit: '°',
      tol: 0.01,
      solution: [String.raw`$\theta = \tan^{-1}(4/3) = 53.13^\circ$ (and $r = 5$), so $3 + j4 = 5\angle 53.13^\circ$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'ac-circuits-s13',
      prompt: String.raw`In a series RLC circuit $X_L > X_C$. Is the circuit inductive or capacitive? (one word)`,
      answer: 'inductive',
      text: true,
      accept: ['inductive circuit', 'lagging'],
      solution: [String.raw`Net reactance $X_L - X_C > 0$, so it behaves like an inductor and the current lags.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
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
      type: 'long', level: 'hard',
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
      type: 'long', level: 'hard',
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
  ],
};

export default chapter;
