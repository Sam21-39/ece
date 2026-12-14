import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'atomic-structure',
  title: 'Atomic and molecular structure',
  blurb: 'Schrödinger equation, particle in a box, orbitals, MO theory, band theory and crystal-field splitting.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'schrodinger',
      title: 'Wave nature and the Schrödinger equation',
      steps: [
        {
          text: String.raw`Light behaves as waves and as particles (photons). In 1924 de Broglie suggested matter does too: a particle of mass $m$ and speed $v$ has a wavelength
$$\lambda = \frac{h}{mv}$$
where $h = 6.626 \times 10^{-34}$ J s is Planck's constant.`,
        },
        {
          text: String.raw`Example: an electron ($m = 9.109 \times 10^{-31}$ kg) moving at $10^6$ m/s.
$$\lambda = \frac{6.626 \times 10^{-34}}{9.109 \times 10^{-31} \times 10^{6}} = \frac{6.626 \times 10^{-34}}{9.109 \times 10^{-25}} = 7.27 \times 10^{-10}\ \text{m} = 0.727\ \text{nm}$$
That is about the size of an atom, so wave behaviour matters inside atoms.`,
          graph: {
            kind: 'plot',
            fns: ['0.727/x'],
            xRange: [0.2, 5],
            yRange: [0, 4],
            points: [{ x: 1, y: 0.727, label: '1e6 m/s: 0.727 nm' }],
            caption: String.raw`Electron wavelength (nm) against speed (in units of $10^6$ m/s): $\lambda = h/mv$, so faster means shorter.`,
          },
        },
        {
          text: String.raw`For a cricket ball ($0.16$ kg at $40$ m/s), $\lambda = 6.626 \times 10^{-34}/(0.16 \times 40) \approx 10^{-34}$ m, far too small to notice. Wave nature matters only for tiny masses like electrons.`,
        },
        {
          text: String.raw`An electron in an atom is described by a wave function $\psi$ (psi). Schrödinger's equation tells us which $\psi$ are allowed. In one dimension (time-independent):
$$-\frac{h^2}{8\pi^2 m}\frac{d^2\psi}{dx^2} + V\psi = E\psi$$
$V$ is the potential energy and $E$ the total energy.`,
        },
        {
          text: String.raw`Short form: $\hat{H}\psi = E\psi$. $\hat{H}$ (the Hamiltonian) is the "energy operator": kinetic energy part plus potential energy part. Solving the equation gives the allowed energies $E$ and the matching $\psi$.`,
        },
        {
          text: String.raw`In three dimensions the second derivative becomes $\nabla^2 = \dfrac{\partial^2}{\partial x^2} + \dfrac{\partial^2}{\partial y^2} + \dfrac{\partial^2}{\partial z^2}$:
$$\nabla^2\psi + \frac{8\pi^2 m}{h^2}(E - V)\psi = 0$$`,
        },
        {
          text: String.raw`Meaning of $\psi$ (Born): $\psi$ itself has no direct meaning, but $|\psi|^2$ is the probability density. $|\psi|^2\,dx$ = chance of finding the electron between $x$ and $x + dx$.`,
        },
        {
          text: String.raw`A physically acceptable $\psi$ must be:
1. single-valued (one value at each point),
2. finite everywhere,
3. continuous (and smooth),
4. normalised: $\displaystyle\int |\psi|^2\,dx = 1$ (the electron is somewhere for sure).
These conditions are what make energy quantised.`,
        },
      ],
    },

    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'particle-in-box',
      title: 'Particle in a box and conjugated molecules',
      steps: [
        {
          text: String.raw`The simplest use of Schrödinger's equation: a particle trapped in a 1-D box of length $L$. Inside the box $V = 0$; outside $V = \infty$, so $\psi = 0$ outside and at the walls: $\psi(0) = \psi(L) = 0$.`,
        },
        {
          text: String.raw`Inside, the equation is $-\dfrac{h^2}{8\pi^2 m}\dfrac{d^2\psi}{dx^2} = E\psi$. A sine wave fits, and it must be zero at both walls. That only happens when a whole number of half-waves fits in $L$:
$$\psi_n = \sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}, \qquad n = 1, 2, 3, \ldots$$`,
          graph: {
            kind: 'plot',
            fns: ['sqrt(2)*sin(k*pi*x)'],
            xRange: [0, 1],
            yRange: [-1.6, 1.6],
            slider: { label: 'n', min: 1, max: 5, step: 1, value: 1 },
            caption: String.raw`$\psi_n$ in a box of length $L = 1$. Level $n$ has $n$ half-waves and $n - 1$ nodes inside.`,
          },
        },
        {
          text: String.raw`Putting $\psi_n$ back into the equation gives the allowed energies:
$$E_n = \frac{n^2 h^2}{8 m L^2}$$
Energy is quantised, and grows as $n^2$: $E_2 = 4E_1$, $E_3 = 9E_1$.`,
        },
        {
          text: String.raw`$n = 0$ is not allowed (then $\psi = 0$ everywhere: no particle). So the lowest energy $E_1$ is not zero. This zero-point energy means a confined particle can never be completely at rest.`,
        },
        {
          text: String.raw`Probability $|\psi_n|^2$: for $n = 1$ the particle is most likely in the middle; for $n = 2$ there is a node in the middle where it is never found.`,
          graph: {
            kind: 'plot',
            fns: ['2*sin(k*pi*x)^2'],
            xRange: [0, 1],
            yRange: [0, 2.2],
            slider: { label: 'n', min: 1, max: 5, step: 1, value: 2 },
            caption: String.raw`$|\psi_n|^2$: probability density. Large $n$ spreads out evenly (the classical limit).`,
          },
        },
        {
          text: String.raw`Example: an electron in a box of $L = 1$ nm $= 10^{-9}$ m.
$$E_1 = \frac{(6.626 \times 10^{-34})^2}{8 \times 9.109 \times 10^{-31} \times (10^{-9})^2} = \frac{4.390 \times 10^{-67}}{7.287 \times 10^{-48}} = 6.02 \times 10^{-20}\ \text{J}$$
In eV: $6.02 \times 10^{-20}/1.602 \times 10^{-19} = 0.376$ eV.`,
        },
        {
          text: String.raw`Gap between levels: $\Delta E = E_{n+1} - E_n = \dfrac{h^2}{8mL^2}\left[(n+1)^2 - n^2\right] = \dfrac{(2n+1)h^2}{8mL^2}$.
A bigger box (larger $L$) gives smaller gaps, because of the $L^2$ below.`,
        },
        {
          text: String.raw`Conjugated molecules: in a chain of alternating single and double bonds the $\pi$ electrons move along the whole chain, like particles in a box of length $L$ (the chain length). Each level holds $2$ electrons.`,
        },
        {
          text: String.raw`With $N$ $\pi$ electrons, levels $1$ to $N/2$ are full. The highest filled level is HOMO ($n = N/2$); the lowest empty is LUMO ($n = N/2 + 1$). The first absorption lifts an electron HOMO $\to$ LUMO:
$$\Delta E = \frac{h^2}{8mL^2}\left[\left(\tfrac{N}{2}+1\right)^2 - \left(\tfrac{N}{2}\right)^2\right] = \frac{(N+1)h^2}{8mL^2}$$`,
        },
        {
          text: String.raw`Since $\Delta E = hc/\lambda$:
$$\lambda = \frac{8 m c L^2}{(N+1)\,h}$$
Butadiene $\ce{CH2=CH-CH=CH2}$: $N = 4$. Taking $L = 0.578$ nm:
$$\lambda = \frac{8 \times 9.109 \times 10^{-31} \times 3.0 \times 10^{8} \times (5.78 \times 10^{-10})^2}{5 \times 6.626 \times 10^{-34}} = 2.20 \times 10^{-7}\ \text{m} = 220\ \text{nm}$$
(The measured value is about $217$ nm: the simple model works well.)`,
        },
        {
          text: String.raw`Longer conjugation means larger $L$, so $\Delta E$ falls and $\lambda$ rises. With enough double bonds the absorption moves into the visible region: $\beta$-carotene (11 conjugated double bonds) absorbs blue light and looks orange (it colours carrots).`,
        },
      ],
    },

    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'orbitals',
      title: 'Atomic orbitals and quantum numbers',
      steps: [
        {
          text: String.raw`Solving Schrödinger's equation for the hydrogen atom gives wave functions called atomic orbitals. Each is labelled by three quantum numbers, plus a fourth for spin.`,
        },
        {
          text: String.raw`Principal quantum number $n = 1, 2, 3, \ldots$ sets the shell, its size and (for H) its energy:
$$E_n = -\frac{13.6}{n^2}\ \text{eV}$$`,
        },
        {
          text: String.raw`Azimuthal quantum number $l = 0, 1, \ldots, n - 1$ sets the subshell and the shape.
$l = 0$: s, $l = 1$: p, $l = 2$: d, $l = 3$: f.
Example: $n = 3$ allows $l = 0, 1, 2$ (3s, 3p, 3d).`,
        },
        {
          text: String.raw`Magnetic quantum number $m_l = -l, \ldots, 0, \ldots, +l$ sets the orientation. There are $2l + 1$ values:
s: $1$ orbital, p: $3$ orbitals ($p_x, p_y, p_z$), d: $5$ orbitals.`,
        },
        {
          text: String.raw`Spin quantum number $m_s = +\tfrac{1}{2}$ or $-\tfrac{1}{2}$. Pauli exclusion principle: no two electrons in an atom have all four quantum numbers the same, so each orbital holds at most $2$ electrons, with opposite spins.`,
        },
        {
          text: String.raw`Counting: shell $n$ has $n^2$ orbitals and holds $2n^2$ electrons.
$n = 3$: $3^2 = 9$ orbitals (one 3s, three 3p, five 3d), up to $18$ electrons.`,
        },
        {
          text: String.raw`Shapes: s orbitals are spheres. p orbitals are two lobes (dumbbell) along an axis, with a nodal plane through the nucleus. d orbitals mostly have four lobes ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}$); $d_{z^2}$ has two lobes and a ring.`,
        },
        {
          text: String.raw`Nodes are places where $\psi = 0$.
- Angular nodes $= l$.
- Radial nodes $= n - l - 1$.
- Total nodes $= n - 1$.
Example 3p: angular $1$, radial $3 - 1 - 1 = 1$, total $2$.`,
        },
        {
          text: String.raw`The radial distribution function $P(r) = 4\pi r^2 \psi^2$ gives the chance of finding the electron at distance $r$. For hydrogen 1s, with $r$ in units of the Bohr radius $a_0 = 52.9$ pm:
$$P(r) = 4r^2 e^{-2r}$$
It peaks exactly at $r = a_0$, the Bohr radius.`,
          graph: {
            kind: 'plot',
            fns: ['4*x^2*exp(-2*x)', 'x^2*(2-x)^2*exp(-x)/8'],
            xRange: [0, 12],
            yRange: [0, 0.6],
            points: [{ x: 1, y: 0.541, label: '1s peak at a0' }, { x: 2, y: 0, label: '2s radial node' }],
            caption: String.raw`Radial distribution for H 1s (tall curve) and 2s (has one radial node at $r = 2a_0$). $r$ in units of $a_0$.`,
          },
        },
        {
          text: String.raw`Filling order (Aufbau): lower $(n + l)$ first; for equal $(n + l)$, lower $n$ first. Hund's rule: in a set of equal-energy orbitals, electrons go singly with parallel spins before pairing.
Example N ($Z = 7$): $1s^2\,2s^2\,2p^3$, with three unpaired 2p electrons.`,
        },
      ],
    },

    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'mo-theory',
      title: 'MO theory of diatomic molecules',
      steps: [
        {
          text: String.raw`Molecular orbital (MO) theory: atomic orbitals of the two atoms combine (LCAO, linear combination of atomic orbitals) to give molecular orbitals spread over the whole molecule. $n$ atomic orbitals give $n$ molecular orbitals.`,
        },
        {
          text: String.raw`Adding the waves in phase, $\psi_A + \psi_B$, piles electron density between the nuclei: a bonding MO, lower in energy. Subtracting, $\psi_A - \psi_B$, gives a node between the nuclei: an antibonding MO (marked $*$), higher in energy.`,
          graph: {
            kind: 'plot',
            fns: ['(1-exp(-2*(x-0.74)))^2-1', 'exp(-2*(x-0.74))-0.2'],
            xRange: [0.3, 3],
            yRange: [-1.3, 2],
            points: [{ x: 0.74, y: -1, label: 'bond length' }],
            caption: 'Schematic energy against internuclear distance: the bonding state has a minimum (a bond forms), the antibonding state only rises.',
          },
        },
        {
          text: String.raw`Bond order:
$$\text{B.O.} = \frac{N_b - N_a}{2}$$
$N_b$ = electrons in bonding MOs, $N_a$ = electrons in antibonding MOs. B.O. $> 0$: the molecule can exist. Higher B.O. means a stronger and shorter bond.`,
        },
        {
          text: String.raw`$\ce{H2}$: $\sigma 1s^2$. B.O. $= (2 - 0)/2 = 1$.
$\ce{He2}$: $\sigma 1s^2\,\sigma^* 1s^2$. B.O. $= (2 - 2)/2 = 0$, so $\ce{He2}$ does not exist.
$\ce{H2+}$: $\sigma 1s^1$. B.O. $= 1/2$.`,
        },
        {
          text: String.raw`Order of MO energies for $\ce{O2}$, $\ce{F2}$ (and $\ce{Ne2}$):
$$\sigma 1s < \sigma^* 1s < \sigma 2s < \sigma^* 2s < \sigma 2p_z < \pi 2p_x = \pi 2p_y < \pi^* 2p_x = \pi^* 2p_y < \sigma^* 2p_z$$`,
        },
        {
          text: String.raw`For $\ce{B2}$, $\ce{C2}$, $\ce{N2}$ (14 electrons or fewer), 2s–2p mixing pushes $\sigma 2p_z$ above the $\pi 2p$ pair:
$$\ldots < \sigma^* 2s < \pi 2p_x = \pi 2p_y < \sigma 2p_z < \pi^* 2p < \sigma^* 2p_z$$`,
        },
        {
          text: String.raw`$\ce{N2}$ ($14$ electrons): $\sigma 1s^2\,\sigma^* 1s^2\,\sigma 2s^2\,\sigma^* 2s^2\,\pi 2p_x^2\,\pi 2p_y^2\,\sigma 2p_z^2$.
$N_b = 10$, $N_a = 4$. B.O. $= (10 - 4)/2 = 3$ (triple bond). All electrons paired: diamagnetic.`,
        },
        {
          text: String.raw`$\ce{O2}$ ($16$ electrons): $\ldots\,\sigma 2p_z^2\,\pi 2p_x^2\,\pi 2p_y^2\,\pi^* 2p_x^1\,\pi^* 2p_y^1$.
$N_b = 10$, $N_a = 6$. B.O. $= (10 - 6)/2 = 2$.
The two $\pi^*$ electrons sit singly (Hund's rule), so $\ce{O2}$ has $2$ unpaired electrons: it is paramagnetic. Liquid oxygen is attracted by a magnet; simple Lewis structures cannot explain this, MO theory can.`,
        },
        {
          text: String.raw`Oxygen ions (remove or add $\pi^*$ electrons):
- $\ce{O2+}$ (15 e): $N_a = 5$, B.O. $= 2.5$.
- $\ce{O2}$ (16 e): B.O. $= 2$.
- $\ce{O2^-}$ (17 e): $N_a = 7$, B.O. $= 1.5$.
- $\ce{O2^2-}$ (18 e): $N_a = 8$, B.O. $= 1$.
Bond length: $\ce{O2+} < \ce{O2} < \ce{O2^-} < \ce{O2^2-}$. Only $\ce{O2^2-}$ is diamagnetic.`,
        },
        {
          text: String.raw`Magnetism rule: any unpaired electron makes the species paramagnetic (attracted into a magnetic field). All paired means diamagnetic (weakly repelled). $\ce{B2}$ (2 unpaired) and $\ce{O2}$ are paramagnetic; $\ce{C2}$, $\ce{N2}$, $\ce{F2}$ are diamagnetic.`,
        },
      ],
    },

    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'band-theory',
      title: 'Band theory (outline)',
      steps: [
        {
          text: String.raw`Two atoms give two MOs. A crystal of $N$ atoms ($N \sim 10^{23}$) gives $N$ MOs from each atomic level. They are so closely spaced that they form a continuous band of energies.`,
        },
        {
          text: String.raw`Valence band: the highest band that is filled (or partly filled) with electrons. Conduction band: the next band above it, empty at $0$ K. Electrons in a partly filled band can move and carry current.`,
        },
        {
          text: String.raw`Band gap $E_g$: the forbidden energy gap between the top of the valence band and the bottom of the conduction band. It decides how a solid conducts.`,
        },
        {
          text: String.raw`Three cases:
- Conductor (metals like Cu, Na): partly filled band, or valence and conduction bands overlap. No gap.
- Semiconductor: small gap, about $1$ eV (Si $1.1$ eV, Ge $0.67$ eV). A few electrons jump across at room temperature.
- Insulator: large gap, above about $3$ eV (diamond about $5.5$ eV). Almost no electrons can cross.`,
        },
        {
          text: String.raw`Temperature: heating a semiconductor lifts more electrons into the conduction band, so its conductivity rises with temperature. In a metal, heating makes atoms vibrate more and scatter electrons, so conductivity falls.`,
        },
        {
          text: String.raw`Each electron that jumps leaves a hole (a missing electron) in the valence band. Holes act as positive charge carriers. In pure (intrinsic) Si, number of electrons = number of holes.`,
        },
        {
          text: String.raw`Doping (extrinsic semiconductors):
- n-type: Si doped with a group 15 element (P, As). The extra electron sits just below the conduction band and easily enters it. Majority carriers: electrons.
- p-type: Si doped with a group 13 element (B, Al). It creates an empty level just above the valence band, making holes. Majority carriers: holes.
These are the materials of diodes and transistors.`,
        },
        {
          text: String.raw`Band gap and light: an electron falling across the gap emits a photon of energy $E_g$; a photon with energy at least $E_g$ can be absorbed. With $E$ in eV and $\lambda$ in nm,
$$\lambda = \frac{hc}{E_g} \approx \frac{1240}{E_g\ (\text{eV})}\ \text{nm}$$
Si: $1240/1.1 = 1127$ nm (infrared). GaAs ($1.43$ eV): $867$ nm, used in infrared LEDs.`,
          graph: {
            kind: 'plot',
            fns: ['1240/x'],
            xRange: [0.5, 3.5],
            yRange: [0, 2600],
            points: [{ x: 1.1, y: 1127, label: 'Si' }, { x: 1.43, y: 867, label: 'GaAs' }, { x: 2, y: 620, label: 'red LED' }],
            caption: String.raw`Wavelength (nm) against band gap (eV): $\lambda = 1240/E_g$. Visible light ($400$–$700$ nm) needs gaps of about $1.8$–$3.1$ eV.`,
          },
        },
      ],
    },

    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'crystal-field',
      title: 'Crystal-field splitting and colour',
      steps: [
        {
          text: String.raw`Crystal field theory treats a transition-metal complex as a metal ion surrounded by ligands that act as negative point charges. In a free ion the five d orbitals have the same energy (degenerate).`,
        },
        {
          text: String.raw`Octahedral complex: six ligands sit on the $\pm x, \pm y, \pm z$ axes. Orbitals pointing at the ligands ($d_{x^2-y^2}$, $d_{z^2}$) are repelled more and rise: the $e_g$ set. The three pointing between the axes ($d_{xy}, d_{yz}, d_{xz}$) fall: the $t_{2g}$ set.`,
        },
        {
          text: String.raw`The energy gap is the crystal-field splitting $\Delta_o$. The average energy stays the same, so
$$t_{2g}: -0.4\,\Delta_o \text{ each}, \qquad e_g: +0.6\,\Delta_o \text{ each}$$
Check: $3(-0.4) + 2(+0.6) = -1.2 + 1.2 = 0$.`,
          graph: {
            kind: 'plot',
            fns: ['0.6*k', '-0.4*k', '0'],
            xRange: [0, 1],
            yRange: [-1, 1.4],
            slider: { label: 'Δo', min: 0, max: 2, step: 0.1, value: 1 },
            caption: String.raw`$e_g$ (top line) at $+0.6\Delta_o$, $t_{2g}$ (bottom line) at $-0.4\Delta_o$, measured from the average (middle line). Stronger ligands, bigger $\Delta_o$.`,
          },
        },
        {
          text: String.raw`Crystal field stabilisation energy (CFSE): add $-0.4\Delta_o$ for each $t_{2g}$ electron and $+0.6\Delta_o$ for each $e_g$ electron.
Example $d^3$ (like $\ce{Cr^3+}$): $t_{2g}^3$. CFSE $= 3(-0.4\Delta_o) = -1.2\,\Delta_o$.`,
        },
        {
          text: String.raw`For $d^4$ to $d^7$ there is a choice. The 4th electron can enter $e_g$ (costs $\Delta_o$) or pair in $t_{2g}$ (costs the pairing energy $P$).
- Weak-field ligand, $\Delta_o < P$: high spin (as many unpaired as possible).
- Strong-field ligand, $\Delta_o > P$: low spin (fill $t_{2g}$ first).`,
        },
        {
          text: String.raw`Example $d^6$ ($\ce{Fe^2+}$):
High spin $t_{2g}^4 e_g^2$: CFSE $= 4(-0.4) + 2(0.6) = -0.4\,\Delta_o$, $4$ unpaired.
Low spin $t_{2g}^6$: CFSE $= 6(-0.4) = -2.4\,\Delta_o$ (plus pairing energy), $0$ unpaired. $\ce{[Fe(CN)6]^4-}$ is low spin and diamagnetic.`,
        },
        {
          text: String.raw`Spectrochemical series (ligands in order of increasing $\Delta_o$):
$$\ce{I^-} < \ce{Br^-} < \ce{Cl^-} < \ce{F^-} < \ce{OH^-} < \ce{H2O} < \ce{NH3} < \text{en} < \ce{CN^-} < \ce{CO}$$
Left end: weak field. Right end: strong field.`,
        },
        {
          text: String.raw`Spin-only magnetic moment, with $n$ unpaired electrons:
$$\mu = \sqrt{n(n+2)}\ \text{BM}$$
High-spin $d^5$ ($\ce{Fe^3+}$, $\ce{Mn^2+}$): $n = 5$, $\mu = \sqrt{35} = 5.92$ BM.`,
        },
        {
          text: String.raw`Tetrahedral complex: four ligands lie between the axes, so the splitting is inverted ($e$ below, $t_2$ above) and smaller:
$$\Delta_t = \frac{4}{9}\Delta_o$$
Because $\Delta_t$ is small, tetrahedral complexes are almost always high spin.`,
        },
        {
          text: String.raw`Colour: a d electron absorbs a photon and jumps $t_{2g} \to e_g$ (a d–d transition), with $\Delta_o = hc/\lambda$. We see the complementary colour of the light absorbed.
$\ce{[Ti(H2O)6]^3+}$ ($d^1$) absorbs green-yellow light near $500$ nm, so it looks purple.`,
        },
        {
          text: String.raw`Converting that absorption to $\Delta_o$ per mole:
$$\Delta_o = \frac{hcN_A}{\lambda} = \frac{6.626 \times 10^{-34} \times 3.0 \times 10^{8} \times 6.022 \times 10^{23}}{500 \times 10^{-9}} = 2.39 \times 10^{5}\ \text{J/mol} = 239\ \text{kJ/mol}$$
In wavenumbers: $1/\lambda = 1/(500 \times 10^{-7}\ \text{cm}) = 20000\ \text{cm}^{-1}$.`,
        },
        {
          text: String.raw`No d–d colour when there is nothing to excite: $d^0$ ($\ce{Sc^3+}$, $\ce{Ti^4+}$) and $d^{10}$ ($\ce{Zn^2+}$, $\ce{Cu+}$) compounds are usually colourless.`,
        },
      ],
    },
  ],

  questions: [
    // ── MCQ ──
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q01',
      prompt: String.raw`According to Born, the physical meaning of $|\psi|^2$ is`,
      choices: ['the energy of the electron', 'the probability density of finding the electron', 'the speed of the electron', 'the wavelength of the electron'],
      answer: 1,
      solution: [String.raw`$|\psi|^2\,dV$ is the probability of finding the electron in the small volume $dV$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q02',
      prompt: String.raw`For a particle in a 1-D box, $E_n$ is proportional to`,
      choices: ['$n$', '$n^2$', '$1/n^2$', '$\\sqrt{n}$'],
      answer: 1,
      solution: [String.raw`$E_n = n^2h^2/(8mL^2)$, so $E_n \propto n^2$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q03',
      prompt: String.raw`If the box length $L$ is doubled, the energy of each level becomes`,
      choices: ['double', 'half', 'one quarter', 'four times'],
      answer: 2,
      solution: [String.raw`$E \propto 1/L^2$. With $2L$: $E \to E/4$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q04',
      prompt: String.raw`The number of radial nodes in a 3s orbital is`,
      choices: ['$0$', '$1$', '$2$', '$3$'],
      answer: 2,
      solution: [String.raw`Radial nodes $= n - l - 1 = 3 - 0 - 1 = 2$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q05',
      prompt: String.raw`Which species is paramagnetic?`,
      choices: [String.raw`$\ce{N2}$`, String.raw`$\ce{O2}$`, String.raw`$\ce{F2}$`, String.raw`$\ce{O2^2-}$`],
      answer: 1,
      solution: [String.raw`$\ce{O2}$ has two unpaired electrons in $\pi^*2p_x$ and $\pi^*2p_y$. The others have all electrons paired.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q06',
      prompt: String.raw`The correct order of bond length is`,
      choices: [String.raw`$\ce{O2+} < \ce{O2} < \ce{O2^-}$`, String.raw`$\ce{O2^-} < \ce{O2} < \ce{O2+}$`, String.raw`$\ce{O2} < \ce{O2+} < \ce{O2^-}$`, String.raw`$\ce{O2+} < \ce{O2^-} < \ce{O2}$`],
      answer: 0,
      solution: [String.raw`Bond orders $2.5, 2, 1.5$. Higher bond order, shorter bond, so $\ce{O2+} < \ce{O2} < \ce{O2^-}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q07',
      prompt: String.raw`The conductivity of an intrinsic semiconductor, as temperature rises,`,
      choices: ['decreases', 'increases', 'stays the same', 'drops to zero'],
      answer: 1,
      solution: [String.raw`More electrons gain enough energy to cross the band gap, so there are more carriers and conductivity increases.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q08',
      prompt: String.raw`Silicon doped with phosphorus is`,
      choices: ['p-type, holes are majority carriers', 'n-type, electrons are majority carriers', 'an insulator', 'a metal'],
      answer: 1,
      solution: [String.raw`P (group 15) has one electron more than Si; it donates it to the conduction band, so electrons are the majority carriers: n-type.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q09',
      prompt: String.raw`In an octahedral field, the $e_g$ set consists of`,
      choices: [String.raw`$d_{xy}, d_{yz}, d_{xz}$`, String.raw`$d_{x^2-y^2}, d_{z^2}$`, String.raw`$d_{xy}, d_{z^2}$`, String.raw`all five d orbitals`],
      answer: 1,
      solution: [String.raw`$d_{x^2-y^2}$ and $d_{z^2}$ point straight at the ligands, so they are raised: the $e_g$ set.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'atomic-structure-q10',
      prompt: String.raw`Which ligand gives the largest $\Delta_o$?`,
      choices: [String.raw`$\ce{Cl^-}$`, String.raw`$\ce{H2O}$`, String.raw`$\ce{NH3}$`, String.raw`$\ce{CN^-}$`],
      answer: 3,
      solution: [String.raw`In the spectrochemical series $\ce{Cl^-} < \ce{H2O} < \ce{NH3} < \ce{CN^-}$, so $\ce{CN^-}$ is the strongest field.`],
    },

    // ── Short ──
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q11',
      prompt: String.raw`Find the de Broglie wavelength of an electron moving at $1.0 \times 10^6$ m/s, in nm. ($h = 6.626 \times 10^{-34}$ J s, $m_e = 9.109 \times 10^{-31}$ kg)`,
      answer: '0.7274',
      unit: 'nm',
      tol: 0.01,
      solution: [String.raw`$\lambda = h/mv = 6.626 \times 10^{-34}/(9.109 \times 10^{-31} \times 10^6)$.`, String.raw`$= 7.27 \times 10^{-10}$ m $= 0.727$ nm.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q12',
      prompt: String.raw`An electron is in a 1-D box of length $1$ nm. Find $E_1$ in eV.`,
      answer: '0.3761',
      unit: 'eV',
      tol: 0.01,
      solution: [String.raw`$E_1 = h^2/(8mL^2) = (6.626 \times 10^{-34})^2/(8 \times 9.109 \times 10^{-31} \times 10^{-18}) = 6.02 \times 10^{-20}$ J.`, String.raw`In eV: $6.02 \times 10^{-20}/1.602 \times 10^{-19} = 0.376$ eV.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q13',
      prompt: String.raw`For a particle in a box, $E_1 = 2$ eV. Find $E_3$.`,
      answer: '18',
      unit: 'eV',
      tol: 0.01,
      solution: [String.raw`$E_n = n^2E_1$, so $E_3 = 9 \times 2 = 18$ eV.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q14',
      prompt: String.raw`How many orbitals are there in the shell $n = 4$?`,
      answer: '16',
      solution: [String.raw`Number of orbitals $= n^2 = 4^2 = 16$ (one 4s, three 4p, five 4d, seven 4f).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q15',
      prompt: String.raw`Find the bond order of $\ce{O2+}$.`,
      answer: '2.5',
      solution: [String.raw`$\ce{O2+}$ has 15 electrons: $N_b = 10$, $N_a = 5$.`, String.raw`B.O. $= (10 - 5)/2 = 2.5$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q16',
      prompt: String.raw`Find the bond order of $\ce{N2}$.`,
      answer: '3',
      solution: [String.raw`$N_b = 10$ ($\sigma1s^2, \sigma2s^2, \pi2p^4, \sigma2p_z^2$), $N_a = 4$ ($\sigma^*1s^2, \sigma^*2s^2$).`, String.raw`B.O. $= (10 - 4)/2 = 3$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q17',
      prompt: String.raw`Silicon has a band gap of $1.1$ eV. Find the longest wavelength of light it can absorb, in nm. (Use $\lambda = 1240/E_g$.)`,
      answer: '1127',
      unit: 'nm',
      tol: 0.01,
      solution: [String.raw`$\lambda = 1240/1.1 = 1127$ nm (infrared).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q18',
      prompt: String.raw`Find the spin-only magnetic moment of a high-spin $d^5$ ion such as $\ce{Fe^3+}$.`,
      answer: 'sqrt(35)',
      unit: 'BM',
      tol: 0.01,
      solution: [String.raw`High-spin $d^5$: $t_{2g}^3 e_g^2$, $n = 5$ unpaired.`, String.raw`$\mu = \sqrt{5 \times 7} = \sqrt{35} = 5.92$ BM.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q19',
      prompt: String.raw`$\Delta_o$ for a metal–ligand pair is $18000\ \text{cm}^{-1}$. Estimate $\Delta_t$ for the tetrahedral complex.`,
      answer: '8000',
      unit: 'cm^-1',
      tol: 0.01,
      solution: [String.raw`$\Delta_t = \tfrac{4}{9}\Delta_o = \tfrac{4}{9} \times 18000 = 8000\ \text{cm}^{-1}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'atomic-structure-q20',
      prompt: String.raw`$\ce{O2}$ is attracted into a magnetic field. What is this behaviour called? (one word)`,
      answer: 'paramagnetic',
      text: true,
      accept: ['paramagnetism'],
      solution: [String.raw`Unpaired electrons make a species paramagnetic. $\ce{O2}$ has two.`],
    },

    // ── Long ──
    {
      type: 'long', level: 'hard',
      id: 'atomic-structure-q21',
      prompt: String.raw`An electron is confined in a 1-D box of length $1.0$ nm. ($h = 6.626 \times 10^{-34}$ J s, $m_e = 9.109 \times 10^{-31}$ kg, $c = 3.0 \times 10^8$ m/s)`,
      parts: [
        { prompt: String.raw`(a) Find $E_1$ in joule (type like 6.0e-20).`, answer: '6.025e-20', unit: 'J', tol: 0.01 },
        { prompt: String.raw`(b) Find $E_2 - E_1$ in eV.`, answer: '1.128', unit: 'eV', tol: 0.01 },
        { prompt: String.raw`(c) Find the wavelength of light that causes the $1 \to 2$ jump, in nm.`, answer: '1100', unit: 'nm', tol: 0.02 },
        {
          prompt: String.raw`(d) Why can the lowest energy of the particle not be zero?`,
          model: String.raw`The allowed wave functions are $\psi_n = \sqrt{2/L}\sin(n\pi x/L)$. For $n = 0$, $\psi = 0$ everywhere, meaning no particle at all, so $n$ starts at $1$. Then $E_1 = h^2/(8mL^2) > 0$. This zero-point energy reflects the uncertainty principle: a particle confined to a region cannot have exactly zero momentum.`,
          points: [String.raw`$n = 0$ gives $\psi = 0$ everywhere (no particle)`, String.raw`So lowest level is $n = 1$ with $E_1 = h^2/8mL^2$`, 'Links to zero-point energy / uncertainty principle'],
        },
      ],
      solution: [
        String.raw`(a) $E_1 = h^2/(8mL^2) = (6.626 \times 10^{-34})^2/(8 \times 9.109 \times 10^{-31} \times 10^{-18}) = 6.02 \times 10^{-20}$ J.`,
        String.raw`(b) $E_2 - E_1 = (4 - 1)E_1 = 3 \times 6.02 \times 10^{-20} = 1.81 \times 10^{-19}$ J $= 1.81 \times 10^{-19}/1.602 \times 10^{-19} = 1.13$ eV.`,
        String.raw`(c) $\lambda = hc/\Delta E = 6.626 \times 10^{-34} \times 3.0 \times 10^8/1.81 \times 10^{-19} = 1.10 \times 10^{-6}$ m $= 1100$ nm.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'atomic-structure-q22',
      prompt: String.raw`Treat the $\pi$ electrons of butadiene $\ce{CH2=CH-CH=CH2}$ as particles in a box of length $L = 0.578$ nm.`,
      parts: [
        { prompt: String.raw`(a) How many $\pi$ electrons are there?`, answer: '4' },
        { prompt: String.raw`(b) What is $n$ for the LUMO?`, answer: '3' },
        { prompt: String.raw`(c) Find the wavelength of the HOMO $\to$ LUMO absorption, in nm.`, answer: '220.5', unit: 'nm', tol: 0.02 },
        {
          prompt: String.raw`(d) Explain why long conjugated molecules such as $\beta$-carotene are coloured but butadiene is not.`,
          model: String.raw`For $N$ $\pi$ electrons, $\lambda = 8mcL^2/((N+1)h)$. $L$ grows with chain length and enters as $L^2$, while $N + 1$ grows only linearly, so $\lambda$ increases as conjugation lengthens. Butadiene absorbs in the UV (about $220$ nm), invisible to us. $\beta$-carotene, with 11 conjugated double bonds, has a much smaller HOMO–LUMO gap and absorbs visible (blue) light, so it looks orange.`,
          points: [String.raw`Uses $\Delta E \propto (N+1)/L^2$ or the $\lambda$ formula`, String.raw`Longer chain: smaller gap, longer $\lambda$`, 'Butadiene absorbs in UV, invisible', 'Carotene absorbs visible light, seen as complementary colour'],
        },
      ],
      solution: [
        String.raw`(a) Two C=C bonds, $2$ $\pi$ electrons each: $N = 4$.`,
        String.raw`(b) Levels $1, 2$ are full (HOMO $n = 2$), so LUMO is $n = 3$.`,
        String.raw`(c) $\lambda = 8mcL^2/((N+1)h) = 8 \times 9.109 \times 10^{-31} \times 3.0 \times 10^8 \times (5.78 \times 10^{-10})^2/(5 \times 6.626 \times 10^{-34}) = 2.20 \times 10^{-7}$ m $= 220$ nm.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'atomic-structure-q23',
      prompt: String.raw`Use MO theory for oxygen species.`,
      parts: [
        { prompt: String.raw`(a) Bond order of $\ce{O2}$.`, answer: '2' },
        { prompt: String.raw`(b) Number of unpaired electrons in $\ce{O2}$.`, answer: '2' },
        { prompt: String.raw`(c) Bond order of $\ce{O2^-}$ (superoxide).`, answer: '1.5' },
        {
          prompt: String.raw`(d) Write the MO configuration of $\ce{O2}$ and explain its paramagnetism.`,
          model: String.raw`$\ce{O2}$ (16 e): $\sigma1s^2\,\sigma^*1s^2\,\sigma2s^2\,\sigma^*2s^2\,\sigma2p_z^2\,\pi2p_x^2\,\pi2p_y^2\,\pi^*2p_x^1\,\pi^*2p_y^1$. The last two electrons go into the two degenerate $\pi^*$ orbitals singly with parallel spins (Hund's rule). Two unpaired electrons make $\ce{O2}$ paramagnetic, which the Lewis structure (all electrons paired) fails to predict.`,
          points: ['Correct MO energy order for O2', 'Fills 16 electrons correctly', String.raw`Two $\pi^*$ electrons unpaired by Hund's rule`, 'Concludes paramagnetic, Lewis picture fails'],
        },
      ],
      solution: [
        String.raw`(a) $N_b = 10$, $N_a = 6$: B.O. $= (10 - 6)/2 = 2$.`,
        String.raw`(b) $\pi^*2p_x^1\,\pi^*2p_y^1$: $2$ unpaired electrons.`,
        String.raw`(c) $\ce{O2^-}$ has 17 electrons: $N_a = 7$, B.O. $= (10 - 7)/2 = 1.5$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'atomic-structure-q24',
      prompt: String.raw`$\ce{[Ti(H2O)6]^3+}$ absorbs most strongly at $500$ nm. ($h = 6.626 \times 10^{-34}$ J s, $c = 3.0 \times 10^8$ m/s, $N_A = 6.022 \times 10^{23}$)`,
      parts: [
        { prompt: String.raw`(a) Find $\Delta_o$ in kJ/mol.`, answer: '239.4', unit: 'kJ/mol', tol: 0.01 },
        { prompt: String.raw`(b) Find $\Delta_o$ in $\text{cm}^{-1}$.`, answer: '20000', unit: 'cm^-1', tol: 0.01 },
        { prompt: String.raw`(c) CFSE of this $d^1$ ion, as a multiple of $\Delta_o$.`, answer: '-0.4', tol: 0.01 },
        {
          prompt: String.raw`(d) Explain why this complex is coloured.`,
          model: String.raw`In the octahedral field of six water ligands the d orbitals split into $t_{2g}$ (lower) and $e_g$ (higher), separated by $\Delta_o$. The single d electron sits in $t_{2g}$. It absorbs a photon of energy $\Delta_o = hc/\lambda$ and jumps to $e_g$ (a d–d transition). That light (green-yellow, near $500$ nm) is removed from white light, so we see the complementary colour, purple.`,
          points: [String.raw`d orbitals split into $t_{2g}$ and $e_g$ by $\Delta_o$`, String.raw`d–d transition $t_{2g} \to e_g$ absorbs visible light`, String.raw`Energy matches $\Delta_o = hc/\lambda$`, 'Observed colour is the complementary colour (purple)'],
        },
      ],
      solution: [
        String.raw`(a) $\Delta_o = hcN_A/\lambda = 6.626 \times 10^{-34} \times 3.0 \times 10^8 \times 6.022 \times 10^{23}/(500 \times 10^{-9}) = 2.39 \times 10^5$ J/mol $= 239$ kJ/mol.`,
        String.raw`(b) $\bar{\nu} = 1/\lambda = 1/(500 \times 10^{-7}\ \text{cm}) = 20000\ \text{cm}^{-1}$.`,
        String.raw`(c) $t_{2g}^1$: CFSE $= 1 \times (-0.4\Delta_o) = -0.4\,\Delta_o$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
  ],
};

export default chapter;
