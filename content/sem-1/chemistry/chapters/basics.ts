import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'basics',
  title: 'Basics refresher',
  blurb: 'Mole, concentration, logs and units, oxidation numbers and balancing redox equations.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'mole-concentration',
      title: 'Mole, molar mass and concentration',
      steps: [
        {
          text: String.raw`Atoms are far too small to count one by one, so chemists count them in packets. One packet is called a mole.
$$1\ \text{mol} = 6.022 \times 10^{23}\ \text{particles}$$
This number is the Avogadro constant, $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$.`,
        },
        {
          text: String.raw`Molar mass $M$ = mass of one mole, in g/mol. Add the atomic masses of all atoms in the formula.
$$M(\ce{H2O}) = 2(1) + 16 = 18\ \text{g/mol}$$
$$M(\ce{H2SO4}) = 2(1) + 32 + 4(16) = 2 + 32 + 64 = 98\ \text{g/mol}$$`,
        },
        {
          text: String.raw`The one formula you will use again and again:
$$n = \frac{m}{M} \qquad (\text{moles} = \frac{\text{mass in g}}{\text{molar mass in g/mol}})$$
Example: $9$ g of water. $n = \dfrac{9}{18} = 0.5$ mol.`,
        },
        {
          text: String.raw`Number of molecules $= n \times N_A$. For the $9$ g of water:
$$N = 0.5 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}\ \text{molecules}$$`,
        },
        {
          text: String.raw`Molarity $M$ (moles of solute per litre of solution):
$$\text{Molarity} = \frac{n_{\text{solute}}}{V_{\text{solution}}\ (\text{L})}\quad \text{unit mol/L, written M}$$
Example: $4$ g NaOH ($M = 23 + 16 + 1 = 40$ g/mol) in $250$ mL of solution.
$n = 4/40 = 0.1$ mol, $V = 250/1000 = 0.25$ L, so molarity $= 0.1/0.25 = 0.4$ M.`,
        },
        {
          text: String.raw`Molality $m$ (moles of solute per kilogram of solvent):
$$m = \frac{n_{\text{solute}}}{\text{mass of solvent (kg)}}\quad \text{unit mol/kg}$$
Example: $9$ g glucose ($M = 180$ g/mol) in $500$ g water. $n = 9/180 = 0.05$ mol, so $m = 0.05/0.5 = 0.1$ mol/kg.`,
        },
        {
          text: String.raw`Why have two? Volume changes when temperature changes (liquids expand), but mass does not. So molarity changes slightly with temperature and molality does not.`,
        },
        {
          text: String.raw`Normality $N$ = gram-equivalents per litre. One mole gives $n$-factor equivalents:
$$N = \text{Molarity} \times n\text{-factor}$$
For an acid, $n$-factor = number of $\ce{H+}$ it gives; for a base, number of $\ce{OH-}$ it takes up or gives. $\ce{H2SO4}$ has $n$-factor $2$, so $0.1$ M $\ce{H2SO4}$ is $0.2$ N.`,
        },
        {
          text: String.raw`Dilution: adding water does not change the moles of solute, so
$$M_1 V_1 = M_2 V_2$$
Example: $50$ mL of $2$ M HCl made up to $500$ mL. $M_2 = \dfrac{2 \times 50}{500} = 0.2$ M.`,
          graph: {
            kind: 'plot',
            fns: ['2*50/x'],
            xRange: [50, 500],
            yRange: [0, 2.2],
            points: [{ x: 500, y: 0.2, label: '500 mL: 0.2 M' }],
            caption: String.raw`$M_2 = M_1V_1/V_2$: more water, lower concentration (here $M_1V_1 = 100$ mmol).`,
          },
        },
        {
          text: String.raw`Parts per million (ppm) is used for very dilute solutions such as dissolved salts in water. For dilute water solutions, $1$ ppm $= 1$ mg of solute per litre ($1$ mg/L).`,
        },
      ],
    },

    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'logs-units',
      title: 'Logs, exponents, units and constants',
      steps: [
        {
          text: String.raw`Scientific notation writes very big or very small numbers as (number between 1 and 10) $\times\ 10^{\text{power}}$.
$$602200 = 6.022 \times 10^{5}, \qquad 0.00025 = 2.5 \times 10^{-4}$$`,
        },
        {
          text: String.raw`Exponent rules you will need:
$$10^a \times 10^b = 10^{a+b}, \qquad \frac{10^a}{10^b} = 10^{a-b}, \qquad (10^a)^b = 10^{ab}$$
Example: $(6 \times 10^{23}) \times (2 \times 10^{-3}) = 12 \times 10^{20} = 1.2 \times 10^{21}$.`,
        },
        {
          text: String.raw`$\log x$ (base 10) answers: "10 to what power gives $x$?"
$$\log 1000 = 3 \ \ (10^3 = 1000), \qquad \log 0.01 = -2, \qquad \log 1 = 0$$`,
          graph: {
            kind: 'plot',
            fns: ['log10(x)', 'log(x)'],
            xRange: [0.1, 12],
            yRange: [-2.5, 2.7],
            points: [{ x: 10, y: 1, label: 'log 10 = 1' }, { x: 1, y: 0, label: 'both are 0 at x = 1' }],
            caption: String.raw`$\log_{10} x$ (lower curve) and $\ln x$ (upper curve). $\ln x$ is always $2.303$ times $\log x$.`,
          },
        },
        {
          text: String.raw`Log rules:
$$\log(ab) = \log a + \log b, \qquad \log\frac{a}{b} = \log a - \log b, \qquad \log a^n = n\log a$$`,
        },
        {
          text: String.raw`Natural log $\ln x$ uses base $e = 2.718\ldots$ It appears in thermodynamics and kinetics. Converting:
$$\ln x = 2.303 \log x$$
Example: $\ln 1000 = 2.303 \times 3 = 6.909$ (calculator: $6.908$).`,
        },
        {
          text: String.raw`Worked log: pH $= -\log[\ce{H+}]$. If $[\ce{H+}] = 2.5 \times 10^{-4}$ M,
$$\text{pH} = -\left(\log 2.5 + \log 10^{-4}\right) = -(0.398 - 4) = 3.602$$`,
        },
        {
          text: String.raw`SI base units used in chemistry: metre (m), kilogram (kg), second (s), kelvin (K), mole (mol), ampere (A). Derived units: joule $\text{J} = \text{kg m}^2\text{s}^{-2}$, pascal $\text{Pa} = \text{N m}^{-2}$, coulomb $\text{C} = \text{A s}$.`,
        },
        {
          text: String.raw`Conversions you will keep meeting:
- $T(\text{K}) = t(^\circ\text{C}) + 273.15$, so $25\,^\circ$C $= 298.15$ K.
- $1$ atm $= 101325$ Pa $\approx 1.013$ bar.
- $1$ L $= 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$.
- $1$ kJ $= 1000$ J; $1$ eV $= 1.602 \times 10^{-19}$ J.
- $1$ nm $= 10^{-9}$ m.`,
        },
        {
          text: String.raw`Constants for this course:
- Gas constant $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$ ($= 0.0821$ L atm mol$^{-1}$K$^{-1}$).
- Faraday constant $F = 96485\ \text{C mol}^{-1}$.
- Planck constant $h = 6.626 \times 10^{-34}$ J s.
- Speed of light $c = 3.0 \times 10^{8}$ m/s.
- Electron mass $m_e = 9.109 \times 10^{-31}$ kg.
- Boltzmann constant $k_B = 1.381 \times 10^{-23}$ J/K.`,
        },
        {
          text: String.raw`Always put SI units into formulas and the answer comes out in SI. Example: volume of $1$ mol ideal gas at $300$ K and $2$ atm.
$p = 2 \times 101325 = 202650$ Pa.
$$V = \frac{nRT}{p} = \frac{1 \times 8.314 \times 300}{202650} = 0.01231\ \text{m}^3 = 12.31\ \text{L}$$`,
        },
      ],
    },

    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'redox',
      title: 'Oxidation numbers and balancing redox',
      steps: [
        {
          text: String.raw`Oxidation = loss of electrons. Reduction = gain of electrons. Memory aid: OIL RIG (Oxidation Is Loss, Reduction Is Gain).
$$\ce{Zn -> Zn^2+ + 2e-}\ (\text{oxidation}), \qquad \ce{Cu^2+ + 2e- -> Cu}\ (\text{reduction})$$`,
        },
        {
          text: String.raw`Oxidation number (O.N.) is the charge an atom would carry if all its bonds were ionic. Rules:
1. Element alone ($\ce{Zn}$, $\ce{O2}$): $0$.
2. Simple ion: its charge ($\ce{Na+}$: $+1$).
3. Oxygen: $-2$ (but $-1$ in peroxides like $\ce{H2O2}$).
4. Hydrogen: $+1$ (but $-1$ in metal hydrides like NaH).
5. Group 1 metals $+1$, group 2 metals $+2$.
6. Sum of O.N. = $0$ for a molecule, = the charge for an ion.`,
        },
        {
          text: String.raw`Example: Mn in $\ce{KMnO4}$. Let O.N. of Mn $= x$.
$$(+1) + x + 4(-2) = 0 \;\Rightarrow\; x - 7 = 0 \;\Rightarrow\; x = +7$$`,
        },
        {
          text: String.raw`Example: Cr in $\ce{K2Cr2O7}$. Let O.N. of Cr $= x$.
$$2(+1) + 2x + 7(-2) = 0 \;\Rightarrow\; 2x - 12 = 0 \;\Rightarrow\; x = +6$$`,
        },
        {
          text: String.raw`Example: S in $\ce{SO4^2-}$ (an ion, so the sum is $-2$).
$$x + 4(-2) = -2 \;\Rightarrow\; x = +6$$`,
        },
        {
          text: String.raw`The substance that is reduced is the oxidising agent; the substance that is oxidised is the reducing agent. In $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$: $\ce{Cu^2+}$ is reduced (oxidising agent), Zn is oxidised (reducing agent).`,
        },
        {
          text: String.raw`Balancing by the ion-electron (half-reaction) method, acid medium. Reaction: $\ce{MnO4^- + Fe^2+ -> Mn^2+ + Fe^3+}$.
Step 1: split into two halves.
$$\ce{Fe^2+ -> Fe^3+}, \qquad \ce{MnO4^- -> Mn^2+}$$`,
        },
        {
          text: String.raw`Step 2: balance O by adding $\ce{H2O}$, then H by adding $\ce{H+}$.
$$\ce{MnO4^- + 8H+ -> Mn^2+ + 4H2O}$$`,
        },
        {
          text: String.raw`Step 3: balance charge with electrons. Left charge: $-1 + 8 = +7$. Right: $+2$. Add $5$ electrons to the left.
$$\ce{MnO4^- + 8H+ + 5e- -> Mn^2+ + 4H2O}$$
Check: O.N. of Mn falls from $+7$ to $+2$, a gain of $5$ electrons. ✓
Iron half: $\ce{Fe^2+ -> Fe^3+ + e-}$.`,
        },
        {
          text: String.raw`Step 4: make electrons equal. Multiply the iron half by $5$, then add.
$$\ce{MnO4^- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$$
Check charge: left $-1 + 10 + 8 = +17$; right $+2 + 15 = +17$. ✓`,
        },
        {
          text: String.raw`Same method for dichromate: $\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$ (each Cr goes $+6 \to +3$, two Cr gain $6$ electrons). With $\ce{Fe^2+}$:
$$\ce{Cr2O7^2- + 6Fe^2+ + 14H+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$$`,
        },
        {
          text: String.raw`Using a balanced equation in titration: $1$ mol $\ce{MnO4^-}$ reacts with $5$ mol $\ce{Fe^2+}$. If $25$ mL of $0.02$ M $\ce{KMnO4}$ is used:
$n(\ce{MnO4^-}) = 0.02 \times 0.025 = 5 \times 10^{-4}$ mol, so $n(\ce{Fe^2+}) = 5 \times 5 \times 10^{-4} = 2.5 \times 10^{-3}$ mol.`,
        },
      ],
    },
  ],

  questions: [
    // ── MCQ ──
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q01',
      prompt: String.raw`The Avogadro constant is`,
      choices: [String.raw`$6.022 \times 10^{23}\ \text{mol}^{-1}$`, String.raw`$6.626 \times 10^{-34}\ \text{mol}^{-1}$`, String.raw`$1.602 \times 10^{-19}\ \text{mol}^{-1}$`, String.raw`$9.6485 \times 10^{4}\ \text{mol}^{-1}$`],
      answer: 0,
      solution: [String.raw`$N_A = 6.022 \times 10^{23}$ particles per mole. The others are $h$, $e$ and $F$ in disguise.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q02',
      prompt: String.raw`Which concentration term does not change with temperature?`,
      choices: ['Molarity', 'Normality', 'Molality', 'Grams per litre'],
      answer: 2,
      solution: [String.raw`Molality uses mass of solvent, and mass does not change with temperature. The other three use volume, which does.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q03',
      prompt: String.raw`The oxidation number of oxygen in $\ce{H2O2}$ is`,
      choices: ['$-2$', '$-1$', '$+1$', '$0$'],
      answer: 1,
      solution: [String.raw`$\ce{H2O2}$ is a peroxide. $2(+1) + 2x = 0 \Rightarrow x = -1$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q04',
      prompt: String.raw`In $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$, the oxidising agent is`,
      choices: [String.raw`$\ce{Zn}$`, String.raw`$\ce{Cu^2+}$`, String.raw`$\ce{Zn^2+}$`, String.raw`$\ce{Cu}$`],
      answer: 1,
      solution: [String.raw`$\ce{Cu^2+}$ gains electrons (is reduced), so it oxidises Zn. The species that is reduced is the oxidising agent.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q05',
      prompt: String.raw`$\ln x$ is equal to`,
      choices: [String.raw`$\log x / 2.303$`, String.raw`$2.303 \log x$`, String.raw`$10 \log x$`, String.raw`$e \log x$`],
      answer: 1,
      solution: [String.raw`$\ln x = \log_e x = \log x / \log e = \log x / 0.4343 = 2.303 \log x$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q06',
      prompt: String.raw`$\log(ab^2)$ equals`,
      choices: [String.raw`$\log a \cdot 2\log b$`, String.raw`$\log a + 2\log b$`, String.raw`$2\log a + \log b$`, String.raw`$\log a - 2\log b$`],
      answer: 1,
      solution: [String.raw`$\log(ab^2) = \log a + \log b^2 = \log a + 2\log b$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q07',
      prompt: String.raw`The SI unit of the gas constant $R$ is`,
      choices: [String.raw`$\text{J mol}^{-1}\text{K}^{-1}$`, String.raw`$\text{J K}^{-1}$`, String.raw`$\text{C mol}^{-1}$`, String.raw`$\text{J s}$`],
      answer: 0,
      solution: [String.raw`$R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$. ($\text{J K}^{-1}$ is the unit of $k_B$, $\text{C mol}^{-1}$ of $F$, $\text{J s}$ of $h$.)`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q08',
      prompt: String.raw`In the half-reaction $\ce{MnO4^- -> Mn^2+}$ (acid medium), the number of electrons gained per $\ce{MnO4^-}$ is`,
      choices: ['$2$', '$3$', '$5$', '$7$'],
      answer: 2,
      solution: [String.raw`O.N. of Mn goes from $+7$ to $+2$: a change of $5$, so $5$ electrons are gained.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q09',
      prompt: String.raw`$0.1$ M $\ce{H2SO4}$ has normality`,
      choices: ['$0.05$ N', '$0.1$ N', '$0.2$ N', '$0.4$ N'],
      answer: 2,
      solution: [String.raw`$n$-factor of $\ce{H2SO4}$ is $2$ (two $\ce{H+}$), so $N = 0.1 \times 2 = 0.2$ N.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'basics-q10',
      prompt: String.raw`$25\,^\circ$C in kelvin is`,
      choices: ['$248.15$ K', '$298.15$ K', '$273.15$ K', '$323.15$ K'],
      answer: 1,
      solution: [String.raw`$T = 25 + 273.15 = 298.15$ K.`],
    },

    // ── Short ──
    {
      type: 'short', level: 'medium',
      id: 'basics-q11',
      prompt: String.raw`How many moles are there in $49$ g of $\ce{H2SO4}$ ($M = 98$ g/mol)?`,
      answer: '0.5',
      unit: 'mol',
      tol: 0.01,
      solution: [String.raw`$n = m/M = 49/98 = 0.5$ mol.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q12',
      prompt: String.raw`$4$ g of NaOH ($M = 40$ g/mol) is dissolved to make $250$ mL of solution. Find the molarity.`,
      answer: '0.4',
      unit: 'M',
      tol: 0.01,
      solution: [String.raw`$n = 4/40 = 0.1$ mol.`, String.raw`$V = 250/1000 = 0.25$ L.`, String.raw`Molarity $= 0.1/0.25 = 0.4$ M.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q13',
      prompt: String.raw`$9$ g glucose ($M = 180$ g/mol) is dissolved in $500$ g water. Find the molality.`,
      answer: '0.1',
      unit: 'mol/kg',
      tol: 0.01,
      solution: [String.raw`$n = 9/180 = 0.05$ mol.`, String.raw`Solvent mass $= 500$ g $= 0.5$ kg.`, String.raw`$m = 0.05/0.5 = 0.1$ mol/kg.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q14',
      prompt: String.raw`$50$ mL of $2$ M HCl is diluted to $500$ mL. Find the new molarity.`,
      answer: '0.2',
      unit: 'M',
      tol: 0.01,
      solution: [String.raw`$M_1V_1 = M_2V_2 \Rightarrow M_2 = \dfrac{2 \times 50}{500} = 0.2$ M.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q15',
      prompt: String.raw`How many molecules are in $9$ g of water? (Type like 3.0e23.)`,
      answer: '3.011e23',
      unit: 'molecules',
      tol: 0.01,
      solution: [String.raw`$n = 9/18 = 0.5$ mol.`, String.raw`$N = 0.5 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q16',
      prompt: String.raw`Find the pH of a solution with $[\ce{H+}] = 2.5 \times 10^{-4}$ M (2 decimal places).`,
      answer: '3.602',
      tol: 0.01,
      solution: [String.raw`pH $= -\log(2.5 \times 10^{-4}) = -(\log 2.5 - 4) = -(0.398 - 4) = 3.60$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q17',
      prompt: String.raw`Find the oxidation number of Cr in $\ce{K2Cr2O7}$.`,
      answer: '6',
      solution: [String.raw`$2(+1) + 2x + 7(-2) = 0 \Rightarrow 2x = 12 \Rightarrow x = +6$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q18',
      prompt: String.raw`Find the oxidation number of S in $\ce{SO4^2-}$.`,
      answer: '6',
      solution: [String.raw`$x + 4(-2) = -2 \Rightarrow x = +6$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q19',
      prompt: String.raw`Convert a pressure of $2$ atm to pascal.`,
      answer: '202650',
      unit: 'Pa',
      tol: 0.01,
      solution: [String.raw`$1$ atm $= 101325$ Pa, so $2$ atm $= 2 \times 101325 = 202650$ Pa.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q20',
      prompt: String.raw`The process in which a substance gains electrons is called what? (one word)`,
      answer: 'reduction',
      text: true,
      accept: ['reduced'],
      solution: [String.raw`OIL RIG: Reduction Is Gain of electrons.`],
    },

    // ── Long ──
    {
      type: 'long', level: 'hard',
      id: 'basics-q21',
      prompt: String.raw`$5.3$ g of anhydrous $\ce{Na2CO3}$ ($M = 106$ g/mol) is dissolved in water and made up to $250$ mL.`,
      parts: [
        { prompt: String.raw`(a) Find the number of moles of $\ce{Na2CO3}$.`, answer: '0.05', unit: 'mol', tol: 0.01 },
        { prompt: String.raw`(b) Find the molarity.`, answer: '0.2', unit: 'M', tol: 0.01 },
        { prompt: String.raw`(c) Find the normality ($n$-factor $= 2$).`, answer: '0.4', unit: 'N', tol: 0.01 },
        {
          prompt: String.raw`(d) Explain the difference between molarity and molality, and say which one is better for work at different temperatures.`,
          model: String.raw`Molarity is moles of solute per litre of solution; molality is moles of solute per kilogram of solvent. Volume of a solution changes with temperature (liquids expand on heating), so molarity changes slightly. Mass does not change with temperature, so molality stays the same. Molality is therefore preferred when temperature varies.`,
          points: ['Molarity: mol per litre of solution', 'Molality: mol per kg of solvent', 'Volume changes with temperature, mass does not', 'Molality is temperature-independent, so preferred'],
        },
      ],
      solution: [
        String.raw`(a) $n = 5.3/106 = 0.05$ mol.`,
        String.raw`(b) $V = 0.25$ L, molarity $= 0.05/0.25 = 0.2$ M.`,
        String.raw`(c) $N = 0.2 \times 2 = 0.4$ N.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'basics-q22',
      prompt: String.raw`Balance $\ce{MnO4^- + Fe^2+ -> Mn^2+ + Fe^3+}$ in acid medium by the ion-electron method.`,
      parts: [
        { prompt: String.raw`(a) How many electrons does one $\ce{MnO4^-}$ gain?`, answer: '5' },
        { prompt: String.raw`(b) How many $\ce{Fe^2+}$ ions react with one $\ce{MnO4^-}$?`, answer: '5' },
        { prompt: String.raw`(c) How many $\ce{H+}$ appear in the balanced equation?`, answer: '8' },
        {
          prompt: String.raw`(d) Write the steps of the ion-electron method you used.`,
          model: String.raw`Split into oxidation and reduction half-reactions. In each half, balance atoms other than O and H, then balance O by adding $\ce{H2O}$ and H by adding $\ce{H+}$. Balance charge by adding electrons. Multiply the halves so electrons lost equal electrons gained, then add and cancel. Final: $\ce{MnO4^- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$.`,
          points: ['Splits into two half-reactions', String.raw`Balances O with $\ce{H2O}$ and H with $\ce{H+}$`, 'Balances charge with electrons', 'Equalises electrons and adds the halves', 'Checks atoms and charge in the final equation'],
        },
      ],
      solution: [
        String.raw`Reduction half: $\ce{MnO4^- + 8H+ + 5e- -> Mn^2+ + 4H2O}$. (a) $5$ electrons. (c) $8$ $\ce{H+}$.`,
        String.raw`Oxidation half: $\ce{Fe^2+ -> Fe^3+ + e-}$. Multiply by $5$ to supply $5$ electrons. (b) $5$ $\ce{Fe^2+}$.`,
        String.raw`Sum: $\ce{MnO4^- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$. Charge: $+17 = +17$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'basics-q23',
      prompt: String.raw`$25$ mL of a ferrous sulphate solution needs $25$ mL of $0.02$ M $\ce{KMnO4}$ for complete oxidation in acid.`,
      parts: [
        { prompt: String.raw`(a) Moles of $\ce{MnO4^-}$ used (type like 5e-4).`, answer: '5e-4', unit: 'mol', tol: 0.01 },
        { prompt: String.raw`(b) Moles of $\ce{Fe^2+}$ oxidised.`, answer: '2.5e-3', unit: 'mol', tol: 0.01 },
        { prompt: String.raw`(c) Molarity of the ferrous sulphate solution.`, answer: '0.1', unit: 'M', tol: 0.01 },
        {
          prompt: String.raw`(d) Why is no separate indicator needed in this titration?`,
          model: String.raw`$\ce{MnO4^-}$ is deep purple and $\ce{Mn^2+}$ is almost colourless. While $\ce{Fe^2+}$ remains, each drop of $\ce{KMnO4}$ is decolourised. One drop in excess after the end point leaves a permanent light pink colour, so $\ce{KMnO4}$ acts as its own (self) indicator.`,
          points: [String.raw`$\ce{MnO4^-}$ is purple, $\ce{Mn^2+}$ nearly colourless`, 'Colour disappears while Fe(II) remains', 'First excess drop gives permanent pink: self-indicator'],
        },
      ],
      solution: [
        String.raw`(a) $n = 0.02 \times 0.025 = 5 \times 10^{-4}$ mol.`,
        String.raw`(b) $1\ \ce{MnO4^-} : 5\ \ce{Fe^2+}$, so $n(\ce{Fe^2+}) = 5 \times 5 \times 10^{-4} = 2.5 \times 10^{-3}$ mol.`,
        String.raw`(c) Molarity $= 2.5 \times 10^{-3}/0.025 = 0.1$ M.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'basics-q24',
      prompt: String.raw`$1$ mol of an ideal gas is kept at $27\,^\circ$C and $2$ atm. Use $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$.`,
      parts: [
        { prompt: String.raw`(a) Temperature in kelvin (take $273$).`, answer: '300', unit: 'K', tol: 0.01 },
        { prompt: String.raw`(b) Pressure in pascal.`, answer: '202650', unit: 'Pa', tol: 0.01 },
        { prompt: String.raw`(c) Volume in litres.`, answer: '12.31', unit: 'L', tol: 0.01 },
        {
          prompt: String.raw`(d) Why must temperature be put in kelvin (not $^\circ$C) in $pV = nRT$?`,
          model: String.raw`The gas laws are proportional to absolute temperature: volume is zero (in the ideal limit) at $0$ K, not at $0\,^\circ$C. Celsius has an arbitrary zero, so using it would give wrong ratios and even negative volumes. $R$ is also defined per kelvin.`,
          points: ['Gas laws are proportional to absolute temperature', 'Celsius zero is arbitrary (could give zero or negative values)', 'R is defined per kelvin'],
        },
      ],
      solution: [
        String.raw`(a) $T = 27 + 273 = 300$ K.`,
        String.raw`(b) $p = 2 \times 101325 = 202650$ Pa.`,
        String.raw`(c) $V = nRT/p = 8.314 \times 300/202650 = 0.01231\ \text{m}^3 = 12.31$ L.`,
        String.raw`(d) See the model answer.`,
      ],
    },
  ],
};

export default chapter;
