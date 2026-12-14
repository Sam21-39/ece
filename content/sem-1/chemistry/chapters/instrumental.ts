import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'instrumental',
  title: 'Instrumental Analysis',
  blurb: 'Beer–Lambert law, UV-visible, IR and NMR spectroscopy, chromatography, and accuracy, precision and uncertainty.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'beer-lambert',
      title: 'Beer–Lambert law',
      steps: [
        {
          text: String.raw`Spectroscopy studies how matter absorbs or emits light. In absorption spectroscopy, light of intensity $I_0$ enters a sample and intensity $I$ comes out. The sample absorbed the difference.`,
        },
        {
          text: String.raw`Transmittance $T$ = fraction of light that gets through:
$$T = \frac{I}{I_0}, \qquad \%T = 100 \times \frac{I}{I_0}$$
Absorbance $A$ is defined with a log:
$$A = \log_{10}\frac{I_0}{I} = -\log_{10} T$$`,
        },
        {
          text: String.raw`Examples:
- $T = 1$ (all light passes): $A = -\log 1 = 0$.
- $T = 0.1$ (10% passes): $A = -\log 0.1 = 1$.
- $T = 0.01$ (1% passes): $A = 2$.
- $T = 0.25$: $A = -\log 0.25 = \log 4 = 0.602$.
Each extra 1 in $A$ cuts the light by a factor of 10.`,
        },
        {
          text: String.raw`Beer–Lambert law: absorbance is proportional to concentration $c$ and path length $l$:
$$A = \varepsilon\, c\, l$$
- $c$ in mol/L, $l$ in cm (cell or cuvette width, usually 1 cm).
- $\varepsilon$ = molar absorptivity (molar extinction coefficient), unit L mol$^{-1}$ cm$^{-1}$. It depends on the substance and the wavelength.`,
          graph: {
            kind: 'plot',
            fns: ['k*x'],
            xRange: [0, 1],
            yRange: [0, 2],
            slider: { label: 'k', min: 0.5, max: 3, step: 0.5, value: 1.5 },
            caption: String.raw`$A$ against $c$ is a straight line through the origin; slope $= \varepsilon l$ (here $k$).`,
          },
        },
        {
          text: String.raw`Transmittance falls exponentially with concentration: $T = 10^{-\varepsilon c l}$. Doubling $c$ does not halve $T$; it squares it. That is why we plot $A$, not $T$, against $c$.`,
          graph: {
            kind: 'plot',
            fns: ['10^(-k*x)'],
            xRange: [0, 1],
            yRange: [0, 1.1],
            slider: { label: 'k', min: 0.5, max: 3, step: 0.5, value: 1.5 },
            caption: String.raw`$T = 10^{-\varepsilon c l}$ falls off as a curve, not a line.`,
          },
        },
        {
          text: String.raw`Worked example 1 (find $\varepsilon$): a $1.5\times10^{-4}$ M solution in a 1 cm cell has $A = 0.45$.
$$\varepsilon = \frac{A}{c\,l} = \frac{0.45}{1.5\times10^{-4} \times 1} = 3000 \text{ L mol}^{-1}\text{cm}^{-1}$$`,
        },
        {
          text: String.raw`Worked example 2 (find $c$): a dye with $\varepsilon = 12000$ L mol$^{-1}$ cm$^{-1}$ gives $A = 0.60$ in a 1 cm cell.
$$c = \frac{A}{\varepsilon\, l} = \frac{0.60}{12000 \times 1} = 5.0\times10^{-5} \text{ mol/L}$$
This is how a colorimeter or spectrophotometer measures concentration.`,
        },
        {
          text: String.raw`Calibration curve: measure $A$ for a few standard solutions of known $c$, plot $A$ vs $c$ (a straight line), then read the unknown's concentration from its $A$.
Deviations from the law: very high concentrations (above about 0.01 M), the solute reacting or associating in solution, non-monochromatic light, stray light, scattering by a cloudy sample.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'uv-vis',
      title: 'UV-visible spectroscopy',
      steps: [
        {
          text: String.raw`Light is an electromagnetic wave. Wavelength $\lambda$, frequency $\nu$ and wavenumber $\bar{\nu}$ are linked by
$$c = \nu\lambda, \qquad \bar{\nu} = \frac{1}{\lambda}, \qquad E = h\nu = \frac{hc}{\lambda}$$
$h = 6.626\times10^{-34}$ J s, $c = 2.998\times10^{8}$ m/s. Shorter wavelength means higher energy.`,
        },
        {
          text: String.raw`Regions: UV 200–400 nm, visible 400–800 nm. Energy of one photon at $300$ nm:
$$E = \frac{6.626\times10^{-34} \times 2.998\times10^{8}}{300\times10^{-9}} = 6.62\times10^{-19} \text{ J}$$
Per mole (multiply by $N_A = 6.022\times10^{23}$): $6.62\times10^{-19}\times6.022\times10^{23} = 3.99\times10^{5}$ J $\approx 399$ kJ/mol. This is the size of bond energies, so UV-vis light moves electrons between molecular orbitals.`,
        },
        {
          text: String.raw`Electronic transitions (from the highest to the lowest energy needed):
- $\sigma \to \sigma^*$: single bonds, below 200 nm (e.g. alkanes).
- $n \to \sigma^*$: lone pair to $\sigma^*$ (e.g. $\ce{CH3OH}$, $\ce{CH3Cl}$).
- $\pi \to \pi^*$: double bonds, strong absorption (e.g. alkenes, aromatics).
- $n \to \pi^*$: lone pair to $\pi^*$, weak (e.g. $\ce{C=O}$ in ketones).`,
        },
        {
          text: String.raw`Chromophore: the group that absorbs, e.g. $\ce{C=C}$, $\ce{C=O}$, $\ce{N=N}$, $\ce{-NO2}$.
Auxochrome: a group that does not absorb by itself but shifts the chromophore's absorption to a longer wavelength and makes it stronger, e.g. $\ce{-OH}$, $\ce{-NH2}$, $\ce{-Cl}$.`,
        },
        {
          text: String.raw`Absorption shifts:
- Bathochromic (red) shift: $\lambda_{\max}$ moves to longer wavelength.
- Hypsochromic (blue) shift: $\lambda_{\max}$ moves to shorter wavelength.
- Hyperchromic effect: absorption becomes stronger ($\varepsilon$ increases).
- Hypochromic effect: absorption becomes weaker.
Move the slider to move $\lambda_{\max}$; moving right is a red shift.`,
          graph: {
            kind: 'plot',
            fns: ['exp(-((x-k)/30)^2)'],
            xRange: [150, 600],
            yRange: [0, 1.2],
            slider: { label: 'k', min: 170, max: 500, step: 10, value: 217 },
            caption: String.raw`An absorption band centred at $\lambda_{\max} = k$ nm.`,
          },
        },
        {
          text: String.raw`Conjugation lowers the gap between $\pi$ and $\pi^*$, so $\lambda_{\max}$ moves to longer wavelength:
- ethene ($\ce{CH2=CH2}$): about 171 nm
- buta-1,3-diene ($\ce{CH2=CH-CH=CH2}$): about 217 nm
With many conjugated double bonds (like $\beta$-carotene in carrots) absorption reaches the visible region and the compound is coloured.`,
        },
        {
          text: String.raw`Parts of a UV-vis spectrophotometer:
- Source: deuterium lamp (UV) and tungsten lamp (visible).
- Monochromator (prism or grating) to pick one wavelength.
- Sample cell (cuvette): quartz for UV (glass absorbs UV).
- Detector (photomultiplier or photodiode) and recorder.
The spectrum is a plot of $A$ against $\lambda$. Uses: concentration by Beer–Lambert, detecting conjugation, checking purity.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'ir',
      title: 'IR spectroscopy',
      steps: [
        {
          text: String.raw`Infrared light (usually $4000$–$400$ cm$^{-1}$) has less energy than UV. It makes bonds vibrate: stretching (bond length changes) and bending (bond angle changes).
IR is quoted in wavenumber $\bar{\nu} = 1/\lambda$ in cm$^{-1}$. Example: $\lambda = 5\ \mu$m $= 5\times10^{-4}$ cm, so $\bar{\nu} = 1/(5\times10^{-4}) = 2000$ cm$^{-1}$.`,
        },
        {
          text: String.raw`A bond behaves like a spring joining two masses (Hooke's law). Its stretching wavenumber is
$$\bar{\nu} = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$
$k$ = force constant (N/m), $\mu$ = reduced mass (kg), $c$ in cm/s ($2.998\times10^{10}$). Stronger bond (bigger $k$) or lighter atoms (smaller $\mu$) means higher $\bar{\nu}$.`,
          graph: {
            kind: 'plot',
            fns: ['k*sqrt(1/x)'],
            xRange: [0.5, 15],
            yRange: [0, 5],
            slider: { label: 'k', min: 1, max: 4, step: 0.5, value: 2 },
            caption: String.raw`$\bar{\nu} \propto \sqrt{k/\mu}$: heavier atoms (larger $\mu$, x-axis) vibrate at lower wavenumber.`,
          },
        },
        {
          text: String.raw`Example: $\ce{HCl}$ with $k = 516$ N/m. Masses 1 and 35 u ($1$ u $= 1.6605\times10^{-27}$ kg).
$\mu = \frac{1\times35}{1+35} = 0.9722$ u $= 0.9722\times1.6605\times10^{-27} = 1.614\times10^{-27}$ kg.
$\sqrt{k/\mu} = \sqrt{516/1.614\times10^{-27}} = 5.654\times10^{14}$ s$^{-1}$.
$\bar{\nu} = \frac{5.654\times10^{14}}{2\pi\times2.998\times10^{10}} = 3001$ cm$^{-1}$, close to the observed band near $2886$ cm$^{-1}$.`,
        },
        {
          text: String.raw`Number of vibrational modes for a molecule of $N$ atoms:
- non-linear: $3N - 6$ (e.g. $\ce{H2O}$: $3(3) - 6 = 3$)
- linear: $3N - 5$ (e.g. $\ce{CO2}$: $3(3) - 5 = 4$)
$3N$ is the total motion; 3 are translations, and 3 (or 2 for linear) are rotations.`,
        },
        {
          text: String.raw`Selection rule: a vibration is IR active only if it changes the dipole moment of the molecule.
- $\ce{HCl}$, $\ce{CO}$, $\ce{H2O}$: active.
- $\ce{N2}$, $\ce{O2}$, $\ce{H2}$: inactive (no dipole change).
- $\ce{CO2}$: symmetric stretch inactive; asymmetric stretch and bending active.`,
        },
        {
          text: String.raw`Typical group frequencies (cm$^{-1}$):
- $\ce{O-H}$: 3200–3600 (broad if hydrogen-bonded)
- $\ce{N-H}$: 3300–3500
- $\ce{C-H}$ (alkane): 2850–3000
- $\ce{C#N}$: about 2250
- $\ce{C=O}$: about 1700 (strong, sharp)
- $\ce{C=C}$: about 1650
The region below about 1500 cm$^{-1}$ is the fingerprint region: its pattern is unique to each compound.`,
        },
        {
          text: String.raw`Using an IR spectrum: a strong band near 1700 cm$^{-1}$ says $\ce{C=O}$ is present; a broad band at 3300 cm$^{-1}$ says $\ce{O-H}$. Ethanol shows $\ce{O-H}$ but no $\ce{C=O}$; acetone shows $\ce{C=O}$ but no $\ce{O-H}$. Matching the fingerprint region with a known spectrum confirms identity.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'nmr',
      title: 'NMR spectroscopy (outline)',
      steps: [
        {
          text: String.raw`Some nuclei, like $^{1}\text{H}$ and $^{13}\text{C}$, have nuclear spin and behave like tiny magnets. Nuclei with even numbers of both protons and neutrons ($^{12}\text{C}$, $^{16}\text{O}$) have no spin and give no NMR signal.`,
        },
        {
          text: String.raw`In a strong magnetic field $B_0$, a $^{1}\text{H}$ nucleus can line up with the field (lower energy) or against it (higher energy). Radio-frequency waves of the right frequency flip it: this is nuclear magnetic resonance. The energy gap, and so the frequency, is proportional to the field.`,
        },
        {
          text: String.raw`Electrons around a proton shield it from the field a little. Protons in different surroundings feel slightly different fields and resonate at slightly different frequencies.
- Shielded (electron-rich, e.g. $\ce{CH3}$ in an alkane): signal upfield (right).
- Deshielded (near an electronegative atom like O, or aromatic rings): signal downfield (left).`,
        },
        {
          text: String.raw`Chemical shift $\delta$ is measured from a reference, tetramethylsilane (TMS, $\ce{Si(CH3)4}$), set at $\delta = 0$:
$$\delta = \frac{\nu_{\text{sample}} - \nu_{\text{TMS}}}{\nu_{\text{spectrometer}}} \times 10^{6} \text{ ppm}$$
Example: a signal $360$ Hz from TMS on a $300$ MHz instrument: $\delta = \frac{360}{300\times10^{6}}\times10^{6} = 1.2$ ppm. In ppm, $\delta$ is the same on every instrument.`,
        },
        {
          text: String.raw`Typical $^{1}\text{H}$ shifts (ppm): alkane $\ce{C-H}$ about 0.9–1.5; $\ce{O-CH3}$ about 3.3–4; aromatic about 7–8 (benzene 7.3); aldehyde $\ce{CHO}$ about 9–10.`,
        },
        {
          text: String.raw`What a $^{1}\text{H}$ NMR spectrum tells you:
- Number of signals = number of kinds of equivalent protons.
- Position ($\delta$) = chemical environment.
- Area (integration) = ratio of the number of protons.
- Splitting ($n + 1$ rule): a signal next to $n$ equivalent neighbouring protons splits into $n + 1$ peaks.`,
        },
        {
          text: String.raw`Example: ethanol $\ce{CH3-CH2-OH}$.
- 3 signals: $\ce{CH3}$, $\ce{CH2}$, $\ce{OH}$, area ratio $3 : 2 : 1$.
- $\ce{CH3}$ has 2 neighbours on $\ce{CH2}$: $2 + 1 = 3$ peaks (triplet).
- $\ce{CH2}$ has 3 neighbours on $\ce{CH3}$: $3 + 1 = 4$ peaks (quartet).
(The $\ce{OH}$ usually shows as a single peak because it exchanges quickly.)
Uses: structure of organic compounds; MRI in hospitals is based on NMR of water protons.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'chromatography',
      title: 'Chromatography',
      steps: [
        {
          text: String.raw`Chromatography separates the parts of a mixture. It uses two phases:
- Stationary phase: stays in place (paper, silica gel, alumina).
- Mobile phase: moves through it (a solvent or a gas).
Each component is shared between the two phases to a different extent, so components travel at different speeds and separate.`,
        },
        {
          text: String.raw`A component that sticks strongly (adsorbs) to the stationary phase moves slowly. A component that dissolves well in the mobile phase moves fast. The name comes from the Greek for "colour writing": Tswett first separated plant pigments this way.`,
        },
        {
          text: String.raw`Types:
- Paper chromatography: stationary phase is water held in the cellulose of the paper (partition).
- Thin-layer chromatography (TLC): a thin coat of silica gel or alumina on a glass or aluminium plate (adsorption).
- Column chromatography: adsorbent packed in a glass column; used to separate larger amounts.
- Gas chromatography: mobile phase is an inert gas.`,
        },
        {
          text: String.raw`Paper or TLC procedure:
1. Put a small spot of the mixture on a pencil line near the bottom.
2. Stand the plate in a little solvent (below the spot) in a closed jar.
3. Solvent rises by capillary action, carrying the components.
4. Remove the plate, mark the solvent front, dry it.
5. Make colourless spots visible with UV light or iodine vapour.`,
        },
        {
          text: String.raw`Retardation factor:
$$R_f = \frac{\text{distance moved by the solute (spot)}}{\text{distance moved by the solvent front}}$$
Both distances are measured from the starting line. Since the spot never passes the solvent, $0 \le R_f \le 1$. $R_f$ has no unit.`,
        },
        {
          text: String.raw`Example: solvent front at $6.0$ cm, spot at $3.6$ cm.
$$R_f = \frac{3.6}{6.0} = 0.60$$
Reverse: if $R_f = 0.45$ and the front moved $8.0$ cm, the spot moved $0.45 \times 8.0 = 3.6$ cm.`,
        },
        {
          text: String.raw`For a given stationary phase, solvent and temperature, $R_f$ is a property of the compound. So comparing $R_f$ with a known sample on the same plate helps identify it. Uses: checking purity (a pure compound gives one spot), following a reaction, separating dyes, amino acids, plant pigments, testing food colours and drugs.`,
        },
      ],
    },
    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'accuracy-precision',
      title: 'Accuracy, precision and uncertainty',
      steps: [
        {
          text: String.raw`Every measurement has some error. Two different ideas:
- Accuracy: how close a result is to the true value.
- Precision: how close repeated results are to each other.
Darts picture: all darts close together but far from the bullseye = precise, not accurate. Darts spread evenly around the bullseye = accurate on average, not precise.`,
        },
        {
          text: String.raw`Types of error:
- Systematic (determinate) errors: always in the same direction, e.g. an uncalibrated burette, impure reagent, wrong method. They spoil accuracy and can be found and corrected.
- Random (indeterminate) errors: small, unpredictable ups and downs, e.g. reading a scale, electrical noise. They spoil precision and are reduced by taking more readings.`,
        },
        {
          text: String.raw`Accuracy is measured by error:
$$\text{absolute error} = x_{\text{measured}} - x_{\text{true}}, \qquad \%\text{ error} = \frac{x_{\text{measured}} - x_{\text{true}}}{x_{\text{true}}}\times100$$
Example: measured $10.12$, true $10.00$: absolute error $= 0.12$, % error $= 0.12/10.00 \times 100 = 1.2\%$.`,
        },
        {
          text: String.raw`Precision is measured by the standard deviation $s$ of $n$ readings:
$$\bar{x} = \frac{\sum x_i}{n}, \qquad s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}$$
Relative standard deviation: $RSD = \frac{s}{\bar{x}}\times100\%$. Smaller $s$ means better precision.`,
        },
        {
          text: String.raw`Example: readings $10.12, 10.15, 10.10, 10.13, 10.10$.
Mean: $\bar{x} = \frac{50.60}{5} = 10.12$.
Deviations: $0, 0.03, -0.02, 0.01, -0.02$.
Squares: $0, 0.0009, 0.0004, 0.0001, 0.0004$; sum $= 0.0018$.
$s = \sqrt{0.0018/4} = \sqrt{0.00045} = 0.0212$.
$RSD = 0.0212/10.12 \times 100 = 0.21\%$.`,
        },
        {
          text: String.raw`Random errors usually follow a bell-shaped (normal) curve around the mean. A smaller $s$ gives a narrow, tall curve (high precision). Slide $k$ (the standard deviation) to see. About 68% of readings fall within $\bar{x} \pm s$ and about 95% within $\bar{x} \pm 2s$.`,
          graph: {
            kind: 'plot',
            fns: ['exp(-x^2/(2*k^2))'],
            xRange: [-4, 4],
            yRange: [0, 1.1],
            slider: { label: 'k', min: 0.3, max: 2, step: 0.1, value: 1 },
            caption: String.raw`Spread of readings about the mean; width set by $s = k$.`,
          },
        },
        {
          text: String.raw`Uncertainty: every reading is written as value $\pm$ uncertainty, e.g. a burette reading $24.50 \pm 0.05$ mL. Relative uncertainty $= 0.05/24.50 = 0.2\%$.
Simple rules for combining (worst case):
- Adding or subtracting: add the absolute uncertainties.
- Multiplying or dividing: add the relative (percentage) uncertainties.`,
        },
        {
          text: String.raw`Example: density $= m/V$ with $m = 2.00 \pm 0.02$ g and $V = 0.50 \pm 0.01$ cm$^3$.
Relative uncertainties: $0.02/2.00 = 1\%$ and $0.01/0.50 = 2\%$.
Density $= 2.00/0.50 = 4.0$ g/cm$^3$ with $1\% + 2\% = 3\%$ uncertainty, i.e. $4.0 \pm 0.12$ g/cm$^3$.`,
        },
        {
          text: String.raw`Significant figures show how precise a number is. Keep only digits you actually know plus one doubtful digit. In multiplication or division, the answer has as many significant figures as the least precise value; in addition or subtraction, as many decimal places as the least precise value.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q01',
      prompt: String.raw`According to the Beer–Lambert law, absorbance is`,
      choices: ['proportional to transmittance', 'proportional to concentration and path length', 'inversely proportional to concentration', 'independent of wavelength'],
      answer: 1,
      solution: [String.raw`$A = \varepsilon c l$: directly proportional to $c$ and $l$; $\varepsilon$ depends on wavelength.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q02',
      prompt: String.raw`The unit of molar absorptivity $\varepsilon$ is`,
      choices: ['mol L$^{-1}$ cm$^{-1}$', 'L mol$^{-1}$ cm$^{-1}$', 'cm mol L$^{-1}$', 'no unit'],
      answer: 1,
      solution: [String.raw`$\varepsilon = A/(cl)$; $A$ has no unit, so the unit is $1/(\text{mol L}^{-1} \times \text{cm}) = $ L mol$^{-1}$ cm$^{-1}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q03',
      prompt: String.raw`Which electronic transition needs the highest energy?`,
      choices: [String.raw`$n \to \pi^*$`, String.raw`$\pi \to \pi^*$`, String.raw`$n \to \sigma^*$`, String.raw`$\sigma \to \sigma^*$`],
      answer: 3,
      solution: [String.raw`$\sigma \to \sigma^*$ needs the most energy (below 200 nm); $n \to \pi^*$ needs the least.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q04',
      prompt: String.raw`A shift of $\lambda_{\max}$ to a longer wavelength is called`,
      choices: ['hypsochromic shift', 'bathochromic shift', 'hyperchromic effect', 'hypochromic effect'],
      answer: 1,
      solution: [String.raw`Bathochromic = red shift (longer $\lambda$). Hypsochromic = blue shift.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q05',
      prompt: String.raw`Which molecule does NOT show an IR absorption band?`,
      choices: [String.raw`$\ce{HCl}$`, String.raw`$\ce{N2}$`, String.raw`$\ce{CO}$`, String.raw`$\ce{H2O}$`],
      answer: 1,
      solution: [String.raw`$\ce{N2}$ is symmetric; stretching does not change its dipole moment, so it is IR inactive.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q06',
      prompt: String.raw`A strong, sharp IR band near $1700$ cm$^{-1}$ shows the presence of`,
      choices: [String.raw`$\ce{O-H}$`, String.raw`$\ce{C-H}$`, String.raw`$\ce{C=O}$`, String.raw`$\ce{C#N}$`],
      answer: 2,
      solution: [String.raw`The carbonyl stretch $\ce{C=O}$ appears near 1700 cm$^{-1}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q07',
      prompt: String.raw`The reference compound used in $^{1}\text{H}$ NMR is`,
      choices: ['benzene', 'tetramethylsilane (TMS)', 'chloroform', 'water'],
      answer: 1,
      solution: [String.raw`TMS, $\ce{Si(CH3)4}$, gives one sharp signal defined as $\delta = 0$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q08',
      prompt: String.raw`In the $^{1}\text{H}$ NMR spectrum of ethanol, the $\ce{CH2}$ signal appears as a`,
      choices: ['singlet', 'doublet', 'triplet', 'quartet'],
      answer: 3,
      solution: [String.raw`$\ce{CH2}$ has 3 neighbouring protons (on $\ce{CH3}$): $3 + 1 = 4$ peaks, a quartet.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q09',
      prompt: String.raw`In thin-layer chromatography, the stationary phase is usually`,
      choices: ['the solvent', 'silica gel or alumina', 'an inert gas', 'filter paper only'],
      answer: 1,
      solution: [String.raw`TLC uses a thin coat of silica gel or alumina on a plate; the solvent is the mobile phase.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q10',
      prompt: String.raw`Readings 5.21, 5.22, 5.21, 5.22 g are obtained for a sample whose true mass is 5.50 g. The results are`,
      choices: ['accurate and precise', 'precise but not accurate', 'accurate but not precise', 'neither accurate nor precise'],
      answer: 1,
      solution: [String.raw`The readings agree closely (precise) but are far from 5.50 g (not accurate), which points to a systematic error.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'instrumental-q11',
      prompt: String.raw`Random errors can be reduced by`,
      choices: ['calibrating the instrument', 'taking more readings and averaging', 'using a purer reagent', 'changing the method'],
      answer: 1,
      solution: [String.raw`Random errors go up and down unpredictably; averaging many readings reduces their effect. The other options fix systematic errors.`],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q12',
      prompt: String.raw`A solution transmits $25\%$ of the incident light. Find its absorbance (3 decimal places).`,
      answer: '0.602',
      tol: 0.01,
      solution: [String.raw`$T = 0.25$. $A = -\log 0.25 = \log 4 = 0.602$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q13',
      prompt: String.raw`A $1.5\times10^{-4}$ M solution in a 1 cm cell has absorbance $0.45$. Find the molar absorptivity.`,
      answer: '3000',
      unit: 'L/(mol cm)',
      tol: 0.01,
      solution: [String.raw`$\varepsilon = A/(cl) = 0.45/(1.5\times10^{-4}\times1) = 3000$ L mol$^{-1}$ cm$^{-1}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q14',
      prompt: String.raw`A dye has $\varepsilon = 4500$ L mol$^{-1}$ cm$^{-1}$. In a $2$ cm cell its absorbance is $0.36$. Find its concentration.`,
      answer: '4e-5',
      unit: 'mol/L',
      tol: 0.01,
      solution: [String.raw`$c = A/(\varepsilon l) = 0.36/(4500\times2) = 0.36/9000 = 4.0\times10^{-5}$ mol/L.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q15',
      prompt: String.raw`Find the energy of one mole of photons of wavelength $300$ nm. ($h = 6.626\times10^{-34}$ J s, $c = 2.998\times10^{8}$ m/s, $N_A = 6.022\times10^{23}$)`,
      answer: '398.8',
      unit: 'kJ/mol',
      tol: 0.01,
      solution: [
        String.raw`$E = hc/\lambda = (6.626\times10^{-34}\times2.998\times10^{8})/(300\times10^{-9}) = 6.622\times10^{-19}$ J.`,
        String.raw`Per mole: $6.622\times10^{-19}\times6.022\times10^{23} = 3.988\times10^{5}$ J $= 398.8$ kJ/mol.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q16',
      prompt: String.raw`An IR band appears at wavelength $5\ \mu$m. Find its wavenumber.`,
      answer: '2000',
      unit: 'cm^-1',
      tol: 0.01,
      solution: [String.raw`$5\ \mu$m $= 5\times10^{-4}$ cm. $\bar{\nu} = 1/(5\times10^{-4}) = 2000$ cm$^{-1}$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q17',
      prompt: String.raw`How many vibrational modes does benzene ($\ce{C6H6}$, non-linear) have?`,
      answer: '30',
      tol: 0.01,
      solution: [String.raw`$N = 12$ atoms. Non-linear: $3N - 6 = 36 - 6 = 30$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q18',
      prompt: String.raw`On a $300$ MHz NMR spectrometer a signal appears $360$ Hz downfield from TMS. Find its chemical shift.`,
      answer: '1.2',
      unit: 'ppm',
      tol: 0.01,
      solution: [String.raw`$\delta = \frac{360}{300\times10^{6}}\times10^{6} = 1.2$ ppm.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q19',
      prompt: String.raw`In a TLC run the solvent front moved $6.0$ cm and a spot moved $3.6$ cm. Find $R_f$.`,
      answer: '0.6',
      tol: 0.01,
      solution: [String.raw`$R_f = 3.6/6.0 = 0.60$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q20',
      prompt: String.raw`Find the standard deviation of the readings $10.12, 10.15, 10.10, 10.13, 10.10$ (use $n - 1$).`,
      answer: '0.0212',
      tol: 0.01,
      solution: [
        String.raw`Mean $= 50.60/5 = 10.12$.`,
        String.raw`Squared deviations: $0, 0.0009, 0.0004, 0.0001, 0.0004$; sum $= 0.0018$.`,
        String.raw`$s = \sqrt{0.0018/4} = \sqrt{0.00045} = 0.0212$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'instrumental-q21',
      prompt: String.raw`Name the region of an IR spectrum below about 1500 cm$^{-1}$ whose pattern is unique to each compound.`,
      answer: 'fingerprint region',
      text: true,
      accept: ['fingerprint', 'finger print region', 'finger print'],
      solution: [String.raw`The fingerprint region: its many bending and skeletal bands form a pattern unique to each compound.`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'hard',
      id: 'instrumental-q22',
      prompt: String.raw`A standard $2.0\times10^{-5}$ M solution of a compound transmits $40\%$ of the light in a $1$ cm cell.`,
      parts: [
        { prompt: String.raw`Absorbance of the standard (3 decimal places).`, answer: '0.398', tol: 0.01 },
        { prompt: String.raw`Molar absorptivity.`, answer: '19897', unit: 'L/(mol cm)', tol: 0.01 },
        { prompt: String.raw`An unknown solution of the same compound has $A = 0.25$ in the same cell. Find its concentration.`, answer: '1.2565e-5', unit: 'mol/L', tol: 0.01 },
        {
          prompt: String.raw`State the Beer–Lambert law and give reasons why it may fail.`,
          model: String.raw`When monochromatic light passes through a solution, absorbance is proportional to the concentration and to the path length: $A = \log(I_0/I) = \varepsilon c l$. It fails at high concentration (above about 0.01 M, where molecules interact), when the solute dissociates, associates or reacts in solution, with non-monochromatic or stray light, and when the solution is turbid and scatters light.`,
          points: ['Statement with A = εcl and meaning of symbols', 'High concentration', 'Chemical change: association, dissociation, reaction', 'Non-monochromatic or stray light', 'Turbidity or scattering'],
        },
      ],
      solution: [
        String.raw`(a) $A = -\log 0.40 = 0.398$.`,
        String.raw`(b) $\varepsilon = A/(cl) = 0.398/(2.0\times10^{-5}\times1) = 1.99\times10^{4}$ L mol$^{-1}$ cm$^{-1}$.`,
        String.raw`(c) $c = 0.25/(1.99\times10^{4}\times1) = 1.26\times10^{-5}$ mol/L.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'instrumental-q23',
      prompt: String.raw`IR spectroscopy of simple molecules. ($1$ u $= 1.6605\times10^{-27}$ kg, $c = 2.998\times10^{10}$ cm/s)`,
      parts: [
        { prompt: String.raw`$\ce{HCl}$ has force constant $516$ N/m (masses 1 u and 35 u). Find its stretching wavenumber.`, answer: '3001', unit: 'cm^-1', tol: 0.02 },
        { prompt: String.raw`How many vibrational modes does $\ce{CO2}$ (linear) have?`, answer: '4', tol: 0.01 },
        { prompt: String.raw`How many vibrational modes does $\ce{H2O}$ (non-linear) have?`, answer: '3', tol: 0.01 },
        {
          prompt: String.raw`State the condition for a vibration to be IR active. Apply it to $\ce{CO2}$.`,
          model: String.raw`A vibration absorbs IR only if it changes the dipole moment of the molecule. $\ce{CO2}$ (O=C=O) has no dipole. In the symmetric stretch both O atoms move out together, the molecule stays symmetric, the dipole stays zero, so it is IR inactive. The asymmetric stretch and the bending modes create a changing dipole, so they are IR active.`,
          points: ['Dipole moment must change', 'CO2 symmetric stretch: no dipole change, inactive', 'Asymmetric stretch active', 'Bending active'],
        },
      ],
      solution: [
        String.raw`(a) $\mu = \frac{1\times35}{36}\times1.6605\times10^{-27} = 1.614\times10^{-27}$ kg. $\sqrt{516/1.614\times10^{-27}} = 5.654\times10^{14}$ s$^{-1}$. $\bar{\nu} = 5.654\times10^{14}/(2\pi\times2.998\times10^{10}) = 3001$ cm$^{-1}$.`,
        String.raw`(b) $3N - 5 = 9 - 5 = 4$.`,
        String.raw`(c) $3N - 6 = 9 - 6 = 3$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'instrumental-q24',
      prompt: String.raw`A mixture of two dyes A and B is run on a TLC plate. The solvent front moves $8.0$ cm from the starting line.`,
      parts: [
        { prompt: String.raw`Dye A moves $2.4$ cm. Find its $R_f$.`, answer: '0.3', tol: 0.01 },
        { prompt: String.raw`Dye B has $R_f = 0.75$. How far does it move?`, answer: '6', unit: 'cm', tol: 0.01 },
        {
          prompt: String.raw`Explain the principle of TLC and say which dye is more strongly adsorbed on the plate.`,
          model: String.raw`TLC is adsorption chromatography. The stationary phase is a thin layer of silica gel or alumina; the solvent (mobile phase) rises by capillary action. Each component is distributed between being adsorbed on the solid and dissolved in the moving solvent. A strongly adsorbed component moves slowly and has a small $R_f$. Dye A ($R_f = 0.30$) is more strongly adsorbed than dye B ($R_f = 0.75$).`,
          points: ['Stationary phase silica or alumina, mobile phase solvent', 'Solvent rises by capillary action', 'Separation by different adsorption', 'Dye A (lower Rf) adsorbed more strongly'],
        },
      ],
      solution: [
        String.raw`(a) $R_f = 2.4/8.0 = 0.30$.`,
        String.raw`(b) distance $= 0.75\times8.0 = 6.0$ cm.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'instrumental-q25',
      prompt: String.raw`A student measures a volume five times: $24.8, 25.1, 25.0, 24.9, 25.2$ mL. The true value is $25.3$ mL.`,
      parts: [
        { prompt: String.raw`Mean volume.`, answer: '25.0', unit: 'mL', tol: 0.01 },
        { prompt: String.raw`Standard deviation (use $n - 1$).`, answer: '0.158', unit: 'mL', tol: 0.01 },
        { prompt: String.raw`Size of the percentage error of the mean (ignore the sign).`, answer: '1.186', unit: '%', tol: 0.01 },
        {
          prompt: String.raw`Distinguish accuracy from precision, and systematic from random errors.`,
          model: String.raw`Accuracy is how close a result is to the true value (judged by error); precision is how close repeated results are to one another (judged by standard deviation). Systematic errors act in one direction every time (faulty calibration, impure reagent, wrong method); they reduce accuracy and can be corrected. Random errors are small unpredictable variations (reading, noise); they reduce precision and are reduced by repeating and averaging. A set can be precise without being accurate if a systematic error is present.`,
          points: ['Accuracy: closeness to true value', 'Precision: closeness of repeated results', 'Systematic errors: one direction, affect accuracy, correctable', 'Random errors: unpredictable, affect precision, reduced by averaging'],
        },
      ],
      solution: [
        String.raw`(a) Sum $= 125.0$, mean $= 125.0/5 = 25.0$ mL.`,
        String.raw`(b) Deviations $-0.2, 0.1, 0, -0.1, 0.2$; squares sum $= 0.04+0.01+0+0.01+0.04 = 0.10$. $s = \sqrt{0.10/4} = \sqrt{0.025} = 0.158$ mL.`,
        String.raw`(c) Error $= 25.0 - 25.3 = -0.3$ mL. $|\%\text{ error}| = 0.3/25.3\times100 = 1.186\%$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'instrumental-q26',
      prompt: String.raw`UV-visible absorption of conjugated molecules. ($h = 6.626\times10^{-34}$ J s, $c = 2.998\times10^{8}$ m/s, $N_A = 6.022\times10^{23}$)`,
      parts: [
        { prompt: String.raw`Buta-1,3-diene absorbs at $\lambda_{\max} = 217$ nm. Find the energy of this absorption per mole.`, answer: '551.3', unit: 'kJ/mol', tol: 0.01 },
        { prompt: String.raw`Find the frequency of light of wavelength $250$ nm.`, answer: '1.1992e15', unit: 'Hz', tol: 0.01 },
        {
          prompt: String.raw`Explain why increasing conjugation shifts $\lambda_{\max}$ to longer wavelength, and define chromophore and auxochrome.`,
          model: String.raw`In a conjugated system the $\pi$ electrons spread over more atoms, so the gap between the highest filled $\pi$ orbital and the lowest empty $\pi^*$ orbital gets smaller. Less energy means longer wavelength ($E = hc/\lambda$), a bathochromic (red) shift: ethene absorbs near 171 nm, buta-1,3-diene near 217 nm, and long polyenes like $\beta$-carotene in the visible. A chromophore is a group that absorbs UV-vis light (e.g. $\ce{C=C}$, $\ce{C=O}$, $\ce{N=N}$); an auxochrome (e.g. $\ce{-OH}$, $\ce{-NH2}$) does not absorb by itself but shifts and intensifies the chromophore's absorption.`,
          points: ['Conjugation lowers the π to π* gap', 'Lower energy gives longer wavelength (red shift)', 'Example with numbers (ethene vs butadiene)', 'Chromophore defined with example', 'Auxochrome defined with example'],
        },
      ],
      solution: [
        String.raw`(a) $E = hcN_A/\lambda = (6.626\times10^{-34}\times2.998\times10^{8}\times6.022\times10^{23})/(217\times10^{-9}) = 5.513\times10^{5}$ J/mol $= 551.3$ kJ/mol.`,
        String.raw`(b) $\nu = c/\lambda = 2.998\times10^{8}/(250\times10^{-9}) = 1.199\times10^{15}$ Hz.`,
        String.raw`(c) See the model answer.`,
      ],
    },
  ],
};

export default chapter;
