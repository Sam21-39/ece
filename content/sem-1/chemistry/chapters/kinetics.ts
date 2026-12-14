import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'kinetics',
  title: 'Chemical Kinetics',
  blurb: 'Rate, order and rate law, integrated rate laws and half-life, the Arrhenius equation and catalysis.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'rate-order',
      title: 'Rate, order and rate law',
      steps: [
        {
          text: String.raw`Kinetics asks how fast a reaction goes. Thermodynamics tells us whether it can happen; kinetics tells us how long it takes. Diamond turning into graphite is allowed, but it is so slow we never see it.`,
        },
        {
          text: String.raw`Rate of reaction = change in concentration per unit time. For $\ce{R -> P}$, the reactant falls and the product rises:
$$\text{rate} = -\frac{\Delta[\ce{R}]}{\Delta t} = +\frac{\Delta[\ce{P}]}{\Delta t}$$
The minus sign makes the rate positive, because $\Delta[\ce{R}]$ is negative. Square brackets mean concentration in $\text{mol L}^{-1}$, so the unit of rate is $\text{mol L}^{-1}\,\text{s}^{-1}$.`,
        },
        {
          text: String.raw`When the coefficients are not 1, divide each change by its coefficient so that every species gives the same rate. For $a\ce{A} + b\ce{B} -> c\ce{C} + d\ce{D}$:
$$\text{rate} = -\frac{1}{a}\frac{d[\ce{A}]}{dt} = -\frac{1}{b}\frac{d[\ce{B}]}{dt} = \frac{1}{c}\frac{d[\ce{C}]}{dt} = \frac{1}{d}\frac{d[\ce{D}]}{dt}$$`,
        },
        {
          text: String.raw`Example: $\ce{2N2O5 -> 4NO2 + O2}$. Suppose $\ce{N2O5}$ disappears at $0.02\ \text{mol L}^{-1}\text{s}^{-1}$.
$$\text{rate} = \frac{1}{2}(0.02) = 0.01\ \text{mol L}^{-1}\text{s}^{-1}$$
$$\frac{d[\ce{NO2}]}{dt} = 4 \times 0.01 = 0.04\ \text{mol L}^{-1}\text{s}^{-1}, \qquad \frac{d[\ce{O2}]}{dt} = 1 \times 0.01 = 0.01\ \text{mol L}^{-1}\text{s}^{-1}$$`,
        },
        {
          text: String.raw`The rate keeps changing as reactant is used up. The instantaneous rate at a time $t$ is the slope of the tangent to the concentration–time curve at that $t$ (with a minus sign for a reactant). Move the slider: the tangent gets flatter, so the reaction slows down.`,
          graph: {
            kind: 'plot',
            fns: ['exp(-0.3*x)'],
            xRange: [0, 12],
            yRange: [0, 1.1],
            slider: { label: 't', min: 0, max: 10, step: 0.5, value: 2 },
            tangentAt: 'k',
            caption: String.raw`$[\ce{R}]$ against time. Slope of the tangent $= d[\ce{R}]/dt$.`,
          },
        },
        {
          text: String.raw`What changes the rate?
- Concentration (or pressure for gases): more molecules, more collisions.
- Temperature: faster molecules, more of them with enough energy.
- Catalyst: gives an easier path.
- Surface area of a solid: powdered solid reacts faster than a lump.
- Nature of reactants: ionic reactions in water are usually very fast.`,
        },
        {
          text: String.raw`The rate law links rate to concentrations. For $\ce{A + B -> products}$:
$$\text{rate} = k[\ce{A}]^m[\ce{B}]^n$$
$k$ is the rate constant (it depends on temperature, not on concentration). The powers $m$ and $n$ are found by experiment. They are NOT taken from the balanced equation.`,
        },
        {
          text: String.raw`Order of reaction = sum of the powers in the rate law:
$$\text{order} = m + n$$
$m$ is the order with respect to $\ce{A}$, $n$ with respect to $\ce{B}$. Order can be $0$, a whole number or even a fraction. Example: $\ce{CHCl3 + Cl2 -> CCl4 + HCl}$ has rate $= k[\ce{CHCl3}][\ce{Cl2}]^{1/2}$, so its order is $1 + \tfrac{1}{2} = \tfrac{3}{2}$.`,
        },
        {
          text: String.raw`Units of $k$. Rate always has unit $\text{mol L}^{-1}\text{s}^{-1}$, so $k$ must make up the difference. For order $n$:
$$k = \frac{\text{rate}}{[\ce{A}]^n} \;\Rightarrow\; \text{unit of } k = (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$$
- Zero order: $\text{mol L}^{-1}\text{s}^{-1}$
- First order: $\text{s}^{-1}$
- Second order: $\text{L mol}^{-1}\text{s}^{-1}$`,
        },
        {
          text: String.raw`Molecularity is different from order. Molecularity = number of molecules (or ions, atoms) that collide in one elementary step. It is always a whole number: 1 (unimolecular), 2 (bimolecular) or 3 (rare). It is a theoretical idea for a single step. Order is found by experiment for the overall reaction and can be zero or fractional.`,
        },
        {
          text: String.raw`Pseudo-first-order reactions. In acid hydrolysis of an ester, water is the solvent and is present in huge excess:
$$\ce{CH3COOC2H5 + H2O ->[H+] CH3COOH + C2H5OH}$$
$[\ce{H2O}]$ hardly changes, so it gets absorbed into the constant: rate $= k'[\ce{CH3COOC2H5}]$. Molecularity is 2, but it behaves as first order.`,
        },
        {
          text: String.raw`Finding order: method of initial rates. Change one concentration at a time and watch the initial rate.
$$\begin{array}{c|c|c|c} \text{Run} & [\ce{A}]\ (\text{M}) & [\ce{B}]\ (\text{M}) & \text{rate}\ (\text{M s}^{-1}) \\ \hline 1 & 0.10 & 0.10 & 1.0\times10^{-3} \\ 2 & 0.20 & 0.10 & 2.0\times10^{-3} \\ 3 & 0.10 & 0.20 & 1.0\times10^{-3} \end{array}$$`,
        },
        {
          text: String.raw`Runs 1 and 2: $[\ce{A}]$ doubles, rate doubles. $2^m = 2$, so $m = 1$.
Runs 1 and 3: $[\ce{B}]$ doubles, rate does not change. $2^n = 1$, so $n = 0$.
Rate law: rate $= k[\ce{A}]$. From run 1:
$$k = \frac{1.0\times10^{-3}}{0.10} = 1.0\times10^{-2}\ \text{s}^{-1}$$`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'integrated',
      title: 'Integrated rate laws and half-life',
      steps: [
        {
          text: String.raw`The rate law gives a rate. To get concentration at any time we integrate it. We do this for zero, first and second order reactions of one reactant $\ce{A}$.`,
        },
        {
          text: String.raw`Zero order: rate does not depend on $[\ce{A}]$.
$$-\frac{d[\ce{A}]}{dt} = k \;\Rightarrow\; d[\ce{A}] = -k\,dt$$
Integrate from $[\ce{A}]_0$ at $t = 0$ to $[\ce{A}]$ at $t$:
$$[\ce{A}] - [\ce{A}]_0 = -kt \;\Rightarrow\; [\ce{A}] = [\ce{A}]_0 - kt$$
A straight line falling with slope $-k$.`,
          graph: {
            kind: 'plot',
            fns: ['max(1 - k*x, 0)'],
            xRange: [0, 10],
            yRange: [0, 1.1],
            slider: { label: 'k', min: 0.05, max: 0.5, step: 0.05, value: 0.15 },
            caption: String.raw`Zero order: $[\ce{A}]/[\ce{A}]_0$ falls in a straight line.`,
          },
        },
        {
          text: String.raw`Zero-order half-life: put $[\ce{A}] = [\ce{A}]_0/2$.
$$\frac{[\ce{A}]_0}{2} = [\ce{A}]_0 - k\,t_{1/2} \;\Rightarrow\; t_{1/2} = \frac{[\ce{A}]_0}{2k}$$
It is proportional to the starting concentration. Example: decomposition of $\ce{NH3}$ on a hot platinum surface at high pressure is zero order (the surface is fully covered, so extra gas does not help).`,
        },
        {
          text: String.raw`First order: rate $= k[\ce{A}]$.
$$-\frac{d[\ce{A}]}{dt} = k[\ce{A}] \;\Rightarrow\; \frac{d[\ce{A}]}{[\ce{A}]} = -k\,dt$$
Integrate both sides:
$$\ln[\ce{A}] - \ln[\ce{A}]_0 = -kt \;\Rightarrow\; \ln\frac{[\ce{A}]_0}{[\ce{A}]} = kt$$`,
        },
        {
          text: String.raw`Take the exponential of both sides to get the decay curve:
$$[\ce{A}] = [\ce{A}]_0\,e^{-kt}$$
In base-10 logs (common in exam papers), using $\ln x = 2.303\log x$:
$$k = \frac{2.303}{t}\log\frac{[\ce{A}]_0}{[\ce{A}]}$$`,
          graph: {
            kind: 'plot',
            fns: ['exp(-k*x)'],
            xRange: [0, 10],
            yRange: [0, 1.1],
            slider: { label: 'k', min: 0.1, max: 2, step: 0.1, value: 0.5 },
            caption: String.raw`First order: $[\ce{A}]/[\ce{A}]_0 = e^{-kt}$, never quite reaches zero.`,
          },
        },
        {
          text: String.raw`Test for first order: plot $\ln[\ce{A}]$ against $t$. From $\ln[\ce{A}] = \ln[\ce{A}]_0 - kt$ it is a straight line with slope $-k$.`,
          graph: {
            kind: 'plot',
            fns: ['-k*x'],
            xRange: [0, 10],
            yRange: [-6, 0.5],
            slider: { label: 'k', min: 0.1, max: 1, step: 0.05, value: 0.4 },
            caption: String.raw`$\ln([\ce{A}]/[\ce{A}]_0)$ against $t$: slope $= -k$.`,
          },
        },
        {
          text: String.raw`First-order half-life: put $[\ce{A}] = [\ce{A}]_0/2$ in $\ln([\ce{A}]_0/[\ce{A}]) = kt$:
$$\ln 2 = k\,t_{1/2} \;\Rightarrow\; t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}$$
No concentration in it: every half-life is the same length. Example: $k = 0.0231\ \text{min}^{-1}$ gives $t_{1/2} = 0.693/0.0231 = 30$ min.`,
        },
        {
          text: String.raw`After $n$ half-lives the fraction left is $(1/2)^n$.
- 1 half-life: $1/2$ left (50% done)
- 2 half-lives: $1/4$ left (75% done)
- 3 half-lives: $1/8$ left (87.5% done)
So 75% completion takes exactly $2\,t_{1/2}$. Radioactive decay is first order too: $\ce{^{14}C}$ has $t_{1/2} = 5730$ years.`,
        },
        {
          text: String.raw`Worked example. First order, $k = 0.1\ \text{min}^{-1}$, $[\ce{A}]_0 = 0.5$ M.
After 10 min: $kt = 0.1 \times 10 = 1$, so
$$[\ce{A}] = 0.5\,e^{-1} = 0.5 \times 0.3679 = 0.184\ \text{M}$$`,
        },
        {
          text: String.raw`Same reaction: time for 90% completion. Then $[\ce{A}] = 0.1[\ce{A}]_0$, so $[\ce{A}]_0/[\ce{A}] = 10$.
$$t = \frac{2.303}{k}\log 10 = \frac{2.303}{0.1}\times 1 = 23.03\ \text{min}$$
Notice $[\ce{A}]_0$ was not needed.`,
        },
        {
          text: String.raw`Second order (one reactant): rate $= k[\ce{A}]^2$.
$$-\frac{d[\ce{A}]}{[\ce{A}]^2} = k\,dt \;\Rightarrow\; \frac{1}{[\ce{A}]} - \frac{1}{[\ce{A}]_0} = kt$$
Plot $1/[\ce{A}]$ against $t$: straight line, slope $k$. Half-life: $\frac{2}{[\ce{A}]_0} - \frac{1}{[\ce{A}]_0} = k\,t_{1/2}$, so
$$t_{1/2} = \frac{1}{k[\ce{A}]_0}$$`,
          graph: {
            kind: 'plot',
            fns: ['exp(-k*x)', '1/(1 + k*x)', 'max(1 - k*x/2, 0)'],
            xRange: [0, 10],
            yRange: [0, 1.1],
            slider: { label: 'k', min: 0.1, max: 1.5, step: 0.1, value: 0.5 },
            caption: String.raw`Same starting slope: first order, second order (falls slower later) and zero order (straight line).`,
          },
        },
        {
          text: String.raw`Summary ($[\ce{A}]_0$ = starting concentration):
$$\begin{array}{c|c|c|c} \text{Order} & \text{Integrated law} & \text{Straight-line plot} & t_{1/2} \\ \hline 0 & [\ce{A}] = [\ce{A}]_0 - kt & [\ce{A}]\ \text{vs}\ t & [\ce{A}]_0/2k \\ 1 & \ln\frac{[\ce{A}]_0}{[\ce{A}]} = kt & \ln[\ce{A}]\ \text{vs}\ t & 0.693/k \\ 2 & \frac{1}{[\ce{A}]} - \frac{1}{[\ce{A}]_0} = kt & 1/[\ce{A}]\ \text{vs}\ t & 1/k[\ce{A}]_0 \end{array}$$
In general $t_{1/2} \propto [\ce{A}]_0^{\,1-n}$ for order $n$.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'arrhenius',
      title: 'Temperature and the Arrhenius equation',
      steps: [
        {
          text: String.raw`Rule of thumb: near room temperature, many reactions go about 2 to 3 times faster for every $10$ K rise. The ratio $k_{T+10}/k_T$ is called the temperature coefficient.`,
        },
        {
          text: String.raw`Why? Collision theory: molecules react only when they collide
- with enough energy (at least the activation energy $E_a$), and
- in the right orientation.
Most collisions are too gentle and the molecules just bounce apart.`,
        },
        {
          text: String.raw`Molecules in a gas have a spread of energies. Only the shaded tail has energy above $E_a$. Raise the temperature (slider): the curve flattens and spreads right, and the shaded tail grows a lot. That is why rate rises so sharply with temperature.`,
          graph: {
            kind: 'plot',
            fns: ['4/sqrt(pi) * x^2 / k^1.5 * exp(-x^2/k)'],
            xRange: [0, 6],
            yRange: [0, 0.9],
            slider: { label: 'T', min: 1, max: 4, step: 0.25, value: 1.5 },
            shade: { a: 3, b: 6 },
            caption: String.raw`Energy distribution (schematic). Shaded: molecules above $E_a$ (at $x = 3$).`,
          },
        },
        {
          text: String.raw`Arrhenius equation:
$$k = A\,e^{-E_a/RT}$$
- $A$: pre-exponential (frequency) factor, same unit as $k$; it counts collisions with the right orientation.
- $E_a$: activation energy in $\text{J mol}^{-1}$.
- $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$, $T$ in kelvin.
- $e^{-E_a/RT}$: fraction of molecules with energy at least $E_a$.`,
        },
        {
          text: String.raw`Feel the numbers. $E_a = 50\ \text{kJ mol}^{-1}$. Compare $298$ K and $308$ K:
$$\frac{k_{308}}{k_{298}} = e^{\frac{E_a}{R}\left(\frac{1}{298} - \frac{1}{308}\right)} = e^{\frac{50000}{8.314}\times 1.0895\times10^{-4}} = e^{0.655} = 1.93$$
A 10 K rise almost doubles the rate, matching the rule of thumb.`,
        },
        {
          text: String.raw`Take $\ln$ of $k = A e^{-E_a/RT}$:
$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T}$$
This is $y = c + mx$ with $y = \ln k$ and $x = 1/T$. So a plot of $\ln k$ against $1/T$ is a straight line with slope $-E_a/R$ and intercept $\ln A$. Bigger $E_a$ = steeper line = rate more sensitive to temperature.`,
          graph: {
            kind: 'plot',
            fns: ['25 - k*x'],
            xRange: [2.8, 3.6],
            yRange: [-5, 20],
            slider: { label: 'Ea/1000R', min: 2, max: 8, step: 0.5, value: 6 },
            caption: String.raw`$\ln k$ against $1000/T$: slope $= -E_a/(1000R)$.`,
          },
        },
        {
          text: String.raw`Two-temperature form. Write the line at $T_1$ and at $T_2$ and subtract:
$$\ln k_2 - \ln k_1 = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$
$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) \quad\text{or}\quad \log\frac{k_2}{k_1} = \frac{E_a}{2.303R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$
$A$ has cancelled out.`,
        },
        {
          text: String.raw`Worked example 1: a rate doubles from $298$ K to $308$ K. Find $E_a$.
$$\frac{1}{298} - \frac{1}{308} = 0.0033557 - 0.0032468 = 1.0895\times10^{-4}\ \text{K}^{-1}$$
$$E_a = \frac{R\ln 2}{1.0895\times10^{-4}} = \frac{8.314 \times 0.693}{1.0895\times10^{-4}} = 52\,900\ \text{J mol}^{-1} \approx 52.9\ \text{kJ mol}^{-1}$$`,
        },
        {
          text: String.raw`Worked example 2: $E_a = 60\ \text{kJ mol}^{-1}$, $k = 1.0\times10^{-3}\ \text{s}^{-1}$ at $300$ K. Find $k$ at $310$ K.
$$\ln\frac{k_2}{k_1} = \frac{60000}{8.314}\left(\frac{1}{300} - \frac{1}{310}\right) = 7216.7 \times 1.0753\times10^{-4} = 0.776$$
$$k_2 = 1.0\times10^{-3} \times e^{0.776} = 1.0\times10^{-3}\times 2.17 = 2.17\times10^{-3}\ \text{s}^{-1}$$`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'catalysis',
      title: 'Catalysis',
      steps: [
        {
          text: String.raw`A catalyst is a substance that increases the rate of a reaction and is chemically unchanged at the end. Example: $\ce{MnO2}$ speeds up
$$\ce{2KClO3 ->[MnO2][\Delta] 2KCl + 3O2}$$`,
        },
        {
          text: String.raw`How it works: the catalyst gives a new path (mechanism) with a lower activation energy. More molecules now have enough energy, so the rate rises. Move the slider to lower the catalysed barrier. The start and end levels do not move: $\Delta H$ is the same.`,
          graph: {
            kind: 'plot',
            fns: ['60*exp(-(x-5)^2) - 20/(1+exp(-3*(x-5)))', 'k*exp(-(x-5)^2) - 20/(1+exp(-3*(x-5)))'],
            xRange: [0, 10],
            yRange: [-30, 60],
            slider: { label: 'catalysed peak', min: 15, max: 60, step: 5, value: 35 },
            caption: String.raw`Energy profile: upper curve uncatalysed, lower curve catalysed. Same $\Delta H$.`,
          },
        },
        {
          text: String.raw`Characteristics of a catalyst:
- A small amount is enough.
- It does not change $\Delta H$, $\Delta G$ or the equilibrium constant $K$.
- It speeds up forward and backward reactions equally, so equilibrium is reached sooner but at the same position.
- It cannot make a non-spontaneous reaction ($\Delta G > 0$) happen.
- It is usually specific to a reaction.`,
        },
        {
          text: String.raw`Homogeneous catalysis: catalyst and reactants in the same phase.
- Lead chamber process: $\ce{2SO2(g) + O2(g) ->[NO(g)] 2SO3(g)}$
- Acid hydrolysis of an ester, catalysed by $\ce{H+}$ in solution.`,
        },
        {
          text: String.raw`Heterogeneous catalysis: catalyst in a different phase, usually a solid with gas or liquid reactants.
- Haber process: $\ce{N2 + 3H2 ->[Fe] 2NH3}$
- Contact process: $\ce{2SO2 + O2 ->[V2O5] 2SO3}$
- Hydrogenation of vegetable oils to vanaspati ghee: $\ce{Ni}$ catalyst.
Steps on the surface: reactants are adsorbed, react on the surface, then the products desorb.`,
        },
        {
          text: String.raw`Promoters and poisons. A promoter increases the activity of a catalyst: molybdenum promotes iron in the Haber process. A poison reduces it: arsenic compounds poison the platinum catalyst used in the contact process.`,
        },
        {
          text: String.raw`Enzyme catalysis: enzymes are protein molecules that catalyse reactions in living things.
- Very efficient and highly specific (lock and key: only the right substrate fits the active site).
- Work best at an optimum temperature (about $37^\circ$C in the body) and optimum pH.
Examples: invertase converts sucrose into glucose and fructose; urease converts urea into $\ce{NH3}$ and $\ce{CO2}$.`,
        },
        {
          text: String.raw`Rate of an enzyme reaction (Michaelis–Menten):
$$\text{rate} = \frac{V_{\max}[\ce{S}]}{K_m + [\ce{S}]}$$
At low substrate ($[\ce{S}] \ll K_m$) rate $\approx (V_{\max}/K_m)[\ce{S}]$: first order. At high substrate the enzyme is saturated and rate $\approx V_{\max}$: zero order.`,
          graph: {
            kind: 'plot',
            fns: ['x/(k + x)'],
            xRange: [0, 20],
            yRange: [0, 1.1],
            slider: { label: 'Km', min: 0.5, max: 8, step: 0.5, value: 2 },
            caption: String.raw`rate$/V_{\max}$ against $[\ce{S}]$: rises, then levels off (zero order).`,
          },
        },
        {
          text: String.raw`How much does a lower barrier help? If a catalyst lowers $E_a$ by $20\ \text{kJ mol}^{-1}$ at $298$ K (same $A$):
$$\frac{k_{\text{cat}}}{k} = e^{\Delta E_a/RT} = e^{\frac{20000}{8.314\times 298}} = e^{8.07} \approx 3.2\times10^{3}$$
About 3200 times faster at the same temperature.`,
        },
        {
          text: String.raw`Everyday example: the catalytic converter in a petrol vehicle's exhaust uses platinum, palladium and rhodium to turn $\ce{CO}$, unburnt hydrocarbons and nitrogen oxides into $\ce{CO2}$, $\ce{H2O}$ and $\ce{N2}$.`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m01',
      prompt: String.raw`The unit of the rate constant of a zero-order reaction is`,
      choices: [String.raw`$\text{s}^{-1}$`, String.raw`$\text{mol L}^{-1}\text{s}^{-1}$`, String.raw`$\text{L mol}^{-1}\text{s}^{-1}$`, String.raw`$\text{L}^2\text{mol}^{-2}\text{s}^{-1}$`],
      answer: 1,
      solution: [String.raw`Unit of $k = (\text{mol L}^{-1})^{1-n}\text{s}^{-1}$.`, String.raw`For $n = 0$: $(\text{mol L}^{-1})^{1}\text{s}^{-1} = \text{mol L}^{-1}\text{s}^{-1}$, the same as rate.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m02',
      prompt: String.raw`A reaction has $k = 3.0\times10^{-2}\ \text{L mol}^{-1}\text{s}^{-1}$. Its order is`,
      choices: ['zero', 'one', 'two', 'three'],
      answer: 2,
      solution: [String.raw`Unit of $k = (\text{mol L}^{-1})^{1-n}\text{s}^{-1}$.`, String.raw`$\text{L mol}^{-1} = (\text{mol L}^{-1})^{-1}$, so $1 - n = -1$ and $n = 2$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m03',
      prompt: String.raw`For rate $= k[\ce{A}][\ce{B}]^2$, if both $[\ce{A}]$ and $[\ce{B}]$ are doubled, the rate becomes`,
      choices: ['2 times', '4 times', '6 times', '8 times'],
      answer: 3,
      solution: [String.raw`New rate $= k(2[\ce{A}])(2[\ce{B}])^2 = k \cdot 2 \cdot 4\,[\ce{A}][\ce{B}]^2$.`, String.raw`$2 \times 4 = 8$ times the old rate.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m04',
      prompt: String.raw`For a zero-order reaction, the half-life is`,
      choices: [
        String.raw`directly proportional to $[\ce{A}]_0$`,
        String.raw`independent of $[\ce{A}]_0$`,
        String.raw`inversely proportional to $[\ce{A}]_0$`,
        String.raw`proportional to $[\ce{A}]_0^2$`,
      ],
      answer: 0,
      solution: [String.raw`$t_{1/2} = [\ce{A}]_0/2k$, so doubling $[\ce{A}]_0$ doubles $t_{1/2}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m05',
      prompt: String.raw`For a first-order reaction, which plot is a straight line?`,
      choices: [String.raw`$[\ce{A}]$ vs $t$`, String.raw`$\ln[\ce{A}]$ vs $t$`, String.raw`$1/[\ce{A}]$ vs $t$`, String.raw`$[\ce{A}]$ vs $1/t$`],
      answer: 1,
      solution: [String.raw`$\ln[\ce{A}] = \ln[\ce{A}]_0 - kt$ has the form $y = c + mx$.`, String.raw`So $\ln[\ce{A}]$ against $t$ is a line with slope $-k$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m06',
      prompt: String.raw`In the Arrhenius plot of $\ln k$ against $1/T$, the slope equals`,
      choices: [String.raw`$-E_a/R$`, String.raw`$E_a/R$`, String.raw`$-E_a/2.303R$`, String.raw`$\ln A$`],
      answer: 0,
      solution: [String.raw`$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T}$.`, String.raw`Slope $= -E_a/R$ (it would be $-E_a/2.303R$ only for a $\log_{10} k$ plot).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m07',
      prompt: String.raw`A catalyst changes which of these?`,
      choices: [String.raw`$\Delta H$ of the reaction`, String.raw`the equilibrium constant`, String.raw`the activation energy`, String.raw`$\Delta G$ of the reaction`],
      answer: 2,
      solution: [String.raw`A catalyst provides a new path with lower $E_a$.`, String.raw`The start and end states are unchanged, so $\Delta H$, $\Delta G$ and $K$ stay the same.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m08',
      prompt: String.raw`Which statement is true?`,
      choices: [
        'Molecularity can be fractional',
        'Order can be zero or fractional',
        'Order is always equal to the sum of the coefficients in the balanced equation',
        'Molecularity is found only by experiment',
      ],
      answer: 1,
      solution: [String.raw`Order is found by experiment and can be $0$, whole or fractional.`, String.raw`Molecularity is a whole number (1, 2, 3) for an elementary step and is not found from rate data.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m09',
      prompt: String.raw`Acid hydrolysis of ethyl acetate in a large excess of water is an example of`,
      choices: ['a zero-order reaction', 'a pseudo-first-order reaction', 'a third-order reaction', 'an enzyme-catalysed reaction'],
      answer: 1,
      solution: [String.raw`Water is in huge excess, so $[\ce{H2O}]$ is nearly constant.`, String.raw`Rate $= k'[\text{ester}]$: first order in practice, though molecularity is 2.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m10',
      prompt: String.raw`At very high substrate concentration, an enzyme-catalysed reaction is`,
      choices: ['zero order in substrate', 'first order in substrate', 'second order in substrate', 'stopped completely'],
      answer: 0,
      solution: [String.raw`rate $= V_{\max}[\ce{S}]/(K_m + [\ce{S}])$.`, String.raw`When $[\ce{S}] \gg K_m$, rate $\approx V_{\max}$, which does not depend on $[\ce{S}]$: zero order.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'kinetics-m11',
      prompt: String.raw`Which is an example of heterogeneous catalysis?`,
      choices: [
        String.raw`$\ce{NO}$ in the lead chamber process`,
        String.raw`$\ce{H+}$ in ester hydrolysis`,
        String.raw`$\ce{Fe}$ in the Haber process`,
        String.raw`$\ce{H+}$ in sucrose inversion`,
      ],
      answer: 2,
      solution: [String.raw`Solid $\ce{Fe}$ with gaseous $\ce{N2}$ and $\ce{H2}$: different phases.`, 'The other three have catalyst and reactants in the same phase.'],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s01',
      prompt: String.raw`In $\ce{2N2O5 -> 4NO2 + O2}$, $\ce{N2O5}$ disappears at $0.02\ \text{mol L}^{-1}\text{s}^{-1}$. Find the rate of formation of $\ce{NO2}$.`,
      answer: '0.04',
      unit: 'mol L^-1 s^-1',
      tol: 0.01,
      solution: [
        String.raw`Rate $= \frac{1}{2}\times 0.02 = 0.01\ \text{mol L}^{-1}\text{s}^{-1}$.`,
        String.raw`$d[\ce{NO2}]/dt = 4 \times 0.01 = 0.04\ \text{mol L}^{-1}\text{s}^{-1}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s02',
      prompt: String.raw`When $[\ce{A}]$ is doubled (all else the same), the initial rate becomes 4 times. What is the order with respect to $\ce{A}$?`,
      answer: '2',
      solution: [String.raw`$2^m = 4$.`, String.raw`$m = 2$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s03',
      prompt: String.raw`A first-order reaction has $k = 4.62\times10^{-3}\ \text{s}^{-1}$. Find its half-life.`,
      answer: '150',
      unit: 's',
      tol: 0.01,
      hint: String.raw`$t_{1/2} = 0.693/k$`,
      solution: [String.raw`$t_{1/2} = \dfrac{0.693}{k} = \dfrac{0.693}{4.62\times10^{-3}}$.`, String.raw`$= 150$ s.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s04',
      prompt: String.raw`A first-order reaction has $t_{1/2} = 30$ min. How long does it take to reach 75% completion?`,
      answer: '60',
      unit: 'min',
      tol: 0.01,
      solution: [String.raw`75% done means $1/4$ left $= (1/2)^2$: two half-lives.`, String.raw`$t = 2 \times 30 = 60$ min.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s05',
      prompt: String.raw`First order, $k = 0.05\ \text{min}^{-1}$, $[\ce{A}]_0 = 0.8$ M. Find $[\ce{A}]$ after 20 min.`,
      answer: '0.2943',
      unit: 'M',
      tol: 0.01,
      solution: [
        String.raw`$kt = 0.05 \times 20 = 1$.`,
        String.raw`$[\ce{A}] = [\ce{A}]_0 e^{-kt} = 0.8 \times e^{-1} = 0.8 \times 0.3679 = 0.294$ M.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s06',
      prompt: String.raw`A zero-order reaction has $k = 0.002\ \text{mol L}^{-1}\text{s}^{-1}$ and $[\ce{A}]_0 = 0.5$ M. Find its half-life.`,
      answer: '125',
      unit: 's',
      tol: 0.01,
      solution: [String.raw`$t_{1/2} = \dfrac{[\ce{A}]_0}{2k} = \dfrac{0.5}{2 \times 0.002}$.`, String.raw`$= \dfrac{0.5}{0.004} = 125$ s.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s07',
      prompt: String.raw`A second-order reaction (one reactant, $-\dfrac{d[\ce{A}]}{dt} = k[\ce{A}]^2$) has $k = 0.5\ \text{L mol}^{-1}\text{min}^{-1}$ and $[\ce{A}]_0 = 0.1$ M. Find $t_{1/2}$.`,
      answer: '20',
      unit: 'min',
      tol: 0.01,
      solution: [String.raw`$t_{1/2} = \dfrac{1}{k[\ce{A}]_0} = \dfrac{1}{0.5 \times 0.1}$.`, String.raw`$= \dfrac{1}{0.05} = 20$ min.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s08',
      prompt: String.raw`The rate constant of a reaction triples when the temperature rises from $300$ K to $320$ K. Find $E_a$ ($R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$).`,
      answer: '43.84',
      unit: 'kJ/mol',
      tol: 0.01,
      solution: [
        String.raw`$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ with $k_2/k_1 = 3$.`,
        String.raw`$\frac{1}{300} - \frac{1}{320} = 0.0033333 - 0.0031250 = 2.0833\times10^{-4}\ \text{K}^{-1}$.`,
        String.raw`$E_a = \dfrac{8.314 \times \ln 3}{2.0833\times10^{-4}} = \dfrac{8.314 \times 1.0986}{2.0833\times10^{-4}} = 43\,840\ \text{J mol}^{-1}$.`,
        String.raw`$E_a \approx 43.8\ \text{kJ mol}^{-1}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s09',
      prompt: String.raw`$E_a = 50\ \text{kJ mol}^{-1}$ and $k = 1.0\times10^{-3}\ \text{s}^{-1}$ at $300$ K. Find $k$ at $350$ K.`,
      answer: '0.01753',
      unit: 's^-1',
      tol: 0.01,
      solution: [
        String.raw`$\ln\frac{k_2}{k_1} = \frac{50000}{8.314}\left(\frac{1}{300} - \frac{1}{350}\right)$.`,
        String.raw`$\frac{1}{300} - \frac{1}{350} = 0.0033333 - 0.0028571 = 4.762\times10^{-4}$.`,
        String.raw`$\ln\frac{k_2}{k_1} = 6014.0 \times 4.762\times10^{-4} = 2.864$, so $k_2/k_1 = e^{2.864} = 17.53$.`,
        String.raw`$k_2 = 17.53 \times 1.0\times10^{-3} = 1.75\times10^{-2}\ \text{s}^{-1}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s10',
      prompt: String.raw`What is the name for the minimum extra energy that colliding molecules must have to react? (two words)`,
      answer: 'activation energy',
      text: true,
      accept: ['energy of activation', 'Ea'],
      solution: [String.raw`Activation energy $E_a$: the height of the barrier between reactants and products.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'kinetics-s11',
      prompt: String.raw`$E_a = 50\ \text{kJ mol}^{-1}$. Find the fraction of molecules with energy at least $E_a$ at $298$ K, $e^{-E_a/RT}$.`,
      answer: '1.72e-9',
      tol: 0.02,
      hint: String.raw`Type it like 1.7e-9.`,
      solution: [
        String.raw`$\dfrac{E_a}{RT} = \dfrac{50000}{8.314 \times 298} = \dfrac{50000}{2477.6} = 20.18$.`,
        String.raw`$e^{-20.18} = 1.72\times10^{-9}$: fewer than 2 molecules in a billion.`,
      ],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
      id: 'kinetics-l01',
      prompt: String.raw`For $\ce{A + B -> products}$ these initial rates were measured:
$$\begin{array}{c|c|c|c} \text{Run} & [\ce{A}]\ (\text{M}) & [\ce{B}]\ (\text{M}) & \text{rate}\ (\text{M s}^{-1}) \\ \hline 1 & 0.1 & 0.1 & 2.0\times10^{-3} \\ 2 & 0.2 & 0.1 & 4.0\times10^{-3} \\ 3 & 0.1 & 0.2 & 8.0\times10^{-3} \end{array}$$`,
      parts: [
        { prompt: String.raw`Order with respect to $\ce{A}$.`, answer: '1' },
        { prompt: String.raw`Order with respect to $\ce{B}$.`, answer: '2' },
        { prompt: String.raw`Rate constant $k$.`, answer: '2', unit: 'L^2 mol^-2 s^-1', tol: 0.01 },
        {
          prompt: String.raw`Distinguish between order and molecularity of a reaction.`,
          model: String.raw`Order is the sum of the powers of concentrations in the experimentally found rate law; it applies to the overall reaction and can be zero, whole or fractional. Molecularity is the number of species that collide in a single elementary step; it is a theoretical whole number (1, 2 or 3), never zero or fractional. For a complex reaction, order is decided by the slowest step.`,
          points: ['Order: sum of powers in the rate law', 'Order is found by experiment', 'Order can be zero or fractional', 'Molecularity: number of species in an elementary step', 'Molecularity is always a whole number'],
        },
      ],
      solution: [
        String.raw`(a) Runs 1, 2: $[\ce{A}]$ doubles, rate doubles: $2^m = 2$, $m = 1$.`,
        String.raw`(b) Runs 1, 3: $[\ce{B}]$ doubles, rate $\times 4$: $2^n = 4$, $n = 2$.`,
        String.raw`(c) Rate $= k[\ce{A}][\ce{B}]^2$. Run 1: $k = \dfrac{2.0\times10^{-3}}{0.1 \times 0.1^2} = \dfrac{2.0\times10^{-3}}{1.0\times10^{-3}} = 2\ \text{L}^2\text{mol}^{-2}\text{s}^{-1}$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'kinetics-l02',
      prompt: String.raw`The decomposition of $\ce{H2O2}$ is first order. 20% of it decomposes in 10 min.`,
      parts: [
        { prompt: String.raw`Find the rate constant $k$.`, answer: '0.02231', unit: 'min^-1', tol: 0.01 },
        { prompt: String.raw`Find the half-life.`, answer: '31.06', unit: 'min', tol: 0.01 },
        { prompt: String.raw`Find the time for 90% decomposition.`, answer: '103.2', unit: 'min', tol: 0.01 },
        {
          prompt: String.raw`Derive the integrated rate law for a first-order reaction and show that its half-life does not depend on initial concentration.`,
          model: String.raw`Rate $= -d[\ce{A}]/dt = k[\ce{A}]$. Separating, $d[\ce{A}]/[\ce{A}] = -k\,dt$. Integrating from $[\ce{A}]_0$ at $t=0$ to $[\ce{A}]$ at $t$: $\ln([\ce{A}]_0/[\ce{A}]) = kt$, i.e. $k = \frac{2.303}{t}\log\frac{[\ce{A}]_0}{[\ce{A}]}$. Putting $[\ce{A}] = [\ce{A}]_0/2$ gives $t_{1/2} = \ln 2/k = 0.693/k$, which contains no concentration term.`,
          points: [String.raw`Writes $-d[\ce{A}]/dt = k[\ce{A}]$`, 'Separates variables and integrates with limits', String.raw`Gets $\ln([\ce{A}]_0/[\ce{A}]) = kt$`, String.raw`Substitutes $[\ce{A}] = [\ce{A}]_0/2$ to get $0.693/k$`],
        },
      ],
      solution: [
        String.raw`(a) 20% gone, so $[\ce{A}] = 0.8[\ce{A}]_0$. $k = \frac{1}{10}\ln\frac{1}{0.8} = \frac{0.2231}{10} = 0.02231\ \text{min}^{-1}$.`,
        String.raw`(b) $t_{1/2} = 0.693/0.02231 = 31.06$ min.`,
        String.raw`(c) 90% gone: $[\ce{A}]_0/[\ce{A}] = 10$. $t = \ln 10/k = 2.3026/0.02231 = 103.2$ min.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'kinetics-l03',
      prompt: String.raw`A reaction has $k = 2.0\times10^{-3}\ \text{s}^{-1}$ at $300$ K and $k = 8.0\times10^{-3}\ \text{s}^{-1}$ at $320$ K. ($R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$)`,
      parts: [
        { prompt: String.raw`Find $E_a$.`, answer: '55.32', unit: 'kJ/mol', tol: 0.01 },
        { prompt: String.raw`Find the pre-exponential factor $A$.`, answer: '8.59e6', unit: 's^-1', tol: 0.02 },
        { prompt: String.raw`Find $k$ at $310$ K.`, answer: '0.00409', unit: 's^-1', tol: 0.01 },
        {
          prompt: String.raw`Write the Arrhenius equation and explain the meaning of each term. How is $E_a$ found from a graph?`,
          model: String.raw`$k = A e^{-E_a/RT}$. $k$ is the rate constant; $A$ is the pre-exponential (frequency) factor, related to the number of collisions with proper orientation; $E_a$ is the activation energy, the minimum extra energy needed to react; $R$ is the gas constant and $T$ the absolute temperature. $e^{-E_a/RT}$ is the fraction of molecules with energy at least $E_a$. Taking logs, $\ln k = \ln A - E_a/RT$, so a plot of $\ln k$ against $1/T$ is a straight line of slope $-E_a/R$; $E_a = -R \times$ slope.`,
          points: [String.raw`States $k = A e^{-E_a/RT}$`, String.raw`Meaning of $A$`, String.raw`Meaning of $E_a$`, String.raw`$e^{-E_a/RT}$ is the fraction of energetic molecules`, String.raw`Plot $\ln k$ vs $1/T$, slope $-E_a/R$`],
        },
      ],
      solution: [
        String.raw`(a) $\frac{1}{300} - \frac{1}{320} = 2.0833\times10^{-4}$. $E_a = \dfrac{R\ln 4}{2.0833\times10^{-4}} = \dfrac{8.314 \times 1.3863}{2.0833\times10^{-4}} = 55\,320\ \text{J mol}^{-1} = 55.3\ \text{kJ mol}^{-1}$.`,
        String.raw`(b) $A = k\,e^{E_a/RT}$ at 300 K: $\dfrac{E_a}{RT} = \dfrac{55323}{8.314 \times 300} = 22.18$. $A = 2.0\times10^{-3}\times e^{22.18} = 2.0\times10^{-3}\times 4.29\times10^{9} = 8.6\times10^{6}\ \text{s}^{-1}$.`,
        String.raw`(c) $\ln\frac{k_{310}}{k_{300}} = \frac{55323}{8.314}\left(\frac{1}{300} - \frac{1}{310}\right) = 6654 \times 1.0753\times10^{-4} = 0.7155$. $k_{310} = 2.0\times10^{-3}\times e^{0.7155} = 2.0\times10^{-3}\times 2.045 = 4.09\times10^{-3}\ \text{s}^{-1}$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'kinetics-l04',
      prompt: String.raw`At $298$ K a reaction has $E_a = 75\ \text{kJ mol}^{-1}$. A catalyst lowers it to $50\ \text{kJ mol}^{-1}$. Assume $A$ does not change.`,
      parts: [
        { prompt: String.raw`By what factor does the rate constant increase?`, answer: '24113', tol: 0.02 },
        {
          prompt: String.raw`Explain, with an energy profile, how a catalyst increases the rate. List four characteristics of a catalyst.`,
          model: String.raw`A catalyst provides an alternative pathway (mechanism) with a lower activation energy. In the energy profile the reactant and product levels are unchanged, but the peak is lower, so a larger fraction of molecules ($e^{-E_a/RT}$) can cross the barrier. Characteristics: only a small amount is needed; it is chemically unchanged at the end; it does not change $\Delta H$, $\Delta G$ or $K$; it speeds up forward and reverse reactions equally so equilibrium is reached faster; it cannot start a non-spontaneous reaction; it is specific.`,
          points: ['New path with lower activation energy', 'Reactant and product levels (and so ΔH) unchanged', 'More molecules have enough energy', 'Unchanged chemically at the end; small amount enough', 'Does not change equilibrium constant; speeds both directions'],
        },
        {
          prompt: String.raw`Distinguish homogeneous and heterogeneous catalysis with one example each. Give two features of enzyme catalysis.`,
          model: String.raw`Homogeneous: catalyst and reactants in the same phase, e.g. $\ce{NO(g)}$ in $\ce{2SO2 + O2 -> 2SO3}$ (lead chamber process) or $\ce{H+}$ in ester hydrolysis. Heterogeneous: catalyst in a different phase, usually a solid surface, e.g. $\ce{Fe}$ in the Haber process, $\ce{V2O5}$ in the contact process; reactants adsorb, react and desorb. Enzymes are protein catalysts that are highly specific (lock and key) and very efficient, and work best at an optimum temperature (about $37^\circ$C) and pH.`,
          points: ['Homogeneous: same phase, with example', 'Heterogeneous: different phase, with example', 'Adsorption on the surface for heterogeneous', 'Enzymes: specific and efficient', 'Enzymes: optimum temperature and pH'],
        },
      ],
      solution: [
        String.raw`(a) $\dfrac{k_{\text{cat}}}{k} = e^{(E_a - E_a')/RT} = e^{\frac{25000}{8.314 \times 298}} = e^{10.09} = 2.41\times10^{4}$.`,
        String.raw`(b), (c) See the model answers.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'kinetics-l05',
      prompt: String.raw`The decomposition of $\ce{NH3}$ on a hot platinum surface at high pressure is zero order, with $k = 2.5\times10^{-4}\ \text{mol L}^{-1}\text{s}^{-1}$ and $[\ce{NH3}]_0 = 0.05$ M.`,
      parts: [
        { prompt: String.raw`Find $[\ce{NH3}]$ after $100$ s.`, answer: '0.025', unit: 'M', tol: 0.01 },
        { prompt: String.raw`Find the time for the reaction to finish.`, answer: '200', unit: 's', tol: 0.01 },
        {
          prompt: String.raw`Why is this reaction zero order? Derive the zero-order integrated rate law and its half-life.`,
          model: String.raw`At high pressure the platinum surface is fully covered with adsorbed $\ce{NH3}$, so adding more gas cannot increase the number of molecules reacting on the surface: the rate is constant, independent of concentration. Rate $= -d[\ce{A}]/dt = k$; integrating, $[\ce{A}] = [\ce{A}]_0 - kt$. Putting $[\ce{A}] = [\ce{A}]_0/2$ gives $t_{1/2} = [\ce{A}]_0/2k$, proportional to the initial concentration.`,
          points: ['Surface fully covered (saturated)', 'Rate independent of concentration', String.raw`Gets $[\ce{A}] = [\ce{A}]_0 - kt$`, String.raw`Gets $t_{1/2} = [\ce{A}]_0/2k$`],
        },
      ],
      solution: [
        String.raw`(a) $[\ce{NH3}] = 0.05 - 2.5\times10^{-4}\times 100 = 0.05 - 0.025 = 0.025$ M.`,
        String.raw`(b) Finished when $[\ce{NH3}] = 0$: $t = [\ce{A}]_0/k = 0.05/2.5\times10^{-4} = 200$ s.`,
        String.raw`(c) See the model answer.`,
      ],
    },
  ],
};

export default chapter;
