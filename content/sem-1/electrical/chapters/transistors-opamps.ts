import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'transistors-opamps',
  title: 'Transistors and op-amps',
  blurb: 'BJT action, alpha and beta, CB/CE/CC characteristics, h-parameters, JFET, MOSFET and op-amp circuits.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'bjt-basics',
      title: 'BJT: structure, working, alpha and beta',
      steps: [
        {
          text: String.raw`A bipolar junction transistor (BJT) is three doped layers: n-p-n or p-n-p. The three terminals are the emitter (E), base (B) and collector (C). So it has two junctions: emitter-base (EB) and collector-base (CB). "Bipolar" because both electrons and holes carry current.`,
        },
        {
          text: String.raw`The three regions are not alike:
- Emitter: heavily doped, so it can inject many carriers.
- Base: very thin and lightly doped, so few carriers are lost there.
- Collector: moderately doped and the largest, because it must get rid of the most heat.`,
        },
        {
          text: String.raw`Working (n-p-n, active region): forward-bias the EB junction and reverse-bias the CB junction.
1. Forward bias pushes many electrons from the emitter into the base.
2. The base is thin and lightly doped, so only a few (about 1–5%) recombine with holes there. These make the small base current $I_B$.
3. The rest diffuse to the CB junction, where its field sweeps them into the collector. This is the collector current $I_C$.`,
        },
        {
          text: String.raw`By KCL, all the current entering the transistor leaves it:
$$I_E = I_B + I_C$$
$I_B$ is small, so $I_C$ is almost equal to $I_E$.`,
        },
        {
          text: String.raw`Two current gains:
$$\alpha = \frac{I_C}{I_E} \ (\text{CB current gain, about } 0.95 \text{ to } 0.995)$$
$$\beta = \frac{I_C}{I_B} \ (\text{CE current gain, about 20 to 500})$$`,
        },
        {
          text: String.raw`Relation between them. Divide $I_E = I_B + I_C$ by $I_C$:
$$\frac{1}{\alpha} = \frac{1}{\beta} + 1 = \frac{1 + \beta}{\beta} \quad\Rightarrow\quad \alpha = \frac{\beta}{1 + \beta}$$
Solve for $\beta$: $\beta = \dfrac{\alpha}{1 - \alpha}$.`,
        },
        {
          text: String.raw`Worked examples.
$\alpha = 0.98$: $\beta = \frac{0.98}{1 - 0.98} = \frac{0.98}{0.02} = 49$.
$\beta = 100$: $\alpha = \frac{100}{101} = 0.990$.
A small change in $\alpha$ near 1 makes a big change in $\beta$.`,
        },
        {
          text: String.raw`Worked example. $I_B = 20\ \mu$A, $\beta = 150$.
$$I_C = \beta I_B = 150 \times 20\ \mu\text{A} = 3000\ \mu\text{A} = 3 \text{ mA}$$
$$I_E = I_B + I_C = 0.02 + 3 = 3.02 \text{ mA}$$`,
        },
        {
          text: String.raw`Leakage currents. With the emitter open, the reverse-biased CB junction still passes a tiny current $I_{CBO}$. In CE, with the base open, this leakage gets amplified:
$$I_{CEO} = (1 + \beta)\, I_{CBO}$$
So in CE: $I_C = \beta I_B + (1 + \beta) I_{CBO}$. Example: $\beta = 99$, $I_{CBO} = 0.1\ \mu$A gives $I_{CEO} = 100 \times 0.1 = 10\ \mu$A.`,
        },
        {
          text: String.raw`The three regions of operation:
- Active: EB forward, CB reverse. $I_C = \beta I_B$. Used for amplifiers.
- Saturation: both junctions forward. $I_C$ is as large as the circuit allows, $V_{CE} \approx 0.2$ V. Switch ON.
- Cut-off: both junctions reverse. $I_C \approx 0$. Switch OFF.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'bjt-configurations',
      title: 'CB, CE and CC configurations and characteristics',
      steps: [
        {
          text: String.raw`A transistor has three terminals, but an amplifier needs an input pair and an output pair. So one terminal is shared (common) between input and output. That gives three configurations: common base (CB), common emitter (CE) and common collector (CC).`,
        },
        {
          text: String.raw`Common base. Input between emitter and base, output between collector and base.
- Input characteristic: $I_E$ against $V_{EB}$ at fixed $V_{CB}$. Looks like a forward-biased diode curve.
- Output characteristic: $I_C$ against $V_{CB}$ at fixed $I_E$. Nearly flat lines with $I_C \approx \alpha I_E$; $I_C$ is almost independent of $V_{CB}$.`,
        },
        {
          text: String.raw`Common emitter (the most used). Input between base and emitter, output between collector and emitter. Input characteristic: $I_B$ against $V_{BE}$ at fixed $V_{CE}$. It is a diode curve: almost no current below about 0.5 V, then a steep rise near 0.7 V.`,
          graph: {
            kind: 'plot',
            fns: ['1e-6*(e^(x/0.026)-1)'],
            xRange: [0, 0.8],
            yRange: [0, 100],
            caption: String.raw`CE input characteristic (sketch): base current $I_B$ in µA against $V_{BE}$ in V.`,
          },
        },
        {
          text: String.raw`CE output characteristic: $I_C$ against $V_{CE}$, one curve for each fixed $I_B$.
- Saturation region: $V_{CE}$ below about 0.2–0.3 V, $I_C$ rises steeply with $V_{CE}$.
- Active region: curves are nearly flat at $I_C \approx \beta I_B$, rising slightly with $V_{CE}$ (Early effect: the base gets narrower as $V_{CE}$ rises).
- Cut-off region: below the $I_B = 0$ curve, only $I_{CEO}$ flows.`,
          graph: {
            kind: 'plot',
            fns: ['1*(1-e^(-x/0.2))*(1+x/50)', '2*(1-e^(-x/0.2))*(1+x/50)', '3*(1-e^(-x/0.2))*(1+x/50)', '4*(1-e^(-x/0.2))*(1+x/50)', '(10-x)/k'],
            xRange: [0, 10],
            yRange: [0, 5.5],
            slider: { label: 'RC (kΩ)', min: 2, max: 10, step: 0.5, value: 2.5 },
            caption: String.raw`CE output curves ($I_C$ in mA against $V_{CE}$ in V) for $I_B = 10, 20, 30, 40\ \mu$A with $\beta = 100$. The straight line is the DC load line for $V_{CC} = 10$ V; the slider changes $R_C$. Where the line crosses a curve is the operating (Q) point.`,
          },
        },
        {
          text: String.raw`DC load line. In the collector loop, $V_{CC} = I_C R_C + V_{CE}$, so
$$I_C = \frac{V_{CC} - V_{CE}}{R_C}$$
Two end points: $V_{CE} = V_{CC}$ when $I_C = 0$ (cut-off), and $I_C = V_{CC}/R_C$ when $V_{CE} = 0$ (saturation). The transistor must work somewhere on this line.`,
        },
        {
          text: String.raw`Worked example (fixed bias). $V_{CC} = 12$ V, base resistor $R_B = 300$ kΩ from $V_{CC}$ to the base, $R_C = 2$ kΩ, $\beta = 100$, $V_{BE} = 0.7$ V.
$$I_B = \frac{V_{CC} - V_{BE}}{R_B} = \frac{12 - 0.7}{300 \times 10^3} = 37.67\ \mu\text{A}$$`,
        },
        {
          text: String.raw`Continue:
$$I_C = \beta I_B = 100 \times 37.67\ \mu\text{A} = 3.767 \text{ mA}$$
$$V_{CE} = V_{CC} - I_C R_C = 12 - 3.767 \times 10^{-3} \times 2000 = 12 - 7.533 = 4.467 \text{ V}$$
$V_{CE}$ is well above 0.2 V and below $V_{CC}$, so the transistor is in the active region.`,
        },
        {
          text: String.raw`Common collector (emitter follower). Input between base and collector, output across a resistor in the emitter. Current gain $I_E/I_B = 1 + \beta$. The output voltage follows the input (voltage gain just under 1). Its value is a high input resistance and low output resistance, so it is used as a buffer.`,
        },
        {
          text: String.raw`Comparison:
- CB: low input resistance, very high output resistance, current gain $\alpha < 1$, high voltage gain, no phase reversal. Used at high frequencies.
- CE: medium input, medium-high output resistance, current gain $\beta$ (high), high voltage gain, $180^\circ$ phase reversal. General amplifier.
- CC: high input, low output resistance, current gain $1 + \beta$, voltage gain $\approx 1$, no phase reversal. Buffer / impedance matching.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'h-parameters',
      title: 'h-parameters, BJT as amplifier and switch',
      steps: [
        {
          text: String.raw`For small AC signals around the Q point, the transistor can be treated as a two-port box: input voltage and current $v_1, i_1$; output voltage and current $v_2, i_2$. The hybrid (h) parameters describe it with two equations:
$$v_1 = h_i\, i_1 + h_r\, v_2$$
$$i_2 = h_f\, i_1 + h_o\, v_2$$`,
        },
        {
          text: String.raw`Meaning of each:
- $h_i = v_1/i_1$ with output shorted ($v_2 = 0$): input impedance (Ω).
- $h_r = v_1/v_2$ with input open ($i_1 = 0$): reverse voltage ratio (no unit).
- $h_f = i_2/i_1$ with output shorted: forward current gain (no unit).
- $h_o = i_2/v_2$ with input open: output admittance (S).
"Hybrid" because the units are mixed.`,
        },
        {
          text: String.raw`A second subscript names the configuration: e for CE, b for CB, c for CC. So the CE set is $h_{ie}, h_{re}, h_{fe}, h_{oe}$. Typical CE values: $h_{ie} \approx 1.1$ kΩ, $h_{re} \approx 2.5 \times 10^{-4}$, $h_{fe} \approx 50$, $h_{oe} \approx 25\ \mu$A/V. Note $h_{fe}$ is the small-signal $\beta$.`,
        },
        {
          text: String.raw`Approximate CE amplifier (ignore $h_{re}$ and $h_{oe}$, which are small), with collector load $R_L$:
$$A_i \approx h_{fe}, \qquad R_i \approx h_{ie}, \qquad A_v \approx -\frac{h_{fe} R_L}{h_{ie}}$$
The minus sign is the $180^\circ$ phase reversal.`,
        },
        {
          text: String.raw`Worked example. $h_{fe} = 100$, $h_{ie} = 2$ kΩ, $R_L = 4$ kΩ.
$$A_v = -\frac{100 \times 4000}{2000} = -200$$
A 10 mV input gives a 2 V output, upside down.`,
        },
        {
          text: String.raw`BJT as an amplifier, in words. Bias the transistor in the middle of the active region. A small AC input at the base makes a small change $\Delta I_B$, which gives a change $\Delta I_C = \beta\,\Delta I_B$, and so a change $\beta\,\Delta I_B R_C$ in the voltage across $R_C$. This is much bigger than the input voltage change.`,
        },
        {
          text: String.raw`BJT as a switch. It is driven between cut-off (OFF: $I_C \approx 0$, $V_{CE} \approx V_{CC}$) and saturation (ON: $V_{CE} \approx 0.2$ V). Used to switch relays, LEDs and motors from a microcontroller pin.`,
        },
        {
          text: String.raw`Worked example. A transistor switches a load $R_C = 1$ kΩ from $V_{CC} = 5$ V. $V_{CE(sat)} = 0.2$ V, $\beta = 100$.
$$I_{C(sat)} = \frac{5 - 0.2}{1000} = 4.8 \text{ mA}$$
To make sure it saturates: $I_B \ge \frac{I_{C(sat)}}{\beta} = \frac{4.8 \text{ mA}}{100} = 48\ \mu\text{A}$. In practice give 2–5 times more.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'fets',
      title: 'JFET and MOSFET',
      steps: [
        {
          text: String.raw`A field-effect transistor (FET) is controlled by voltage, not current. Terminals: source (S), drain (D), gate (G). Current flows from drain to source through a channel, and the gate voltage controls how wide the channel is. It is unipolar: only one type of carrier (electrons in n-channel) carries the current.`,
        },
        {
          text: String.raw`JFET (n-channel): an n-type bar with p-type gate regions on both sides. The gate-channel junction is always kept reverse biased ($V_{GS} \le 0$). So the gate takes almost no current, and the input resistance is very high (many MΩ).`,
        },
        {
          text: String.raw`Making $V_{GS}$ more negative widens the depletion regions, which squeeze the channel. At $V_{GS} = V_P$ (pinch-off voltage, negative for n-channel) the channel closes and $I_D = 0$. $I_{DSS}$ is the drain current at $V_{GS} = 0$, the largest it gets.`,
        },
        {
          text: String.raw`Transfer characteristic (Shockley's equation):
$$I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_P}\right)^2$$
Example: $I_{DSS} = 10$ mA, $V_P = -4$ V, $V_{GS} = -2$ V:
$$I_D = 10\left(1 - \frac{-2}{-4}\right)^2 = 10(1 - 0.5)^2 = 10 \times 0.25 = 2.5 \text{ mA}$$`,
          graph: {
            kind: 'plot',
            fns: ['x < k ? 0 : 10*(1 - x/k)^2'],
            xRange: [-6, 0],
            yRange: [0, 11],
            slider: { label: 'Vp (V)', min: -6, max: -1, step: 0.5, value: -4 },
            caption: String.raw`n-channel JFET transfer curve: $I_D$ (mA) against $V_{GS}$ (V) with $I_{DSS} = 10$ mA. Current is zero at $V_{GS} = V_P$ and $I_{DSS}$ at $V_{GS} = 0$.`,
          },
        },
        {
          text: String.raw`Drain characteristics ($I_D$ against $V_{DS}$ for fixed $V_{GS}$):
- Ohmic region: small $V_{DS}$, $I_D$ rises nearly linearly; the JFET acts like a voltage-controlled resistor.
- Saturation (pinch-off) region: $I_D$ is nearly constant, set by $V_{GS}$ (Shockley's equation). Used for amplifiers.
- Breakdown: at too high $V_{DS}$ the current rises sharply.`,
        },
        {
          text: String.raw`Transconductance: how strongly $V_{GS}$ controls $I_D$.
$$g_m = \frac{\Delta I_D}{\Delta V_{GS}} = g_{m0}\left(1 - \frac{V_{GS}}{V_P}\right), \qquad g_{m0} = \frac{2I_{DSS}}{|V_P|}$$
Example: $I_{DSS} = 12$ mA, $V_P = -6$ V gives $g_{m0} = 24/6 = 4$ mS.`,
        },
        {
          text: String.raw`MOSFET: metal-oxide-semiconductor FET. The gate is insulated from the channel by a thin layer of silicon dioxide. So the gate current is practically zero and the input resistance is even higher than a JFET (around $10^{10}$ Ω or more). The thin oxide can be damaged by static charge, so handle MOSFETs carefully.`,
        },
        {
          text: String.raw`Depletion MOSFET (D-MOSFET): a channel is built in. Negative $V_{GS}$ depletes it (less current), positive $V_{GS}$ enhances it (more current). It follows the same Shockley equation as the JFET but can also work with $V_{GS} > 0$.`,
        },
        {
          text: String.raw`Enhancement MOSFET (E-MOSFET): no channel at $V_{GS} = 0$, so it is normally OFF. When $V_{GS}$ passes the threshold voltage $V_T$, a channel forms (is induced) under the gate. In saturation:
$$I_D = k\,(V_{GS} - V_T)^2 \quad (V_{GS} > V_T)$$
Example: $k = 0.5$ mA/V², $V_T = 2$ V, $V_{GS} = 5$ V: $I_D = 0.5 \times 3^2 = 4.5$ mA.`,
          graph: {
            kind: 'plot',
            fns: ['x > k ? 0.5*(x-k)^2 : 0'],
            xRange: [0, 8],
            yRange: [0, 12],
            slider: { label: 'VT (V)', min: 1, max: 4, step: 0.5, value: 2 },
            caption: String.raw`E-MOSFET transfer curve, $k = 0.5$ mA/V²: no current until $V_{GS}$ passes $V_T$, then a square-law rise.`,
          },
        },
        {
          text: String.raw`BJT or FET? FETs have very high input resistance, are voltage controlled, less noisy and take little space on a chip, so almost all digital ICs (microprocessors, memory) are built from MOSFETs (CMOS). BJTs give higher gain for the same size and are faster in some analog uses.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'opamp-basics',
      title: 'Op-amp: ideal model, inverting, non-inverting, follower',
      steps: [
        {
          text: String.raw`An operational amplifier (op-amp) is a high-gain amplifier on an IC, such as the 741. It has two inputs, inverting ($-$, voltage $V_-$) and non-inverting ($+$, voltage $V_+$), one output, and two supply pins (often $\pm 15$ V). It amplifies the difference:
$$V_o = A_{OL}(V_+ - V_-)$$`,
        },
        {
          text: String.raw`Ideal op-amp:
- Open-loop gain $A_{OL} = \infty$
- Input resistance $R_i = \infty$ (no current into the inputs)
- Output resistance $R_o = 0$
- Infinite bandwidth, zero offset, infinite CMRR
A real 741 is close: $A_{OL} \approx 2 \times 10^5$, $R_i \approx 2$ MΩ, $R_o \approx 75\ \Omega$.`,
        },
        {
          text: String.raw`Two golden rules (with negative feedback, a resistor from output back to the $-$ input):
1. No current flows into either input.
2. Virtual short: $V_+ = V_-$. Since $A_{OL}$ is huge and $V_o$ is finite, $V_+ - V_- = V_o/A_{OL} \approx 0$.`,
        },
        {
          text: String.raw`Inverting amplifier, in words: input $V_{in}$ through $R_1$ to the $-$ input; feedback resistor $R_f$ from the output to the $-$ input; $+$ input grounded. Since $V_+ = 0$, the virtual short gives $V_- = 0$. The $-$ input is a virtual ground.`,
        },
        {
          text: String.raw`Current in $R_1$: $\dfrac{V_{in} - 0}{R_1}$. No current enters the op-amp, so the same current goes through $R_f$: $\dfrac{0 - V_o}{R_f}$. Set them equal:
$$\frac{V_{in}}{R_1} = -\frac{V_o}{R_f} \quad\Rightarrow\quad V_o = -\frac{R_f}{R_1}V_{in}$$
Gain $-R_f/R_1$; input resistance $= R_1$.`,
        },
        {
          text: String.raw`Worked example. $R_1 = 10$ kΩ, $R_f = 100$ kΩ, $V_{in} = 0.2$ V.
$$V_o = -\frac{100}{10} \times 0.2 = -10 \times 0.2 = -2 \text{ V}$$
The output cannot go beyond the supply: it saturates near $\pm V_{CC}$ (a little less in a real op-amp).`,
          graph: {
            kind: 'plot',
            fns: ['max(min(-k*x, 12), -12)'],
            xRange: [-3, 3],
            yRange: [-14, 14],
            slider: { label: 'Rf/R1', min: 1, max: 20, step: 1, value: 10 },
            caption: String.raw`Inverting amplifier, output (V) against input (V), saturating at $\pm 12$ V. The slope is $-R_f/R_1$: higher gain means it saturates at a smaller input.`,
          },
        },
        {
          text: String.raw`Non-inverting amplifier, in words: input $V_{in}$ to the $+$ input; $R_f$ from the output to the $-$ input; $R_1$ from the $-$ input to ground. Virtual short: $V_- = V_{in}$. $R_f$ and $R_1$ form a divider from $V_o$:
$$V_- = V_o\frac{R_1}{R_1 + R_f} = V_{in} \quad\Rightarrow\quad V_o = \left(1 + \frac{R_f}{R_1}\right)V_{in}$$
No phase reversal, very high input resistance.`,
        },
        {
          text: String.raw`Example. $R_1 = 10$ kΩ, $R_f = 90$ kΩ: gain $= 1 + 90/10 = 10$. $V_{in} = 0.3$ V gives $V_o = 3$ V.`,
        },
        {
          text: String.raw`Voltage follower: take the non-inverting amplifier with $R_f = 0$ (output wired straight to the $-$ input) and $R_1$ removed ($= \infty$):
$$V_o = \left(1 + \frac{0}{\infty}\right)V_{in} = V_{in}$$
Gain 1. It draws almost no current from the source and can drive a load: a buffer, like the emitter follower but much better.`,
        },
      ],
    },
    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'summing-difference',
      title: 'Summing and difference amplifiers',
      steps: [
        {
          text: String.raw`Summing (adder) amplifier, in words: an inverting amplifier with several inputs. $V_1$ through $R_1$, $V_2$ through $R_2$, $V_3$ through $R_3$, all to the $-$ input; $R_f$ from output to $-$ input; $+$ input grounded.`,
        },
        {
          text: String.raw`The $-$ input is a virtual ground, so each input current is $V_k/R_k$. They all add up and flow through $R_f$ (none enters the op-amp):
$$\frac{V_1}{R_1} + \frac{V_2}{R_2} + \frac{V_3}{R_3} = -\frac{V_o}{R_f}$$
$$V_o = -R_f\left(\frac{V_1}{R_1} + \frac{V_2}{R_2} + \frac{V_3}{R_3}\right)$$`,
        },
        {
          text: String.raw`If all resistors are equal ($R_1 = R_2 = R_3 = R_f$):
$$V_o = -(V_1 + V_2 + V_3)$$
Example: inputs $1$ V, $2$ V and $-0.5$ V, all resistors 10 kΩ:
$$V_o = -(1 + 2 - 0.5) = -2.5 \text{ V}$$`,
        },
        {
          text: String.raw`Different resistors give a weighted sum. Example: $R_f = 20$ kΩ, $R_1 = 10$ kΩ, $R_2 = 20$ kΩ, $V_1 = 0.5$ V, $V_2 = 1$ V.
$$V_o = -20\left(\frac{0.5}{10} + \frac{1}{20}\right) = -20(0.05 + 0.05) = -2 \text{ V}$$
With $R_f = R/n$ for $n$ equal input resistors $R$, the output is minus the average: an averaging amplifier. Summers are used in audio mixers.`,
        },
        {
          text: String.raw`Difference (subtractor) amplifier, in words: $V_1$ through $R_1$ to the $-$ input, $R_f$ from output to $-$ input; $V_2$ through $R_2$ to the $+$ input, with $R_3$ from the $+$ input to ground.`,
        },
        {
          text: String.raw`Use superposition. With only $V_1$ (V2 grounded): inverting, $V_{o1} = -\dfrac{R_f}{R_1}V_1$.
With only $V_2$: the $+$ input gets $V_2\dfrac{R_3}{R_2 + R_3}$, then non-inverting gain $\left(1 + \dfrac{R_f}{R_1}\right)$.`,
        },
        {
          text: String.raw`Choose $R_2 = R_1$ and $R_3 = R_f$. Then the $V_2$ part is $V_2\dfrac{R_f}{R_1 + R_f} \times \dfrac{R_1 + R_f}{R_1} = \dfrac{R_f}{R_1}V_2$. Adding both parts:
$$V_o = \frac{R_f}{R_1}(V_2 - V_1)$$
It amplifies only the difference. A voltage common to both inputs (like hum picked up on both wires) cancels.`,
        },
        {
          text: String.raw`Worked example. $R_1 = R_2 = 10$ kΩ, $R_f = R_3 = 50$ kΩ, $V_1 = 1.0$ V, $V_2 = 1.4$ V.
$$V_o = \frac{50}{10}(1.4 - 1.0) = 5 \times 0.4 = 2 \text{ V}$$
With all four resistors equal, $V_o = V_2 - V_1$: a plain subtractor. Difference amplifiers are used with sensors such as strain-gauge bridges.`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m01',
      prompt: String.raw`In a BJT, the most lightly doped and thinnest region is the`,
      choices: ['emitter', 'base', 'collector', 'depletion region of the CB junction'],
      answer: 1,
      solution: [String.raw`The base is thin and lightly doped so that very few injected carriers recombine there; most reach the collector.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m02',
      prompt: String.raw`For a BJT in the active region,`,
      choices: ['both junctions are forward biased', 'both junctions are reverse biased', 'EB junction forward biased, CB junction reverse biased', 'EB junction reverse biased, CB junction forward biased'],
      answer: 2,
      solution: [String.raw`Active region: EB forward, CB reverse. Both forward is saturation; both reverse is cut-off.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m03',
      prompt: String.raw`The relation between $\alpha$ and $\beta$ is`,
      choices: [String.raw`$\beta = \alpha/(1 - \alpha)$`, String.raw`$\beta = (1 - \alpha)/\alpha$`, String.raw`$\beta = \alpha(1 + \alpha)$`, String.raw`$\beta = 1/\alpha$`],
      answer: 0,
      solution: [String.raw`From $I_E = I_B + I_C$: $\alpha = \beta/(1 + \beta)$, so $\beta = \alpha/(1 - \alpha)$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m04',
      prompt: String.raw`Which configuration gives a $180^\circ$ phase shift between input and output voltage?`,
      choices: ['Common base', 'Common emitter', 'Common collector', 'Emitter follower'],
      answer: 1,
      solution: [String.raw`In CE, a rise in input raises $I_C$, which raises the drop across $R_C$ and lowers $V_{CE}$: output is inverted. CB and CC have no phase reversal.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m05',
      prompt: String.raw`The h-parameter $h_{oe}$ is`,
      choices: ['input impedance with output shorted', 'forward current gain', 'reverse voltage ratio', 'output admittance with input open'],
      answer: 3,
      solution: [String.raw`$h_o = i_2/v_2$ with $i_1 = 0$ (input open): output admittance, in siemens. The e means CE.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m06',
      prompt: String.raw`In an n-channel JFET, the drain current becomes zero when`,
      choices: [String.raw`$V_{GS} = 0$`, String.raw`$V_{GS} = V_P$`, String.raw`$V_{DS} = 0$ only`, String.raw`$V_{GS}$ is made positive`],
      answer: 1,
      solution: [String.raw`From $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$, $I_D = 0$ when $V_{GS} = V_P$: the channel is pinched off.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m07',
      prompt: String.raw`An enhancement MOSFET conducts only when`,
      choices: ['$V_{GS} = 0$', String.raw`$V_{GS}$ exceeds the threshold voltage $V_T$`, 'the gate is forward biased', String.raw`$V_{GS}$ equals the pinch-off voltage`],
      answer: 1,
      solution: [String.raw`An E-MOSFET has no built-in channel. A channel is induced only when $V_{GS} > V_T$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m08',
      prompt: String.raw`An ideal op-amp has`,
      choices: ['zero input resistance and infinite output resistance', 'infinite gain, infinite input resistance and zero output resistance', 'unity gain and zero bandwidth', 'finite gain and zero CMRR'],
      answer: 1,
      solution: [String.raw`Ideal: $A_{OL} = \infty$, $R_i = \infty$, $R_o = 0$, infinite bandwidth and CMRR, zero offset.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m09',
      prompt: String.raw`In an inverting amplifier the inverting input is called a virtual ground because`,
      choices: ['it is wired directly to ground', 'it is at (nearly) zero volts, though no current flows from it to ground', 'it carries the full output current', 'the op-amp is switched off'],
      answer: 1,
      solution: [String.raw`$V_+ = 0$ and the virtual short makes $V_- \approx 0$ too, but there is no actual connection: all the input current goes on through $R_f$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'transistors-opamps-m10',
      prompt: String.raw`The voltage gain of a voltage follower is`,
      choices: ['0', '1', String.raw`$-1$`, String.raw`$1 + R_f/R_1$ with $R_f \gg R_1$`],
      answer: 1,
      solution: [String.raw`Non-inverting gain $1 + R_f/R_1$ with $R_f = 0$: gain $= 1$. Output follows input.`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s01',
      prompt: String.raw`A transistor has $\alpha = 0.98$. Find $\beta$.`,
      answer: '49',
      tol: 0.01,
      solution: [String.raw`$\beta = \alpha/(1 - \alpha) = 0.98/0.02 = 49$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s02',
      prompt: String.raw`A transistor has $\beta = 100$. Find $\alpha$ (to 4 decimal places).`,
      answer: '0.9901',
      tol: 0.01,
      solution: [String.raw`$\alpha = \beta/(1 + \beta) = 100/101 = 0.9901$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s03',
      prompt: String.raw`$I_B = 20\ \mu$A and $\beta = 150$. Find $I_C$ in mA.`,
      answer: '3',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I_C = \beta I_B = 150 \times 20\ \mu\text{A} = 3000\ \mu\text{A} = 3$ mA.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s04',
      prompt: String.raw`$I_E = 5$ mA and $\alpha = 0.99$. Find $I_B$ in µA.`,
      answer: '50',
      unit: 'µA',
      tol: 0.01,
      solution: [String.raw`$I_C = \alpha I_E = 0.99 \times 5 = 4.95$ mA.`, String.raw`$I_B = I_E - I_C = 5 - 4.95 = 0.05$ mA $= 50\ \mu$A.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s05',
      prompt: String.raw`$\beta = 99$ and $I_{CBO} = 0.1\ \mu$A. Find $I_{CEO}$ in µA.`,
      answer: '10',
      unit: 'µA',
      tol: 0.01,
      solution: [String.raw`$I_{CEO} = (1 + \beta)I_{CBO} = 100 \times 0.1 = 10\ \mu$A.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s06',
      prompt: String.raw`A JFET has $I_{DSS} = 10$ mA and $V_P = -4$ V. Find $I_D$ at $V_{GS} = -2$ V.`,
      answer: '2.5',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I_D = 10(1 - (-2)/(-4))^2 = 10(0.5)^2 = 2.5$ mA.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s07',
      prompt: String.raw`An E-MOSFET has $k = 0.5$ mA/V² and $V_T = 2$ V. Find $I_D$ at $V_{GS} = 5$ V.`,
      answer: '4.5',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I_D = k(V_{GS} - V_T)^2 = 0.5 \times (5 - 2)^2 = 0.5 \times 9 = 4.5$ mA.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s08',
      prompt: String.raw`An inverting amplifier has $R_1 = 10$ kΩ and $R_f = 100$ kΩ. Find the output for an input of 0.2 V.`,
      answer: '-2',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_o = -(R_f/R_1)V_{in} = -10 \times 0.2 = -2$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s09',
      prompt: String.raw`A non-inverting amplifier has $R_1 = 10$ kΩ and $R_f = 90$ kΩ. Find its voltage gain.`,
      answer: '10',
      tol: 0.01,
      solution: [String.raw`Gain $= 1 + R_f/R_1 = 1 + 90/10 = 10$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s10',
      prompt: String.raw`A summing amplifier has all resistors equal to 10 kΩ and inputs 1 V, 2 V and $-0.5$ V. Find the output.`,
      answer: '-2.5',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_o = -(V_1 + V_2 + V_3) = -(1 + 2 - 0.5) = -2.5$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s11',
      prompt: String.raw`A difference amplifier has $R_1 = R_2 = 10$ kΩ and $R_f = R_3 = 50$ kΩ, with $V_1 = 1.0$ V (to the inverting side) and $V_2 = 1.4$ V (to the non-inverting side). Find the output.`,
      answer: '2',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_o = (R_f/R_1)(V_2 - V_1) = 5 \times 0.4 = 2$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s12',
      prompt: String.raw`A CE amplifier has $h_{fe} = 100$, $h_{ie} = 2$ kΩ and load $R_L = 4$ kΩ. Using the approximate model, find the voltage gain $A_v$ (with sign).`,
      answer: '-200',
      tol: 0.01,
      solution: [String.raw`$A_v = -h_{fe}R_L/h_{ie} = -100 \times 4000/2000 = -200$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s13',
      prompt: String.raw`A BJT switch drives $R_C = 1$ kΩ from 5 V, with $V_{CE(sat)} = 0.2$ V and $\beta = 100$. Find the minimum base current for saturation, in µA.`,
      answer: '48',
      unit: 'µA',
      tol: 0.01,
      solution: [String.raw`$I_{C(sat)} = (5 - 0.2)/1000 = 4.8$ mA.`, String.raw`$I_{B,min} = 4.8 \text{ mA}/100 = 48\ \mu$A.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s14',
      prompt: String.raw`Which BJT configuration has voltage gain close to 1, high input resistance and low output resistance? (two words)`,
      answer: 'common collector',
      text: true,
      accept: ['CC', 'emitter follower', 'common-collector'],
      solution: [String.raw`Common collector (emitter follower): used as a buffer.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l01',
      prompt: String.raw`A silicon n-p-n transistor in fixed-bias CE: $V_{CC} = 12$ V, $R_B = 300$ kΩ (from $V_{CC}$ to base), $R_C = 2$ kΩ, $\beta = 100$, $V_{BE} = 0.7$ V.`,
      parts: [
        { prompt: String.raw`Base current, in µA.`, answer: '37.67', unit: 'µA', tol: 0.01 },
        { prompt: String.raw`Collector current, in mA.`, answer: '3.767', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`Collector-emitter voltage.`, answer: '4.467', unit: 'V', tol: 0.01 },
        {
          prompt: String.raw`In which region is the transistor working? Give the reason, and say what happens to the operating point if $R_C$ is made much larger.`,
          model: String.raw`$V_{CE} = 4.47$ V, which is well above $V_{CE(sat)} \approx 0.2$ V and below $V_{CC} = 12$ V, with the base-emitter junction forward biased; so the collector-base junction is reverse biased and the transistor is in the active region. If $R_C$ is increased, the load line becomes flatter: $I_C = \beta I_B$ wants to stay the same, so $I_C R_C$ grows and $V_{CE}$ falls. When $V_{CC} - \beta I_B R_C$ would drop below about 0.2 V the transistor saturates and $I_C$ is limited to $(V_{CC} - V_{CE(sat)})/R_C$.`,
          points: ['$V_{CE}$ between about 0.2 V and $V_{CC}$: active region', 'EB forward, CB reverse biased', 'Larger $R_C$ lowers $V_{CE}$', 'Eventually the transistor saturates'],
        },
      ],
      solution: [
        String.raw`(a) $I_B = (12 - 0.7)/300000 = 11.3/300000 = 37.67\ \mu$A.`,
        String.raw`(b) $I_C = 100 \times 37.67\ \mu\text{A} = 3.767$ mA.`,
        String.raw`(c) $V_{CE} = 12 - 3.767 \times 10^{-3} \times 2000 = 12 - 7.533 = 4.467$ V.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l02',
      prompt: String.raw`A transistor has $\alpha = 0.995$ and is used in CE with $I_B = 10\ \mu$A.`,
      parts: [
        { prompt: String.raw`$\beta$.`, answer: '199', tol: 0.01 },
        { prompt: String.raw`Collector current, in mA.`, answer: '1.99', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`Emitter current, in mA.`, answer: '2', unit: 'mA', tol: 0.01 },
        {
          prompt: String.raw`Compare CB, CE and CC configurations (input resistance, output resistance, current gain, voltage gain, phase).`,
          model: String.raw`CB: low input resistance (tens of ohms), very high output resistance, current gain $\alpha$ slightly less than 1, high voltage gain, no phase reversal. CE: medium input resistance (about 1 kΩ), medium to high output resistance, high current gain $\beta$, high voltage gain, $180^\circ$ phase reversal; most widely used. CC (emitter follower): high input resistance, low output resistance, current gain $1 + \beta$, voltage gain about 1, no phase reversal; used as a buffer.`,
          points: ['Input resistance: CB low, CE medium, CC high', 'Output resistance: CB very high, CE medium-high, CC low', 'Current gain: $\\alpha$, $\\beta$, $1 + \\beta$', 'Voltage gain: high, high, about 1', 'Only CE reverses phase'],
        },
      ],
      solution: [
        String.raw`(a) $\beta = 0.995/(1 - 0.995) = 0.995/0.005 = 199$.`,
        String.raw`(b) $I_C = 199 \times 10\ \mu\text{A} = 1990\ \mu\text{A} = 1.99$ mA.`,
        String.raw`(c) $I_E = I_B + I_C = 0.01 + 1.99 = 2.00$ mA.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l03',
      prompt: String.raw`An inverting amplifier uses an ideal op-amp with $R_1 = 10$ kΩ and $R_f = 47$ kΩ.`,
      parts: [
        { prompt: String.raw`Voltage gain (with sign).`, answer: '-4.7', tol: 0.01 },
        { prompt: String.raw`Output voltage for an input of 0.5 V.`, answer: '-2.35', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Input resistance seen by the source, in kΩ.`, answer: '10', unit: 'kΩ', tol: 0.01 },
        {
          prompt: String.raw`Explain the virtual-ground concept and use it to derive $V_o = -(R_f/R_1)V_{in}$.`,
          model: String.raw`With negative feedback and a very large open-loop gain, $V_+ - V_- = V_o/A_{OL} \approx 0$, so $V_- \approx V_+$. In the inverting amplifier $V_+$ is grounded, so $V_- \approx 0$: the inverting input is at ground potential without being connected to ground, which is called a virtual ground. The current through $R_1$ is $V_{in}/R_1$. Since the ideal op-amp draws no input current, the same current flows through $R_f$, giving $(0 - V_o)/R_f$. Equating, $V_{in}/R_1 = -V_o/R_f$, so $V_o = -(R_f/R_1)V_{in}$.`,
          points: ['Huge gain makes $V_+ - V_- \\approx 0$', '$V_+$ grounded so $V_- \\approx 0$: virtual ground', 'No current into the op-amp input', 'Equate currents in $R_1$ and $R_f$ to get the gain'],
        },
      ],
      solution: [
        String.raw`(a) $A_v = -R_f/R_1 = -47/10 = -4.7$.`,
        String.raw`(b) $V_o = -4.7 \times 0.5 = -2.35$ V.`,
        String.raw`(c) The $-$ input is a virtual ground, so the source sees $R_1 = 10$ kΩ.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l04',
      prompt: String.raw`Op-amp summing and difference circuits (ideal op-amps).`,
      parts: [
        { prompt: String.raw`A summing amplifier has $R_f = 20$ kΩ, $R_1 = 10$ kΩ, $R_2 = 20$ kΩ, $V_1 = 0.5$ V, $V_2 = 1$ V. Find $V_o$.`, answer: '-2', unit: 'V', tol: 0.01 },
        { prompt: String.raw`A difference amplifier has $R_1 = R_2 = 10$ kΩ and $R_f = R_3 = 100$ kΩ, with $V_1 = 0.30$ V and $V_2 = 0.35$ V. Find $V_o$.`, answer: '0.5', unit: 'V', tol: 0.01 },
        {
          prompt: String.raw`Draw (describe) a non-inverting amplifier and derive its gain.`,
          model: String.raw`The input $V_{in}$ goes to the non-inverting (+) input. A resistor $R_f$ connects the output to the inverting (−) input, and $R_1$ connects the inverting input to ground. No current enters the op-amp, so $R_f$ and $R_1$ form a voltage divider: $V_- = V_o R_1/(R_1 + R_f)$. By the virtual short, $V_- = V_+ = V_{in}$. So $V_{in} = V_o R_1/(R_1 + R_f)$, giving $V_o/V_{in} = 1 + R_f/R_1$. The gain is positive (no phase reversal) and at least 1; with $R_f = 0$ and $R_1$ open it becomes the voltage follower.`,
          points: ['Input to + terminal; $R_f$ output to −; $R_1$ − to ground', 'Divider gives $V_- = V_o R_1/(R_1 + R_f)$', 'Virtual short $V_- = V_{in}$', 'Gain $= 1 + R_f/R_1$, no phase reversal'],
        },
      ],
      solution: [
        String.raw`(a) $V_o = -20(0.5/10 + 1/20) = -20(0.05 + 0.05) = -2$ V.`,
        String.raw`(b) $V_o = (100/10)(0.35 - 0.30) = 10 \times 0.05 = 0.5$ V.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l05',
      prompt: String.raw`An n-channel JFET has $I_{DSS} = 12$ mA and $V_P = -6$ V.`,
      parts: [
        { prompt: String.raw`Drain current at $V_{GS} = -1.5$ V.`, answer: '6.75', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`Gate-source voltage that gives $I_D = 3$ mA.`, answer: '-3', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Maximum transconductance $g_{m0}$, in mS.`, answer: '4', unit: 'mS', tol: 0.01 },
        {
          prompt: String.raw`Compare a JFET with a MOSFET.`,
          model: String.raw`In a JFET the gate is a reverse-biased p-n junction with the channel; in a MOSFET the gate is insulated from the channel by a thin SiO₂ layer. So a MOSFET has a much higher input resistance (about $10^{10}$ Ω or more, against about $10^8$ Ω or less for a JFET) and practically zero gate current. A JFET works only in depletion mode (an n-channel JFET needs $V_{GS} \le 0$); a MOSFET can be depletion type (works with either sign of $V_{GS}$) or enhancement type (normally off, conducts only for $V_{GS} > V_T$). MOSFETs are easily damaged by static charge on the thin oxide, and are the basis of almost all digital ICs (CMOS).`,
          points: ['JFET gate is a p-n junction; MOSFET gate is insulated by oxide', 'MOSFET has higher input resistance', 'JFET depletion only; MOSFET depletion or enhancement', 'MOSFET sensitive to static; used in ICs'],
        },
      ],
      solution: [
        String.raw`(a) $I_D = 12(1 - (-1.5)/(-6))^2 = 12(1 - 0.25)^2 = 12 \times 0.5625 = 6.75$ mA.`,
        String.raw`(b) $3 = 12(1 - V_{GS}/(-6))^2 \Rightarrow (1 + V_{GS}/6)^2 = 0.25 \Rightarrow 1 + V_{GS}/6 = 0.5 \Rightarrow V_{GS} = -3$ V.`,
        String.raw`(c) $g_{m0} = 2I_{DSS}/|V_P| = 2 \times 12/6 = 4$ mS.`,
        String.raw`(d) See the model answer.`,
      ],
    },
  ],
};

export default chapter;
