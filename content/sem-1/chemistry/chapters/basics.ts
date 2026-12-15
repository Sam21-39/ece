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
For an acid, $n$-factor = number of $\ce{H+}$ it gives; for a base, number of $\ce{OH-}$ it gives (or $\ce{H+}$ it accepts). $\ce{H2SO4}$ has $n$-factor $2$, so $0.1$ M $\ce{H2SO4}$ is $0.2$ N.`,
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
          graph: { kind: 'chem', preset: 'ph', values: { H: 0.00025 }, caption: String.raw`$[\ce{H+}] = 2.5 \times 10^{-4}$ M gives pH $3.602$. Each step of 1 in pH is a factor of 10 in $[\ce{H+}]$.` },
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
      choices: [String.raw`$6.022 \times 10^{23}\ \text{mol}^{-1}$`, String.raw`$6.022 \times 10^{22}\ \text{mol}^{-1}$`, String.raw`$3.011 \times 10^{23}\ \text{mol}^{-1}$`, String.raw`$6.022 \times 10^{24}\ \text{mol}^{-1}$`],
      answer: 0,
      solution: [String.raw`$N_A = 6.022 \times 10^{23}$ particles per mole. The others have the power of ten or the first figure wrong, so learn both parts of the number.`],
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
      type: 'mcq', level: 'medium',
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
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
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
      type: 'short', level: 'easy',
      id: 'basics-q17',
      prompt: String.raw`Find the oxidation number of Cr in $\ce{K2Cr2O7}$.`,
      answer: '6',
      solution: [String.raw`$2(+1) + 2x + 7(-2) = 0 \Rightarrow 2x = 12 \Rightarrow x = +6$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'basics-q18',
      prompt: String.raw`Find the oxidation number of S in $\ce{SO4^2-}$.`,
      answer: '6',
      solution: [String.raw`$x + 4(-2) = -2 \Rightarrow x = +6$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'basics-q19',
      prompt: String.raw`Convert a pressure of $2$ atm to pascal.`,
      answer: '202650',
      unit: 'Pa',
      tol: 0.01,
      solution: [String.raw`$1$ atm $= 101325$ Pa, so $2$ atm $= 2 \times 101325 = 202650$ Pa.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'basics-q20',
      prompt: String.raw`The process in which a substance gains electrons is called what? (one word)`,
      answer: 'reduction',
      text: true,
      accept: ['reduced'],
      solution: [String.raw`OIL RIG: Reduction Is Gain of electrons.`],
    },

    // ── Long ──
    {
      type: 'long', level: 'medium',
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
      type: 'long', level: 'medium',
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
    // ── Added: more practice across levels ──
    {
      type: 'mcq', level: 'medium',
      id: 'basics-q25',
      prompt: String.raw`In acid medium $\ce{KMnO4}$ is reduced to $\ce{Mn^2+}$. The normality of a $0.02$ M $\ce{KMnO4}$ solution used in acid medium is`,
      choices: ['$0.02$ N', '$0.04$ N', '$0.1$ N', '$0.14$ N'],
      answer: 2,
      solution: [String.raw`Mn goes from $+7$ to $+2$, so each $\ce{MnO4^-}$ takes $5$ electrons: $n$-factor $= 5$.`, String.raw`$N = 0.02 \times 5 = 0.1$ N.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q26',
      prompt: String.raw`$0.05$ g of $\ce{CaCO3}$ is dissolved in $500$ mL of water. Express the concentration in ppm (take $1$ ppm $= 1$ mg/L).`,
      answer: '100',
      unit: 'ppm',
      tol: 0.01,
      solution: [String.raw`Mass $= 0.05$ g $= 50$ mg.`, String.raw`Volume $= 500$ mL $= 0.5$ L.`, String.raw`Concentration $= 50/0.5 = 100$ mg/L $= 100$ ppm.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q27',
      prompt: String.raw`Find the (average) oxidation number of Fe in $\ce{Fe3O4}$. (A fraction like 5/2 is fine.)`,
      answer: '8/3',
      tol: 0.01,
      solution: [String.raw`Let the average O.N. of Fe be $x$. Sum $= 0$: $3x + 4(-2) = 0$.`, String.raw`$3x = 8 \Rightarrow x = +8/3 \approx +2.67$.`, String.raw`A fraction appears because $\ce{Fe3O4}$ is really $\ce{FeO.Fe2O3}$: one Fe(II) and two Fe(III). The average of $2, 3, 3$ is $8/3$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'basics-q28',
      prompt: String.raw`A solution has pH $4.7$. Find $[\ce{H+}]$ in mol/L. (Type like 2.0e-5.)`,
      answer: '1.995e-5',
      unit: 'M',
      tol: 0.01,
      solution: [String.raw`$[\ce{H+}] = 10^{-\text{pH}} = 10^{-4.7}$.`, String.raw`Split the power: $10^{-4.7} = 10^{0.3} \times 10^{-5}$.`, String.raw`$10^{0.3} = 1.995$ (antilog of $0.3$), so $[\ce{H+}] = 1.995 \times 10^{-5}$ M.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'basics-q29',
      prompt: String.raw`A $3.0$ M NaOH solution ($M = 40$ g/mol) has density $1.11$ g/mL. Find its molality (2 decimal places).`,
      hint: String.raw`Take exactly $1$ L of solution. Find its total mass, then subtract the mass of NaOH to get the mass of water.`,
      answer: '3.03',
      unit: 'mol/kg',
      tol: 0.01,
      solution: [String.raw`Take $1$ L $= 1000$ mL of solution. Mass $= 1000 \times 1.11 = 1110$ g.`, String.raw`Moles of NaOH $= 3.0$ mol, mass $= 3.0 \times 40 = 120$ g.`, String.raw`Mass of water $= 1110 - 120 = 990$ g $= 0.990$ kg.`, String.raw`Molality $= 3.0/0.990 = 3.03$ mol/kg.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'basics-q30',
      prompt: String.raw`What mass of $\ce{KMnO4}$ ($M = 158$ g/mol) is needed to make $250$ mL of a $0.1$ N solution for titrations in acid medium?`,
      answer: '0.79',
      unit: 'g',
      tol: 0.01,
      solution: [String.raw`In acid, $\ce{MnO4^- -> Mn^2+}$: $n$-factor $= 5$.`, String.raw`Molarity $= N/n\text{-factor} = 0.1/5 = 0.02$ M.`, String.raw`Moles needed $= 0.02 \times 0.250 = 0.005$ mol.`, String.raw`Mass $= 0.005 \times 158 = 0.79$ g.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'basics-q31',
      prompt: String.raw`Balance $\ce{Cr2O7^2- + I^- -> Cr^3+ + I2}$ in acid medium using the smallest whole numbers. The sum of all the coefficients (reactants and products, including $\ce{H+}$ and $\ce{H2O}$) is`,
      choices: ['$27$', '$29$', '$31$', '$33$'],
      answer: 3,
      solution: [String.raw`Reduction half: $\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$.`, String.raw`Oxidation half: $\ce{2I^- -> I2 + 2e-}$. Multiply by $3$: $\ce{6I^- -> 3I2 + 6e-}$.`, String.raw`Add: $\ce{Cr2O7^2- + 6I^- + 14H+ -> 2Cr^3+ + 3I2 + 7H2O}$. Charge: $-2 - 6 + 14 = +6$ and $2(+3) = +6$. ✓`, String.raw`Sum $= 1 + 6 + 14 + 2 + 3 + 7 = 33$.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'basics-q32',
      prompt: String.raw`In basic medium, permanganate oxidises iodide: $\ce{MnO4^- + I^- -> MnO2 + I2}$. Balance it with the smallest whole numbers. How many $\ce{OH-}$ ions appear in the balanced equation?`,
      hint: String.raw`Basic medium: balance O with $\ce{H2O}$ and H with $\ce{H2O}$ on one side and $\ce{OH-}$ on the other. Mn goes $+7 \to +4$.`,
      answer: '8',
      solution: [String.raw`Mn goes from $+7$ to $+4$: $3$ electrons gained. Reduction half in base: $\ce{MnO4^- + 2H2O + 3e- -> MnO2 + 4OH-}$. Check charge: $-1 - 3 = -4$ on both sides. ✓`, String.raw`Oxidation half: $\ce{2I^- -> I2 + 2e-}$.`, String.raw`Electrons: LCM of $3$ and $2$ is $6$. Multiply the Mn half by $2$ and the I half by $3$.`, String.raw`$\ce{2MnO4^- + 6I^- + 4H2O -> 2MnO2 + 3I2 + 8OH-}$. Charge: $-8 = -8$. ✓ So $8$ $\ce{OH-}$.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'basics-q33',
      prompt: String.raw`$0.49$ g of $\ce{K2Cr2O7}$ ($M = 294$ g/mol) is dissolved to make $100$ mL of solution. $20$ mL of this exactly oxidises the $\ce{Fe^2+}$ in $25$ mL of a Mohr's salt solution (acid medium). Find the molarity of $\ce{Fe^2+}$ in the Mohr's salt solution.`,
      answer: '0.08',
      unit: 'M',
      tol: 0.01,
      solution: [String.raw`Moles of dichromate in $100$ mL $= 0.49/294 = 1.667 \times 10^{-3}$ mol.`, String.raw`In $20$ mL: $1.667 \times 10^{-3} \times 20/100 = 3.333 \times 10^{-4}$ mol.`, String.raw`From $\ce{Cr2O7^2- + 6Fe^2+ + 14H+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$: $n(\ce{Fe^2+}) = 6 \times 3.333 \times 10^{-4} = 2.0 \times 10^{-3}$ mol.`, String.raw`Molarity $= 2.0 \times 10^{-3}/0.025 = 0.08$ M.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'basics-q34',
      prompt: String.raw`The average oxidation number of sulphur in sodium tetrathionate, $\ce{Na2S4O6}$, is`,
      choices: ['$+2$', '$+2.5$', '$+4$', '$+6$'],
      answer: 1,
      solution: [String.raw`$2(+1) + 4x + 6(-2) = 0$.`, String.raw`$2 + 4x - 12 = 0 \Rightarrow 4x = 10 \Rightarrow x = +2.5$.`, String.raw`It is only an average: the two end S atoms are $+5$ and the two middle S atoms are $0$, and $(5 + 5 + 0 + 0)/4 = 2.5$.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'basics-q35',
      prompt: String.raw`$100$ mL of $0.2$ M HCl is mixed with $50$ mL of $0.1$ M $\ce{H2SO4}$. Treat both acids as fully ionised.`,
      parts: [
        { prompt: String.raw`(a) Moles of $\ce{H+}$ from the HCl.`, answer: '0.02', unit: 'mol', tol: 0.01 },
        { prompt: String.raw`(b) Moles of $\ce{H+}$ from the $\ce{H2SO4}$.`, answer: '0.01', unit: 'mol', tol: 0.01 },
        { prompt: String.raw`(c) $[\ce{H+}]$ in the mixture.`, answer: '0.2', unit: 'M', tol: 0.01 },
        { prompt: String.raw`(d) pH of the mixture (2 decimal places).`, answer: '0.699', tol: 0.01 },
        { prompt: String.raw`(e) Volume of $0.1$ M NaOH needed to neutralise the whole mixture.`, answer: '300', unit: 'mL', tol: 0.01 },
      ],
      solution: [
        String.raw`(a) $n = 0.2 \times 0.100 = 0.02$ mol.`,
        String.raw`(b) $n(\ce{H2SO4}) = 0.1 \times 0.050 = 0.005$ mol; each gives $2\ \ce{H+}$, so $0.01$ mol.`,
        String.raw`(c) Total $\ce{H+} = 0.03$ mol in $150$ mL $= 0.15$ L, so $[\ce{H+}] = 0.03/0.15 = 0.2$ M.`,
        String.raw`(d) pH $= -\log 0.2 = -(\log 2 - 1) = 1 - 0.301 = 0.699$.`,
        String.raw`(e) Need $0.03$ mol $\ce{OH-}$: $V = 0.03/0.1 = 0.3$ L $= 300$ mL.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'basics-q36',
      prompt: String.raw`A $5.0$ L steel cylinder holds $8.0$ g of $\ce{O2}$ ($M = 32$ g/mol) at $27\,^\circ$C. Use $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$ and $T = 300$ K.`,
      parts: [
        { prompt: String.raw`(a) Moles of $\ce{O2}$.`, answer: '0.25', unit: 'mol', tol: 0.01 },
        { prompt: String.raw`(b) Pressure in pascal.`, answer: '124710', unit: 'Pa', tol: 0.01 },
        { prompt: String.raw`(c) Pressure in atm (2 decimal places).`, answer: '1.231', unit: 'atm', tol: 0.01 },
        { prompt: String.raw`(d) Number of $\ce{O2}$ molecules. (Type like 1.5e23.)`, answer: '1.5055e23', unit: 'molecules', tol: 0.01 },
        {
          prompt: String.raw`(e) A student put $V = 5$ (litres) straight into $p = nRT/V$ with $R = 8.314$. What goes wrong and how is it fixed?`,
          model: String.raw`$R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$ is in SI units, so volume must be in $\text{m}^3$: $5$ L $= 5 \times 10^{-3}\ \text{m}^3$. Using $5$ gives a pressure $1000$ times too small ($124.7$ instead of $124710$ Pa). Either convert $V$ to $\text{m}^3$, or use $R = 0.0821$ L atm mol$^{-1}$K$^{-1}$ with $V$ in litres to get $p$ in atm.`,
          points: [String.raw`With $R = 8.314$, $V$ must be in $\text{m}^3$`, String.raw`$5$ L $= 5 \times 10^{-3}\ \text{m}^3$; mistake gives $p$ $1000$ times too small`, String.raw`Alternative: $R = 0.0821$ L atm mol$^{-1}$K$^{-1}$ with litres gives atm`],
        },
      ],
      solution: [
        String.raw`(a) $n = 8.0/32 = 0.25$ mol.`,
        String.raw`(b) $V = 5.0 \times 10^{-3}\ \text{m}^3$. $p = \dfrac{0.25 \times 8.314 \times 300}{5.0 \times 10^{-3}} = 124710$ Pa.`,
        String.raw`(c) $p = 124710/101325 = 1.23$ atm.`,
        String.raw`(d) $N = 0.25 \times 6.022 \times 10^{23} = 1.51 \times 10^{23}$.`,
        String.raw`(e) See the model answer.`,
      ],
    },
  ],

  revision: [
    { front: String.raw`Moles from mass`, back: String.raw`$n = \dfrac{m}{M}$ (mass in g, molar mass in g/mol). Number of particles $= n \times N_A$, $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$.` },
    { front: String.raw`Molarity`, back: String.raw`Moles of solute per litre of solution: $\text{M} = n/V(\text{L})$. Changes slightly with temperature (volume changes).` },
    { front: String.raw`Molality`, back: String.raw`Moles of solute per kg of solvent: $m = n/\text{kg solvent}$. Does not change with temperature. Note: kg of solvent, not of solution.` },
    { front: String.raw`Normality`, back: String.raw`$N = \text{Molarity} \times n\text{-factor}$. $n$-factor: $\ce{H+}$ given (acid), $\ce{OH-}$ given (base), electrons per formula unit (redox, e.g. $5$ for $\ce{KMnO4}$ in acid).` },
    { front: String.raw`Dilution formula`, back: String.raw`$M_1V_1 = M_2V_2$: moles of solute stay the same when water is added. Both volumes in the same unit.` },
    { front: String.raw`ppm in water`, back: String.raw`For dilute water solutions, $1$ ppm $= 1$ mg of solute per litre.` },
    { front: String.raw`Log rules`, back: String.raw`$\log ab = \log a + \log b$, $\log(a/b) = \log a - \log b$, $\log a^n = n\log a$. $\ln x = 2.303\log x$.` },
    { front: String.raw`pH`, back: String.raw`$\text{pH} = -\log[\ce{H+}]$, so $[\ce{H+}] = 10^{-\text{pH}}$. Remember $\log 2 = 0.301$, $\log 3 = 0.477$.` },
    { front: String.raw`Unit conversions`, back: String.raw`$T(\text{K}) = t(^\circ\text{C}) + 273.15$; $1$ atm $= 101325$ Pa; $1$ L $= 10^{-3}\ \text{m}^3$; $1$ eV $= 1.602 \times 10^{-19}$ J.` },
    { front: String.raw`Gas constant $R$`, back: String.raw`$8.314\ \text{J mol}^{-1}\text{K}^{-1}$ (use SI: Pa, $\text{m}^3$) or $0.0821$ L atm mol$^{-1}$K$^{-1}$ (use L and atm). Common mistake: mixing litres with $8.314$.` },
    { front: String.raw`OIL RIG`, back: String.raw`Oxidation Is Loss of electrons, Reduction Is Gain. The species reduced is the oxidising agent; the species oxidised is the reducing agent.` },
    { front: String.raw`Oxidation number rules`, back: String.raw`Element $0$; O is $-2$ ($-1$ in peroxides); H is $+1$ ($-1$ in metal hydrides); sum $= 0$ for a molecule, $=$ charge for an ion.` },
    { front: String.raw`Ion-electron method (acid)`, back: String.raw`Split into halves; balance atoms other than O, H; O with $\ce{H2O}$; H with $\ce{H+}$; charge with $\ce{e-}$; equalise electrons; add and check atoms and charge.` },
    { front: String.raw`Key redox half-reactions`, back: String.raw`$\ce{MnO4^- + 8H+ + 5e- -> Mn^2+ + 4H2O}$
$\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$` },
  ],

  examSet: [
    {
      id: 'basics-ex1',
      marks: 5,
      prompt: String.raw`Define molarity and normality. $7.95$ g of anhydrous $\ce{Na2CO3}$ ($M = 106$ g/mol) is dissolved and made up to $500$ mL. Calculate the molarity and the normality of the solution.`,
      model: String.raw`Molarity is the number of moles of solute present in one litre of solution (unit mol/L). Normality is the number of gram-equivalents of solute in one litre of solution; $N = \text{Molarity} \times n\text{-factor}$.

Moles of $\ce{Na2CO3}$: $n = 7.95/106 = 0.075$ mol.
Volume $= 500$ mL $= 0.5$ L, so molarity $= 0.075/0.5 = 0.15$ M.
$\ce{Na2CO3}$ reacts with $2\ \ce{H+}$ ($\ce{CO3^2- + 2H+ -> H2O + CO2}$), so $n$-factor $= 2$.
Normality $= 0.15 \times 2 = 0.30$ N.`,
      points: ['Correct definition of molarity', 'Correct definition of normality (gram-equivalents per litre)', String.raw`$n = 0.075$ mol`, String.raw`Molarity $= 0.15$ M`, String.raw`$n$-factor $2$ with reason, normality $= 0.30$ N`],
    },
    {
      id: 'basics-ex2',
      marks: 5,
      prompt: String.raw`Balance the following equation in acid medium by the ion-electron method and identify the oxidising and reducing agents:
$$\ce{Cr2O7^2- + Fe^2+ -> Cr^3+ + Fe^3+}$$`,
      model: String.raw`Reduction half: $\ce{Cr2O7^2- -> 2Cr^3+}$. Balance O with water: $\ce{Cr2O7^2- -> 2Cr^3+ + 7H2O}$. Balance H: $\ce{Cr2O7^2- + 14H+ -> 2Cr^3+ + 7H2O}$. Charge: left $+12$, right $+6$, so add $6\ \ce{e-}$ to the left:
$$\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$$
Oxidation half: $\ce{Fe^2+ -> Fe^3+ + e-}$; multiply by $6$.
Add: $$\ce{Cr2O7^2- + 6Fe^2+ + 14H+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$$
Check charge: $-2 + 12 + 14 = +24$; $6 + 18 = +24$. ✓
$\ce{Cr2O7^2-}$ is reduced (Cr $+6 \to +3$), so it is the oxidising agent; $\ce{Fe^2+}$ is oxidised, so it is the reducing agent.`,
      points: [String.raw`Correct reduction half with $14\ \ce{H+}$, $7\ \ce{H2O}$, $6\ \ce{e-}$`, String.raw`Correct oxidation half $\ce{Fe^2+ -> Fe^3+ + e-}$`, 'Multiplies to equalise electrons', 'Correct final equation with charge check', String.raw`Oxidising agent $\ce{Cr2O7^2-}$, reducing agent $\ce{Fe^2+}$`],
    },
    {
      id: 'basics-ex3',
      marks: 5,
      prompt: String.raw`Find the oxidation number of the atom named in each: (i) P in $\ce{H3PO4}$ (ii) N in $\ce{NH4+}$ (iii) Cl in $\ce{ClO3^-}$ (iv) C in $\ce{HCHO}$ (v) Fe in $\ce{Fe3O4}$. Explain why the answer in (v) is a fraction.`,
      model: String.raw`(i) $3(+1) + x + 4(-2) = 0 \Rightarrow x = +5$.
(ii) $x + 4(+1) = +1 \Rightarrow x = -3$.
(iii) $x + 3(-2) = -1 \Rightarrow x = +5$.
(iv) $\ce{HCHO}$: $2(+1) + x + (-2) = 0 \Rightarrow x = 0$.
(v) $3x + 4(-2) = 0 \Rightarrow x = +8/3$.
The fraction is an average: $\ce{Fe3O4}$ is $\ce{FeO.Fe2O3}$, containing one Fe(II) and two Fe(III); $(2 + 3 + 3)/3 = 8/3$. Real atoms carry whole-number oxidation states.`,
      points: [String.raw`P $= +5$`, String.raw`N $= -3$`, String.raw`Cl $= +5$`, String.raw`C $= 0$`, String.raw`Fe $= +8/3$`, 'Explains average of Fe(II) and Fe(III)'],
    },
    {
      id: 'basics-ex4',
      marks: 15,
      prompt: String.raw`(a) Balance the reaction between permanganate and oxalate in acid medium by the ion-electron method, showing both half-reactions:
$$\ce{MnO4^- + C2O4^2- -> Mn^2+ + CO2}$$ [7]
(b) $25$ mL of an oxalic acid solution needs $20$ mL of $0.02$ M $\ce{KMnO4}$ for complete oxidation. Find the molarity of the oxalic acid solution. [5]
(c) Why is this titration done in dilute $\ce{H2SO4}$ and not in HCl? [3]`,
      model: String.raw`(a) Reduction half: $\ce{MnO4^- + 8H+ + 5e- -> Mn^2+ + 4H2O}$ (Mn $+7 \to +2$).
Oxidation half: $\ce{C2O4^2- -> 2CO2 + 2e-}$ (each C goes $+3 \to +4$, two C lose $2$ electrons).
LCM of $5$ and $2$ is $10$: multiply the Mn half by $2$ and the oxalate half by $5$.
$$\ce{2MnO4^- + 5C2O4^2- + 16H+ -> 2Mn^2+ + 10CO2 + 8H2O}$$
Check: O: $8 + 20 = 28$ left, $20 + 8 = 28$ right. Charge: $-2 - 10 + 16 = +4$ left, $+4$ right. ✓

(b) $n(\ce{MnO4^-}) = 0.02 \times 0.020 = 4.0 \times 10^{-4}$ mol.
Ratio $2 : 5$, so $n(\ce{C2O4^2-}) = \tfrac{5}{2} \times 4.0 \times 10^{-4} = 1.0 \times 10^{-3}$ mol.
Molarity $= 1.0 \times 10^{-3}/0.025 = 0.04$ M.

(c) $\ce{KMnO4}$ is a strong enough oxidising agent to oxidise $\ce{Cl-}$ of HCl to $\ce{Cl2}$, so some permanganate would be used up by HCl and the titre would be too high. $\ce{H2SO4}$ is not oxidised by permanganate, so it only supplies $\ce{H+}$. ($\ce{HNO3}$ is avoided because it is itself an oxidising agent.)`,
      points: [String.raw`Correct Mn half-reaction with $5\ \ce{e-}$`, String.raw`Correct oxalate half-reaction with $2\ \ce{e-}$`, String.raw`Balanced equation $\ce{2MnO4^- + 5C2O4^2- + 16H+ -> 2Mn^2+ + 10CO2 + 8H2O}$ with check`, String.raw`Moles of $\ce{MnO4^-}$ $= 4.0 \times 10^{-4}$`, String.raw`Uses $2:5$ ratio, oxalate $= 1.0 \times 10^{-3}$ mol`, String.raw`Molarity $= 0.04$ M`, String.raw`HCl is oxidised to $\ce{Cl2}$ by $\ce{KMnO4}$, giving a wrong titre`],
    },
    {
      id: 'basics-ex5',
      marks: 15,
      prompt: String.raw`(a) Define one mole. Find the number of molecules and the total number of atoms in $4.4$ g of $\ce{CO2}$. [5]
(b) $3.65$ g of HCl gas ($M = 36.5$ g/mol) is dissolved in water to make $500$ mL of solution. Find the molarity and the pH. [5]
(c) Find the volume occupied by $4.4$ g of $\ce{CO2}$ at $27\,^\circ$C and $1$ atm, treating it as an ideal gas ($R = 0.0821$ L atm mol$^{-1}$K$^{-1}$). [5]`,
      model: String.raw`(a) One mole is the amount of substance that contains $6.022 \times 10^{23}$ elementary particles (the Avogadro number).
$M(\ce{CO2}) = 12 + 2(16) = 44$ g/mol, so $n = 4.4/44 = 0.1$ mol.
Molecules $= 0.1 \times 6.022 \times 10^{23} = 6.022 \times 10^{22}$.
Each $\ce{CO2}$ has $3$ atoms: atoms $= 3 \times 6.022 \times 10^{22} = 1.807 \times 10^{23}$.

(b) $n = 3.65/36.5 = 0.1$ mol; $V = 0.5$ L; molarity $= 0.1/0.5 = 0.2$ M.
HCl is a strong acid, so $[\ce{H+}] = 0.2$ M.
pH $= -\log 0.2 = -(\log 2 - 1) = 1 - 0.301 = 0.70$.

(c) $T = 27 + 273 = 300$ K, $n = 0.1$ mol.
$V = \dfrac{nRT}{p} = \dfrac{0.1 \times 0.0821 \times 300}{1} = 2.46$ L.`,
      points: ['Definition of mole with Avogadro number', String.raw`$n = 0.1$ mol, molecules $= 6.022 \times 10^{22}$`, String.raw`Atoms $= 1.81 \times 10^{23}$ (times 3)`, String.raw`Molarity $= 0.2$ M`, String.raw`pH $= 0.70$ using $\log 2 = 0.301$`, String.raw`Temperature converted to $300$ K`, String.raw`$V = 2.46$ L`],
    },
  ],
};

export default chapter;
