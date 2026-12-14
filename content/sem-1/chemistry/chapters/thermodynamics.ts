import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'thermodynamics',
  title: 'Thermodynamics and equilibrium',
  blurb: 'First law, entropy, free energy and spontaneity, chemical potential, chemical and phase equilibrium, phase rule.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'first-law',
      title: 'First law and enthalpy',
      steps: [
        {
          text: String.raw`System = the part we study (say, gas in a cylinder). Surroundings = everything else.
- Open system: exchanges energy and matter (an open beaker).
- Closed system: energy only (a sealed flask).
- Isolated system: neither (an ideal thermos flask).`,
        },
        {
          text: String.raw`A state function depends only on the present state, not on the path taken: $U$, $H$, $S$, $G$, $p$, $V$, $T$. Heat $q$ and work $w$ are path functions: they depend on how the change is carried out.`,
        },
        {
          text: String.raw`First law (energy is conserved):
$$\Delta U = q + w$$
Sign convention (IUPAC): $q > 0$ when heat flows into the system; $w > 0$ when work is done on the system.
Example: a gas absorbs $500$ J of heat and does $200$ J of work on the surroundings. $\Delta U = +500 + (-200) = +300$ J.`,
        },
        {
          text: String.raw`Expansion work against a constant outside pressure $p_{\text{ext}}$:
$$w = -p_{\text{ext}}\,\Delta V$$
Example: a gas expands by $10$ L against $1$ atm. $\Delta V = 0.010\ \text{m}^3$, $p = 101325$ Pa.
$w = -101325 \times 0.010 = -1013$ J (the gas does work, so $w$ is negative).`,
        },
        {
          text: String.raw`Reversible isothermal expansion of an ideal gas (outside pressure always just below inside):
$$w = -nRT\ln\frac{V_2}{V_1}$$
This is the area under the $p$–$V$ curve. Example: $1$ mol at $300$ K, $10 \to 20$ L.
$w = -1 \times 8.314 \times 300 \times \ln 2 = -1729$ J.`,
          graph: {
            kind: 'plot',
            fns: ['2494/x'],
            xRange: [5, 40],
            yRange: [0, 500],
            shade: { a: 10, b: 'k' },
            slider: { label: 'V2 (L)', min: 11, max: 40, step: 1, value: 20 },
            caption: String.raw`Isotherm $p = nRT/V$ for $1$ mol at $300$ K ($p$ in kPa, $V$ in L). Shaded area $= -w$ in joules.`,
          },
        },
        {
          text: String.raw`For an ideal gas, $U$ depends only on $T$. So in an isothermal change $\Delta U = 0$, and then $q = -w$. In the example the gas absorbs $q = +1729$ J of heat.`,
        },
        {
          text: String.raw`Enthalpy $H = U + pV$. At constant pressure the heat absorbed equals the enthalpy change: $q_p = \Delta H$. At constant volume, $q_v = \Delta U$. That is why most chemistry (open beakers at $1$ atm) uses $\Delta H$.`,
        },
        {
          text: String.raw`For reactions with gases:
$$\Delta H = \Delta U + \Delta n_g RT$$
$\Delta n_g$ = moles of gaseous products $-$ moles of gaseous reactants.
Example: $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ at $298$ K. $\Delta n_g = 2 - 4 = -2$.
$\Delta H - \Delta U = -2 \times 8.314 \times 298 = -4955$ J $= -4.96$ kJ.`,
        },
        {
          text: String.raw`Hess's law: $\Delta H$ for a reaction is the same however many steps it is done in (because $H$ is a state function).
$\ce{C + O2 -> CO2}$: $\Delta H = -393.5$ kJ/mol.
$\ce{CO + 1/2 O2 -> CO2}$: $\Delta H = -283.0$ kJ/mol.
Subtract: $\ce{C + 1/2 O2 -> CO}$: $\Delta H = -393.5 - (-283.0) = -110.5$ kJ/mol.`,
        },
      ],
    },

    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'entropy',
      title: 'Entropy, second and third law',
      steps: [
        {
          text: String.raw`The first law says energy is conserved, but not which way a change goes. Heat flows from hot to cold, a gas fills an empty flask; the reverse never happens by itself. The second law explains this direction.`,
        },
        {
          text: String.raw`Statements of the second law:
- Kelvin–Planck: no engine working in a cycle can turn heat from one source completely into work.
- Clausius: heat cannot flow by itself from a colder body to a hotter one.
- Entropy form: in any spontaneous change, the entropy of the universe increases: $\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0$.`,
        },
        {
          text: String.raw`Entropy $S$ is a measure of disorder, or the number of ways the energy can be spread. Defined by
$$\Delta S = \frac{q_{\text{rev}}}{T}\qquad (\text{J/K})$$
Only reversible heat is used, even if the real process is irreversible (S is a state function).`,
        },
        {
          text: String.raw`Phase change at its normal temperature (reversible, constant $T$): $\Delta S = \Delta H/T$.
Melting ice: $\Delta H_{\text{fus}} = 6.01$ kJ/mol at $273$ K.
$$\Delta S_{\text{fus}} = \frac{6010}{273} = 22.0\ \text{J K}^{-1}\text{mol}^{-1}$$
Boiling water: $\Delta S_{\text{vap}} = 40700/373 = 109.1\ \text{J K}^{-1}\text{mol}^{-1}$. Solid $\to$ liquid $\to$ gas: entropy rises each time.`,
        },
        {
          text: String.raw`Isothermal expansion of an ideal gas: $q_{\text{rev}} = nRT\ln(V_2/V_1)$, so
$$\Delta S = nR\ln\frac{V_2}{V_1}$$
Doubling the volume of $1$ mol: $\Delta S = 8.314 \times \ln 2 = 5.76$ J/K.`,
          graph: {
            kind: 'plot',
            fns: ['8.314*log(x)'],
            xRange: [0.2, 10],
            yRange: [-15, 20],
            points: [{ x: 2, y: 5.763, label: 'doubled: 5.76 J/K' }],
            caption: String.raw`$\Delta S$ (J/K) for $1$ mol against $V_2/V_1$: expansion raises entropy, compression lowers it.`,
          },
        },
        {
          text: String.raw`Heating at constant pressure: $dq_{\text{rev}} = nC_p\,dT$, so $dS = nC_p\,dT/T$. Integrating:
$$\Delta S = nC_p\ln\frac{T_2}{T_1}$$
Example: $1$ mol water ($C_p = 75.3$ J K$^{-1}$mol$^{-1}$) from $298$ K to $348$ K.
$\Delta S = 75.3 \ln(348/298) = 75.3 \times 0.1551 = 11.68$ J/K.`,
        },
        {
          text: String.raw`Heat engines: a Carnot (ideal reversible) engine working between a hot source $T_h$ and a cold sink $T_c$ has the highest possible efficiency
$$\eta = 1 - \frac{T_c}{T_h}$$
Example: $T_h = 500$ K, $T_c = 300$ K: $\eta = 1 - 0.6 = 0.4$, i.e. $40\%$. No real engine does better.`,
        },
        {
          text: String.raw`Third law: the entropy of a perfectly crystalline pure substance is zero at $0$ K. This gives a true zero, so we can find absolute entropies $S^\circ$ of substances (unlike $H$ and $U$, where only changes are known).`,
        },
        {
          text: String.raw`Entropy change of a reaction from tables:
$$\Delta S^\circ_{\text{rxn}} = \sum S^\circ(\text{products}) - \sum S^\circ(\text{reactants})$$
Quick sign check: more moles of gas on the product side usually means $\Delta S > 0$ (example $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$).`,
        },
      ],
    },

    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'free-energy',
      title: 'Free energy and spontaneity',
      steps: [
        {
          text: String.raw`Using $\Delta S_{\text{univ}}$ means tracking the surroundings too. At constant $T$ and $p$, $\Delta S_{\text{surr}} = -\Delta H_{\text{sys}}/T$. So
$$\Delta S_{\text{univ}} = \Delta S - \frac{\Delta H}{T}$$
(all quantities for the system).`,
        },
        {
          text: String.raw`Multiply by $-T$:
$$-T\Delta S_{\text{univ}} = \Delta H - T\Delta S$$
Define the Gibbs free energy $G = H - TS$. At constant $T$: $\Delta G = \Delta H - T\Delta S = -T\Delta S_{\text{univ}}$.`,
        },
        {
          text: String.raw`Criterion at constant $T$ and $p$:
- $\Delta G < 0$: spontaneous.
- $\Delta G = 0$: at equilibrium.
- $\Delta G > 0$: not spontaneous (the reverse is).`,
        },
        {
          text: String.raw`The four sign cases of $\Delta G = \Delta H - T\Delta S$:
1. $\Delta H < 0$, $\Delta S > 0$: spontaneous at all $T$.
2. $\Delta H > 0$, $\Delta S < 0$: never spontaneous.
3. $\Delta H < 0$, $\Delta S < 0$: spontaneous at low $T$.
4. $\Delta H > 0$, $\Delta S > 0$: spontaneous at high $T$.`,
        },
        {
          text: String.raw`Case 4 example: $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $\Delta H = +178$ kJ/mol, $\Delta S = +161$ J K$^{-1}$mol$^{-1}$ $= 0.161$ kJ K$^{-1}$mol$^{-1}$.
At $298$ K: $\Delta G = 178 - 298 \times 0.161 = 178 - 48.0 = +130$ kJ/mol. Not spontaneous.`,
        },
        {
          text: String.raw`It becomes spontaneous above the temperature where $\Delta G = 0$:
$$T = \frac{\Delta H}{\Delta S} = \frac{178000}{161} = 1106\ \text{K}$$
That is why lime kilns run at about $900\,^\circ$C (about $1170$ K) and above.`,
          graph: {
            kind: 'plot',
            fns: ['178 - 0.161*x'],
            xRange: [0, 2000],
            yRange: [-150, 200],
            points: [{ x: 1106, y: 0, label: 'T = 1106 K' }, { x: 298, y: 130, label: '298 K: +130' }],
            caption: String.raw`$\Delta G$ (kJ/mol) against $T$ (K) for $\ce{CaCO3}$ decomposition: a straight line with slope $-\Delta S$, crossing zero at $\Delta H/\Delta S$.`,
          },
        },
        {
          text: String.raw`Meaning of $\Delta G$: at constant $T$ and $p$, $-\Delta G$ is the maximum useful (non-expansion) work the system can do. In a cell that work is electrical:
$$\Delta G = -nFE$$
($n$ = electrons transferred, $F = 96485$ C/mol, $E$ = cell EMF). More in the electrochemistry chapter.`,
        },
        {
          text: String.raw`Helmholtz free energy $A = U - TS$ plays the same role at constant $T$ and $V$: spontaneous if $\Delta A < 0$, and $-\Delta A$ is the maximum total work.`,
        },
        {
          text: String.raw`Standard free energy of a reaction from tables:
$$\Delta G^\circ_{\text{rxn}} = \sum \Delta_f G^\circ(\text{products}) - \sum \Delta_f G^\circ(\text{reactants})$$
$\Delta_f G^\circ$ of an element in its standard state is zero.`,
        },
      ],
    },

    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'chemical-potential',
      title: 'Chemical potential and chemical equilibrium',
      steps: [
        {
          text: String.raw`In a mixture, $G$ depends on $T$, $p$ and the amount $n_i$ of each substance. The chemical potential of substance $i$ is how much $G$ rises when a tiny amount of $i$ is added:
$$\mu_i = \left(\frac{\partial G}{\partial n_i}\right)_{T,\,p,\,n_{j \ne i}}$$
It is the partial molar Gibbs energy (unit J/mol).`,
        },
        {
          text: String.raw`At constant $T$ and $p$:
$$dG = \sum_i \mu_i\,dn_i, \qquad G = \sum_i n_i\mu_i$$
For a pure substance, $\mu$ is just the molar Gibbs energy $G/n$.`,
        },
        {
          text: String.raw`Gibbs–Duhem equation (at constant $T$, $p$): $\displaystyle\sum_i n_i\,d\mu_i = 0$. In a two-component mixture, if $\mu_1$ rises, $\mu_2$ must fall.`,
        },
        {
          text: String.raw`Matter flows from high $\mu$ to low $\mu$, just as heat flows from high $T$ to low $T$. Equilibrium between two phases $\alpha$ and $\beta$ needs equal chemical potential:
$$\mu_i(\alpha) = \mu_i(\beta)$$
Example: ice and water at $0\,^\circ$C, $1$ atm have equal $\mu$, so neither grows.`,
        },
        {
          text: String.raw`For an ideal gas at partial pressure $p$:
$$\mu = \mu^\circ + RT\ln\frac{p}{p^\circ}$$
$\mu^\circ$ is the value at $p^\circ = 1$ bar. In ideal solutions, $p/p^\circ$ is replaced by concentration or mole fraction (activity in general).`,
        },
        {
          text: String.raw`For a reaction $a\ce{A} + b\ce{B} \ce{<=>} c\ce{C} + d\ce{D}$: $\Delta G = c\mu_C + d\mu_D - a\mu_A - b\mu_B$. Putting in the expression for each $\mu$:
$$\Delta G = \Delta G^\circ + RT\ln Q, \qquad Q = \frac{p_C^c\,p_D^d}{p_A^a\,p_B^b}$$
$Q$ is the reaction quotient at that moment.`,
        },
        {
          text: String.raw`At equilibrium $\Delta G = 0$ and $Q = K$:
$$\Delta G^\circ = -RT\ln K$$
Example: $\Delta G^\circ = -10$ kJ/mol at $298$ K.
$$\ln K = \frac{10000}{8.314 \times 298} = 4.036, \qquad K = e^{4.036} = 56.6$$`,
        },
        {
          text: String.raw`Picture: for $\ce{A <=> B}$, $G$ of the mixture against extent of reaction has a minimum. The reaction runs downhill to the minimum from either side; the minimum is equilibrium. Move $\Delta G^\circ$ and watch the minimum shift.`,
          graph: {
            kind: 'plot',
            fns: ['k*x + 2.478*(x*log(x) + (1-x)*log(1-x))'],
            xRange: [0.001, 0.999],
            yRange: [-12, 8],
            slider: { label: 'ΔG° (kJ/mol)', min: -10, max: 10, step: 1, value: -3 },
            caption: String.raw`$G$ (kJ/mol, relative to pure A) against fraction converted to B at $298$ K. The minimum is at $K/(1+K)$.`,
          },
        },
        {
          text: String.raw`Direction from $Q$ and $K$:
- $Q < K$: $\Delta G < 0$, the forward reaction proceeds.
- $Q = K$: equilibrium.
- $Q > K$: $\Delta G > 0$, the reverse reaction proceeds.`,
        },
        {
          text: String.raw`$K_p$ and $K_c$: $K_p = K_c(RT)^{\Delta n_g}$. If $\Delta n_g = 0$ (for example $\ce{H2 + I2 <=> 2HI}$), $K_p = K_c$.`,
        },
        {
          text: String.raw`Effect of temperature (van't Hoff equation):
$$\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$
Example: $\Delta H^\circ = +50$ kJ/mol, $300 \to 310$ K:
$\ln(K_2/K_1) = -\dfrac{50000}{8.314}\left(\dfrac{1}{310} - \dfrac{1}{300}\right) = 0.647$, so $K_2/K_1 = 1.91$. Endothermic: $K$ grows with $T$.`,
        },
        {
          text: String.raw`Le Chatelier's principle: a system at equilibrium shifts to oppose a change. For $\ce{N2 + 3H2 <=> 2NH3}$ ($\Delta H < 0$): higher pressure favours $\ce{NH3}$ (fewer gas moles); higher temperature favours the reactants. Haber process compromise: about $200$ atm and $700$–$750$ K with an iron catalyst.`,
        },
      ],
    },

    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'phase-rule',
      title: 'Phase equilibrium and the phase rule',
      steps: [
        {
          text: String.raw`Phase ($P$): a part of a system that is uniform throughout and separated from other parts by a boundary.
- Ice, water, vapour: $3$ phases.
- Any mixture of gases: $1$ phase.
- Two immiscible liquids (oil and water): $2$ phases.
- Each solid: its own phase.`,
        },
        {
          text: String.raw`Component ($C$): the least number of independent chemical species needed to describe the composition of every phase.
Water system (ice, water, vapour all $\ce{H2O}$): $C = 1$.
$\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$: three species, one equation linking them, so $C = 3 - 1 = 2$.`,
        },
        {
          text: String.raw`Degrees of freedom ($F$): the number of variables (temperature, pressure, composition) that can be changed independently without changing the number of phases.`,
        },
        {
          text: String.raw`Gibbs phase rule:
$$F = C - P + 2$$
The "2" stands for temperature and pressure. It comes from equating the chemical potential of every component in every phase.`,
        },
        {
          text: String.raw`Water system ($C = 1$, so $F = 3 - P$):
- One phase (an area): $F = 2$, bivariant. Choose $T$ and $p$ freely.
- Two phases (a curve): $F = 1$, univariant. Choose $T$, then $p$ is fixed.
- Three phases (a point): $F = 0$, invariant.`,
        },
        {
          text: String.raw`Phase diagram of water:
- OA: vapour pressure curve (water $\ce{<=>}$ vapour). It ends at the critical point, $374\,^\circ$C and $218$ atm.
- OB: sublimation curve (ice $\ce{<=>}$ vapour).
- OC: fusion curve (ice $\ce{<=>}$ water).
- O: triple point, $0.01\,^\circ$C ($273.16$ K) and $4.58$ mm Hg (about $611$ Pa). All three phases coexist, $F = 0$.`,
        },
        {
          text: String.raw`Curve OC slopes backward (to the left as pressure rises): ice is less dense than water, so pressure lowers the melting point. That is why pressure helps ice melt. Most other substances (for example $\ce{CO2}$) have a forward-sloping fusion curve.`,
        },
        {
          text: String.raw`Dashed curve OA$'$ continues OA below the triple point: supercooled water, which is metastable (it freezes suddenly if disturbed).`,
        },
        {
          text: String.raw`The slope of a two-phase curve is given by the Clausius–Clapeyron equation (liquid $\ce{<=>}$ vapour, ideal vapour):
$$\ln\frac{p_2}{p_1} = \frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$`,
          graph: {
            kind: 'plot',
            fns: ['exp(-40700/8.314*(1/x - 1/373))'],
            xRange: [300, 400],
            yRange: [0, 2.5],
            points: [{ x: 373, y: 1, label: '1 atm at 373 K' }, { x: 363.1, y: 0.7, label: '0.7 atm at 363 K' }],
            caption: String.raw`Vapour pressure of water (atm) against $T$ (K) from Clausius–Clapeyron with $\Delta H_{\text{vap}} = 40.7$ kJ/mol.`,
          },
        },
        {
          text: String.raw`Example: at a hill station the pressure is $0.7$ atm. Water boils at $373$ K at $1$ atm, $\Delta H_{\text{vap}} = 40.7$ kJ/mol. Find the new boiling point $T_2$.
$$\frac{1}{T_2} = \frac{1}{373} - \frac{R\ln(0.7/1)}{\Delta H_{\text{vap}}} = 0.0026810 + \frac{8.314 \times 0.3567}{40700} = 0.0026810 + 0.0000729 = 0.0027539$$
$T_2 = 363.1$ K, about $90\,^\circ$C. Food cooks slowly, so a pressure cooker (raises $p$, raises boiling point) helps.`,
        },
        {
          text: String.raw`More phase-rule examples:
- $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$: $C = 2$, $P = 3$, $F = 2 - 3 + 2 = 1$. At each temperature the $\ce{CO2}$ pressure is fixed.
- $\ce{NH4Cl(s) <=> NH3(g) + HCl(g)}$ with no extra gas added: the gases are always in a $1:1$ ratio, so $C = 1$, $P = 2$, $F = 1$.`,
        },
        {
          text: String.raw`Reduced (condensed) phase rule: for solid–liquid systems (alloys), pressure has little effect and is kept fixed at $1$ atm, so
$$F' = C - P + 1$$
At a two-component eutectic point (solid A + solid B + liquid): $F' = 2 - 3 + 1 = 0$.`,
        },
      ],
    },
  ],

  questions: [
    // ── MCQ ──
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q01',
      prompt: String.raw`Which of these is not a state function?`,
      choices: ['Internal energy $U$', 'Enthalpy $H$', 'Work $w$', 'Entropy $S$'],
      answer: 2,
      solution: [String.raw`Work depends on the path (for example reversible vs irreversible expansion give different $w$), so it is a path function.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q02',
      prompt: String.raw`A system that exchanges neither energy nor matter with its surroundings is`,
      choices: ['open', 'closed', 'isolated', 'adiabatic only'],
      answer: 2,
      solution: [String.raw`Isolated: no exchange of energy or matter.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q03',
      prompt: String.raw`For the isothermal expansion of an ideal gas,`,
      choices: ['$\\Delta U = 0$', '$q = 0$', '$w = 0$', '$\\Delta S = 0$'],
      answer: 0,
      solution: [String.raw`$U$ of an ideal gas depends only on $T$. Constant $T$ means $\Delta U = 0$ (and $q = -w$).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q04',
      prompt: String.raw`A reaction with $\Delta H < 0$ and $\Delta S > 0$ is`,
      choices: ['never spontaneous', 'spontaneous only at high T', 'spontaneous only at low T', 'spontaneous at all T'],
      answer: 3,
      solution: [String.raw`$\Delta G = \Delta H - T\Delta S$: negative $\Delta H$ and $-T\Delta S < 0$ make $\Delta G < 0$ at every $T$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q05',
      prompt: String.raw`The third law of thermodynamics says that at $0$ K`,
      choices: ['the enthalpy of every substance is zero', 'the entropy of a perfect crystal is zero', 'all gases liquefy', 'the free energy is zero'],
      answer: 1,
      solution: [String.raw`Third law: $S = 0$ for a perfectly crystalline pure substance at absolute zero.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q06',
      prompt: String.raw`The chemical potential $\mu_i$ is defined as`,
      choices: [String.raw`$(\partial H/\partial n_i)_{S,p}$`, String.raw`$(\partial G/\partial n_i)_{T,p,n_j}$`, String.raw`$(\partial G/\partial T)_p$`, String.raw`$(\partial U/\partial V)_T$`],
      answer: 1,
      solution: [String.raw`$\mu_i$ is the partial molar Gibbs energy: $(\partial G/\partial n_i)$ at constant $T$, $p$ and other amounts.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q07',
      prompt: String.raw`If $Q > K$ for a reaction mixture, then`,
      choices: ['the forward reaction proceeds', 'the reverse reaction proceeds', 'the system is at equilibrium', 'K changes'],
      answer: 1,
      solution: [String.raw`$\Delta G = RT\ln(Q/K) > 0$ when $Q > K$, so the reverse reaction is spontaneous.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q08',
      prompt: String.raw`At the triple point of water, the number of degrees of freedom is`,
      choices: ['$0$', '$1$', '$2$', '$3$'],
      answer: 0,
      solution: [String.raw`$F = C - P + 2 = 1 - 3 + 2 = 0$: invariant.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q09',
      prompt: String.raw`The fusion curve of water slopes backward (melting point falls with pressure) because`,
      choices: ['ice is denser than water', 'ice is less dense than water', 'water has a high boiling point', 'ice has zero entropy'],
      answer: 1,
      solution: [String.raw`Ice occupies more volume than the same mass of water, so increased pressure favours the liquid and lowers the melting point.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'thermodynamics-q10',
      prompt: String.raw`For $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $\Delta H < 0$. The yield of $\ce{NH3}$ increases with`,
      choices: ['higher T and lower p', 'lower T and higher p', 'higher T and higher p', 'lower T and lower p'],
      answer: 1,
      solution: [String.raw`Exothermic: low $T$ favours products. $4$ gas moles $\to 2$: high $p$ favours products (Le Chatelier).`],
    },

    // ── Short ──
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q11',
      prompt: String.raw`A gas absorbs $500$ J of heat and does $200$ J of work on the surroundings. Find $\Delta U$.`,
      answer: '300',
      unit: 'J',
      tol: 0.01,
      solution: [String.raw`$q = +500$ J, $w = -200$ J (work done by the system).`, String.raw`$\Delta U = q + w = 500 - 200 = 300$ J.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q12',
      prompt: String.raw`$1$ mol of an ideal gas expands reversibly and isothermally at $300$ K from $10$ L to $20$ L. Find $w$.`,
      answer: '-1728.8',
      unit: 'J',
      tol: 0.01,
      solution: [String.raw`$w = -nRT\ln(V_2/V_1) = -1 \times 8.314 \times 300 \times \ln 2$.`, String.raw`$= -2494.2 \times 0.6931 = -1729$ J.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q13',
      prompt: String.raw`For $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ at $298$ K, find $\Delta H - \Delta U$ in kJ/mol.`,
      answer: '-4.955',
      unit: 'kJ/mol',
      tol: 0.01,
      solution: [String.raw`$\Delta n_g = 2 - (1 + 3) = -2$.`, String.raw`$\Delta H - \Delta U = \Delta n_g RT = -2 \times 8.314 \times 298 = -4955$ J/mol $= -4.96$ kJ/mol.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q14',
      prompt: String.raw`Find the entropy of fusion of ice. $\Delta H_{\text{fus}} = 6.01$ kJ/mol at $273$ K.`,
      answer: '22.01',
      unit: 'J/(K mol)',
      tol: 0.01,
      solution: [String.raw`$\Delta S = \Delta H/T = 6010/273 = 22.0$ J K$^{-1}$mol$^{-1}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q15',
      prompt: String.raw`$1$ mol of water ($C_p = 75.3$ J K$^{-1}$mol$^{-1}$) is heated from $298$ K to $348$ K. Find $\Delta S$.`,
      answer: '11.68',
      unit: 'J/K',
      tol: 0.01,
      solution: [String.raw`$\Delta S = nC_p\ln(T_2/T_1) = 75.3\ln(348/298)$.`, String.raw`$= 75.3 \times 0.1551 = 11.68$ J/K.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q16',
      prompt: String.raw`A Carnot engine works between $500$ K and $300$ K. Find its efficiency as a percentage.`,
      answer: '40',
      unit: '%',
      tol: 0.01,
      solution: [String.raw`$\eta = 1 - T_c/T_h = 1 - 300/500 = 0.4 = 40\%$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q17',
      prompt: String.raw`For a reaction, $\Delta H = +178$ kJ/mol and $\Delta S = +161$ J K$^{-1}$mol$^{-1}$. Above what temperature is it spontaneous?`,
      answer: '1105.6',
      unit: 'K',
      tol: 0.01,
      solution: [String.raw`$\Delta G = 0$ when $T = \Delta H/\Delta S = 178000/161 = 1106$ K.`, String.raw`Above this, $T\Delta S > \Delta H$, so $\Delta G < 0$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q18',
      prompt: String.raw`$\Delta G^\circ = -10$ kJ/mol at $298$ K. Find the equilibrium constant $K$.`,
      answer: '56.61',
      tol: 0.02,
      solution: [String.raw`$\ln K = -\Delta G^\circ/RT = 10000/(8.314 \times 298) = 4.036$.`, String.raw`$K = e^{4.036} = 56.6$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q19',
      prompt: String.raw`$K = 1000$ at $298$ K. Find $\Delta G^\circ$ in kJ/mol.`,
      answer: '-17.11',
      unit: 'kJ/mol',
      tol: 0.01,
      solution: [String.raw`$\Delta G^\circ = -RT\ln K = -8.314 \times 298 \times \ln 1000$.`, String.raw`$= -2477.6 \times 6.908 = -17115$ J/mol $= -17.1$ kJ/mol.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'thermodynamics-q20',
      prompt: String.raw`The relation $F = C - P + 2$ is known as the Gibbs ______. (two words)`,
      answer: 'phase rule',
      text: true,
      accept: ['phase-rule'],
      solution: [String.raw`$F = C - P + 2$ is the Gibbs phase rule.`],
    },

    // ── Long ──
    {
      type: 'long', level: 'hard',
      id: 'thermodynamics-q21',
      prompt: String.raw`$2$ mol of an ideal gas expands reversibly and isothermally at $300$ K from $5$ L to $50$ L.`,
      parts: [
        { prompt: String.raw`(a) Find the work $w$.`, answer: '-11486', unit: 'J', tol: 0.01 },
        { prompt: String.raw`(b) Find the heat $q$ absorbed.`, answer: '11486', unit: 'J', tol: 0.01 },
        { prompt: String.raw`(c) Find $\Delta S$ of the gas.`, answer: '38.29', unit: 'J/K', tol: 0.01 },
        {
          prompt: String.raw`(d) Explain why $\Delta U = 0$ here, and why $\Delta S$ is positive although the temperature is constant.`,
          model: String.raw`For an ideal gas there are no forces between molecules, so $U$ depends only on temperature; at constant $T$, $\Delta U = 0$ and the first law gives $q = -w$. Entropy rises because the gas spreads into a larger volume: there are more ways to arrange the molecules (more disorder). Quantitatively $\Delta S = q_{\text{rev}}/T = nR\ln(V_2/V_1) > 0$ since $V_2 > V_1$.`,
          points: [String.raw`$U$ of ideal gas depends only on $T$`, String.raw`So $\Delta U = 0$ and $q = -w$`, 'Larger volume, more arrangements (disorder)', String.raw`$\Delta S = nR\ln(V_2/V_1) > 0$`],
        },
      ],
      solution: [
        String.raw`(a) $w = -nRT\ln(V_2/V_1) = -2 \times 8.314 \times 300 \times \ln 10 = -4988.4 \times 2.3026 = -11486$ J.`,
        String.raw`(b) $\Delta U = 0$, so $q = -w = +11486$ J.`,
        String.raw`(c) $\Delta S = q_{\text{rev}}/T = 11486/300 = 38.29$ J/K (same as $nR\ln 10$).`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'thermodynamics-q22',
      prompt: String.raw`For $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$: $\Delta H^\circ = +178$ kJ/mol, $\Delta S^\circ = +161$ J K$^{-1}$mol$^{-1}$ (assume both constant).`,
      parts: [
        { prompt: String.raw`(a) Find $\Delta G^\circ$ at $298$ K.`, answer: '130.0', unit: 'kJ/mol', tol: 0.01 },
        { prompt: String.raw`(b) Find the temperature at which $\Delta G^\circ = 0$.`, answer: '1105.6', unit: 'K', tol: 0.01 },
        { prompt: String.raw`(c) Find $\Delta G^\circ$ at $1200$ K.`, answer: '-15.2', unit: 'kJ/mol', tol: 0.01 },
        {
          prompt: String.raw`(d) Explain, using $\Delta G = \Delta H - T\Delta S$, why limestone decomposes only on strong heating.`,
          model: String.raw`$\Delta H$ is positive (endothermic), which opposes the reaction, while $\Delta S$ is positive (one mole of gas is formed), which favours it. At low $T$ the $\Delta H$ term wins and $\Delta G > 0$. As $T$ increases, $T\Delta S$ grows until it exceeds $\Delta H$ above $T = \Delta H/\Delta S \approx 1106$ K, making $\Delta G < 0$. So kilns must run hotter than about $1106$ K.`,
          points: [String.raw`$\Delta H > 0$ opposes, $\Delta S > 0$ (gas formed) favours`, String.raw`Low $T$: $\Delta G > 0$`, String.raw`High $T$: $T\Delta S > \Delta H$ so $\Delta G < 0$`, String.raw`Crossover $T = \Delta H/\Delta S \approx 1106$ K`],
        },
      ],
      solution: [
        String.raw`(a) $\Delta G^\circ = 178 - 298 \times 0.161 = 178 - 47.98 = 130.0$ kJ/mol.`,
        String.raw`(b) $T = 178000/161 = 1106$ K.`,
        String.raw`(c) $\Delta G^\circ = 178 - 1200 \times 0.161 = 178 - 193.2 = -15.2$ kJ/mol.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'thermodynamics-q23',
      prompt: String.raw`For a gas reaction at $298$ K, $\Delta G^\circ = -10$ kJ/mol. Use $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$.`,
      parts: [
        { prompt: String.raw`(a) Find $K$.`, answer: '56.61', tol: 0.02 },
        { prompt: String.raw`(b) At some moment $Q = 100$. Find $\Delta G$ in kJ/mol.`, answer: '1.41', unit: 'kJ/mol', tol: 0.02 },
        { prompt: String.raw`(c) If $\Delta H^\circ = +50$ kJ/mol, find $K_2/K_1$ for $300 \to 310$ K.`, answer: '1.909', tol: 0.01 },
        {
          prompt: String.raw`(d) Using chemical potential, explain why $\Delta G = 0$ at equilibrium and which way the reaction goes in (b).`,
          model: String.raw`$\Delta G = \sum \nu_i\mu_i$ (products minus reactants). With $\mu_i = \mu_i^\circ + RT\ln p_i$, this becomes $\Delta G = \Delta G^\circ + RT\ln Q$. The reaction moves in the direction that lowers $G$; it stops when $G$ is a minimum, where $\sum \nu_i\mu_i = 0$, i.e. $\Delta G = 0$ and $Q = K$. In (b), $Q = 100 > K = 56.6$, so $\Delta G > 0$ and the reverse reaction proceeds until $Q$ falls to $K$.`,
          points: [String.raw`$\Delta G = \sum \nu_i \mu_i$`, String.raw`Leads to $\Delta G = \Delta G^\circ + RT\ln Q$`, String.raw`Equilibrium at minimum $G$: $\Delta G = 0$, $Q = K$`, String.raw`(b): $Q > K$, $\Delta G > 0$, reverse reaction`],
        },
      ],
      solution: [
        String.raw`(a) $\ln K = 10000/(8.314 \times 298) = 4.036$, $K = 56.6$.`,
        String.raw`(b) $\Delta G = \Delta G^\circ + RT\ln Q = -10 + (8.314 \times 298/1000)\ln 100 = -10 + 2.478 \times 4.605 = -10 + 11.41 = +1.41$ kJ/mol.`,
        String.raw`(c) $\ln(K_2/K_1) = -(50000/8.314)(1/310 - 1/300) = 0.647$, so $K_2/K_1 = 1.91$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'thermodynamics-q24',
      prompt: String.raw`Phase equilibria of water. ($\Delta H_{\text{vap}} = 40.7$ kJ/mol, normal boiling point $373$ K)`,
      parts: [
        { prompt: String.raw`(a) Degrees of freedom on the vapour pressure curve.`, answer: '1' },
        { prompt: String.raw`(b) Degrees of freedom for $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ (a different system).`, answer: '1' },
        { prompt: String.raw`(c) Boiling point of water where the pressure is $0.7$ atm.`, answer: '363.1', unit: 'K', tol: 0.01 },
        {
          prompt: String.raw`(d) Draw (describe) the phase diagram of water: name the curves, areas and triple point, and apply the phase rule to each.`,
          model: String.raw`Three areas: ice, liquid water, vapour; in each $P = 1$, $F = 1 - 1 + 2 = 2$ (bivariant). Curves: OA vapour pressure (water–vapour, ends at critical point $374\,^\circ$C, $218$ atm), OB sublimation (ice–vapour), OC fusion (ice–water, slopes backward because ice is less dense than water); on each $P = 2$, $F = 1$ (univariant). Triple point O at $0.01\,^\circ$C and $4.58$ mm Hg where all three phases coexist: $P = 3$, $F = 0$ (invariant). OA$'$ (metastable supercooled water) extends OA below O.`,
          points: ['Three areas with F = 2', 'Curves OA, OB, OC named with the phases they separate, F = 1', 'Triple point 0.01 °C, 4.58 mm Hg, F = 0', 'Fusion curve slopes backward: ice less dense', 'Mentions critical point or metastable curve'],
        },
      ],
      solution: [
        String.raw`(a) $C = 1$, $P = 2$: $F = 1 - 2 + 2 = 1$.`,
        String.raw`(b) $C = 2$, $P = 3$ (two solids, one gas): $F = 2 - 3 + 2 = 1$.`,
        String.raw`(c) $1/T_2 = 1/373 - R\ln 0.7/\Delta H = 0.0026810 + 8.314 \times 0.3567/40700 = 0.0027539$, $T_2 = 363.1$ K.`,
        String.raw`(d) See the model answer.`,
      ],
    },
  ],
};

export default chapter;
