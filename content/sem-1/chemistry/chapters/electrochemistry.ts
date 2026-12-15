import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'electrochemistry',
  title: 'Electrochemistry and Corrosion',
  blurb: 'Electrode potential, Nernst equation, cells and conductance, batteries, fuel cells, corrosion and its prevention.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'electrode-potential',
      title: 'Electrode potential and the electrochemical series',
      steps: [
        {
          text: String.raw`Electrochemistry links chemical reactions with electricity. A cell turns a redox reaction into electric current; electrolysis uses current to drive a reaction.
Recap: oxidation = loss of electrons, reduction = gain of electrons. Oxidation happens at the anode, reduction at the cathode.`,
        },
        {
          text: String.raw`Dip a zinc rod in $\ce{ZnSO4}$ solution. A few $\ce{Zn}$ atoms leave as $\ce{Zn^2+}$ ions, leaving electrons on the rod:
$$\ce{Zn -> Zn^2+ + 2e-}$$
The rod becomes negative and the solution near it positive. This charge separation (the electrical double layer) gives a potential difference called the electrode potential. It cannot be measured alone; we always measure it against another electrode.`,
        },
        {
          text: String.raw`Reference: the Standard Hydrogen Electrode (SHE). A platinum foil coated with platinum black, in $1$ M $\ce{H+}$, with $\ce{H2}$ gas bubbled at $1$ bar, at $298$ K:
$$\ce{2H+(aq) + 2e- <=> H2(g)}$$
By agreement its potential is exactly $E^\circ = 0.00$ V.`,
        },
        {
          text: String.raw`Standard reduction potential $E^\circ$: potential of an electrode (1 M ions, 1 bar gas, 298 K) measured against SHE, written as a reduction. Example: a zinc electrode joined to SHE gives $0.76$ V and zinc is the negative side (it is oxidised). So
$$\ce{Zn^2+ + 2e- -> Zn} \qquad E^\circ = -0.76\ \text{V}$$
Copper is the positive side against SHE: $E^\circ(\ce{Cu^2+}/\ce{Cu}) = +0.34$ V.`,
        },
        {
          text: String.raw`Electrochemical series: electrodes listed by standard reduction potential.
$$\begin{array}{l|r} \text{Half-reaction} & E^\circ\ (\text{V}) \\ \hline \ce{Li+ + e- -> Li} & -3.04 \\ \ce{Mg^2+ + 2e- -> Mg} & -2.37 \\ \ce{Al^3+ + 3e- -> Al} & -1.66 \\ \ce{Zn^2+ + 2e- -> Zn} & -0.76 \\ \ce{Fe^2+ + 2e- -> Fe} & -0.44 \\ \ce{2H+ + 2e- -> H2} & 0.00 \\ \ce{Cu^2+ + 2e- -> Cu} & +0.34 \\ \ce{Ag+ + e- -> Ag} & +0.80 \\ \ce{Cl2 + 2e- -> 2Cl-} & +1.36 \\ \ce{F2 + 2e- -> 2F-} & +2.87 \end{array}$$`,
        },
        {
          text: String.raw`Reading the series:
- More negative $E^\circ$: metal loses electrons easily, a stronger reducing agent ($\ce{Li}$ is the strongest here).
- More positive $E^\circ$: ion grabs electrons easily, a stronger oxidising agent ($\ce{F2}$ is the strongest).
- Metals above hydrogen (negative $E^\circ$) displace $\ce{H2}$ from dilute acids. Copper and silver do not.
- A metal displaces a metal below it from its salt solution: $\ce{Zn + CuSO4 -> ZnSO4 + Cu}$.`,
        },
        {
          text: String.raw`Galvanic (voltaic) cell: the Daniell cell. A zinc rod in $\ce{ZnSO4}$ and a copper rod in $\ce{CuSO4}$, joined by a wire and a salt bridge.
- Anode (negative): $\ce{Zn -> Zn^2+ + 2e-}$
- Cathode (positive): $\ce{Cu^2+ + 2e- -> Cu}$
- Overall: $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$
Electrons flow in the wire from zinc to copper.`,
          graph: { kind: 'chem', preset: 'cell', values: { zn: 1, cu: 1 }, caption: String.raw`Standard Daniell cell, both solutions $1$ M: $E = 1.10\ \text{V}$.` },
        },
        {
          text: String.raw`Salt bridge: a U-tube of $\ce{KCl}$ or $\ce{KNO3}$ in agar jelly. It
- completes the circuit by letting ions move between the two beakers, and
- keeps each solution electrically neutral (otherwise charge builds up and the current stops).
It also reduces the liquid junction potential.`,
        },
        {
          text: String.raw`Cell notation: anode on the left, cathode on the right. A single line $|$ is a phase boundary, a double line $||$ is the salt bridge.
$$\ce{Zn(s) | Zn^2+(1 M) || Cu^2+(1 M) | Cu(s)}$$`,
        },
        {
          text: String.raw`Standard cell EMF: use the reduction potentials as listed.
$$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$$
Daniell cell:
$$E^\circ_{\text{cell}} = 0.34 - (-0.76) = 0.34 + 0.76 = 1.10\ \text{V}$$
Positive $E^\circ_{\text{cell}}$ means the reaction as written is spontaneous.`,
        },
        {
          text: String.raw`Predicting a reaction. Can copper displace silver from $\ce{AgNO3}$? Copper would be the anode, silver the cathode:
$$E^\circ_{\text{cell}} = 0.80 - 0.34 = +0.46\ \text{V} > 0 \quad\Rightarrow\quad \text{yes}$$
Can copper release $\ce{H2}$ from dilute $\ce{HCl}$? $E^\circ_{\text{cell}} = 0.00 - 0.34 = -0.34$ V $< 0$, so no.`,
        },
        {
          text: String.raw`SHE is awkward to use (gas, platinum black), so labs use secondary reference electrodes. The calomel electrode is $\ce{Hg | Hg2Cl2(s) | KCl(aq)}$; with saturated $\ce{KCl}$ its potential is about $+0.24$ V against SHE.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'nernst',
      title: 'Nernst equation, cell EMF, free energy',
      steps: [
        {
          text: String.raw`$E^\circ$ is for 1 M solutions. Real solutions are not 1 M. The Nernst equation gives the potential at any concentration:
$$E = E^\circ - \frac{RT}{nF}\ln Q$$
$n$ = electrons transferred, $F = 96485\ \text{C mol}^{-1}$ (Faraday constant), $Q$ = reaction quotient.`,
        },
        {
          text: String.raw`At $298$ K, change $\ln$ to $\log$ ($\ln x = 2.303\log x$) and put in the numbers:
$$\frac{2.303RT}{F} = \frac{2.303 \times 8.314 \times 298}{96485} = 0.0591\ \text{V}$$
So at $298$ K:
$$E = E^\circ - \frac{0.0591}{n}\log Q$$`,
        },
        {
          text: String.raw`For one electrode $\ce{M^{n+} + ne- -> M}$, the solid metal counts as 1, so $Q = 1/[\ce{M^{n+}}]$:
$$E = E^\circ - \frac{0.0591}{n}\log\frac{1}{[\ce{M^{n+}}]} = E^\circ + \frac{0.0591}{n}\log[\ce{M^{n+}}]$$
Example: $\ce{Cu^2+}/\ce{Cu}$ with $[\ce{Cu^2+}] = 0.01$ M:
$$E = 0.34 + \frac{0.0591}{2}\log(0.01) = 0.34 + 0.02955 \times (-2) = 0.34 - 0.0591 = 0.281\ \text{V}$$`,
          graph: {
            kind: 'plot',
            fns: ['0.34 + 0.0591/k*x'],
            xRange: [-4, 0],
            yRange: [0.1, 0.4],
            slider: { label: 'n', min: 1, max: 3, step: 1, value: 2 },
            caption: String.raw`$E$ against $\log[\ce{M^{n+}}]$ for $E^\circ = 0.34$ V: slope $0.0591/n$ volt per tenfold change.`,
          },
        },
        {
          text: String.raw`For a whole cell: write the overall reaction, then
$$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n}\log Q, \qquad Q = \frac{[\text{products}]}{[\text{reactants}]}$$
Leave out solids. Daniell cell: $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$, $n = 2$, so
$$E_{\text{cell}} = 1.10 - \frac{0.0591}{2}\log\frac{[\ce{Zn^2+}]}{[\ce{Cu^2+}]}$$`,
        },
        {
          text: String.raw`Worked example: $[\ce{Zn^2+}] = 1.0$ M, $[\ce{Cu^2+}] = 0.01$ M.
$$Q = \frac{1.0}{0.01} = 100, \qquad \log 100 = 2$$
$$E_{\text{cell}} = 1.10 - 0.02955 \times 2 = 1.10 - 0.0591 = 1.041\ \text{V}$$
Less $\ce{Cu^2+}$ (the reactant) means a smaller push, so a lower EMF.`,
          graph: { kind: 'chem', preset: 'cell', values: { zn: 1, cu: 0.01 }, caption: String.raw`$[\ce{Cu^2+}] = 0.01$ M: $E = 1.041\ \text{V}$. Raise $[\ce{Cu^2+}]$ or lower $[\ce{Zn^2+}]$ and the EMF rises.` },
        },
        {
          text: String.raw`EMF and free energy. The electrical work a cell can do equals the decrease in Gibbs energy:
$$\Delta G = -nFE_{\text{cell}}, \qquad \Delta G^\circ = -nFE^\circ_{\text{cell}}$$
Positive EMF gives negative $\Delta G$: spontaneous. Daniell cell:
$$\Delta G^\circ = -2 \times 96485 \times 1.10 = -212\,267\ \text{J mol}^{-1} \approx -212.3\ \text{kJ mol}^{-1}$$`,
        },
        {
          text: String.raw`Equilibrium constant. Also $\Delta G^\circ = -RT\ln K$. Set the two equal:
$$-nFE^\circ = -RT\ln K \;\Rightarrow\; \ln K = \frac{nFE^\circ}{RT} \;\Rightarrow\; \log K = \frac{nE^\circ}{0.0591}\ \text{at 298 K}$$
Daniell cell: $\log K = \dfrac{2 \times 1.10}{0.0591} = 37.2$, so $K \approx 1.7\times10^{37}$: the reaction goes practically to completion.`,
        },
        {
          text: String.raw`Concentration cell: the same electrode in two solutions of different concentration. $E^\circ_{\text{cell}} = 0$, and the dilute side is the anode:
$$E_{\text{cell}} = \frac{0.0591}{n}\log\frac{c_2}{c_1} \quad (c_2 > c_1)$$
Example: $\ce{Cu | Cu^2+(0.001 M) || Cu^2+(0.1 M) | Cu}$: $E = \frac{0.0591}{2}\log 100 = 0.0591$ V.`,
        },
        {
          text: String.raw`Measuring pH. A hydrogen electrode with $\ce{H2}$ at 1 bar: $\ce{2H+ + 2e- -> H2}$, $n = 2$, $Q = 1/[\ce{H+}]^2$:
$$E = 0 - \frac{0.0591}{2}\log\frac{1}{[\ce{H+}]^2} = 0.0591\log[\ce{H+}] = -0.0591\,\text{pH}$$
Example: $E = -0.2364$ V gives pH $= 0.2364/0.0591 = 4$. Practical pH meters use a glass electrode on the same principle.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'conductance',
      title: 'Conductance of electrolytes',
      steps: [
        {
          text: String.raw`Metals conduct by moving electrons. Electrolyte solutions conduct by moving ions. Ionic conduction carries matter and causes chemical change at the electrodes; it increases with temperature (ions move faster), while metallic conduction decreases with temperature.`,
        },
        {
          text: String.raw`Resistance of a conductor of length $l$ and area $A$:
$$R = \rho\frac{l}{A}$$
$\rho$ is resistivity ($\Omega$ cm). Conductance is the reverse: $G = 1/R$, unit siemens (S $= \Omega^{-1}$).`,
        },
        {
          text: String.raw`Conductivity (specific conductance) $\kappa = 1/\rho$. Rearranging $R = \rho l/A$:
$$\kappa = \frac{1}{R}\cdot\frac{l}{A} = G \times G^*$$
$G^* = l/A$ is the cell constant (unit $\text{cm}^{-1}$). $\kappa$ is in $\text{S cm}^{-1}$.`,
        },
        {
          text: String.raw`Measurement: the solution is placed in a conductivity cell (two platinised Pt plates) and its resistance is found with a Wheatstone bridge using AC, not DC, so that electrolysis and polarisation do not upset the reading. The cell constant is first found using standard $\ce{KCl}$ solution whose $\kappa$ is known.`,
        },
        {
          text: String.raw`Worked example: $0.1$ M $\ce{KCl}$ in a cell of constant $1.29\ \text{cm}^{-1}$ has $R = 100\ \Omega$.
$$\kappa = \frac{G^*}{R} = \frac{1.29}{100} = 0.0129\ \text{S cm}^{-1}$$`,
        },
        {
          text: String.raw`Molar conductivity $\Lambda_m$: conductivity per mole of electrolyte. With $\kappa$ in $\text{S cm}^{-1}$ and $c$ in $\text{mol L}^{-1}$ (1 L $= 1000\ \text{cm}^3$):
$$\Lambda_m = \frac{\kappa \times 1000}{c}\ \ \text{S cm}^2\text{mol}^{-1}$$
Same $\ce{KCl}$: $\Lambda_m = \dfrac{0.0129 \times 1000}{0.1} = 129\ \text{S cm}^2\text{mol}^{-1}$.`,
        },
        {
          text: String.raw`Effect of dilution:
- $\kappa$ decreases: fewer ions in each $\text{cm}^3$.
- $\Lambda_m$ increases: the ions are further apart and move more freely, and for weak electrolytes more molecules dissociate.
The limit at zero concentration is $\Lambda_m^\circ$ (limiting molar conductivity).`,
        },
        {
          text: String.raw`Strong electrolytes (e.g. $\ce{KCl}$, $\ce{HCl}$): $\Lambda_m$ falls only a little with concentration, in a straight line against $\sqrt{c}$:
$$\Lambda_m = \Lambda_m^\circ - A\sqrt{c}$$
Extend the line to $c = 0$ to get $\Lambda_m^\circ$. Weak electrolytes (e.g. $\ce{CH3COOH}$): $\Lambda_m$ is small at ordinary $c$ and shoots up only at very high dilution, so $\Lambda_m^\circ$ cannot be found this way.`,
          graph: {
            kind: 'plot',
            fns: ['150 - 90*x', '390*2*1.8e-5/(1.8e-5 + sqrt(1.8e-5^2 + 4*1.8e-5*x^2))'],
            xRange: [0, 0.35],
            yRange: [0, 400],
            caption: String.raw`$\Lambda_m$ against $\sqrt{c}$: strong electrolyte (straight line) and weak acid (steep rise near $c = 0$).`,
          },
        },
        {
          text: String.raw`Kohlrausch's law of independent migration: at infinite dilution each ion adds its own share:
$$\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$$
Use it to get $\Lambda_m^\circ$ of a weak acid from strong electrolytes:
$$\Lambda_m^\circ(\ce{CH3COOH}) = \Lambda_m^\circ(\ce{HCl}) + \Lambda_m^\circ(\ce{CH3COONa}) - \Lambda_m^\circ(\ce{NaCl})$$
With $426.2$, $91.0$, $126.5$: $426.2 + 91.0 - 126.5 = 390.7\ \text{S cm}^2\text{mol}^{-1}$.`,
        },
        {
          text: String.raw`Degree of dissociation of a weak electrolyte:
$$\alpha = \frac{\Lambda_m}{\Lambda_m^\circ}$$
Then the dissociation constant (Ostwald) is
$$K_a = \frac{c\alpha^2}{1 - \alpha}$$
Example: $0.1$ M acetic acid with $\Lambda_m = 5.2\ \text{S cm}^2\text{mol}^{-1}$: $\alpha = 5.2/390.7 = 0.0133$.`,
        },
        {
          text: String.raw`Application: conductometric titration of $\ce{HCl}$ with $\ce{NaOH}$. Conductance first falls (fast $\ce{H+}$ ions are replaced by slower $\ce{Na+}$), then rises after the end point (excess $\ce{OH-}$ and $\ce{Na+}$). The end point is where the two lines meet.`,
          graph: {
            kind: 'plot',
            fns: ['max(10 - 1.6*x, 2 + 0.6*(x - 5))'],
            xRange: [0, 10],
            yRange: [0, 11],
            points: [{ x: 5, y: 2, label: 'end point' }],
            caption: String.raw`Conductance against volume of $\ce{NaOH}$ added (mL).`,
          },
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'batteries',
      title: 'Batteries and fuel cells',
      steps: [
        {
          text: String.raw`A battery is one or more cells joined together to store chemical energy and give it out as electricity.
- Primary cell: the reaction cannot be reversed; throw away when used (dry cell).
- Secondary cell: rechargeable; passing current backwards reverses the reaction (lead-acid, Li-ion).`,
        },
        {
          text: String.raw`Dry cell (Leclanché cell), about $1.5$ V. The zinc container is the anode; a graphite rod surrounded by $\ce{MnO2}$ and carbon is the cathode; the electrolyte is a moist paste of $\ce{NH4Cl}$ and $\ce{ZnCl2}$.
- Anode: $\ce{Zn -> Zn^2+ + 2e-}$
- Cathode: $\ce{MnO2 + NH4+ + e- -> MnO(OH) + NH3}$`,
        },
        {
          text: String.raw`Lead-acid battery (car and inverter batteries). Anode: lead; cathode: lead packed with $\ce{PbO2}$; electrolyte: about 38% $\ce{H2SO4}$. On discharge:
- Anode: $\ce{Pb + SO4^2- -> PbSO4 + 2e-}$
- Cathode: $\ce{PbO2 + SO4^2- + 4H+ + 2e- -> PbSO4 + 2H2O}$
- Overall: $\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$`,
        },
        {
          text: String.raw`Each lead-acid cell gives about $2$ V, so a $12$ V battery has $6$ cells in series. On discharge $\ce{H2SO4}$ is used up and water forms, so the acid's density falls; a hydrometer reading shows the state of charge. Charging drives the reaction backwards and regenerates $\ce{Pb}$, $\ce{PbO2}$ and $\ce{H2SO4}$.`,
        },
        {
          text: String.raw`Nickel–cadmium cell: cadmium anode, $\ce{NiO(OH)}$ cathode, $\ce{KOH}$ electrolyte, about $1.2$ V. Rechargeable and long-lived, but cadmium is toxic, so it has largely been replaced.`,
        },
        {
          text: String.raw`Lithium-ion cell, about $3.7$ V: the battery in phones, laptops and electric scooters.
- Anode: graphite holding lithium ($\ce{Li_xC6}$).
- Cathode: a lithium metal oxide such as $\ce{LiCoO2}$ (or $\ce{LiFePO4}$).
- Electrolyte: a lithium salt such as $\ce{LiPF6}$ in an organic carbonate solvent, with a porous separator between the electrodes.`,
        },
        {
          text: String.raw`On discharge $\ce{Li+}$ ions leave the graphite, travel through the electrolyte and slot into the oxide, while electrons go round the outside circuit:
- Anode: $\ce{Li_xC6 -> 6C + xLi+ + xe-}$
- Cathode: $\ce{Li_{1-x}CoO2 + xLi+ + xe- -> LiCoO2}$
On charging the ions go back. Because $\ce{Li+}$ just shuttles to and fro it is called a rocking-chair battery.`,
        },
        {
          text: String.raw`Why Li-ion? Lithium is the lightest metal with the most negative $E^\circ$ ($-3.04$ V), so the cells give high voltage and high energy per kg; little self-discharge and no memory effect. Drawbacks: the organic electrolyte is flammable; overcharging, damage or heat can cause thermal runaway, so packs need a battery management system.`,
        },
        {
          text: String.raw`Energy stored = voltage $\times$ charge. A phone cell of $3.7$ V and $4000$ mAh:
$$4000\ \text{mAh} = 4\ \text{Ah}, \qquad E = 3.7 \times 4 = 14.8\ \text{Wh}$$`,
        },
        {
          text: String.raw`Fuel cell: a galvanic cell fed continuously with fuel and oxidant, so it never needs recharging. $\ce{H2}$–$\ce{O2}$ fuel cell with porous carbon electrodes holding a catalyst (Pt or Ni) and hot aqueous $\ce{KOH}$:
- Anode: $\ce{2H2 + 4OH- -> 4H2O + 4e-}$
- Cathode: $\ce{O2 + 2H2O + 4e- -> 4OH-}$
- Overall: $\ce{2H2 + O2 -> 2H2O}$, $E^\circ \approx 1.23$ V.`,
        },
        {
          text: String.raw`Fuel cell energy: per mole of $\ce{H2}$, $n = 2$:
$$\Delta G^\circ = -nFE^\circ = -2 \times 96485 \times 1.23 = -237\,353\ \text{J} \approx -237.4\ \text{kJ mol}^{-1}$$
With $\Delta H^\circ = -285.8\ \text{kJ mol}^{-1}$, the best possible efficiency is
$$\eta = \frac{\Delta G^\circ}{\Delta H^\circ} = \frac{237.4}{285.8} = 0.83 = 83\%$$
A heat engine burning the same fuel does far worse. Fuel cells powered the Apollo spacecraft, whose water came from the cell; the only product is water, so they are pollution-free.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'corrosion',
      title: 'Corrosion and its prevention',
      steps: [
        {
          text: String.raw`Corrosion is the slow destruction of a metal by chemical or electrochemical reaction with its surroundings. Rust on iron is hydrated iron(III) oxide, $\ce{Fe2O3.xH2O}$. Other examples: green coating on copper, tarnishing of silver. Humid, salty coastal air speeds it up.`,
        },
        {
          text: String.raw`Dry (chemical) corrosion: direct attack by gases like $\ce{O2}$ at the surface, often at high temperature, forming an oxide film. Whether the film protects depends on the Pilling–Bedworth ratio (volume of oxide / volume of metal used):
- Ratio less than 1 (e.g. $\ce{Na}$, $\ce{K}$, $\ce{Mg}$): porous film, corrosion continues.
- Ratio from 1 to about 2 (e.g. $\ce{Al}$, $\ce{Ni}$, $\ce{Cr}$): compact, non-porous film that protects the metal underneath.
- Ratio well above 2: the film is strained, cracks and flakes off, so it protects poorly.`,
        },
        {
          text: String.raw`Wet (electrochemical) corrosion: in the presence of water and an electrolyte, small anodic and cathodic areas form on the same metal, like tiny short-circuited cells.
Anode (iron dissolves):
$$\ce{Fe -> Fe^2+ + 2e-}$$
Electrons travel through the metal to the cathodic area.`,
        },
        {
          text: String.raw`Cathode reactions:
- Neutral or alkaline water with dissolved oxygen (most common): $\ce{O2 + 2H2O + 4e- -> 4OH-}$
- Acidic, aerated: $\ce{O2 + 4H+ + 4e- -> 2H2O}$
- Acidic, no oxygen (hydrogen evolution): $\ce{2H+ + 2e- -> H2}$`,
        },
        {
          text: String.raw`Forming rust: the ions meet in the solution.
$$\ce{Fe^2+ + 2OH- -> Fe(OH)2}$$
$$\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3}$$
$\ce{Fe(OH)3}$ loses water to give rust, $\ce{Fe2O3.xH2O}$. Rust forms away from the anode, so the pit where iron is eaten and the rust deposit can be in different places.`,
        },
        {
          text: String.raw`How strongly does iron want to corrode? In acidic aerated water: anode $\ce{Fe}/\ce{Fe^2+}$ ($-0.44$ V), cathode $\ce{O2}/\ce{H2O}$ ($+1.23$ V):
$$E^\circ_{\text{cell}} = 1.23 - (-0.44) = 1.67\ \text{V}$$
For $\ce{2Fe + O2 + 4H+ -> 2Fe^2+ + 2H2O}$, $n = 4$:
$$\Delta G^\circ = -4 \times 96485 \times 1.67 = -644.5\ \text{kJ}$$
Large and negative: corrosion is strongly spontaneous.`,
        },
        {
          text: String.raw`Galvanic corrosion: two different metals touching in an electrolyte. The more active metal (lower $E^\circ$) becomes the anode and corrodes. An iron screw in a copper sheet: iron corrodes. Zinc in contact with iron: zinc corrodes and the iron is saved. A small anode with a large cathode corrodes very fast.`,
        },
        {
          text: String.raw`Differential aeration corrosion: one metal, two oxygen levels. The part with LESS oxygen becomes the anode and corrodes. Examples:
- An iron pole half buried in soil or standing in water corrodes just below the surface.
- Waterline corrosion in tanks and ships.
- Pitting: dirt or a drop of water covers a spot, cutting off oxygen, so a deep pit forms there.`,
        },
        {
          text: String.raw`Factors that speed up corrosion:
- Metal: lower $E^\circ$ (more active), impurities, stressed areas.
- Environment: moisture, dissolved salts (sea water), acidic gases ($\ce{SO2}$, $\ce{CO2}$), higher temperature, low pH.
- Small anode area with large cathode area.`,
        },
        {
          text: String.raw`Protection 1: barriers and coatings.
- Paint, oil, grease, enamel, plastic: keep air and water out.
- Galvanising: coating iron with zinc. Zinc is anodic to iron, so even if scratched, zinc corrodes first and the iron stays safe.
- Tinning: coating with tin. Tin is cathodic to iron; if scratched, iron corrodes even faster. Used for food cans because tin is non-toxic.
- Electroplating with chromium or nickel.`,
        },
        {
          text: String.raw`Protection 2: cathodic protection: make the iron the cathode.
- Sacrificial anode: blocks of $\ce{Mg}$ or $\ce{Zn}$ connected to ship hulls, underground pipelines and water tanks corrode instead of the iron and are replaced from time to time.
- Impressed current: a DC source pushes current from an inert anode (e.g. graphite) through the soil into the pipeline, making it the cathode.`,
        },
        {
          text: String.raw`Protection 3: material choice and design.
- Alloying: stainless steel contains chromium, which forms a thin protective $\ce{Cr2O3}$ layer.
- Avoid joining dissimilar metals; if unavoidable, insulate them or keep the anode area large.
- Avoid crevices and corners where water collects.
- Corrosion inhibitors added to the water (e.g. in boilers and radiators).`,
        },
      ],
    },
  ],
  questions: [
    // ───────── MCQ ─────────
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m01',
      prompt: String.raw`The standard electrode potential of the standard hydrogen electrode is`,
      choices: ['$+1.00$ V', '$0.00$ V', '$-0.76$ V', '$+0.34$ V'],
      answer: 1,
      solution: [String.raw`By agreement the SHE is given $E^\circ = 0.00$ V at all temperatures; all other potentials are measured against it.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m02',
      prompt: String.raw`Which is the strongest reducing agent? ($E^\circ$: $\ce{Li+}/\ce{Li}$ $-3.04$, $\ce{Zn^2+}/\ce{Zn}$ $-0.76$, $\ce{Cu^2+}/\ce{Cu}$ $+0.34$, $\ce{Ag+}/\ce{Ag}$ $+0.80$ V)`,
      choices: [String.raw`$\ce{Li}$`, String.raw`$\ce{Zn}$`, String.raw`$\ce{Cu}$`, String.raw`$\ce{Ag}$`],
      answer: 0,
      solution: [String.raw`Most negative $E^\circ$ = most eager to lose electrons = strongest reducing agent.`, String.raw`$\ce{Li}$ at $-3.04$ V.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m03',
      prompt: String.raw`In a galvanic cell, the anode is`,
      choices: ['positive, where reduction occurs', 'negative, where reduction occurs', 'positive, where oxidation occurs', 'negative, where oxidation occurs'],
      answer: 3,
      solution: [String.raw`Oxidation releases electrons at the anode, so it is the negative terminal of a galvanic cell (e.g. $\ce{Zn}$ in the Daniell cell).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m04',
      prompt: String.raw`The main job of a salt bridge is to`,
      choices: [
        'supply electrons to the cathode',
        'complete the circuit and keep both solutions electrically neutral',
        'increase the EMF of the cell',
        'stop the two metals from reacting',
      ],
      answer: 1,
      solution: ['Ions moving through the salt bridge complete the internal circuit and stop charge building up in each half-cell.'],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'electrochemistry-m05',
      prompt: String.raw`On dilution, for a solution of an electrolyte,`,
      choices: [
        String.raw`$\kappa$ and $\Lambda_m$ both increase`,
        String.raw`$\kappa$ and $\Lambda_m$ both decrease`,
        String.raw`$\kappa$ decreases, $\Lambda_m$ increases`,
        String.raw`$\kappa$ increases, $\Lambda_m$ decreases`,
      ],
      answer: 2,
      solution: [String.raw`Fewer ions per $\text{cm}^3$, so $\kappa$ falls.`, String.raw`Each mole of electrolyte conducts better (ions freer, more dissociation), so $\Lambda_m$ rises.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m06',
      prompt: String.raw`The unit of cell constant is`,
      choices: [String.raw`$\text{cm}^{-1}$`, String.raw`$\text{S cm}^{-1}$`, String.raw`$\text{S cm}^2\text{mol}^{-1}$`, String.raw`$\Omega$ cm`],
      answer: 0,
      solution: [String.raw`Cell constant $G^* = l/A$: $\text{cm}/\text{cm}^2 = \text{cm}^{-1}$.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'electrochemistry-m07',
      prompt: String.raw`While a lithium-ion cell is discharging, $\ce{Li+}$ ions move`,
      choices: [
        'from the metal oxide cathode to the graphite anode',
        'from the graphite anode to the metal oxide cathode',
        'through the outer wire',
        'they do not move; only electrons move',
      ],
      answer: 1,
      solution: [String.raw`Discharge: $\ce{Li_xC6 -> 6C + xLi+ + xe-}$ at the graphite; the $\ce{Li+}$ travel through the electrolyte into $\ce{Li_{1-x}CoO2}$.`, 'Electrons take the outer wire; ions take the electrolyte. Charging reverses this.'],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m08',
      prompt: String.raw`The product of the $\ce{H2}$–$\ce{O2}$ fuel cell is`,
      choices: [String.raw`$\ce{H2O2}$`, String.raw`$\ce{H2O}$`, String.raw`$\ce{KOH}$`, String.raw`$\ce{CO2}$`],
      answer: 1,
      solution: [String.raw`Overall reaction $\ce{2H2 + O2 -> 2H2O}$.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'electrochemistry-m09',
      prompt: String.raw`During discharge of a lead-acid battery`,
      choices: [
        String.raw`$\ce{PbSO4}$ forms at both electrodes and acid density falls`,
        String.raw`$\ce{PbO2}$ forms at both electrodes`,
        'acid density increases',
        String.raw`$\ce{H2}$ is produced at the anode`,
      ],
      answer: 0,
      solution: [String.raw`Anode: $\ce{Pb -> PbSO4}$; cathode: $\ce{PbO2 -> PbSO4}$.`, String.raw`$\ce{H2SO4}$ is used up and water forms, so the density of the acid falls.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m10',
      prompt: String.raw`The formula of rust is`,
      choices: [String.raw`$\ce{Fe3O4}$`, String.raw`$\ce{FeO}$`, String.raw`$\ce{Fe2O3.xH2O}$`, String.raw`$\ce{Fe(OH)2}$`],
      answer: 2,
      solution: [String.raw`Rust is hydrated iron(III) oxide, $\ce{Fe2O3.xH2O}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m11',
      prompt: String.raw`In differential aeration corrosion, the part that corrodes is the`,
      choices: ['more aerated part (cathode)', 'less aerated part (anode)', 'more aerated part (anode)', 'whole surface equally'],
      answer: 1,
      solution: [String.raw`The oxygen-poor region becomes the anode ($\ce{Fe -> Fe^2+ + 2e-}$); oxygen is reduced at the well-aerated cathode.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'electrochemistry-m12',
      prompt: String.raw`A magnesium block bolted to an underground iron pipeline protects it by`,
      choices: ['forming a paint-like layer', 'sacrificial (cathodic) protection', 'tinning', 'raising the pH of the soil'],
      answer: 1,
      solution: [String.raw`$\ce{Mg}$ ($E^\circ = -2.37$ V) is more active than $\ce{Fe}$ ($-0.44$ V), so it becomes the anode and corrodes; the pipe is the cathode and is protected.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'electrochemistry-m13',
      prompt: String.raw`If a tinned iron sheet is scratched, then`,
      choices: [
        'tin corrodes and protects the iron',
        'iron corrodes faster than bare iron would',
        'neither metal corrodes',
        'the scratch heals itself',
      ],
      answer: 1,
      solution: [String.raw`Tin is cathodic to iron ($E^\circ$ of $\ce{Sn}$ is higher). At a scratch, iron becomes a small anode next to a large tin cathode, so it corrodes quickly. (Zinc in galvanising is the opposite.)`],
    },
    // ───────── Short ─────────
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s01',
      prompt: String.raw`Find $E^\circ_{\text{cell}}$ of the Daniell cell. $E^\circ(\ce{Cu^2+}/\ce{Cu}) = +0.34$ V, $E^\circ(\ce{Zn^2+}/\ce{Zn}) = -0.76$ V.`,
      answer: '1.10',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`Zinc is the anode, copper the cathode.`, String.raw`$E^\circ_{\text{cell}} = 0.34 - (-0.76) = 1.10$ V.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s02',
      prompt: String.raw`For $\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$, $E^\circ_{\text{cell}} = 0.46$ V. Find $\Delta G^\circ$ ($F = 96485\ \text{C mol}^{-1}$). Include the sign.`,
      answer: '-88.77',
      unit: 'kJ/mol',
      tol: 0.01,
      solution: [String.raw`$n = 2$.`, String.raw`$\Delta G^\circ = -nFE^\circ = -2 \times 96485 \times 0.46 = -88\,766\ \text{J mol}^{-1}$.`, String.raw`$= -88.8\ \text{kJ mol}^{-1}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s03',
      prompt: String.raw`Find the electrode potential of $\ce{Zn^2+}/\ce{Zn}$ when $[\ce{Zn^2+}] = 0.01$ M at 298 K. ($E^\circ = -0.76$ V)`,
      answer: '-0.8191',
      unit: 'V',
      tol: 0.01,
      solution: [
        String.raw`$E = E^\circ + \frac{0.0591}{n}\log[\ce{Zn^2+}]$ with $n = 2$.`,
        String.raw`$\log 0.01 = -2$, so $E = -0.76 + 0.02955 \times (-2) = -0.76 - 0.0591$.`,
        String.raw`$E = -0.819$ V.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s04',
      prompt: String.raw`Daniell cell with $[\ce{Zn^2+}] = 0.01$ M and $[\ce{Cu^2+}] = 0.1$ M at 298 K. Find $E_{\text{cell}}$. ($E^\circ_{\text{cell}} = 1.10$ V)`,
      answer: '1.12955',
      unit: 'V',
      tol: 0.01,
      solution: [
        String.raw`$Q = \dfrac{[\ce{Zn^2+}]}{[\ce{Cu^2+}]} = \dfrac{0.01}{0.1} = 0.1$, $\log Q = -1$.`,
        String.raw`$E = 1.10 - \frac{0.0591}{2}(-1) = 1.10 + 0.02955 = 1.130$ V.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s05',
      prompt: String.raw`A hydrogen electrode ($\ce{H2}$ at 1 bar) dipped in a solution reads $-0.2364$ V against SHE at 298 K. Find the pH.`,
      answer: '4',
      tol: 0.01,
      solution: [String.raw`$E = -0.0591\,\text{pH}$.`, String.raw`pH $= \dfrac{0.2364}{0.0591} = 4.0$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s06',
      prompt: String.raw`A conductivity cell with cell constant $1.29\ \text{cm}^{-1}$ filled with $0.1$ M $\ce{KCl}$ shows $R = 100\ \Omega$. Find the conductivity $\kappa$.`,
      answer: '0.0129',
      unit: 'S cm^-1',
      tol: 0.01,
      solution: [String.raw`$\kappa = \dfrac{G^*}{R} = \dfrac{1.29}{100} = 0.0129\ \text{S cm}^{-1}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s07',
      prompt: String.raw`$0.1$ M $\ce{KCl}$ has $\kappa = 0.0129\ \text{S cm}^{-1}$. Find its molar conductivity.`,
      answer: '129',
      unit: 'S cm^2 mol^-1',
      tol: 0.01,
      solution: [String.raw`$\Lambda_m = \dfrac{\kappa \times 1000}{c} = \dfrac{0.0129 \times 1000}{0.1}$.`, String.raw`$= \dfrac{12.9}{0.1} = 129\ \text{S cm}^2\text{mol}^{-1}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s08',
      prompt: String.raw`$\Lambda_m^\circ$ ($\text{S cm}^2\text{mol}^{-1}$): $\ce{HCl}$ $426.2$, $\ce{CH3COONa}$ $91.0$, $\ce{NaCl}$ $126.5$. Find $\Lambda_m^\circ$ of $\ce{CH3COOH}$.`,
      answer: '390.7',
      unit: 'S cm^2 mol^-1',
      tol: 0.01,
      solution: [
        String.raw`Kohlrausch: $\Lambda^\circ(\ce{CH3COOH}) = \Lambda^\circ(\ce{HCl}) + \Lambda^\circ(\ce{CH3COONa}) - \Lambda^\circ(\ce{NaCl})$.`,
        String.raw`$= 426.2 + 91.0 - 126.5 = 390.7\ \text{S cm}^2\text{mol}^{-1}$.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s09',
      prompt: String.raw`An acetic acid solution has $\Lambda_m = 39.07\ \text{S cm}^2\text{mol}^{-1}$ and $\Lambda_m^\circ = 390.7\ \text{S cm}^2\text{mol}^{-1}$. Find the degree of dissociation $\alpha$.`,
      answer: '0.1',
      tol: 0.01,
      solution: [String.raw`$\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ} = \dfrac{39.07}{390.7} = 0.1$ (10% dissociated).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s10',
      prompt: String.raw`For $\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$, $E^\circ_{\text{cell}} = 0.46$ V. Find $\log K$ at 298 K.`,
      answer: '15.57',
      tol: 0.01,
      solution: [String.raw`$\log K = \dfrac{nE^\circ}{0.0591} = \dfrac{2 \times 0.46}{0.0591}$.`, String.raw`$= \dfrac{0.92}{0.0591} = 15.57$, so $K \approx 3.7\times10^{15}$.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s11',
      prompt: String.raw`Which metal is coated on iron in galvanisation? (one word)`,
      answer: 'zinc',
      text: true,
      accept: ['Zn'],
      solution: [String.raw`Galvanising = coating with zinc. Zinc is anodic to iron, so it protects the iron even when scratched.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'electrochemistry-s12',
      prompt: String.raw`A phone battery is rated $3.85$ V, $5000$ mAh. How much energy does it store?`,
      answer: '19.25',
      unit: 'Wh',
      tol: 0.01,
      solution: [String.raw`$5000$ mAh $= 5$ Ah.`, String.raw`$E = V \times Q = 3.85 \times 5 = 19.25$ Wh.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s13',
      prompt: String.raw`Find the EMF of the concentration cell $\ce{Cu | Cu^2+(0.001 M) || Cu^2+(0.1 M) | Cu}$ at 298 K.`,
      answer: '0.0591',
      unit: 'V',
      tol: 0.01,
      solution: [String.raw`$E^\circ_{\text{cell}} = 0$, $n = 2$.`, String.raw`$E = \dfrac{0.0591}{2}\log\dfrac{0.1}{0.001} = 0.02955 \times 2 = 0.0591$ V.`],
    },
    // ───────── Long ─────────
    {
      type: 'long', level: 'hard',
      id: 'electrochemistry-l01',
      prompt: String.raw`Consider the cell $\ce{Zn | Zn^2+(0.1 M) || Ag+(0.01 M) | Ag}$ at 298 K. $E^\circ(\ce{Zn^2+}/\ce{Zn}) = -0.76$ V, $E^\circ(\ce{Ag+}/\ce{Ag}) = +0.80$ V, $F = 96485\ \text{C mol}^{-1}$.`,
      parts: [
        { prompt: String.raw`Find $E^\circ_{\text{cell}}$.`, answer: '1.56', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Find $E_{\text{cell}}$.`, answer: '1.47135', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Find $\Delta G$ for the cell reaction (include the sign).`, answer: '-283.9', unit: 'kJ/mol', tol: 0.01 },
        {
          prompt: String.raw`Write the electrode reactions and the cell reaction. State the conventions of cell notation and the role of the salt bridge.`,
          model: String.raw`Anode: $\ce{Zn -> Zn^2+ + 2e-}$; cathode: $\ce{Ag+ + e- -> Ag}$ (twice); cell: $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$, $n = 2$. In cell notation the anode is written on the left and the cathode on the right; a single vertical line shows a phase boundary, a double line the salt bridge, with concentrations in brackets. The salt bridge ($\ce{KCl}$ or $\ce{KNO3}$ in agar) completes the internal circuit by ion movement and keeps both half-cells electrically neutral, and reduces the liquid junction potential.`,
          points: ['Correct anode and cathode reactions', String.raw`Overall reaction with $n = 2$`, 'Anode left, cathode right', 'Single line = phase boundary, double line = salt bridge', 'Salt bridge completes circuit and keeps neutrality'],
        },
      ],
      solution: [
        String.raw`(a) $E^\circ_{\text{cell}} = 0.80 - (-0.76) = 1.56$ V.`,
        String.raw`(b) $Q = \dfrac{[\ce{Zn^2+}]}{[\ce{Ag+}]^2} = \dfrac{0.1}{(0.01)^2} = \dfrac{0.1}{10^{-4}} = 1000$, $\log Q = 3$. $E = 1.56 - \frac{0.0591}{2}\times 3 = 1.56 - 0.0887 = 1.471$ V.`,
        String.raw`(c) $\Delta G = -nFE = -2 \times 96485 \times 1.4714 = -283\,930\ \text{J mol}^{-1} = -283.9\ \text{kJ mol}^{-1}$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'electrochemistry-l02',
      prompt: String.raw`A $0.01$ M acetic acid solution in a cell of constant $0.366\ \text{cm}^{-1}$ has resistance $2220\ \Omega$. $\Lambda_m^\circ(\ce{CH3COOH}) = 390.7\ \text{S cm}^2\text{mol}^{-1}$.`,
      parts: [
        { prompt: String.raw`Find the molar conductivity $\Lambda_m$.`, answer: '16.486', unit: 'S cm^2 mol^-1', tol: 0.01 },
        { prompt: String.raw`Find the degree of dissociation $\alpha$.`, answer: '0.0422', tol: 0.01 },
        { prompt: String.raw`Find the dissociation constant $K_a$.`, answer: '1.859e-5', tol: 0.02 },
        {
          prompt: String.raw`Explain how molar conductivity varies with dilution for strong and weak electrolytes, and how Kohlrausch's law helps for weak electrolytes.`,
          model: String.raw`$\Lambda_m$ increases on dilution for both. For a strong electrolyte the rise is small and linear in $\sqrt{c}$, $\Lambda_m = \Lambda_m^\circ - A\sqrt{c}$, because only interionic attraction decreases; extrapolating to $c = 0$ gives $\Lambda_m^\circ$. For a weak electrolyte $\Lambda_m$ rises steeply at low concentration because the degree of dissociation increases, so $\Lambda_m^\circ$ cannot be found by extrapolation. Kohlrausch's law says $\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$, so $\Lambda_m^\circ$ of a weak electrolyte is found by combining values of strong electrolytes, e.g. $\Lambda^\circ(\ce{HCl}) + \Lambda^\circ(\ce{CH3COONa}) - \Lambda^\circ(\ce{NaCl})$.`,
          points: [String.raw`$\Lambda_m$ increases on dilution`, String.raw`Strong: linear in $\sqrt{c}$, extrapolate`, 'Weak: steep rise due to more dissociation', 'Kohlrausch: sum of ionic conductivities', 'Combination of strong electrolytes for weak acid'],
        },
      ],
      solution: [
        String.raw`(a) $\kappa = G^*/R = 0.366/2220 = 1.649\times10^{-4}\ \text{S cm}^{-1}$. $\Lambda_m = \dfrac{1.649\times10^{-4}\times 1000}{0.01} = 16.49\ \text{S cm}^2\text{mol}^{-1}$.`,
        String.raw`(b) $\alpha = 16.49/390.7 = 0.0422$.`,
        String.raw`(c) $K_a = \dfrac{c\alpha^2}{1 - \alpha} = \dfrac{0.01 \times (0.0422)^2}{1 - 0.0422} = \dfrac{1.781\times10^{-5}}{0.9578} = 1.86\times10^{-5}$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'electrochemistry-l03',
      prompt: String.raw`An $\ce{H2}$–$\ce{O2}$ fuel cell has $E^\circ = 1.23$ V at 298 K. For $\ce{H2 + 1/2O2 -> H2O(l)}$, $\Delta H^\circ = -285.8\ \text{kJ mol}^{-1}$. $F = 96485\ \text{C mol}^{-1}$.`,
      parts: [
        { prompt: String.raw`Find $\Delta G^\circ$ per mole of $\ce{H2}$ (include the sign).`, answer: '-237.35', unit: 'kJ/mol', tol: 0.01 },
        { prompt: String.raw`Find the maximum (thermodynamic) efficiency in percent.`, answer: '83.05', unit: '%', tol: 0.01 },
        {
          prompt: String.raw`Describe the $\ce{H2}$–$\ce{O2}$ fuel cell with electrode reactions. Give two advantages over conventional power generation.`,
          model: String.raw`Porous carbon electrodes containing a catalyst (Pt or Ni) dip in hot aqueous $\ce{KOH}$; $\ce{H2}$ is bubbled at the anode and $\ce{O2}$ at the cathode. Anode: $\ce{2H2 + 4OH- -> 4H2O + 4e-}$. Cathode: $\ce{O2 + 2H2O + 4e- -> 4OH-}$. Overall $\ce{2H2 + O2 -> 2H2O}$. Advantages: high efficiency because chemical energy converts directly to electricity (no heat engine); only product is water, so no pollution; runs as long as fuel is supplied, no recharging; used in spacecraft (Apollo) where the water was drunk.`,
          points: ['Porous electrodes with catalyst, KOH electrolyte', 'Anode reaction', 'Cathode reaction', 'High efficiency (direct conversion)', 'Pollution-free, continuous supply'],
        },
        {
          prompt: String.raw`Explain the working of a lithium-ion cell during discharge and charging.`,
          model: String.raw`Anode: lithium held in graphite ($\ce{Li_xC6}$); cathode: lithium metal oxide such as $\ce{LiCoO2}$; electrolyte: lithium salt ($\ce{LiPF6}$) in an organic solvent with a separator. On discharge $\ce{Li_xC6 -> 6C + xLi+ + xe-}$ at the anode; $\ce{Li+}$ moves through the electrolyte and electrons through the outer circuit to the cathode, where $\ce{Li_{1-x}CoO2 + xLi+ + xe- -> LiCoO2}$. On charging an external supply drives $\ce{Li+}$ back into the graphite. The ions shuttle between electrodes (rocking-chair cell). Voltage about 3.7 V; high energy density, light, used in phones and EVs.`,
          points: ['Electrode materials (graphite, LiCoO2) and electrolyte', 'Discharge: Li+ from anode to cathode through electrolyte', 'Electrons through outer circuit', 'Charging reverses the movement', 'About 3.7 V, high energy density'],
        },
      ],
      solution: [
        String.raw`(a) $n = 2$ per $\ce{H2}$. $\Delta G^\circ = -2 \times 96485 \times 1.23 = -237\,353\ \text{J} = -237.4\ \text{kJ mol}^{-1}$.`,
        String.raw`(b) $\eta = \dfrac{\Delta G^\circ}{\Delta H^\circ} = \dfrac{237.35}{285.8} = 0.8305 = 83.0\%$.`,
        String.raw`(c), (d) See the model answers.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'electrochemistry-l04',
      prompt: String.raw`Iron corrodes in acidic, aerated water: $\ce{2Fe + O2 + 4H+ -> 2Fe^2+ + 2H2O}$. $E^\circ(\ce{Fe^2+}/\ce{Fe}) = -0.44$ V, $E^\circ(\ce{O2}, \ce{H+}/\ce{H2O}) = +1.23$ V, $F = 96485\ \text{C mol}^{-1}$.`,
      parts: [
        { prompt: String.raw`Find $E^\circ_{\text{cell}}$.`, answer: '1.67', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Find $\Delta G^\circ$ for the reaction as written (include the sign).`, answer: '-644.52', unit: 'kJ', tol: 0.01 },
        {
          prompt: String.raw`Explain the electrochemical theory of rusting of iron in neutral water with reactions. What is differential aeration corrosion?`,
          model: String.raw`Anodic and cathodic areas form on the iron surface in contact with water and electrolyte. Anode: $\ce{Fe -> Fe^2+ + 2e-}$. Electrons flow through the metal to the cathode, where dissolved oxygen is reduced: $\ce{O2 + 2H2O + 4e- -> 4OH-}$. Then $\ce{Fe^2+ + 2OH- -> Fe(OH)2}$, which is oxidised: $\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3}$, and dehydrates to rust $\ce{Fe2O3.xH2O}$. Differential aeration: when one part of a metal gets less oxygen than another, the less aerated part becomes the anode and corrodes (e.g. iron pole buried in soil, waterline corrosion, pitting under dirt).`,
          points: ['Anodic reaction of iron', 'Cathodic oxygen reduction', 'Formation of Fe(OH)2 then Fe(OH)3', 'Rust is Fe2O3·xH2O', 'Less aerated part is anode (with example)'],
        },
        {
          prompt: String.raw`Describe methods of protecting iron from corrosion, including galvanising and cathodic protection.`,
          model: String.raw`Barrier coatings (paint, oil, grease, enamel) keep out air and water. Galvanising coats iron with zinc; zinc is anodic, so it corrodes in preference even at a scratch. Tinning gives a cathodic tin coat, which protects only while unbroken. Cathodic protection makes the iron the cathode: sacrificial anodes of Mg or Zn connected to pipelines and ship hulls corrode instead, or an impressed DC current from an inert anode is used. Alloying (stainless steel with Cr), good design (avoid dissimilar metal contact and crevices) and inhibitors also help.`,
          points: ['Barrier coatings', 'Galvanising: zinc is sacrificial even when scratched', 'Sacrificial anode (Mg/Zn)', 'Impressed current method', 'Alloying or design or inhibitors'],
        },
      ],
      solution: [
        String.raw`(a) $E^\circ_{\text{cell}} = 1.23 - (-0.44) = 1.67$ V.`,
        String.raw`(b) $n = 4$. $\Delta G^\circ = -4 \times 96485 \times 1.67 = -644\,520\ \text{J} = -644.5$ kJ.`,
        String.raw`(c), (d) See the model answers.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'electrochemistry-l05',
      prompt: String.raw`A car uses a $12$ V lead-acid battery.`,
      parts: [
        { prompt: String.raw`Each cell gives about $2$ V. How many cells are joined in series?`, answer: '6' },
        {
          prompt: String.raw`Write the electrode reactions during discharge and the overall reaction. What happens on charging?`,
          model: String.raw`Anode (Pb): $\ce{Pb + SO4^2- -> PbSO4 + 2e-}$. Cathode ($\ce{PbO2}$): $\ce{PbO2 + SO4^2- + 4H+ + 2e- -> PbSO4 + 2H2O}$. Overall: $\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$. On charging an external DC source reverses these reactions, converting $\ce{PbSO4}$ back to $\ce{Pb}$ and $\ce{PbO2}$ and regenerating $\ce{H2SO4}$.`,
          points: ['Anode reaction', 'Cathode reaction', 'Overall reaction', 'Charging reverses and regenerates H2SO4'],
        },
        {
          prompt: String.raw`Why does the density of the acid tell the state of charge? Distinguish primary and secondary cells.`,
          model: String.raw`On discharge $\ce{H2SO4}$ is consumed and water is formed, so the acid becomes dilute and its density falls; a hydrometer reading therefore shows how much charge is left. A primary cell (e.g. dry cell) cannot be recharged because its reaction is not reversible; a secondary cell (lead-acid, Li-ion) can be recharged by passing current in the opposite direction.`,
          points: ['Acid consumed, water formed on discharge', 'Density falls, measured by hydrometer', 'Primary: not rechargeable, with example', 'Secondary: rechargeable, with example'],
        },
      ],
      solution: [String.raw`(a) $12/2 = 6$ cells.`, String.raw`(b), (c) See the model answers.`],
    },
    // ───────── More practice ─────────
    {
      type: 'mcq', level: 'hard',
      id: 'electrochemistry-m14',
      prompt: String.raw`Acetic acid (a weak acid) is titrated against $\ce{NaOH}$ and the conductance is followed. How does the conductance change?`,
      choices: [
        'falls steeply to the end point, then rises steeply',
        'rises slowly up to the end point, then rises more steeply',
        'stays constant up to the end point, then falls',
        'falls slowly all the way',
      ],
      answer: 1,
      solution: [
        String.raw`At the start, acetic acid is hardly dissociated, so there are few ions and the conductance is low.`,
        String.raw`Adding $\ce{NaOH}$ makes sodium acetate, $\ce{CH3COOH + NaOH -> CH3COONa + H2O}$, a strong electrolyte, so the number of ions grows and the conductance rises slowly.`,
        String.raw`After the end point, extra $\ce{OH-}$ (very mobile) and $\ce{Na+}$ are added, so the conductance rises much more steeply. The end point is where the two lines meet.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'electrochemistry-m15',
      prompt: String.raw`For the cell $\ce{Zn | Zn^2+ || Ag+ | Ag}$ at 298 K, which single change raises $E_{\text{cell}}$ by $0.0591$ V?`,
      choices: [
        String.raw`making $[\ce{Zn^2+}]$ ten times smaller`,
        String.raw`making $[\ce{Ag+}]$ ten times larger`,
        String.raw`making $[\ce{Ag+}]$ a hundred times larger`,
        String.raw`making $[\ce{Zn^2+}]$ a hundred times larger`,
      ],
      answer: 1,
      solution: [
        String.raw`Cell reaction $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$, $n = 2$, $Q = \dfrac{[\ce{Zn^2+}]}{[\ce{Ag+}]^2}$.`,
        String.raw`$E = E^\circ - \frac{0.0591}{2}\log Q$, so to raise $E$ by $0.0591$ V, $\log Q$ must fall by $2$.`,
        String.raw`$[\ce{Ag+}]$ ten times larger: $[\ce{Ag+}]^2$ is $100$ times larger, $\log Q$ falls by $2$. Correct.`,
        String.raw`(Ten times less $\ce{Zn^2+}$ changes $\log Q$ by only $1$, giving $+0.0296$ V; a hundred times more $\ce{Ag+}$ gives $+0.118$ V.)`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'electrochemistry-m16',
      prompt: String.raw`For a cell reaction $\Delta G^\circ$ is negative. Then`,
      choices: [
        String.raw`$E^\circ_{\text{cell}} > 0$ and $K > 1$`,
        String.raw`$E^\circ_{\text{cell}} > 0$ and $K < 1$`,
        String.raw`$E^\circ_{\text{cell}} < 0$ and $K > 1$`,
        String.raw`$E^\circ_{\text{cell}} < 0$ and $K < 1$`,
      ],
      answer: 0,
      solution: [
        String.raw`$\Delta G^\circ = -nFE^\circ$: negative $\Delta G^\circ$ means positive $E^\circ$.`,
        String.raw`$\Delta G^\circ = -RT\ln K$: negative $\Delta G^\circ$ means $\ln K > 0$, so $K > 1$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'electrochemistry-s14',
      prompt: String.raw`A Daniell cell has $[\ce{Zn^2+}] = 1.0$ M. To what value must $[\ce{Cu^2+}]$ fall for the EMF to drop to exactly $1.00$ V at 298 K? ($E^\circ_{\text{cell}} = 1.10$ V)`,
      hint: String.raw`Write the Nernst equation with $Q = [\ce{Zn^2+}]/[\ce{Cu^2+}]$ and solve for $\log Q$.`,
      answer: '4.13e-4',
      unit: 'M',
      tol: 0.02,
      solution: [
        String.raw`$1.00 = 1.10 - \frac{0.0591}{2}\log Q$, so $0.02955\log Q = 0.10$.`,
        String.raw`$\log Q = \dfrac{0.10}{0.02955} = 3.384$.`,
        String.raw`$Q = \dfrac{1.0}{[\ce{Cu^2+}]} = 10^{3.384}$, so $[\ce{Cu^2+}] = 10^{-3.384} = 4.13\times10^{-4}$ M.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'electrochemistry-s15',
      prompt: String.raw`$0.05$ M acetic acid has conductivity $\kappa = 3.68\times10^{-4}\ \text{S cm}^{-1}$. Taking $\Lambda_m^\circ = 390.7\ \text{S cm}^2\text{mol}^{-1}$, find the dissociation constant $K_a$.`,
      hint: String.raw`Go in order: $\Lambda_m$, then $\alpha$, then $K_a$.`,
      answer: '1.81e-5',
      tol: 0.02,
      solution: [
        String.raw`$\Lambda_m = \dfrac{\kappa \times 1000}{c} = \dfrac{3.68\times10^{-4}\times1000}{0.05} = 7.36\ \text{S cm}^2\text{mol}^{-1}$.`,
        String.raw`$\alpha = \dfrac{7.36}{390.7} = 0.01884$.`,
        String.raw`$K_a = \dfrac{c\alpha^2}{1-\alpha} = \dfrac{0.05\times(0.01884)^2}{1 - 0.01884} = \dfrac{1.775\times10^{-5}}{0.9812} = 1.81\times10^{-5}$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s16',
      prompt: String.raw`A hydrogen electrode ($\ce{H2}$ at 1 bar) dipping in a solution is the anode, and a saturated calomel electrode ($+0.24$ V) is the cathode. The cell EMF is $0.5946$ V at 298 K. Find the pH of the solution.`,
      answer: '6',
      tol: 0.01,
      solution: [
        String.raw`$E_{\text{cell}} = E_{\text{cathode}} - E_{\text{anode}}$, and the hydrogen electrode has $E_{\text{anode}} = -0.0591\,\text{pH}$.`,
        String.raw`$0.5946 = 0.24 + 0.0591\,\text{pH}$.`,
        String.raw`pH $= \dfrac{0.5946 - 0.24}{0.0591} = \dfrac{0.3546}{0.0591} = 6.0$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'electrochemistry-s17',
      prompt: String.raw`$0.05$ M $\ce{NaCl}$ in a cell of constant $0.75\ \text{cm}^{-1}$ has resistance $140\ \Omega$. Find its molar conductivity.`,
      answer: '107.14',
      unit: 'S cm^2 mol^-1',
      tol: 0.01,
      solution: [
        String.raw`$\kappa = \dfrac{G^*}{R} = \dfrac{0.75}{140} = 5.357\times10^{-3}\ \text{S cm}^{-1}$.`,
        String.raw`$\Lambda_m = \dfrac{5.357\times10^{-3}\times1000}{0.05} = 107.1\ \text{S cm}^2\text{mol}^{-1}$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'electrochemistry-s18',
      prompt: String.raw`Given $E^\circ(\ce{Fe^3+}/\ce{Fe^2+}) = +0.77$ V and $E^\circ(\ce{Fe^2+}/\ce{Fe}) = -0.44$ V, find $E^\circ(\ce{Fe^3+}/\ce{Fe})$.`,
      hint: String.raw`Potentials do not add, but $\Delta G^\circ = -nFE^\circ$ values do.`,
      answer: '-0.0367',
      unit: 'V',
      tol: 0.02,
      solution: [
        String.raw`$\ce{Fe^3+ + e- -> Fe^2+}$: $\Delta G_1^\circ = -1 \times F \times 0.77 = -0.77F$.`,
        String.raw`$\ce{Fe^2+ + 2e- -> Fe}$: $\Delta G_2^\circ = -2 \times F \times (-0.44) = +0.88F$.`,
        String.raw`Add: $\ce{Fe^3+ + 3e- -> Fe}$, $\Delta G_3^\circ = -0.77F + 0.88F = +0.11F$.`,
        String.raw`$E_3^\circ = -\dfrac{\Delta G_3^\circ}{3F} = -\dfrac{0.11}{3} = -0.0367$ V. (Simply adding $0.77 + (-0.44)$ would be wrong.)`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'electrochemistry-s19',
      prompt: String.raw`A zinc sacrificial anode protecting a steel tank passes a steady current of $0.5$ A. What mass of zinc is used up in one day (24 h)? ($\ce{Zn -> Zn^2+ + 2e-}$, $\ce{Zn} = 65.4$ g/mol, $F = 96485\ \text{C mol}^{-1}$)`,
      hint: String.raw`Charge $Q = It$; moles of electrons $= Q/F$; each $\ce{Zn}$ gives 2 electrons.`,
      answer: '14.64',
      unit: 'g',
      tol: 0.01,
      solution: [
        String.raw`$t = 24 \times 3600 = 86400$ s, so $Q = 0.5 \times 86400 = 43200$ C.`,
        String.raw`Moles of electrons $= \dfrac{43200}{96485} = 0.4477$ mol.`,
        String.raw`Moles of $\ce{Zn} = 0.4477/2 = 0.2239$ mol.`,
        String.raw`Mass $= 0.2239 \times 65.4 = 14.64$ g of zinc per day.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'electrochemistry-l06',
      prompt: String.raw`Consider the cell $\ce{Mg | Mg^2+(0.01 M) || Cu^2+(0.1 M) | Cu}$ at 298 K. $E^\circ(\ce{Mg^2+}/\ce{Mg}) = -2.37$ V, $E^\circ(\ce{Cu^2+}/\ce{Cu}) = +0.34$ V, $F = 96485\ \text{C mol}^{-1}$.`,
      parts: [
        { prompt: String.raw`Find $E^\circ_{\text{cell}}$.`, answer: '2.71', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Find $E_{\text{cell}}$.`, answer: '2.7396', unit: 'V', tol: 0.005 },
        { prompt: String.raw`Find $\Delta G$ for the cell reaction (include the sign).`, answer: '-528.7', unit: 'kJ/mol', tol: 0.01 },
        { prompt: String.raw`Find $\log K$ for the cell reaction.`, answer: '91.71', tol: 0.01 },
        {
          prompt: String.raw`Give three uses of the electrochemical series, with an example of each.`,
          model: String.raw`(1) Comparing reducing and oxidising power: the more negative $E^\circ$, the stronger the reducing agent ($\ce{Li}$, $\ce{Mg}$); the more positive, the stronger the oxidising agent ($\ce{F2}$). (2) Predicting displacement: a metal displaces a metal with higher $E^\circ$ from its salt, e.g. $\ce{Zn + CuSO4 -> ZnSO4 + Cu}$. (3) Predicting whether a metal liberates $\ce{H2}$ from dilute acid: metals with negative $E^\circ$ (Zn, Fe) do, Cu and Ag do not. (4) Finding the anode and cathode of a cell and its EMF, $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$, and whether the reaction is spontaneous.`,
          points: ['Reducing/oxidising strength with example', 'Displacement of one metal by another', 'Liberation of H2 from dilute acid', 'Anode, cathode and EMF of a cell; spontaneity'],
        },
      ],
      solution: [
        String.raw`(a) $\ce{Mg}$ is the anode. $E^\circ_{\text{cell}} = 0.34 - (-2.37) = 2.71$ V.`,
        String.raw`(b) $\ce{Mg + Cu^2+ -> Mg^2+ + Cu}$, $n = 2$. $Q = \dfrac{0.01}{0.1} = 0.1$, $\log Q = -1$. $E = 2.71 - 0.02955\times(-1) = 2.7396$ V.`,
        String.raw`(c) $\Delta G = -2 \times 96485 \times 2.7396 = -528\,650\ \text{J mol}^{-1} = -528.7\ \text{kJ mol}^{-1}$.`,
        String.raw`(d) $\log K = \dfrac{nE^\circ}{0.0591} = \dfrac{2 \times 2.71}{0.0591} = 91.71$: the reaction goes to completion.`,
        String.raw`(e) See the model answer.`,
      ],
    },
  ],
  revision: [
    { front: 'Standard hydrogen electrode (SHE)', back: String.raw`Platinised Pt in $1$ M $\ce{H+}$ with $\ce{H2}$ at $1$ bar, $298$ K. $E^\circ = 0.00$ V by agreement; every other $E^\circ$ is measured against it.` },
    { front: String.raw`Formula for $E^\circ_{\text{cell}}$`, back: String.raw`$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$, both as reduction potentials from the table. Do not flip the sign of the anode value first. Positive means spontaneous.` },
    { front: 'Electrochemical series: reading it', back: String.raw`More negative $E^\circ$ = stronger reducing agent (Li, Mg, Zn). More positive = stronger oxidising agent ($\ce{F2}$, $\ce{Cl2}$). Metals with negative $E^\circ$ release $\ce{H2}$ from dilute acid.` },
    { front: 'Nernst equation at 298 K', back: String.raw`$E = E^\circ - \dfrac{0.0591}{n}\log Q$. For one electrode $\ce{M^{n+}}/\ce{M}$: $E = E^\circ + \dfrac{0.0591}{n}\log[\ce{M^{n+}}]$. Leave solids out of $Q$.` },
    { front: 'EMF and free energy', back: String.raw`$\Delta G = -nFE$, $\Delta G^\circ = -nFE^\circ$, $F = 96485\ \text{C mol}^{-1}$. Answer comes in J; divide by 1000 for kJ.` },
    { front: String.raw`Equilibrium constant from $E^\circ$`, back: String.raw`$\log K = \dfrac{nE^\circ}{0.0591}$ at 298 K. Large positive $E^\circ$ means huge $K$: reaction goes to completion.` },
    { front: 'Hydrogen electrode and pH', back: String.raw`$E = -0.0591\,\text{pH}$ (with $\ce{H2}$ at 1 bar, 298 K). Concentration cell: $E = \dfrac{0.0591}{n}\log\dfrac{c_2}{c_1}$, dilute side is the anode.` },
    { front: 'Cell constant', back: String.raw`$G^* = l/A$, unit $\text{cm}^{-1}$. Conductivity $\kappa = G^*/R$ in $\text{S cm}^{-1}$. Found using standard $\ce{KCl}$.` },
    { front: 'Molar conductivity', back: String.raw`$\Lambda_m = \dfrac{\kappa \times 1000}{c}\ \text{S cm}^2\text{mol}^{-1}$ ($c$ in mol/L). On dilution $\kappa$ falls but $\Lambda_m$ rises.` },
    { front: "Kohlrausch's law", back: String.raw`At infinite dilution $\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$. Weak acid: $\Lambda^\circ(\ce{CH3COOH}) = \Lambda^\circ(\ce{HCl}) + \Lambda^\circ(\ce{CH3COONa}) - \Lambda^\circ(\ce{NaCl})$.` },
    { front: String.raw`Degree of dissociation and $K_a$`, back: String.raw`$\alpha = \Lambda_m/\Lambda_m^\circ$, then Ostwald: $K_a = \dfrac{c\alpha^2}{1-\alpha}$.` },
    { front: 'Lead-acid battery', back: String.raw`Pb anode, $\ce{PbO2}$ cathode, $\ce{H2SO4}$; about $2$ V per cell. Discharge: $\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$, so acid density falls.` },
    { front: String.raw`$\ce{H2}$–$\ce{O2}$ fuel cell`, back: String.raw`Anode $\ce{2H2 + 4OH- -> 4H2O + 4e-}$, cathode $\ce{O2 + 2H2O + 4e- -> 4OH-}$; $E^\circ = 1.23$ V. Max efficiency $\Delta G^\circ/\Delta H^\circ \approx 83\%$; only product water.` },
    { front: 'Corrosion: which part corrodes?', back: String.raw`Always the anode. Two metals: the one with lower $E^\circ$. Differential aeration: the LESS aerated part. Zinc coat (galvanising) protects even when scratched; a scratched tin coat makes iron corrode faster.` },
  ],
  examSet: [
    {
      id: 'electrochemistry-ex1',
      marks: 5,
      prompt: String.raw`Calculate the EMF at 298 K of the cell $\ce{Fe | Fe^2+(0.001 M) || Cu^2+(0.1 M) | Cu}$. Write the cell reaction, find $\Delta G$ and say whether the reaction is spontaneous. $E^\circ(\ce{Fe^2+}/\ce{Fe}) = -0.44$ V, $E^\circ(\ce{Cu^2+}/\ce{Cu}) = +0.34$ V, $F = 96485\ \text{C mol}^{-1}$.`,
      model: String.raw`Anode: $\ce{Fe -> Fe^2+ + 2e-}$; cathode: $\ce{Cu^2+ + 2e- -> Cu}$; cell reaction $\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$, $n = 2$.
$E^\circ_{\text{cell}} = 0.34 - (-0.44) = 0.78$ V.
$Q = \dfrac{[\ce{Fe^2+}]}{[\ce{Cu^2+}]} = \dfrac{0.001}{0.1} = 0.01$, $\log Q = -2$.
$E_{\text{cell}} = 0.78 - \dfrac{0.0591}{2}(-2) = 0.78 + 0.0591 = 0.839$ V.
$\Delta G = -nFE = -2 \times 96485 \times 0.839 = -161\,900\ \text{J mol}^{-1} \approx -161.9\ \text{kJ mol}^{-1}$.
$E$ is positive and $\Delta G$ is negative, so the reaction is spontaneous.`,
      points: ['Correct electrode and cell reactions, n = 2', String.raw`$E^\circ_{\text{cell}} = 0.78$ V`, String.raw`$Q = 0.01$ set up correctly`, String.raw`$E_{\text{cell}} = 0.839$ V`, String.raw`$\Delta G \approx -161.9$ kJ/mol, spontaneous`],
    },
    {
      id: 'electrochemistry-ex2',
      marks: 5,
      prompt: String.raw`Define cell constant. A conductivity cell filled with $0.02$ M $\ce{KCl}$ ($\kappa = 0.002768\ \text{S cm}^{-1}$) has resistance $520\ \Omega$. The same cell filled with a $0.05$ M solution of an electrolyte shows $200\ \Omega$. Find the cell constant, and the conductivity and molar conductivity of the second solution.`,
      model: String.raw`Cell constant $G^* = l/A$: the distance between the electrodes divided by their area, unit $\text{cm}^{-1}$. Since $\kappa = G^*/R$, $G^* = \kappa R$.
With $\ce{KCl}$: $G^* = 0.002768 \times 520 = 1.439\ \text{cm}^{-1}$.
Second solution: $\kappa = \dfrac{G^*}{R} = \dfrac{1.439}{200} = 7.20\times10^{-3}\ \text{S cm}^{-1}$.
$\Lambda_m = \dfrac{\kappa\times1000}{c} = \dfrac{7.20\times10^{-3}\times1000}{0.05} = 143.9\ \text{S cm}^2\text{mol}^{-1}$.`,
      points: [String.raw`Definition $G^* = l/A$ with unit $\text{cm}^{-1}$`, String.raw`$G^* = \kappa R = 1.439\ \text{cm}^{-1}$`, String.raw`$\kappa = 7.20\times10^{-3}\ \text{S cm}^{-1}$`, String.raw`$\Lambda_m = 143.9\ \text{S cm}^2\text{mol}^{-1}$ with the factor 1000`],
    },
    {
      id: 'electrochemistry-ex3',
      marks: 5,
      prompt: String.raw`What is differential aeration corrosion? Explain it with one example. Why is galvanised iron preferred to tinned iron for water buckets, while tin is used for food cans?`,
      model: String.raw`Differential aeration corrosion happens when two parts of the same metal are exposed to different amounts of oxygen. The part with less oxygen becomes the anode and corrodes, $\ce{Fe -> Fe^2+ + 2e-}$; the well-aerated part is the cathode, $\ce{O2 + 2H2O + 4e- -> 4OH-}$.
Example: an iron pole half buried in soil (or standing in water) corrodes just below the surface, where oxygen is scarce; similarly waterline corrosion of ships and pitting under a drop of water or dirt.
Galvanising coats iron with zinc, which is anodic to iron ($E^\circ$ $-0.76$ V vs $-0.44$ V). Even when the coat is scratched, zinc corrodes first and protects the iron, so buckets last longer. Tin is cathodic to iron; at a scratch iron becomes a small anode beside a large tin cathode and corrodes fast. But zinc dissolves in food acids and forms toxic salts, while tin is non-toxic, so food cans are tinned.`,
      points: ['Definition: different oxygen supply on one metal', 'Less aerated part is anode (with reactions)', 'A correct example', 'Zinc anodic, protects even when scratched', 'Tin cathodic, scratch speeds corrosion', 'Tin non-toxic, zinc salts toxic, so tin for food'],
    },
    {
      id: 'electrochemistry-ex4',
      marks: 15,
      prompt: String.raw`(a) Write the Nernst equation for a single electrode and show how it reduces to a simple form at 298 K. State two applications of the electrochemical series. [5]
(b) For the cell $\ce{Ni | Ni^2+(0.01 M) || Ag+(0.1 M) | Ag}$ at 298 K, find $E^\circ_{\text{cell}}$, $E_{\text{cell}}$, $\Delta G$ and the equilibrium constant $K$. $E^\circ(\ce{Ni^2+}/\ce{Ni}) = -0.25$ V, $E^\circ(\ce{Ag+}/\ce{Ag}) = +0.80$ V, $F = 96485\ \text{C mol}^{-1}$. [6]
(c) Describe the working of a lithium-ion cell during discharge and charging. [4]`,
      model: String.raw`(a) For $\ce{M^{n+} + ne- -> M}$: $E = E^\circ - \dfrac{RT}{nF}\ln\dfrac{1}{[\ce{M^{n+}}]}$. Using $\ln x = 2.303\log x$, $R = 8.314$, $T = 298$ K, $F = 96485$: $\dfrac{2.303RT}{F} = 0.0591$ V, so $E = E^\circ + \dfrac{0.0591}{n}\log[\ce{M^{n+}}]$. Applications: (i) comparing strength of oxidising/reducing agents; (ii) predicting whether a metal displaces another from solution or liberates $\ce{H2}$ from dilute acid; (iii) finding anode, cathode and EMF of a cell.
(b) Ni is the anode. $E^\circ_{\text{cell}} = 0.80 - (-0.25) = 1.05$ V. Reaction $\ce{Ni + 2Ag+ -> Ni^2+ + 2Ag}$, $n = 2$. $Q = \dfrac{[\ce{Ni^2+}]}{[\ce{Ag+}]^2} = \dfrac{0.01}{(0.1)^2} = 1$, $\log Q = 0$, so $E_{\text{cell}} = 1.05$ V. $\Delta G = -2 \times 96485 \times 1.05 = -202\,600\ \text{J} = -202.6\ \text{kJ mol}^{-1}$. $\log K = \dfrac{2 \times 1.05}{0.0591} = 35.53$, $K \approx 3.4\times10^{35}$.
(c) Anode: graphite holding lithium ($\ce{Li_xC6}$); cathode: $\ce{LiCoO2}$; electrolyte: $\ce{LiPF6}$ in an organic carbonate with a separator. Discharge: $\ce{Li_xC6 -> 6C + xLi+ + xe-}$; $\ce{Li+}$ moves through the electrolyte to the cathode while electrons go through the outer circuit; $\ce{Li_{1-x}CoO2 + xLi+ + xe- -> LiCoO2}$. Charging: an outside supply drives $\ce{Li+}$ back into the graphite (rocking-chair cell). About 3.7 V, high energy density.`,
      points: [String.raw`Nernst equation and 0.0591 factor at 298 K`, 'Two applications of the electrochemical series', String.raw`$E^\circ_{\text{cell}} = 1.05$ V and correct cell reaction`, String.raw`$Q = 1$ so $E_{\text{cell}} = 1.05$ V`, String.raw`$\Delta G = -202.6$ kJ/mol`, String.raw`$\log K = 35.5$, $K \approx 3.4\times10^{35}$`, 'Li-ion electrodes and discharge reactions', 'Charging reverses the Li+ movement (rocking chair)'],
    },
    {
      id: 'electrochemistry-ex5',
      marks: 15,
      prompt: String.raw`(a) State Kohlrausch's law of independent migration of ions. Show how it gives $\Lambda_m^\circ$ of a weak electrolyte such as acetic acid. [5]
(b) A $0.02$ M acetic acid solution in a cell of constant $1.0\ \text{cm}^{-1}$ shows a resistance of $4245\ \Omega$. Given $\Lambda_m^\circ(\ce{CH3COOH}) = 390.7\ \text{S cm}^2\text{mol}^{-1}$, find $\kappa$, $\Lambda_m$, $\alpha$ and $K_a$. [6]
(c) Explain the conductometric titration of a strong acid with a strong base with a sketch of the curve. [4]`,
      model: String.raw`(a) At infinite dilution every ion moves independently and adds its own fixed share to the molar conductivity: $\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$. For a weak electrolyte $\Lambda_m$ keeps rising steeply near $c = 0$, so $\Lambda_m^\circ$ cannot be found by extrapolation. Instead combine strong electrolytes: $\Lambda^\circ(\ce{CH3COOH}) = \lambda^\circ_{\ce{H+}} + \lambda^\circ_{\ce{CH3COO-}} = \Lambda^\circ(\ce{HCl}) + \Lambda^\circ(\ce{CH3COONa}) - \Lambda^\circ(\ce{NaCl})$; e.g. $426.2 + 91.0 - 126.5 = 390.7\ \text{S cm}^2\text{mol}^{-1}$.
(b) $\kappa = G^*/R = 1.0/4245 = 2.356\times10^{-4}\ \text{S cm}^{-1}$. $\Lambda_m = \dfrac{2.356\times10^{-4}\times1000}{0.02} = 11.78\ \text{S cm}^2\text{mol}^{-1}$. $\alpha = 11.78/390.7 = 0.0301$. $K_a = \dfrac{c\alpha^2}{1-\alpha} = \dfrac{0.02 \times (0.0301)^2}{0.9699} = 1.87\times10^{-5}$.
(c) Titrate $\ce{HCl}$ with $\ce{NaOH}$, measuring conductance after each addition. Before the end point, fast $\ce{H+}$ ions are replaced by slower $\ce{Na+}$ ($\ce{H+ + Cl- + Na+ + OH- -> Na+ + Cl- + H2O}$), so conductance falls. After the end point, excess $\ce{Na+}$ and fast $\ce{OH-}$ are added, so conductance rises. The plot of conductance against volume of $\ce{NaOH}$ is a V shape; the end point is where the two straight lines meet.`,
      points: ["Statement of Kohlrausch's law with formula", 'Why extrapolation fails for weak electrolytes', 'Combination HCl + CH3COONa − NaCl', String.raw`$\kappa = 2.356\times10^{-4}\ \text{S cm}^{-1}$`, String.raw`$\Lambda_m = 11.78\ \text{S cm}^2\text{mol}^{-1}$`, String.raw`$\alpha = 0.0301$, $K_a \approx 1.87\times10^{-5}$`, 'Conductance falls: H+ replaced by slower Na+', 'Rises after end point; V-shaped curve, end point at intersection'],
    },
  ],
};

export default chapter;
