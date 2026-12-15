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
          graph: { kind: 'device', preset: 'bjt', values: { IB: 20, beta: 150, Vcc: 12, Rc: 2000 }, caption: String.raw`This lesson's worked example: $I_B = 20\ \mu\text{A}$, $\beta = 150$ gives $I_C = 3\ \text{mA}$ and $I_E = 3.02\ \text{mA}$.` },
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
          text: String.raw`Common emitter (the most used). Input between base and emitter, output between collector and emitter. Input characteristic: $I_B$ against $V_{BE}$ at fixed $V_{CE}$. It is a diode curve: almost no current below about 0.6 V (the cut-in voltage for silicon is about 0.5–0.6 V), then a steep rise; in the active region $V_{BE} \approx 0.7$ V.`,
          graph: {
            kind: 'plot',
            fns: ['2e-10*(e^(x/0.026)-1)'],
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
            slider: { label: 'RC (kΩ)', sym: String.raw`R_C`, min: 2, max: 10, step: 0.5, value: 2.5 },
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
          graph: { kind: 'device', preset: 'bjt', values: { IB: 37.667, beta: 100, Vcc: 12, Rc: 2000 }, caption: String.raw`$I_B = 37.67\ \mu\text{A}$ set by $R_B$: the readout gives $I_C = 3.767\ \text{mA}$ and $V_{CE} = 4.467\ \text{V}$ (next step).` },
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
          graph: { kind: 'device', preset: 'bjt', values: { IB: 48, beta: 100, Vcc: 5, Rc: 1000 }, caption: String.raw`At $I_B = 48\ \mu\text{A}$ it just saturates. Raise $I_B$ further and $I_C$ stays at $4.8\ \text{mA}$.` },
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
            slider: { label: 'Vp (V)', sym: String.raw`V_p`, min: -6, max: -1, step: 0.5, value: -4 },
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
          text: String.raw`Enhancement MOSFET (E-MOSFET): no channel at $V_{GS} = 0$, so it is normally OFF. When $V_{GS}$ passes the threshold voltage $V_T$ (also written $V_{GS(th)}$; not the thermal voltage $V_T$ of a diode), a channel forms (is induced) under the gate. In saturation:
$$I_D = k\,(V_{GS} - V_T)^2 \quad (V_{GS} > V_T)$$
Example: $k = 0.5$ mA/V², $V_T = 2$ V, $V_{GS} = 5$ V: $I_D = 0.5 \times 3^2 = 4.5$ mA.`,
          graph: {
            kind: 'plot',
            fns: ['x > k ? 0.5*(x-k)^2 : 0'],
            xRange: [0, 8],
            yRange: [0, 12],
            slider: { label: 'VT (V)', sym: String.raw`V_T`, min: 1, max: 4, step: 0.5, value: 2 },
            caption: String.raw`E-MOSFET transfer curve, $k = 0.5$ mA/V²: no current until $V_{GS}$ passes $V_T$, then a square-law rise.`,
          },
        },
        {
          text: String.raw`BJT or FET? FETs have very high input resistance, are voltage controlled, less noisy and take little space on a chip, so almost all digital ICs (microprocessors, memory) are built from MOSFETs (CMOS). BJTs give higher transconductance (more gain for the same bias current) and can drive larger currents, so they are still used in many analog and power circuits.`,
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
          graph: { kind: 'device', preset: 'inverting', values: { Vin: 0.2, R1: 10, Rf: 100 }, caption: String.raw`Values of the worked example two steps on: gain $-10$, so $0.2\ \text{V}$ in gives $-2\ \text{V}$ out.` },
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
            slider: { label: 'Rf/R1', sym: String.raw`(R_f/R_1)`, min: 1, max: 20, step: 1, value: 10 },
            caption: String.raw`Inverting amplifier, output (V) against input (V), saturating at $\pm 12$ V. The slope is $-R_f/R_1$: higher gain means it saturates at a smaller input.`,
          },
        },
        {
          text: String.raw`Non-inverting amplifier, in words: input $V_{in}$ to the $+$ input; $R_f$ from the output to the $-$ input; $R_1$ from the $-$ input to ground. Virtual short: $V_- = V_{in}$. $R_f$ and $R_1$ form a divider from $V_o$:
$$V_- = V_o\frac{R_1}{R_1 + R_f} = V_{in} \quad\Rightarrow\quad V_o = \left(1 + \frac{R_f}{R_1}\right)V_{in}$$
No phase reversal, very high input resistance.`,
          graph: { kind: 'device', preset: 'noninverting', values: { Vin: 0.3, R1: 10, Rf: 90 }, caption: String.raw`Gain $1 + 90/10 = 10$: $0.3\ \text{V}$ in gives $3\ \text{V}$ out, with no sign change.` },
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
      type: 'short', level: 'easy',
      id: 'transistors-opamps-s01',
      prompt: String.raw`A transistor has $\alpha = 0.98$. Find $\beta$.`,
      answer: '49',
      tol: 0.01,
      solution: [String.raw`$\beta = \alpha/(1 - \alpha) = 0.98/0.02 = 49$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'transistors-opamps-s02',
      prompt: String.raw`A transistor has $\beta = 100$. Find $\alpha$ (to 4 decimal places).`,
      answer: '0.9901',
      tol: 0.00005,
      solution: [String.raw`$\alpha = \beta/(1 + \beta) = 100/101 = 0.9901$.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'transistors-opamps-s07',
      prompt: String.raw`An E-MOSFET has $k = 0.5$ mA/V² and $V_T = 2$ V. Find $I_D$ at $V_{GS} = 5$ V.`,
      answer: '4.5',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I_D = k(V_{GS} - V_T)^2 = 0.5 \times (5 - 2)^2 = 0.5 \times 9 = 4.5$ mA.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'transistors-opamps-s08',
      prompt: String.raw`An inverting amplifier has $R_1 = 10$ kΩ and $R_f = 100$ kΩ. Find the output for an input of 0.2 V.`,
      answer: '-2',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_o = -(R_f/R_1)V_{in} = -10 \times 0.2 = -2$ V.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'transistors-opamps-s09',
      prompt: String.raw`A non-inverting amplifier has $R_1 = 10$ kΩ and $R_f = 90$ kΩ. Find its voltage gain.`,
      answer: '10',
      tol: 0.01,
      solution: [String.raw`Gain $= 1 + R_f/R_1 = 1 + 90/10 = 10$.`],
    },
    {
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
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
      type: 'long', level: 'medium',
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
      type: 'long', level: 'medium',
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
    // ───────── Added: medium ─────────
    {
      type: 'mcq', level: 'medium',
      id: 'transistors-opamps-m11',
      prompt: String.raw`A non-inverting amplifier has $R_f = 40$ kΩ and $R_1 = 10$ kΩ. For an input of 0.3 V the output is`,
      choices: ['1.5 V', String.raw`$-1.2$ V`, '1.2 V', '0.3 V'],
      answer: 0,
      solution: [String.raw`Gain $= 1 + R_f/R_1 = 1 + 4 = 5$ (not 4, and positive).`, String.raw`$V_o = 5 \times 0.3 = 1.5$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s15',
      prompt: String.raw`A transistor has $\beta = 50$ and $I_B = 40\ \mu$A. Find the emitter current in mA.`,
      answer: '2.04',
      unit: 'mA',
      tol: 0.01,
      solution: [String.raw`$I_C = \beta I_B = 50 \times 40 = 2000\ \mu$A $= 2$ mA.`, String.raw`$I_E = I_B + I_C = 0.04 + 2 = 2.04$ mA $= (1 + \beta)I_B$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s16',
      prompt: String.raw`A summing amplifier has $R_f = 30$ kΩ and input resistors $R_1 = 10$ kΩ, $R_2 = 15$ kΩ, $R_3 = 30$ kΩ. Each input is 1 V. Find the output.`,
      answer: '-6',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$V_o = -\left(\dfrac{R_f}{R_1}V_1 + \dfrac{R_f}{R_2}V_2 + \dfrac{R_f}{R_3}V_3\right)$.`, String.raw`Weights: $30/10 = 3$, $30/15 = 2$, $30/30 = 1$.`, String.raw`$V_o = -(3 + 2 + 1) \times 1 = -6$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'transistors-opamps-s17',
      prompt: String.raw`An E-MOSFET has $k = 0.5$ mA/V² and $V_T = 2$ V. What $V_{GS}$ gives $I_D = 8$ mA?`,
      answer: '6',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$8 = 0.5(V_{GS} - 2)^2 \Rightarrow (V_{GS} - 2)^2 = 16$.`, String.raw`$V_{GS} - 2 = 4$ (take the root above threshold), so $V_{GS} = 6$ V.`],
    },
    // ───────── Added: hard ─────────
    {
      type: 'mcq', level: 'hard',
      id: 'transistors-opamps-m12',
      prompt: String.raw`An emitter follower has $\beta = 99$ and emitter resistor $R_E = 1$ kΩ. Its input resistance (looking into the base, ignoring the small $r_e$) is about`,
      choices: ['1 kΩ', '99 Ω', '10 kΩ', '100 kΩ'],
      answer: 3,
      solution: [String.raw`The base current is $I_E/(1 + \beta)$, but the voltage at the base is about $I_ER_E$.`, String.raw`$R_{in} = \dfrac{V_b}{I_b} \approx (1 + \beta)R_E = 100 \times 1\ \text{k}\Omega = 100$ kΩ.`, String.raw`That high input resistance is why CC is used as a buffer.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'transistors-opamps-m13',
      prompt: String.raw`A JFET has $I_{DSS} = 8$ mA and $V_P = -4$ V. Its transconductance at $V_{GS} = -2$ V is`,
      choices: ['1 mS', '2 mS', '4 mS', '8 mS'],
      answer: 1,
      solution: [String.raw`$g_{m0} = \dfrac{2I_{DSS}}{|V_P|} = \dfrac{2 \times 8}{4} = 4$ mS.`, String.raw`$g_m = g_{m0}\left(1 - \dfrac{V_{GS}}{V_P}\right) = 4\left(1 - \dfrac{-2}{-4}\right) = 4 \times 0.5 = 2$ mS.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'transistors-opamps-s18',
      prompt: String.raw`A difference amplifier has unequal resistors: $R_1 = 10$ kΩ (from $V_1$ to the $-$ input), $R_f = 20$ kΩ (output to $-$ input), $R_2 = 10$ kΩ (from $V_2$ to the $+$ input) and $R_3 = 10$ kΩ ($+$ input to ground). With $V_1 = 1$ V and $V_2 = 2$ V, find the output.`,
      answer: '1',
      unit: 'V',
      tol: 0.01,
      hint: String.raw`Find $V_+$ from the $R_2$-$R_3$ divider, then use superposition: non-inverting gain on $V_+$, inverting gain on $V_1$.`,
      solution: [
        String.raw`$V_+ = V_2\dfrac{R_3}{R_2 + R_3} = 2 \times \dfrac{10}{20} = 1$ V.`,
        String.raw`$V_o = V_+\left(1 + \dfrac{R_f}{R_1}\right) - \dfrac{R_f}{R_1}V_1 = 1 \times 3 - 2 \times 1 = 1$ V.`,
        String.raw`(The simple formula $\tfrac{R_f}{R_1}(V_2 - V_1) = 2$ V would be wrong here, because $R_3/R_2 \ne R_f/R_1$.)`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'transistors-opamps-s19',
      prompt: String.raw`An n-p-n transistor ($\beta = 100$, $V_{BE} = 0.7$ V, $V_{CE(sat)} = 0.2$ V) has $V_{CC} = 10$ V, $R_C = 2$ kΩ and a 5 V input applied through $R_B = 100$ kΩ to the base. Find $V_{CE}$.`,
      answer: '1.4',
      unit: 'V',
      tol: 0.01,
      solution: [
        String.raw`$I_B = (5 - 0.7)/100\,000 = 43\ \mu$A; $\beta I_B = 4.3$ mA.`,
        String.raw`Saturation current would be $I_{C(sat)} = (10 - 0.2)/2000 = 4.9$ mA.`,
        String.raw`Since $4.3 < 4.9$ mA, the transistor is still active: $I_C = 4.3$ mA.`,
        String.raw`$V_{CE} = 10 - 4.3 \times 2 = 1.4$ V (active, but close to saturation; it is not a good switch yet).`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'transistors-opamps-s20',
      prompt: String.raw`An inverting amplifier ($R_1 = 10$ kΩ, $R_f = 100$ kΩ) has 0.5 V input and a $2$ kΩ load from the output to ground. How much current (magnitude, in mA) must the op-amp output handle?`,
      answer: '2.55',
      unit: 'mA',
      tol: 0.01,
      solution: [
        String.raw`$V_o = -10 \times 0.5 = -5$ V.`,
        String.raw`Load current: $5/2000 = 2.5$ mA, flowing from ground into the output terminal.`,
        String.raw`Feedback current: from the virtual ground (0 V) through $R_f$ to $-5$ V: $5/100\,000 = 0.05$ mA, also into the output.`,
        String.raw`The op-amp output sinks $2.5 + 0.05 = 2.55$ mA.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l06',
      prompt: String.raw`Voltage-divider bias. An n-p-n silicon transistor has $V_{CC} = 12$ V, $R_1 = 40$ kΩ (from $V_{CC}$ to base), $R_2 = 10$ kΩ (base to ground), $R_C = 3$ kΩ, $R_E = 1$ kΩ, $\beta = 100$, $V_{BE} = 0.7$ V. Use the approximate method (base current neglected in the divider, $I_C \approx I_E$).`,
      parts: [
        { prompt: String.raw`Base voltage $V_B$.`, answer: '2.4', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Emitter current in mA.`, answer: '1.7', unit: 'mA', tol: 0.01 },
        { prompt: String.raw`$V_{CE}$.`, answer: '5.2', unit: 'V', tol: 0.01 },
        {
          prompt: String.raw`Why is voltage-divider bias more stable than fixed bias?`,
          model: String.raw`In fixed bias $I_B$ is set by $R_B$, so $I_C = \beta I_B$ depends directly on $\beta$, which varies widely between transistors and with temperature; the operating point drifts and can run away thermally. In divider bias $V_B$ is fixed by $R_1$ and $R_2$ (almost independent of the transistor), so $I_E = (V_B - V_{BE})/R_E$ is nearly independent of $\beta$. The emitter resistor also gives negative feedback: if $I_C$ rises (for example with temperature), $V_E = I_ER_E$ rises, $V_{BE} = V_B - V_E$ falls, and $I_B$ and $I_C$ are pulled back down.`,
          points: ['Fixed bias: $I_C = \\beta I_B$ depends on $\\beta$', 'Divider fixes $V_B$ independently of the transistor', '$I_E = (V_B - V_{BE})/R_E$ nearly independent of $\\beta$', 'Emitter resistor gives negative feedback against rising $I_C$'],
        },
      ],
      solution: [
        String.raw`(a) $V_B = 12 \times \dfrac{10}{40 + 10} = 2.4$ V.`,
        String.raw`(b) $V_E = 2.4 - 0.7 = 1.7$ V; $I_E = 1.7/1000 = 1.7$ mA $\approx I_C$.`,
        String.raw`(c) $V_{CE} = 12 - I_C(R_C + R_E) = 12 - 1.7 \times 4 = 5.2$ V: active region, near the middle of the load line.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'transistors-opamps-l07',
      prompt: String.raw`Two inverting stages in cascade (ideal op-amps). Stage 1: $R_1 = 10$ kΩ, $R_f = 100$ kΩ. Stage 2: $R_1 = 10$ kΩ, $R_f = 20$ kΩ. The output of stage 1 feeds stage 2. Input is 0.1 V.`,
      parts: [
        { prompt: String.raw`Output of stage 1.`, answer: '-1', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Output of stage 2.`, answer: '2', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Overall voltage gain (with sign).`, answer: '20', tol: 0.01 },
        { prompt: String.raw`The op-amps saturate at $\pm 10$ V. Find the final output when the input is 0.8 V.`, answer: '10', unit: 'V', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) Stage 1 gain $= -100/10 = -10$: $V_{o1} = -10 \times 0.1 = -1$ V.`,
        String.raw`(b) Stage 2 gain $= -20/10 = -2$: $V_{o2} = -2 \times (-1) = 2$ V.`,
        String.raw`(c) Overall gain $= (-10)(-2) = +20$: two inversions cancel.`,
        String.raw`(d) Stage 1: $-10 \times 0.8 = -8$ V (inside $\pm 10$ V). Stage 2 would give $+16$ V, but it saturates at $+10$ V.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`BJT currents`, back: String.raw`$I_E = I_B + I_C$, $I_C = \beta I_B = \alpha I_E$.` },
    { front: String.raw`α and β`, back: String.raw`$\alpha = \dfrac{\beta}{1 + \beta}$ (just below 1), $\beta = \dfrac{\alpha}{1 - \alpha}$ (typically 50–300).` },
    { front: String.raw`Leakage currents`, back: String.raw`$I_{CEO} = (1 + \beta)I_{CBO}$; both roughly double every 10 °C.` },
    { front: String.raw`BJT regions`, back: String.raw`Active: EB forward, CB reverse (amplifier). Saturation: both forward (switch ON). Cut-off: both reverse (switch OFF).` },
    { front: String.raw`CB, CE, CC`, back: String.raw`Current gain $\alpha$, $\beta$, $1 + \beta$. Only CE inverts ($180^\circ$). CC (emitter follower): gain $\approx 1$, high $R_{in}$, low $R_{out}$.` },
    { front: String.raw`Fixed bias and load line`, back: String.raw`$I_B = \dfrac{V_{CC} - V_{BE}}{R_B}$, $V_{CE} = V_{CC} - I_CR_C$. Load line ends: $(V_{CC}, 0)$ and $(0, V_{CC}/R_C)$.` },
    { front: String.raw`h-parameters`, back: String.raw`$v_1 = h_ii_1 + h_rv_2$, $i_2 = h_fi_1 + h_ov_2$. CE amplifier: $A_v \approx -h_{fe}R_L/h_{ie}$.` },
    { front: String.raw`BJT as a switch`, back: String.raw`ON needs $I_B \ge I_{C(sat)}/\beta$ with $I_{C(sat)} = (V_{CC} - V_{CE(sat)})/R_C$; give 2–5 times more in practice.` },
    { front: String.raw`JFET (Shockley)`, back: String.raw`$I_D = I_{DSS}\left(1 - \dfrac{V_{GS}}{V_P}\right)^2$; $g_{m0} = 2I_{DSS}/|V_P|$. Depletion mode only; gate junction reverse biased.` },
    { front: String.raw`E-MOSFET`, back: String.raw`Normally off; conducts for $V_{GS} > V_T$: $I_D = k(V_{GS} - V_T)^2$. Insulated (oxide) gate, very high input resistance.` },
    { front: String.raw`Ideal op-amp`, back: String.raw`$A_{OL} = \infty$, $R_i = \infty$, $R_o = 0$, infinite bandwidth and CMRR. With negative feedback: $V_+ = V_-$, no input current.` },
    { front: String.raw`Inverting and non-inverting`, back: String.raw`Inverting: $A_v = -R_f/R_1$, $R_{in} = R_1$. Non-inverting: $A_v = 1 + R_f/R_1$. Follower: $A_v = 1$.` },
    { front: String.raw`Summing amplifier`, back: String.raw`$V_o = -R_f\left(\dfrac{V_1}{R_1} + \dfrac{V_2}{R_2} + \dots\right)$; equal resistors give $-(V_1 + V_2 + \dots)$.` },
    { front: String.raw`Difference amplifier`, back: String.raw`With $R_2 = R_1$ and $R_3 = R_f$: $V_o = \dfrac{R_f}{R_1}(V_2 - V_1)$. Output saturates near the supply rails.` },
  ],
  examSet: [
    {
      id: 'transistors-opamps-ex1', marks: 5,
      prompt: String.raw`Explain the working of an n-p-n transistor in the active region. Derive the relation between $\alpha$ and $\beta$.`,
      model: String.raw`In the active region the emitter-base junction is forward biased and the collector-base junction is reverse biased. The heavily doped emitter injects a large number of electrons into the base. The base is thin and lightly doped, so only a few electrons (about 1–2%) recombine with holes there; this small recombination current is the base current $I_B$. The remaining electrons diffuse across the base and are swept into the collector by the strong field of the reverse-biased CB junction, forming the collector current $I_C$. So $I_E = I_B + I_C$, with $I_C$ almost equal to $I_E$.

Define $\alpha = I_C/I_E$ and $\beta = I_C/I_B$.
$I_E = I_B + I_C$; divide by $I_C$: $\dfrac{1}{\alpha} = \dfrac{1}{\beta} + 1 = \dfrac{1 + \beta}{\beta}$.
So $\alpha = \dfrac{\beta}{1 + \beta}$ and $\beta = \dfrac{\alpha}{1 - \alpha}$. Example: $\alpha = 0.99$ gives $\beta = 99$.`,
      points: [String.raw`EB forward, CB reverse biased`, String.raw`Emitter injects electrons; thin lightly doped base, little recombination`, String.raw`Most electrons swept into collector`, String.raw`$I_E = I_B + I_C$`, String.raw`$\alpha = \beta/(1 + \beta)$ and $\beta = \alpha/(1 - \alpha)$ derived`],
    },
    {
      id: 'transistors-opamps-ex2', marks: 5,
      prompt: String.raw`Sketch and explain the input and output characteristics of a transistor in the CE configuration, marking the active, saturation and cut-off regions.`,
      model: String.raw`Input characteristics: $I_B$ against $V_{BE}$ for fixed $V_{CE}$. They look like a forward-biased diode curve: almost no base current below about 0.5–0.6 V, then a steep rise near 0.7 V (Si). Increasing $V_{CE}$ shifts the curve slightly to the right (base-width modulation, Early effect).

Output characteristics: $I_C$ against $V_{CE}$ for fixed values of $I_B$. For each $I_B$, $I_C$ rises steeply for $V_{CE}$ below about 0.2–0.3 V and then becomes nearly flat at $I_C \approx \beta I_B$, rising slightly with $V_{CE}$.
- Saturation region: the steep part near the $I_C$ axis ($V_{CE} < 0.2$–$0.3$ V), both junctions forward biased.
- Active region: the flat part, EB forward and CB reverse; $I_C \approx \beta I_B$; used for amplification.
- Cut-off region: below the $I_B = 0$ curve, only leakage $I_{CEO}$ flows; both junctions reverse biased.`,
      points: [String.raw`Input: $I_B$ vs $V_{BE}$, diode-like with cut-in about 0.7 V`, String.raw`Output: $I_C$ vs $V_{CE}$ for several $I_B$`, String.raw`Active region: flat, $I_C \approx \beta I_B$`, String.raw`Saturation region: $V_{CE}$ below about 0.2 V`, String.raw`Cut-off: below $I_B = 0$, only $I_{CEO}$`],
    },
    {
      id: 'transistors-opamps-ex3', marks: 5,
      prompt: String.raw`Design an op-amp summing amplifier that gives $V_o = -(2V_1 + 3V_2 + V_3)$ using a feedback resistor of 60 kΩ. Find the output when $V_1 = 0.5$ V, $V_2 = 0.2$ V and $V_3 = -1$ V.`,
      model: String.raw`For an inverting summer, $V_o = -\left(\dfrac{R_f}{R_1}V_1 + \dfrac{R_f}{R_2}V_2 + \dfrac{R_f}{R_3}V_3\right)$. This follows from the virtual ground: the input currents $V_k/R_k$ add at the $-$ input and all flow through $R_f$.

With $R_f = 60$ kΩ: $\dfrac{60}{R_1} = 2 \Rightarrow R_1 = 30$ kΩ; $\dfrac{60}{R_2} = 3 \Rightarrow R_2 = 20$ kΩ; $\dfrac{60}{R_3} = 1 \Rightarrow R_3 = 60$ kΩ. The $+$ input is grounded.

$V_o = -(2 \times 0.5 + 3 \times 0.2 + 1 \times (-1)) = -(1 + 0.6 - 1) = -0.6$ V.`,
      points: [String.raw`Summing formula with virtual ground`, String.raw`$R_1 = 30$ kΩ`, String.raw`$R_2 = 20$ kΩ`, String.raw`$R_3 = 60$ kΩ`, String.raw`$V_o = -0.6$ V`],
    },
    {
      id: 'transistors-opamps-ex4', marks: 15,
      prompt: String.raw`(a) Define the four h-parameters of a transistor, write the two-port equations, and give their units. [6]
(b) A silicon transistor in fixed-bias CE has $V_{CC} = 15$ V, $R_B = 470$ kΩ, $R_C = 3.3$ kΩ, $\beta = 120$ and $V_{BE} = 0.7$ V. Find $I_B$, $I_C$ and $V_{CE}$, and state the region of operation. Taking $h_{fe} = 120$ and $h_{ie} = 1.2$ kΩ, find the approximate voltage gain with $R_C$ as the load. [9]`,
      model: String.raw`(a) Treating the transistor as a two-port with input $(v_1, i_1)$ and output $(v_2, i_2)$:
$v_1 = h_ii_1 + h_rv_2$, $i_2 = h_fi_1 + h_ov_2$.
$h_i = \dfrac{v_1}{i_1}\Big|_{v_2 = 0}$: input impedance with output shorted (Ω).
$h_r = \dfrac{v_1}{v_2}\Big|_{i_1 = 0}$: reverse voltage ratio with input open (no unit).
$h_f = \dfrac{i_2}{i_1}\Big|_{v_2 = 0}$: forward current gain with output shorted (no unit).
$h_o = \dfrac{i_2}{v_2}\Big|_{i_1 = 0}$: output admittance with input open (S).
A second subscript e, b or c names the configuration (e.g. $h_{fe}$).

(b) $I_B = \dfrac{15 - 0.7}{470\,000} = 30.43\ \mu$A.
$I_C = 120 \times 30.43\ \mu\text{A} = 3.651$ mA.
$V_{CE} = 15 - 3.651 \times 3.3 = 15 - 12.05 = 2.95$ V.
$V_{CE}$ is well above $V_{CE(sat)} \approx 0.2$ V, so the transistor is in the active region (though somewhat close to saturation).
$A_v \approx -\dfrac{h_{fe}R_L}{h_{ie}} = -\dfrac{120 \times 3.3}{1.2} = -330$ (phase reversed).`,
      points: [String.raw`Two-port equations $v_1 = h_ii_1 + h_rv_2$, $i_2 = h_fi_1 + h_ov_2$`, String.raw`Each parameter defined with the right condition (shorted / open)`, String.raw`Units: Ω, none, none, S`, String.raw`$I_B = 30.43\ \mu$A`, String.raw`$I_C = 3.651$ mA`, String.raw`$V_{CE} = 2.95$ V, active region`, String.raw`$A_v = -330$`],
    },
    {
      id: 'transistors-opamps-ex5', marks: 15,
      prompt: String.raw`(a) Describe the construction and working of an n-channel JFET. Sketch its drain characteristics and state Shockley's equation. [7]
(b) Derive the output of an op-amp difference amplifier using superposition. For $R_1 = R_2 = 10$ kΩ, $R_f = R_3 = 40$ kΩ, $V_1 = 2.1$ V (inverting side) and $V_2 = 2.5$ V (non-inverting side), find the output. [8]`,
      model: String.raw`(a) Construction: a bar of n-type silicon (the channel) with ohmic contacts at the ends, called source and drain. Heavily doped p-type regions on either side, joined together, form the gate, so there is a p-n junction between gate and channel.
Working: the gate-channel junction is always reverse biased ($V_{GS} \le 0$). The depletion regions grow into the channel as $V_{GS}$ is made more negative, narrowing the channel and raising its resistance, so $I_D$ falls; at $V_{GS} = V_P$ the channel is pinched off and $I_D = 0$. It is a voltage-controlled device with very high input resistance (gate current is only leakage).
Drain characteristics: $I_D$ against $V_{DS}$ for several $V_{GS}$; ohmic region at small $V_{DS}$, then a nearly flat saturation (pinch-off) region, the top curve at $V_{GS} = 0$ giving $I_{DSS}$, lower curves for negative $V_{GS}$, then breakdown at high $V_{DS}$.
Shockley: $I_D = I_{DSS}\left(1 - \dfrac{V_{GS}}{V_P}\right)^2$.

(b) $V_1$ through $R_1$ to the $-$ input, $R_f$ from output to $-$ input; $V_2$ through $R_2$ to the $+$ input, $R_3$ from $+$ input to ground.
$V_1$ alone ($V_2 = 0$, so $V_+ = 0$): inverting amplifier, $V_o' = -\dfrac{R_f}{R_1}V_1$.
$V_2$ alone: $V_+ = V_2\dfrac{R_3}{R_2 + R_3}$, amplified non-inverting: $V_o'' = \left(1 + \dfrac{R_f}{R_1}\right)\dfrac{R_3}{R_2 + R_3}V_2$.
With $R_2 = R_1$, $R_3 = R_f$: $V_o'' = \dfrac{R_1 + R_f}{R_1}\cdot\dfrac{R_f}{R_1 + R_f}V_2 = \dfrac{R_f}{R_1}V_2$.
Total: $V_o = \dfrac{R_f}{R_1}(V_2 - V_1)$.
Numbers: $V_o = \dfrac{40}{10}(2.5 - 2.1) = 4 \times 0.4 = 1.6$ V.`,
      points: [String.raw`n-channel with source, drain and p-type gate regions`, String.raw`Reverse-biased gate widens depletion and narrows the channel`, String.raw`Pinch-off at $V_{GS} = V_P$; drain characteristics with ohmic and saturation regions`, String.raw`Shockley's equation`, String.raw`Superposition: inverting part $-(R_f/R_1)V_1$`, String.raw`Non-inverting part with divider gives $(R_f/R_1)V_2$`, String.raw`$V_o = (R_f/R_1)(V_2 - V_1) = 1.6$ V`],
    },
  ],
};

export default chapter;
