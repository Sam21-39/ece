import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'materials-water',
  title: 'Engineering Materials and Water',
  blurb: 'Polymers, composites, nanomaterials, hardness of water, boiler problems, softening and municipal treatment.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'polymers',
      title: 'Polymers, conducting and biodegradable',
      steps: [
        {
          text: String.raw`A polymer is a very large molecule (a macromolecule) made by joining many small molecules called monomers. "Poly" means many, "mer" means unit.
$$n\,\ce{CH2=CH2 -> \bond{-}(CH2-CH2)_{n}\bond{-}}$$
Ethene (monomer) becomes polyethene (polymer).`,
        },
        {
          text: String.raw`Degree of polymerisation ($DP$ or $n$) = how many monomer units are joined in one chain.
$$DP = \frac{\text{molar mass of polymer}}{\text{molar mass of monomer}}$$
Example: polyethene of molar mass $28000$ g/mol. Monomer $\ce{C2H4}$ has $M = 2(12) + 4(1) = 28$ g/mol.
$$DP = \frac{28000}{28} = 1000$$`,
        },
        {
          text: String.raw`Two ways to make a polymer:
- Addition (chain-growth) polymerisation: monomers with a double bond simply add on. Nothing is lost. Examples: polyethene, PVC (from vinyl chloride $\ce{CH2=CHCl}$), Teflon (from $\ce{CF2=CF2}$).
- Condensation (step-growth) polymerisation: two different groups react and a small molecule such as $\ce{H2O}$ or $\ce{HCl}$ is lost at each link. Examples: nylon-6,6, polyester, Bakelite.`,
        },
        {
          text: String.raw`Nylon-6,6 is made from hexamethylenediamine and adipic acid. Each amide link releases one water molecule:
$$\ce{n H2N-(CH2)6-NH2 + n HOOC-(CH2)4-COOH -> \bond{-}[NH-(CH2)6-NH-CO-(CH2)4-CO]_{n}\bond{-} + 2n H2O}$$
The "6,6" means 6 carbons in the diamine and 6 carbons in the acid.`,
        },
        {
          text: String.raw`Thermoplastics vs thermosets:
- Thermoplastic: long chains held by weak forces. Softens on heating, hardens on cooling, can be remoulded again and again. Examples: polyethene, PVC, nylon.
- Thermosetting: chains are cross-linked by strong covalent bonds into a 3-D network. Once set, it does not soften on heating; it chars. Example: Bakelite (phenol + formaldehyde), used for switches and plug tops because it is a heat-resistant insulator.`,
        },
        {
          text: String.raw`A real polymer sample has chains of many lengths, so we use an average molar mass.
Number-average: $$\bar{M}_n = \frac{\sum n_i M_i}{\sum n_i}$$
Weight-average: $$\bar{M}_w = \frac{\sum n_i M_i^2}{\sum n_i M_i}$$
Here $n_i$ = number of moles (or molecules) with molar mass $M_i$.`,
        },
        {
          text: String.raw`Example: 2 mol of chains with $M = 10000$ and 3 mol with $M = 20000$ g/mol.
$$\bar{M}_n = \frac{2(10000) + 3(20000)}{2 + 3} = \frac{20000 + 60000}{5} = \frac{80000}{5} = 16000 \text{ g/mol}$$
$$\bar{M}_w = \frac{2(10000)^2 + 3(20000)^2}{80000} = \frac{2\times10^8 + 12\times10^8}{80000} = \frac{14\times10^8}{8\times10^4} = 17500 \text{ g/mol}$$`,
        },
        {
          text: String.raw`Polydispersity index $PDI = \bar{M}_w / \bar{M}_n$. Here $PDI = 17500/16000 = 1.09$. $PDI = 1$ means every chain has the same length; real samples have $PDI > 1$. Always $\bar{M}_w \ge \bar{M}_n$.`,
        },
        {
          text: String.raw`Conducting polymers. Ordinary plastics are insulators. A polymer with a long conjugated backbone (alternate single and double bonds) has $\pi$ electrons spread along the chain. Polyacetylene:
$$\ce{-CH=CH-CH=CH-CH=CH-}$$
By itself it is only a poor conductor. "Doping" makes it conduct.`,
        },
        {
          text: String.raw`Doping of conducting polymers:
- p-doping (oxidation): treat with an oxidising agent such as iodine. Electrons are removed from the chain, leaving positive charges (holes) that move along it. $$\ce{(CH)_{n}} + \tfrac{3x}{2}\,\ce{I2} \ce{->} \ce{(CH)_{n}^{x+}} + x\,\ce{I3-}$$
- n-doping (reduction): treat with a reducing agent such as sodium, which adds electrons to the chain.
Doped polyacetylene conducts almost like a metal. (Shirakawa, MacDiarmid and Heeger got the 2000 Nobel Prize for this.)`,
        },
        {
          text: String.raw`Other conducting polymers: polyaniline, polypyrrole, polythiophene. Uses: rechargeable batteries, antistatic coatings, sensors, organic LEDs, electromagnetic shielding. They are light, flexible and easy to shape, unlike copper.`,
        },
        {
          text: String.raw`Biodegradable polymers are broken down by micro-organisms (bacteria, fungi) into $\ce{CO2}$, $\ce{H2O}$ and biomass. Common plastics like polyethene last for hundreds of years in landfill. Examples:
- PHBV: poly($\beta$-hydroxybutyrate-co-$\beta$-hydroxyvalerate), made by bacteria.
- PLA: poly(lactic acid), from corn starch or sugarcane.
- PGA: poly(glycolic acid).
- Nylon-2-nylon-6.
Uses: dissolvable surgical stitches, drug capsules, packaging, carry bags.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'composites-nano',
      title: 'Composites and nanomaterials',
      steps: [
        {
          text: String.raw`A composite is made of two or more materials that stay separate (you can see the boundary under a microscope) but together give better properties than either alone.
- Matrix: the continuous phase that holds everything together (polymer, metal or ceramic).
- Reinforcement (dispersed phase): fibres or particles inside the matrix that carry load.`,
        },
        {
          text: String.raw`Everyday examples:
- Reinforced cement concrete (RCC): steel bars in concrete. Concrete is strong in compression, steel in tension.
- Fibre-reinforced plastic (FRP): glass or carbon fibres in an epoxy or polyester resin. Used in car bodies, helmets, boat hulls, PCB boards (glass-epoxy FR-4).
- Wood: a natural composite of cellulose fibres in lignin.`,
        },
        {
          text: String.raw`Types of composite by reinforcement:
- Particle-reinforced: small particles, e.g. concrete (gravel in cement), cermets.
- Fibre-reinforced: long or short fibres, e.g. glass-fibre, carbon-fibre composites.
- Structural: layers, e.g. laminates (plywood), sandwich panels (light core between two stiff skins).`,
        },
        {
          text: String.raw`Why use composites: high strength-to-weight ratio, good stiffness, corrosion resistance, low thermal expansion, can be designed for a job. Drawbacks: costly, hard to repair and recycle, properties depend on fibre direction.`,
        },
        {
          text: String.raw`Nanomaterials have at least one dimension between $1$ and $100$ nm. $1 \text{ nm} = 10^{-9}$ m, about the width of 5 to 10 atoms. At this size properties (colour, melting point, strength, reactivity) change with size.`,
        },
        {
          text: String.raw`Main reason: the surface-to-volume ratio becomes huge. For a sphere of radius $r$:
$$\frac{\text{surface}}{\text{volume}} = \frac{4\pi r^2}{\frac{4}{3}\pi r^3} = \frac{3}{r}$$
Halve the radius and the ratio doubles. Slide $k$ (a scale factor) and watch the curve shoot up as $r \to 0$.`,
          graph: {
            kind: 'plot',
            fns: ['k*3/x'],
            xRange: [0, 10],
            yRange: [0, 20],
            slider: { label: 'k', min: 0.5, max: 2, step: 0.5, value: 1 },
            caption: String.raw`Surface/volume $= 3/r$: small particles are mostly surface.`,
          },
        },
        {
          text: String.raw`Worked example: cut a cube of side $1$ cm into tiny cubes of side $10$ nm $= 10^{-6}$ cm.
Number of small cubes $= \left(\frac{1}{10^{-6}}\right)^3 = 10^{18}$.
Area of one small cube $= 6 \times (10^{-6})^2 = 6\times10^{-12}$ cm$^2$.
Total area $= 10^{18} \times 6\times10^{-12} = 6\times10^{6}$ cm$^2 = 600$ m$^2$.
The original cube had only $6$ cm$^2$. More surface means more reactive and a better catalyst.`,
        },
        {
          text: String.raw`Important nanomaterials:
- Fullerene $\ce{C60}$: football-shaped cage of 60 carbon atoms (buckyball).
- Carbon nanotubes (CNT): rolled graphene sheets; single-walled or multi-walled. Very strong, conduct electricity and heat.
- Graphene: a single layer of carbon atoms in a hexagonal sheet.
- Quantum dots: semiconductor nanocrystals whose colour depends on size.
- Nano-silver, nano-$\ce{TiO2}$, nano-$\ce{ZnO}$.`,
        },
        {
          text: String.raw`Making nanomaterials:
- Top-down: break a bulk solid down (ball milling, lithography).
- Bottom-up: build up from atoms or molecules (chemical vapour deposition, sol-gel, chemical reduction).
Uses: catalysts, drug delivery, sunscreens ($\ce{TiO2}$, $\ce{ZnO}$), sensors, transistors, solar cells, stronger composites, antibacterial coatings (silver).`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'hardness',
      title: 'Hardness of water and its units',
      steps: [
        {
          text: String.raw`Hard water does not give lather with soap easily. Dissolved $\ce{Ca^2+}$ and $\ce{Mg^2+}$ salts react with soap (sodium stearate) to form an insoluble scum:
$$\ce{2C17H35COONa + Ca^2+ -> (C17H35COO)2Ca v + 2Na+}$$
Soap is wasted until all the $\ce{Ca^2+}$ and $\ce{Mg^2+}$ are used up.`,
        },
        {
          text: String.raw`Two kinds of hardness:
- Temporary (carbonate) hardness: from bicarbonates $\ce{Ca(HCO3)2}$ and $\ce{Mg(HCO3)2}$. Removed by boiling.
- Permanent (non-carbonate) hardness: from chlorides and sulphates of Ca and Mg ($\ce{CaCl2}$, $\ce{CaSO4}$, $\ce{MgCl2}$, $\ce{MgSO4}$). Not removed by boiling.
Total hardness = temporary + permanent.`,
        },
        {
          text: String.raw`Boiling removes temporary hardness because the bicarbonates decompose into insoluble products:
$$\ce{Ca(HCO3)2 ->[\Delta] CaCO3 v + H2O + CO2 ^}$$
$$\ce{Mg(HCO3)2 ->[\Delta] Mg(OH)2 v + 2CO2 ^}$$`,
        },
        {
          text: String.raw`Hardness is always expressed as the equivalent amount of $\ce{CaCO3}$. Why $\ce{CaCO3}$?
- Its molar mass is $100$ (equivalent weight $50$), so calculations are easy.
- It is insoluble, so it is the salt that actually precipitates.
Rule: $$\text{hardness (as CaCO}_3) = \frac{\text{mass of salt} \times 100}{\text{molar mass of salt}}$$ (for salts of $\ce{Ca^2+}$ or $\ce{Mg^2+}$, both divalent like $\ce{CaCO3}$).`,
        },
        {
          text: String.raw`Molar masses you need (g/mol):
- $\ce{Ca(HCO3)2} = 162$, $\ce{Mg(HCO3)2} = 146$
- $\ce{CaSO4} = 136$, $\ce{MgSO4} = 120$
- $\ce{CaCl2} = 111$, $\ce{MgCl2} = 95$
- $\ce{CaCO3} = 100$, $\ce{MgCO3} = 84$`,
        },
        {
          text: String.raw`Example: a water sample has $16.2$ mg/L $\ce{Ca(HCO3)2}$ and $9.5$ mg/L $\ce{MgCl2}$.
$\ce{Ca(HCO3)2}$: $\frac{16.2 \times 100}{162} = 10$ mg/L as $\ce{CaCO3}$ (temporary).
$\ce{MgCl2}$: $\frac{9.5 \times 100}{95} = 10$ mg/L as $\ce{CaCO3}$ (permanent).
Total hardness $= 10 + 10 = 20$ mg/L.`,
        },
        {
          text: String.raw`Units of hardness:
- ppm: parts of $\ce{CaCO3}$ per $10^6$ parts of water.
- mg/L: mg of $\ce{CaCO3}$ per litre. Since 1 L of water has mass $10^6$ mg, $1$ mg/L $= 1$ ppm.
- Degree French (°Fr): parts per $10^5$.
- Degree Clarke (°Cl): grains per gallon, i.e. parts per $70000$.`,
        },
        {
          text: String.raw`Conversion: $$1 \text{ ppm} = 1 \text{ mg/L} = 0.1\ ^\circ\text{Fr} = 0.07\ ^\circ\text{Cl}$$
Example: $250$ ppm $= 250 \times 0.1 = 25\ ^\circ$Fr $= 250 \times 0.07 = 17.5\ ^\circ$Cl.`,
        },
        {
          text: String.raw`Measuring hardness: EDTA titration.
- Buffer the water at pH 10 ($\ce{NH3}$–$\ce{NH4Cl}$).
- Add Eriochrome Black T (EBT). It forms a wine-red complex with $\ce{Ca^2+}$/$\ce{Mg^2+}$.
- Titrate with EDTA. EDTA grabs the metal ions more strongly. At the end point the colour turns from wine red to blue.
1 mol EDTA reacts with 1 mol $\ce{Ca^2+}$, i.e. 1 mol (100 g) $\ce{CaCO3}$ equivalent.`,
          graph: { kind: 'chem', preset: 'edta', values: { ppm: 300, Vs: 50, M: 0.01 }, caption: String.raw`The next step's sample: $50$ mL needs $15$ mL of $0.01$ M EDTA. Add EDTA until the colour turns blue.` },
        },
        {
          text: String.raw`Example: $50$ mL of water needs $15$ mL of $0.01$ M EDTA.
Moles of EDTA $= 15\times10^{-3} \times 0.01 = 1.5\times10^{-4}$ mol.
Mass of $\ce{CaCO3}$ equivalent $= 1.5\times10^{-4} \times 100 = 0.015$ g $= 15$ mg in 50 mL.
Per litre: $15 \times \frac{1000}{50} = 300$ mg/L, so hardness $= 300$ ppm.
Boil another sample, titrate again: that gives permanent hardness; temporary = total − permanent.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'boiler-problems',
      title: 'Boiler troubles',
      steps: [
        {
          text: String.raw`Boilers in power plants and factories turn water into steam. Hard or impure water causes four main troubles:
- Sludge and scale
- Priming and foaming
- Caustic embrittlement
- Boiler corrosion`,
        },
        {
          text: String.raw`As water evaporates, dissolved salts get concentrated and come out of solution.
- Sludge: a soft, loose, slimy deposit that collects at cooler parts and bends. Formed by salts like $\ce{MgCO3}$, $\ce{MgCl2}$, $\ce{CaCl2}$. Can be removed by blow-down (draining some concentrated water).
- Scale: a hard, sticky coating stuck to the inner walls. Formed by $\ce{CaSO4}$, $\ce{CaCO3}$, $\ce{Mg(OH)2}$, $\ce{CaSiO3}$. Very hard to remove.`,
        },
        {
          text: String.raw`Why scale is dangerous: it is a poor conductor of heat.
- More fuel is needed (wastage).
- The metal overheats and becomes weak.
- If the scale cracks, water suddenly touches the red-hot metal, turns to steam at high pressure and can cause an explosion.
$\ce{CaSO4}$ is the worst: its solubility falls as temperature rises, so it deposits on the hottest surfaces.`,
        },
        {
          text: String.raw`Priming and foaming (together called carry-over):
- Foaming: stable bubbles on the water surface, caused by oil, grease, or high alkali.
- Priming: droplets of water carried out with the steam ("wet steam"), caused by high water level, sudden steam demand, dissolved solids.
Wet steam carries salts into turbines and damages them. Remedies: anti-foaming agents (castor oil in small amounts), removing oil (sodium aluminate), keeping the water level low, good boiler design.`,
        },
        {
          text: String.raw`Caustic embrittlement: cracking of boiler metal at rivets, bends and joints. In high-pressure boilers, $\ce{Na2CO3}$ left from softening hydrolyses:
$$\ce{Na2CO3 + H2O -> 2NaOH + CO2}$$
The $\ce{NaOH}$ seeps into fine cracks, gets concentrated as water evaporates, and attacks the iron along the grain boundaries, making it brittle.
Prevention: use sodium phosphate instead of sodium carbonate for softening; add tannin, lignin or $\ce{Na2SO4}$ to block the cracks.`,
        },
        {
          text: String.raw`Boiler corrosion has three main causes:
1. Dissolved oxygen: $\ce{4Fe + 6H2O + 3O2 -> 4Fe(OH)3}$. Removed by sodium sulphite or hydrazine:
$$\ce{2Na2SO3 + O2 -> 2Na2SO4} \qquad \ce{N2H4 + O2 -> N2 + 2H2O}$$
Hydrazine is preferred at high pressure as its products are only $\ce{N2}$ and water. Mechanical de-aeration also works.`,
        },
        {
          text: String.raw`2. Dissolved $\ce{CO2}$ forms carbonic acid, which attacks iron. Removed by adding ammonia or by de-aeration.
3. Acids from salts: $\ce{MgCl2}$ hydrolyses at high temperature:
$$\ce{MgCl2 + 2H2O -> Mg(OH)2 + 2HCl}$$
$$\ce{Fe + 2HCl -> FeCl2 + H2}$$
The $\ce{FeCl2}$ reacts again to give back $\ce{HCl}$, so a little $\ce{MgCl2}$ does a lot of damage.`,
        },
        {
          text: String.raw`Internal treatment (conditioning) inside the boiler:
- Colloidal conditioning (low-pressure boilers): kerosene, tannin, agar coat the scale-forming particles so they form loose sludge.
- Phosphate conditioning (high-pressure boilers): $\ce{3CaCl2 + 2Na3PO4 -> Ca3(PO4)2 v + 6NaCl}$ gives soft sludge.
- Carbonate conditioning (low-pressure only): $\ce{CaSO4 + Na2CO3 -> CaCO3 + Na2SO4}$.
- Calgon conditioning: sodium hexametaphosphate keeps $\ce{Ca^2+}$ in a soluble complex.
External treatment (softening before the water enters) is covered next.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'softening',
      title: 'Softening: lime-soda, zeolite, ion exchange',
      steps: [
        {
          text: String.raw`Softening = removing $\ce{Ca^2+}$ and $\ce{Mg^2+}$ before the water is used. Three external methods:
- Lime-soda process
- Zeolite (permutit) process
- Ion-exchange (demineralisation) process`,
        },
        {
          text: String.raw`Lime-soda process: add lime $\ce{Ca(OH)2}$ (L) and soda $\ce{Na2CO3}$ (S). They turn soluble Ca and Mg salts into insoluble $\ce{CaCO3}$ and $\ce{Mg(OH)2}$, which settle out.
Lime removes temporary hardness and Mg:
$$\ce{Ca(HCO3)2 + Ca(OH)2 -> 2CaCO3 v + 2H2O}$$
$$\ce{Mg(HCO3)2 + 2Ca(OH)2 -> 2CaCO3 v + Mg(OH)2 v + 2H2O}$$
Note: $\ce{Mg(HCO3)2}$ needs two lots of lime.`,
        },
        {
          text: String.raw`Lime also converts permanent Mg hardness into Ca hardness:
$$\ce{MgCl2 + Ca(OH)2 -> Mg(OH)2 v + CaCl2}$$
Soda then removes permanent Ca hardness (including the $\ce{CaCl2}$ just made):
$$\ce{CaCl2 + Na2CO3 -> CaCO3 v + 2NaCl}$$
$$\ce{CaSO4 + Na2CO3 -> CaCO3 v + Na2SO4}$$
So permanent Mg needs both lime and soda.`,
        },
        {
          text: String.raw`Formulae (all hardness values as $\ce{CaCO3}$ equivalents in mg/L, $V$ in litres):
$$\text{Lime} = \frac{74}{100}\left[\text{Temp Ca} + 2\times\text{Temp Mg} + \text{Perm Mg} + \ce{CO2} + \ldots\right] \times V \text{ mg}$$
$$\text{Soda} = \frac{106}{100}\left[\text{Perm Ca} + \text{Perm Mg} + \ldots\right] \times V \text{ mg}$$
$74$ = molar mass of $\ce{Ca(OH)2}$, $106$ = molar mass of $\ce{Na2CO3}$. If lime is only $p\%$ pure, multiply by $100/p$.`,
        },
        {
          text: String.raw`Worked example: per litre, $\ce{Ca(HCO3)2} = 16.2$ mg, $\ce{Mg(HCO3)2} = 14.6$ mg, $\ce{MgCl2} = 9.5$ mg, $\ce{CaSO4} = 13.6$ mg. Treat $10^6$ L.
Step 1, $\ce{CaCO3}$ equivalents:
- Temp Ca: $16.2 \times 100/162 = 10$
- Temp Mg: $14.6 \times 100/146 = 10$
- Perm Mg: $9.5 \times 100/95 = 10$
- Perm Ca: $13.6 \times 100/136 = 10$`,
        },
        {
          text: String.raw`Step 2, lime: $$L = \frac{74}{100}[10 + 2(10) + 10] = \frac{74}{100} \times 40 = 29.6 \text{ mg/L}$$
For $10^6$ L: $29.6 \times 10^6$ mg $= 29.6$ kg.
Step 3, soda: $$S = \frac{106}{100}[10 + 10] = \frac{106}{100}\times 20 = 21.2 \text{ mg/L}$$
For $10^6$ L: $21.2$ kg.`,
        },
        {
          text: String.raw`Cold vs hot lime-soda:
- Cold (room temperature): slow, needs coagulants (alum, sodium aluminate), residual hardness about 50–60 ppm.
- Hot (about 80–150 °C): faster reaction, precipitate settles quickly, dissolved gases are driven off, no coagulant needed, residual hardness about 15–30 ppm.
Merits: cheap, also raises pH (kills germs, less corrosion). Demerits: lots of sludge, needs careful dosing, not good enough for high-pressure boilers.`,
        },
        {
          text: String.raw`Zeolite (permutit) process. Sodium zeolite $\ce{Na2Ze}$ is a hydrated sodium aluminosilicate, $\ce{Na2O.Al2O3}\cdot x\ce{SiO2}\cdot y\ce{H2O}$. Hard water passes through a bed of it; $\ce{Ca^2+}$/$\ce{Mg^2+}$ swap places with $\ce{Na+}$:
$$\ce{Na2Ze + Ca^2+ -> CaZe + 2Na+}$$
Water comes out with residual hardness up to about 10 ppm.`,
        },
        {
          text: String.raw`When all the $\ce{Na+}$ is used up, the zeolite is exhausted. Regenerate with about 10% brine (NaCl solution):
$$\ce{CaZe + 2NaCl -> Na2Ze + CaCl2}$$
Since 2 NaCl ($2 \times 58.5 = 117$ g) replace one $\ce{Ca^2+}$ (100 g $\ce{CaCO3}$):
$$\text{hardness removed (as CaCO}_3) = \text{mass of NaCl} \times \frac{50}{58.5}$$`,
        },
        {
          text: String.raw`Example: 10000 L of hard water exhausts a zeolite bed. Regeneration uses 50 L of brine with 117 g/L NaCl.
NaCl used $= 50 \times 117 = 5850$ g.
$\ce{CaCO3}$ equivalent $= 5850 \times \frac{50}{58.5} = 5000$ g $= 5\times10^6$ mg.
Hardness $= \frac{5\times10^6 \text{ mg}}{10000 \text{ L}} = 500$ ppm.`,
        },
        {
          text: String.raw`Limits of zeolite: turbid water clogs the bed; acidic water destroys the zeolite; $\ce{Fe^2+}$/$\ce{Mn^2+}$ form zeolites that cannot be regenerated; the anions stay, so $\ce{HCO3-}$ becomes $\ce{NaHCO3}$, which in a boiler gives $\ce{NaOH}$ (caustic embrittlement) and $\ce{CO2}$.`,
        },
        {
          text: String.raw`Ion-exchange (demineralisation). Resins are insoluble cross-linked polymers with exchangeable groups.
- Cation exchanger (acidic, $\ce{RH}$, e.g. $\ce{-SO3H}$): $$\ce{2RH + Ca^2+ -> R2Ca + 2H+}$$
- Anion exchanger (basic, $\ce{R'OH}$): $$\ce{R'OH + Cl- -> R'Cl + OH-}$$
- Then $\ce{H+ + OH- -> H2O}$.
All ions, cations and anions, are removed. Residual hardness about 0–2 ppm.`,
        },
        {
          text: String.raw`Regeneration: cation resin with dilute $\ce{HCl}$ or $\ce{H2SO4}$; anion resin with dilute $\ce{NaOH}$:
$$\ce{R2Ca + 2HCl -> 2RH + CaCl2} \qquad \ce{R'Cl + NaOH -> R'OH + NaCl}$$
Merits: works on acidic or alkaline water, gives very pure water for high-pressure boilers and labs. Demerits: costly resins and chemicals; turbid water fouls the resin. A mixed-bed column (both resins together) gives the purest water.`,
        },
      ],
    },
    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'municipal',
      title: 'Municipal water treatment',
      steps: [
        {
          text: String.raw`Drinking (potable) water must be clear, colourless, odourless, free of germs and harmful chemicals, with hardness and dissolved solids within limits. A city water works treats river or lake water in steps:
screening → aeration → sedimentation → coagulation → filtration → disinfection.`,
        },
        {
          text: String.raw`Screening: water passes through screens (grids) that stop floating material like leaves, wood and plastic.
Aeration: water is sprayed into air. This removes bad-smelling gases ($\ce{H2S}$), adds oxygen and oxidises $\ce{Fe^2+}$ and $\ce{Mn^2+}$ to insoluble forms.`,
        },
        {
          text: String.raw`Sedimentation: water stands still in large tanks for a few hours; heavy suspended particles settle by gravity.
Very fine colloidal clay particles do not settle by themselves because they carry like charges and repel each other.`,
        },
        {
          text: String.raw`Coagulation: add a coagulant, usually alum (aluminium sulphate). It forms a gelatinous floc of $\ce{Al(OH)3}$ with the natural bicarbonate in the water:
$$\ce{Al2(SO4)3 + 3Ca(HCO3)2 -> 2Al(OH)3 v + 3CaSO4 + 6CO2}$$
The floc (and the $\ce{Al^3+}$ which neutralises the charge) traps fine particles so they settle quickly.`,
        },
        {
          text: String.raw`Filtration: water passes through beds of fine sand, coarse sand and gravel. The sand traps remaining suspended matter and many bacteria.
- Slow sand filter: slow, a biological layer forms on top that helps.
- Rapid sand filter: fast, cleaned by back-washing.`,
        },
        {
          text: String.raw`Disinfection (sterilisation) kills disease-causing germs. Chlorination is the most common:
$$\ce{Cl2 + H2O -> HOCl + HCl}$$
Hypochlorous acid $\ce{HOCl}$ is the actual germ killer. Bleaching powder works the same way:
$$\ce{CaOCl2 + H2O -> Ca(OH)2 + Cl2}$$
Other methods: chloramine, ozone ($\ce{O3}$), UV light, boiling (at home).`,
        },
        {
          text: String.raw`Break-point chlorination: when chlorine is added, at first it is used up reacting with ammonia, organic matter and reducing agents, so free chlorine stays low. Past a certain dose, the break point, all these are destroyed and every extra bit of chlorine appears as free residual chlorine.
Adding chlorine just beyond the break point ensures complete disinfection, removes bad taste and smell, and leaves a small residual (about 0.2 ppm) to protect water in the pipes.`,
        },
        {
          text: String.raw`Excess chlorine is bad too: it gives unpleasant taste and can irritate. If too much was added, it is removed (dechlorination) with sodium thiosulphate, sodium sulphite or activated carbon.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q01',
      prompt: String.raw`Which polymer is thermosetting?`,
      choices: ['Polyethene', 'PVC', 'Bakelite', 'Nylon-6,6'],
      answer: 2,
      solution: [String.raw`Bakelite (phenol + formaldehyde) is cross-linked into a 3-D network, so it does not soften on reheating. The others are thermoplastics.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q02',
      prompt: String.raw`Polyacetylene becomes a good conductor when treated with iodine. This process is called`,
      choices: ['vulcanisation', 'p-doping', 'n-doping', 'cross-linking'],
      answer: 1,
      solution: [String.raw`Iodine is an oxidising agent. It removes electrons from the chain, leaving positive holes: this is p-doping (oxidative doping).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q03',
      prompt: String.raw`Which of these is a biodegradable polymer?`,
      choices: ['Teflon', 'PHBV', 'Polystyrene', 'PVC'],
      answer: 1,
      solution: [String.raw`PHBV (poly-$\beta$-hydroxybutyrate-co-$\beta$-hydroxyvalerate) is made and broken down by bacteria. The others last for very long times in the environment.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q04',
      prompt: String.raw`Nanomaterials have at least one dimension in the range`,
      choices: ['1–100 pm', '1–100 nm', '1–100 µm', '1–100 mm'],
      answer: 1,
      solution: [String.raw`By definition a nanomaterial has at least one dimension between $1$ and $100$ nm.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q05',
      prompt: String.raw`Temporary hardness of water is due to`,
      choices: [String.raw`$\ce{CaCl2}$ and $\ce{MgSO4}$`, String.raw`$\ce{Ca(HCO3)2}$ and $\ce{Mg(HCO3)2}$`, String.raw`$\ce{NaCl}$ and $\ce{KCl}$`, String.raw`$\ce{CaSO4}$ only`],
      answer: 1,
      solution: [String.raw`Bicarbonates of Ca and Mg cause temporary hardness; boiling decomposes them into $\ce{CaCO3}$ and $\ce{Mg(OH)2}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q06',
      prompt: String.raw`$1$ ppm of hardness is equal to`,
      choices: ['$1$ °Fr', '$0.1$ °Cl', '$0.07$ °Cl', '$10$ mg/L'],
      answer: 2,
      solution: [String.raw`$1 \text{ ppm} = 1 \text{ mg/L} = 0.1\ ^\circ\text{Fr} = 0.07\ ^\circ\text{Cl}$.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q07',
      prompt: String.raw`Caustic embrittlement in boilers is caused by`,
      choices: ['dissolved oxygen', 'a high concentration of NaOH in cracks', 'silica deposits', 'oil and grease'],
      answer: 1,
      solution: [String.raw`$\ce{Na2CO3}$ hydrolyses to $\ce{NaOH}$, which concentrates in fine cracks and attacks the grain boundaries of the steel.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q08',
      prompt: String.raw`Which chemical is used to remove dissolved oxygen from high-pressure boiler water?`,
      choices: ['Hydrazine', 'Alum', 'Sodium chloride', 'Calcium hydroxide'],
      answer: 0,
      solution: [String.raw`$\ce{N2H4 + O2 -> N2 + 2H2O}$: the products are harmless, so hydrazine is used in high-pressure boilers.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q09',
      prompt: String.raw`An exhausted sodium zeolite bed is regenerated with`,
      choices: ['dilute HCl', 'dilute NaOH', '10% NaCl solution', 'lime water'],
      answer: 2,
      solution: [String.raw`$\ce{CaZe + 2NaCl -> Na2Ze + CaCl2}$: brine puts the $\ce{Na+}$ back.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q10',
      prompt: String.raw`In municipal water treatment, alum is used for`,
      choices: ['disinfection', 'coagulation', 'softening', 'aeration'],
      answer: 1,
      solution: [String.raw`Alum forms a floc of $\ce{Al(OH)3}$ that traps fine colloidal particles so they settle: coagulation.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'materials-water-q11',
      prompt: String.raw`The actual germ-killing species formed when chlorine is added to water is`,
      choices: [String.raw`$\ce{HCl}$`, String.raw`$\ce{Cl-}$`, String.raw`$\ce{HOCl}$`, String.raw`$\ce{ClO2}$`],
      answer: 2,
      solution: [String.raw`$\ce{Cl2 + H2O -> HOCl + HCl}$. Hypochlorous acid $\ce{HOCl}$ kills the germs.`],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'materials-water-q12',
      prompt: String.raw`A sample of PVC has molar mass $62500$ g/mol. The monomer vinyl chloride $\ce{CH2=CHCl}$ has $M = 62.5$ g/mol. Find the degree of polymerisation.`,
      answer: '1000',
      tol: 0.01,
      solution: [String.raw`$DP = \frac{62500}{62.5} = 1000$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'materials-water-q13',
      prompt: String.raw`A polymer sample has 2 mol of chains of $M = 10000$ g/mol and 3 mol of chains of $M = 20000$ g/mol. Find the number-average molar mass $\bar{M}_n$.`,
      answer: '16000',
      unit: 'g/mol',
      tol: 0.01,
      solution: [
        String.raw`$\sum n_i M_i = 2(10000) + 3(20000) = 80000$.`,
        String.raw`$\sum n_i = 5$.`,
        String.raw`$\bar{M}_n = 80000/5 = 16000$ g/mol.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'materials-water-q14',
      prompt: String.raw`Name the conjugated polymer that conducts electricity after doping with iodine (Nobel Prize 2000).`,
      answer: 'polyacetylene',
      text: true,
      accept: ['poly acetylene', 'polyethyne', 'poly ethyne'],
      solution: [String.raw`Polyacetylene $\ce{(CH)_{n}}$, doped with iodine by Shirakawa, MacDiarmid and Heeger.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'materials-water-q15',
      prompt: String.raw`A water sample contains $136$ mg/L of $\ce{CaSO4}$ ($M = 136$). Find its hardness as $\ce{CaCO3}$ equivalent.`,
      answer: '100',
      unit: 'ppm',
      tol: 0.01,
      solution: [String.raw`Hardness $= \frac{136 \times 100}{136} = 100$ mg/L $= 100$ ppm.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'materials-water-q16',
      prompt: String.raw`Convert a hardness of $250$ ppm into degrees Clarke.`,
      answer: '17.5',
      unit: '°Cl',
      tol: 0.01,
      solution: [String.raw`$1$ ppm $= 0.07$ °Cl, so $250 \times 0.07 = 17.5$ °Cl.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'materials-water-q17',
      prompt: String.raw`$50$ mL of water needs $15$ mL of $0.01$ M EDTA for titration (EBT indicator, pH 10). Find the total hardness.`,
      answer: '300',
      unit: 'ppm',
      tol: 0.01,
      solution: [
        String.raw`Moles EDTA $= 15\times10^{-3} \times 0.01 = 1.5\times10^{-4}$ mol $=$ moles of $\ce{CaCO3}$ equivalent.`,
        String.raw`Mass $= 1.5\times10^{-4} \times 100 = 0.015$ g $= 15$ mg in 50 mL.`,
        String.raw`Per litre $= 15 \times 1000/50 = 300$ mg/L $= 300$ ppm.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'materials-water-q18',
      prompt: String.raw`A water sample has total hardness $300$ ppm. After boiling and filtering, its hardness is $120$ ppm. Find the temporary hardness.`,
      answer: '180',
      unit: 'ppm',
      tol: 0.01,
      solution: [String.raw`Boiling leaves only permanent hardness ($120$ ppm). Temporary $= 300 - 120 = 180$ ppm.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'materials-water-q19',
      prompt: String.raw`10000 L of hard water exhausts a zeolite softener. It is regenerated with $50$ L of brine containing $117$ g/L of NaCl. Find the hardness of the water.`,
      answer: '500',
      unit: 'ppm',
      tol: 0.01,
      solution: [
        String.raw`NaCl $= 50 \times 117 = 5850$ g.`,
        String.raw`$\ce{CaCO3}$ equivalent $= 5850 \times 50/58.5 = 5000$ g $= 5\times10^6$ mg.`,
        String.raw`Hardness $= 5\times10^6/10000 = 500$ mg/L $= 500$ ppm.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'materials-water-q20',
      prompt: String.raw`A $1$ cm cube is cut into cubes of side $10$ nm. Find the total surface area of all the small cubes.`,
      answer: '600',
      unit: 'm^2',
      tol: 0.01,
      solution: [
        String.raw`$10$ nm $= 10^{-6}$ cm. Number of cubes $= (1/10^{-6})^3 = 10^{18}$.`,
        String.raw`Area of one $= 6\times(10^{-6})^2 = 6\times10^{-12}$ cm$^2$.`,
        String.raw`Total $= 6\times10^{6}$ cm$^2 = 600$ m$^2$ (since $1$ m$^2 = 10^4$ cm$^2$).`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'materials-water-q21',
      prompt: String.raw`Calculate the lime needed per litre for water containing only $\ce{Mg(HCO3)2} = 14.6$ mg/L ($M = 146$).`,
      answer: '14.8',
      unit: 'mg/L',
      tol: 0.01,
      solution: [
        String.raw`$\ce{CaCO3}$ equivalent $= 14.6 \times 100/146 = 10$ mg/L.`,
        String.raw`Temporary Mg needs double lime: $L = \frac{74}{100} \times 2 \times 10 = 14.8$ mg/L.`,
      ],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'hard',
      id: 'materials-water-q22',
      prompt: String.raw`A water sample contains per litre: $\ce{Ca(HCO3)2} = 32.4$ mg, $\ce{Mg(HCO3)2} = 29.2$ mg, $\ce{CaSO4} = 27.2$ mg, $\ce{MgCl2} = 19.0$ mg, $\ce{NaCl} = 5.85$ mg. $50000$ L are to be softened. Lime is $90\%$ pure and soda is $95\%$ pure.`,
      parts: [
        { prompt: String.raw`Mass of lime needed.`, answer: '3.289', unit: 'kg', tol: 0.01 },
        { prompt: String.raw`Mass of soda needed.`, answer: '2.232', unit: 'kg', tol: 0.01 },
        {
          prompt: String.raw`Why is the hot lime-soda process preferred over the cold one?`,
          model: String.raw`At 80–150 °C the reactions are much faster, the precipitate forms large particles that settle and filter quickly so no coagulant is needed, dissolved gases ($\ce{CO2}$, air) are driven out, and the residual hardness is lower (about 15–30 ppm against 50–60 ppm for cold).`,
          points: ['Faster reaction', 'Precipitate settles and filters easily, no coagulant', 'Dissolved gases removed', 'Lower residual hardness (15–30 ppm)'],
        },
      ],
      solution: [
        String.raw`$\ce{CaCO3}$ equivalents (mg/L): Temp Ca $= 32.4\times100/162 = 20$; Temp Mg $= 29.2\times100/146 = 20$; Perm Ca $= 27.2\times100/136 = 20$; Perm Mg $= 19.0\times100/95 = 20$. NaCl causes no hardness, ignore it.`,
        String.raw`(a) $L = \frac{74}{100}[20 + 2(20) + 20] = \frac{74}{100}\times80 = 59.2$ mg/L. For $50000$ L: $2.96\times10^6$ mg $= 2.96$ kg. With $90\%$ purity: $2.96 \times 100/90 = 3.289$ kg.`,
        String.raw`(b) $S = \frac{106}{100}[20 + 20] = 42.4$ mg/L. For $50000$ L: $2.12$ kg. With $95\%$ purity: $2.12 \times 100/95 = 2.232$ kg.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'materials-water-q23',
      prompt: String.raw`A water sample contains per litre: $\ce{Ca(HCO3)2} = 40.5$ mg, $\ce{Mg(HCO3)2} = 36.5$ mg, $\ce{CaSO4} = 68$ mg, $\ce{MgCl2} = 47.5$ mg.`,
      parts: [
        { prompt: String.raw`Temporary hardness.`, answer: '50', unit: 'ppm', tol: 0.01 },
        { prompt: String.raw`Permanent hardness.`, answer: '100', unit: 'ppm', tol: 0.01 },
        { prompt: String.raw`Total hardness in degrees French.`, answer: '15', unit: '°Fr', tol: 0.01 },
        {
          prompt: String.raw`Why is hardness expressed in terms of $\ce{CaCO3}$ equivalents?`,
          model: String.raw`$\ce{CaCO3}$ has molar mass 100 (equivalent weight 50), a round number that makes conversions simple. It is also the insoluble salt that is actually precipitated in softening and boiling, so it is a natural common standard for all Ca and Mg salts.`,
          points: ['Molar mass 100 (eq. wt 50) makes calculation easy', 'It is insoluble and is what precipitates', 'Gives one common scale for all hardness salts'],
        },
      ],
      solution: [
        String.raw`(a) Ca(HCO$_3$)$_2$: $40.5\times100/162 = 25$; Mg(HCO$_3$)$_2$: $36.5\times100/146 = 25$. Temporary $= 50$ ppm.`,
        String.raw`(b) CaSO$_4$: $68\times100/136 = 50$; MgCl$_2$: $47.5\times100/95 = 50$. Permanent $= 100$ ppm.`,
        String.raw`(c) Total $= 150$ ppm $= 150\times0.1 = 15$ °Fr.`,
        String.raw`(d) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'materials-water-q24',
      prompt: String.raw`$5000$ L of water of hardness $400$ ppm is softened in a zeolite softener.`,
      parts: [
        { prompt: String.raw`Mass of NaCl needed to regenerate the zeolite.`, answer: '2.34', unit: 'kg', tol: 0.01 },
        { prompt: String.raw`Volume of 10% brine (100 g NaCl per litre) needed.`, answer: '23.4', unit: 'L', tol: 0.01 },
        {
          prompt: String.raw`Give the limitations of the zeolite process and say how the ion-exchange process overcomes them.`,
          model: String.raw`Zeolite fails with turbid water (clogs), acidic water (destroys the zeolite) and $\ce{Fe^2+}$/$\ce{Mn^2+}$ (non-regenerable zeolites). It exchanges only cations, so $\ce{HCO3-}$ stays as $\ce{NaHCO3}$, which gives $\ce{NaOH}$ and $\ce{CO2}$ in boilers (caustic embrittlement, corrosion). Ion exchange uses a cation resin RH and an anion resin R'OH, removing both cations and anions, giving water of 0–2 ppm hardness that is safe for high-pressure boilers, and it works with acidic or alkaline water.`,
          points: ['Turbid or acidic water problem', 'Fe/Mn not regenerable', 'Anions remain, NaHCO3 causes caustic embrittlement', 'Ion exchange removes both cations and anions', 'Gives 0–2 ppm water'],
        },
      ],
      solution: [
        String.raw`(a) Hardness to remove $= 400 \times 5000 = 2\times10^6$ mg $= 2000$ g as $\ce{CaCO3}$. NaCl $= 2000 \times 58.5/50 = 2340$ g $= 2.34$ kg.`,
        String.raw`(b) Volume $= 2340/100 = 23.4$ L.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'materials-water-q25',
      prompt: String.raw`A polymer sample contains 2 mol of chains of molar mass $10000$ g/mol and 3 mol of chains of molar mass $20000$ g/mol.`,
      parts: [
        { prompt: String.raw`Weight-average molar mass $\bar{M}_w$.`, answer: '17500', unit: 'g/mol', tol: 0.01 },
        { prompt: String.raw`Polydispersity index (3 decimal places).`, answer: '1.094', tol: 0.0005 },
        {
          prompt: String.raw`Explain how a polymer like polyacetylene is made electrically conducting.`,
          model: String.raw`Polyacetylene has a conjugated backbone of alternating single and double bonds, so its $\pi$ electrons are spread along the chain. Doping creates mobile charge carriers: p-doping with an oxidising agent (e.g. iodine) removes electrons and leaves positive holes; n-doping with a reducing agent (e.g. sodium) adds electrons. These charges move along the conjugated chain, so the conductivity rises enormously, close to that of metals.`,
          points: ['Conjugated backbone, delocalised π electrons', 'p-doping by oxidant like iodine creates holes', 'n-doping by reductant like sodium adds electrons', 'Charges move along the chain, conductivity rises sharply'],
        },
      ],
      solution: [
        String.raw`(a) $\sum n_iM_i = 80000$; $\sum n_iM_i^2 = 2(10^8) + 3(4\times10^8) = 14\times10^8$. $\bar{M}_w = 14\times10^8/8\times10^4 = 17500$ g/mol.`,
        String.raw`(b) $\bar{M}_n = 80000/5 = 16000$. $PDI = 17500/16000 = 1.094$.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'medium',
      id: 'materials-water-q26',
      prompt: String.raw`Boiler troubles.`,
      parts: [
        { prompt: String.raw`A boiler feed water has $95$ mg/L of $\ce{MgCl2}$. Find its hardness as $\ce{CaCO3}$ equivalent.`, answer: '100', unit: 'ppm', tol: 0.01 },
        {
          prompt: String.raw`Distinguish between sludge and scale. Why is scale formation dangerous?`,
          model: String.raw`Sludge is a soft, loose, slimy deposit formed at cooler parts (from salts like $\ce{MgCO3}$, $\ce{MgCl2}$, $\ce{CaCl2}$) and is removed by blow-down. Scale is a hard, adherent coating on the hot walls (from $\ce{CaSO4}$, $\ce{CaCO3}$, $\ce{Mg(OH)2}$, $\ce{CaSiO3}$) and is hard to remove. Scale is a poor heat conductor, so fuel is wasted, the metal overheats and weakens, and if the scale cracks the water meets red-hot metal, causing a sudden rise in steam pressure and possibly an explosion.`,
          points: ['Sludge soft and loose, scale hard and adherent', 'Examples of each', 'Scale lowers heat transfer, wastes fuel', 'Overheating weakens metal', 'Cracking scale can cause explosion'],
        },
        {
          prompt: String.raw`Why is $\ce{MgCl2}$ in boiler water harmful, and how is dissolved oxygen removed?`,
          model: String.raw`$\ce{MgCl2}$ hydrolyses at boiler temperature: $\ce{MgCl2 + 2H2O -> Mg(OH)2 + 2HCl}$. The $\ce{HCl}$ attacks iron ($\ce{Fe + 2HCl -> FeCl2 + H2}$) and is regenerated, so corrosion continues. Dissolved $\ce{O2}$ is removed with sodium sulphite ($\ce{2Na2SO3 + O2 -> 2Na2SO4}$) or hydrazine ($\ce{N2H4 + O2 -> N2 + 2H2O}$), or by mechanical de-aeration.`,
          points: ['Hydrolysis gives HCl', 'HCl corrodes iron and is regenerated', 'Sodium sulphite or hydrazine removes O2', 'Mechanical de-aeration'],
        },
      ],
      solution: [
        String.raw`(a) $95 \times 100/95 = 100$ ppm.`,
        String.raw`(b), (c) See the model answers.`,
      ],
    },
    // ───── More practice ─────
    {
      type: 'mcq', level: 'hard',
      id: 'materials-water-q27',
      prompt: String.raw`A water sample has $100$ ppm temporary hardness and $50$ ppm permanent hardness, all due to calcium salts. The lime and soda needed per litre are`,
      choices: ['lime $74$ mg, soda $53$ mg', 'lime $111$ mg, soda $53$ mg', 'lime $74$ mg, soda $159$ mg', 'lime $111$ mg, soda $159$ mg'],
      answer: 0,
      solution: [
        String.raw`Temporary Ca hardness needs only lime: $L = \frac{74}{100}\times100 = 74$ mg/L.`,
        String.raw`Permanent Ca hardness needs only soda: $S = \frac{106}{100}\times50 = 53$ mg/L.`,
        String.raw`(Do not add permanent Ca to the lime bracket; lime is not needed for it.)`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'materials-water-q28',
      prompt: String.raw`Which water should NOT be passed directly through a sodium zeolite softener?`,
      choices: [String.raw`water containing $\ce{CaCl2}$`, 'acidic water', String.raw`water containing $\ce{MgSO4}$`, String.raw`water containing $\ce{Ca(HCO3)2}$`],
      answer: 1,
      solution: [String.raw`The zeolite exchanges $\ce{Ca^2+}$ and $\ce{Mg^2+}$ from any of these salts.`, String.raw`But acid attacks and destroys the aluminosilicate zeolite itself, so acidic water must be neutralised first.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'materials-water-q29',
      prompt: String.raw`The radius of a spherical particle is reduced from $100$ nm to $10$ nm. Its surface-to-volume ratio becomes`,
      choices: ['10 times smaller', '10 times larger', '100 times larger', '1000 times larger'],
      answer: 1,
      solution: [String.raw`For a sphere, surface/volume $= 3/r$.`, String.raw`$r$ becomes $10$ times smaller, so $3/r$ becomes $10$ times larger.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'materials-water-q30',
      prompt: String.raw`$100$ mL of a water sample needs $20$ mL of $0.01$ M EDTA. After boiling and filtering, $100$ mL of the same water needs $12$ mL of the same EDTA. Find the temporary hardness.`,
      hint: 'Find total and permanent hardness first; temporary is the difference.',
      answer: '80',
      unit: 'ppm',
      tol: 0.01,
      solution: [
        String.raw`Total: moles EDTA $= 20\times10^{-3}\times0.01 = 2\times10^{-4}$ mol $\to$ $2\times10^{-4}\times100 = 0.02$ g $= 20$ mg $\ce{CaCO3}$ in 100 mL $= 200$ ppm.`,
        String.raw`Permanent: $12\times10^{-3}\times0.01 = 1.2\times10^{-4}$ mol $\to$ $12$ mg in 100 mL $= 120$ ppm.`,
        String.raw`Temporary $= 200 - 120 = 80$ ppm.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'materials-water-q31',
      prompt: String.raw`Standard hard water contains $1$ mg of $\ce{CaCO3}$ per mL. $50$ mL of it needs $40$ mL of an EDTA solution. $50$ mL of a water sample needs $25$ mL of the same EDTA. Find the hardness of the sample.`,
      hint: String.raw`First find how many mg of $\ce{CaCO3}$ one mL of EDTA stands for.`,
      answer: '625',
      unit: 'ppm',
      tol: 0.01,
      solution: [
        String.raw`$50$ mL standard hard water $= 50$ mg $\ce{CaCO3}$, which needs $40$ mL EDTA.`,
        String.raw`So $1$ mL EDTA $= 50/40 = 1.25$ mg $\ce{CaCO3}$.`,
        String.raw`Sample: $25 \times 1.25 = 31.25$ mg $\ce{CaCO3}$ in $50$ mL.`,
        String.raw`Per litre: $31.25 \times 1000/50 = 625$ mg/L $= 625$ ppm.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'materials-water-q32',
      prompt: String.raw`A water contains per litre: $\ce{Ca(HCO3)2} = 8.1$ mg, $\ce{MgSO4} = 12$ mg and dissolved $\ce{CO2} = 4.4$ mg. Find the lime ($\ce{Ca(OH)2}$) needed per litre.`,
      hint: String.raw`$\ce{CO2}$ also uses lime ($\ce{CO2 + Ca(OH)2 -> CaCO3 + H2O}$). Its $\ce{CaCO3}$ equivalent is mass $\times 100/44$.`,
      answer: '18.5',
      unit: 'mg/L',
      tol: 0.01,
      solution: [
        String.raw`$\ce{CaCO3}$ equivalents: $\ce{Ca(HCO3)2}$: $8.1\times100/162 = 5$ (temp Ca); $\ce{MgSO4}$: $12\times100/120 = 10$ (perm Mg); $\ce{CO2}$: $4.4\times100/44 = 10$.`,
        String.raw`Lime $= \frac{74}{100}[\text{Temp Ca} + \text{Perm Mg} + \ce{CO2}] = \frac{74}{100}[5 + 10 + 10]$.`,
        String.raw`$= 0.74 \times 25 = 18.5$ mg/L.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'materials-water-q33',
      prompt: String.raw`A nylon-6,6 sample has molar mass $22600$ g/mol. Find the number of repeat units $\ce{\bond{-}[NH-(CH2)6-NH-CO-(CH2)4-CO]\bond{-}}$ in one chain. (C = 12, H = 1, N = 14, O = 16)`,
      hint: 'Repeat unit = diamine + diacid − 2 water.',
      answer: '100',
      tol: 0.01,
      solution: [
        String.raw`Hexamethylenediamine $\ce{C6H16N2}$: $72 + 16 + 28 = 116$. Adipic acid $\ce{C6H10O4}$: $72 + 10 + 64 = 146$.`,
        String.raw`Each repeat unit loses $2\ce{H2O}$ ($36$): $116 + 146 - 36 = 226$ g/mol (formula $\ce{C12H22N2O2}$).`,
        String.raw`Number of repeat units $= 22600/226 = 100$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'materials-water-q34',
      prompt: String.raw`A water sample contains $11.1$ mg/L of $\ce{CaCl2}$ ($M = 111$) and $12$ mg/L of $\ce{MgSO4}$ ($M = 120$). Find its total hardness in degrees French.`,
      answer: '2',
      unit: '°Fr',
      tol: 0.01,
      solution: [
        String.raw`$\ce{CaCl2}$: $11.1\times100/111 = 10$ ppm; $\ce{MgSO4}$: $12\times100/120 = 10$ ppm.`,
        String.raw`Total $= 20$ ppm $= 20\times0.1 = 2$ °Fr.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'materials-water-q35',
      prompt: String.raw`A water contains per litre: $\ce{Ca(HCO3)2} = 16.2$ mg, $\ce{MgCl2} = 19.0$ mg, $\ce{CaSO4} = 27.2$ mg and dissolved $\ce{CO2} = 8.8$ mg. $10^5$ L are to be softened by the lime-soda process. Lime is $85\%$ pure; soda is pure.`,
      parts: [
        { prompt: String.raw`Mass of lime needed.`, answer: '4.353', unit: 'kg', tol: 0.01 },
        { prompt: String.raw`Mass of soda needed.`, answer: '4.24', unit: 'kg', tol: 0.01 },
        {
          prompt: String.raw`Describe the ion-exchange (demineralisation) process with reactions for exchange and regeneration.`,
          model: String.raw`Water passes first through a cation-exchange resin ($\ce{RH}$, e.g. sulphonic acid resin), which swaps $\ce{Ca^2+}$, $\ce{Mg^2+}$, $\ce{Na+}$ for $\ce{H+}$: $\ce{2RH + Ca^2+ -> R2Ca + 2H+}$. Then it passes through an anion-exchange resin ($\ce{R'OH}$), which swaps $\ce{Cl-}$, $\ce{SO4^2-}$, $\ce{HCO3-}$ for $\ce{OH-}$: $\ce{R'OH + Cl- -> R'Cl + OH-}$. The $\ce{H+}$ and $\ce{OH-}$ combine to water. The product has 0–2 ppm hardness. Exhausted cation resin is regenerated with dilute $\ce{HCl}$ ($\ce{R2Ca + 2HCl -> 2RH + CaCl2}$) and the anion resin with dilute $\ce{NaOH}$ ($\ce{R'Cl + NaOH -> R'OH + NaCl}$).`,
          points: ['Cation resin RH with reaction', "Anion resin R'OH with reaction", 'H+ and OH- form water; 0–2 ppm', 'Regeneration of cation resin by acid', 'Regeneration of anion resin by NaOH'],
        },
      ],
      solution: [
        String.raw`$\ce{CaCO3}$ equivalents (mg/L): $\ce{Ca(HCO3)2}$ $16.2\times100/162 = 10$ (temp Ca); $\ce{MgCl2}$ $19.0\times100/95 = 20$ (perm Mg); $\ce{CaSO4}$ $27.2\times100/136 = 20$ (perm Ca); $\ce{CO2}$ $8.8\times100/44 = 20$.`,
        String.raw`(a) $L = \frac{74}{100}[10 + 20 + 20] = 37$ mg/L. For $10^5$ L: $3.7\times10^6$ mg $= 3.7$ kg. With $85\%$ purity: $3.7\times100/85 = 4.353$ kg.`,
        String.raw`(b) $S = \frac{106}{100}[20 + 20] = 42.4$ mg/L. For $10^5$ L: $4.24\times10^6$ mg $= 4.24$ kg.`,
        String.raw`(c) See the model answer.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'materials-water-q36',
      prompt: String.raw`A polymer sample contains 1 mol of chains with $M = 5000$ g/mol, 2 mol with $M = 10000$ g/mol and 1 mol with $M = 40000$ g/mol.`,
      parts: [
        { prompt: String.raw`Number-average molar mass $\bar{M}_n$.`, answer: '16250', unit: 'g/mol', tol: 0.01 },
        { prompt: String.raw`Weight-average molar mass $\bar{M}_w$.`, answer: '28077', unit: 'g/mol', tol: 0.01 },
        { prompt: String.raw`Polydispersity index.`, answer: '1.728', tol: 0.01 },
        {
          prompt: String.raw`Distinguish thermoplastic and thermosetting polymers with one example each.`,
          model: String.raw`Thermoplastics have linear or slightly branched chains held by weak intermolecular forces; they soften on heating and harden on cooling, so they can be remoulded and recycled (polyethene, PVC, nylon). Thermosetting polymers have chains cross-linked by strong covalent bonds into a 3-D network; once set they do not soften on heating but char, and cannot be remoulded (Bakelite, used for switches).`,
          points: ['Thermoplastic: linear chains, weak forces', 'Softens on heating, can be remoulded; example', 'Thermoset: cross-linked 3-D network', 'Does not soften, chars; example Bakelite'],
        },
      ],
      solution: [
        String.raw`(a) $\sum n_iM_i = 1(5000) + 2(10000) + 1(40000) = 65000$; $\sum n_i = 4$. $\bar{M}_n = 65000/4 = 16250$ g/mol.`,
        String.raw`(b) $\sum n_iM_i^2 = 2.5\times10^7 + 2\times10^8 + 1.6\times10^9 = 1.825\times10^9$. $\bar{M}_w = 1.825\times10^9/65000 = 28077$ g/mol.`,
        String.raw`(c) $PDI = 28077/16250 = 1.728$. The long chains push $\bar{M}_w$ well above $\bar{M}_n$.`,
        String.raw`(d) See the model answer.`,
      ],
    },
  ],
  revision: [
    { front: 'Degree of polymerisation', back: String.raw`$DP = \dfrac{\text{molar mass of polymer}}{\text{molar mass of repeat unit}}$. Polyethene $28000/28 = 1000$.` },
    { front: 'Addition vs condensation polymerisation', back: String.raw`Addition: monomers with $\ce{C=C}$ join, nothing lost (polyethene, PVC, Teflon). Condensation: small molecule like $\ce{H2O}$ lost at each link (nylon-6,6, polyester, Bakelite).` },
    { front: 'Thermoplastic vs thermoset', back: 'Thermoplastic: linear chains, softens on heating, remouldable (PVC, nylon). Thermoset: cross-linked 3-D network, chars instead of softening (Bakelite).' },
    { front: String.raw`$\bar{M}_n$, $\bar{M}_w$ and PDI`, back: String.raw`$\bar{M}_n = \dfrac{\sum n_iM_i}{\sum n_i}$, $\bar{M}_w = \dfrac{\sum n_iM_i^2}{\sum n_iM_i}$, $PDI = \bar{M}_w/\bar{M}_n \ge 1$.` },
    { front: 'Conducting polymers', back: 'Conjugated backbone (polyacetylene, polyaniline). p-doping by oxidant (iodine) makes holes; n-doping by reductant (sodium) adds electrons. Used in batteries, sensors, OLEDs.' },
    { front: 'Composite', back: 'Matrix (continuous phase) + reinforcement (fibres or particles). Examples: RCC, glass-fibre FRP, wood. High strength-to-weight ratio.' },
    { front: 'Nanomaterial', back: String.raw`At least one dimension $1$–$100$ nm. Surface/volume of a sphere $= 3/r$, so tiny particles are mostly surface: more reactive. Examples: $\ce{C60}$, CNT, graphene, quantum dots.` },
    { front: 'Temporary vs permanent hardness', back: String.raw`Temporary: $\ce{Ca(HCO3)2}$, $\ce{Mg(HCO3)2}$, removed by boiling. Permanent: chlorides and sulphates of Ca and Mg, not removed by boiling.` },
    { front: String.raw`Hardness as $\ce{CaCO3}$ equivalent`, back: String.raw`$\dfrac{\text{mass of salt} \times 100}{\text{molar mass of salt}}$. Use the molar mass of the salt, e.g. $\ce{MgCl2}$ 95, $\ce{CaSO4}$ 136. $\ce{NaCl}$ gives no hardness.` },
    { front: 'Units of hardness', back: String.raw`$1$ ppm $= 1$ mg/L $= 0.1$ °Fr $= 0.07$ °Cl.` },
    { front: 'EDTA titration', back: String.raw`Buffer pH 10, EBT indicator: wine red to blue. 1 mol EDTA = 1 mol (100 g) $\ce{CaCO3}$. Boiled sample gives permanent hardness; temporary = total − permanent.` },
    { front: 'Lime and soda formulas', back: String.raw`Lime $= \frac{74}{100}[\text{Temp Ca} + 2\,\text{Temp Mg} + \text{Perm Mg} + \ce{CO2} + \ldots]\times V$. Soda $= \frac{106}{100}[\text{Perm Ca} + \text{Perm Mg} + \ldots]\times V$. Divide by purity.` },
    { front: 'Zeolite and ion exchange', back: String.raw`Zeolite: $\ce{Na2Ze + Ca^2+ -> CaZe + 2Na+}$, regenerate with brine; hardness removed $= \text{NaCl} \times 50/58.5$. Ion exchange: $\ce{RH}$ and $\ce{R'OH}$ resins remove all ions; regenerate with acid and NaOH.` },
    { front: 'Boiler troubles', back: String.raw`Scale (hard, $\ce{CaSO4}$) wastes fuel and can burst boilers; sludge is soft. Caustic embrittlement: $\ce{NaOH}$ from $\ce{Na2CO3}$ cracks steel; use phosphate. Remove $\ce{O2}$ with $\ce{Na2SO3}$ or hydrazine.` },
  ],
  examSet: [
    {
      id: 'materials-water-ex1',
      marks: 5,
      prompt: String.raw`$1.0$ g of pure $\ce{CaCO3}$ is dissolved in dilute HCl and made up to $1$ L (standard hard water). $50$ mL of it needs $48$ mL of EDTA. $50$ mL of a water sample needs $18$ mL of the EDTA, and $50$ mL of the boiled sample needs $12$ mL. Find the total, permanent and temporary hardness.`,
      model: String.raw`Standard hard water: $1.0$ g in 1 L $= 1$ mg $\ce{CaCO3}$ per mL. $50$ mL contains $50$ mg $\ce{CaCO3}$ and needs $48$ mL EDTA, so $1$ mL EDTA $= 50/48 = 1.0417$ mg $\ce{CaCO3}$.
Total: $18 \times 1.0417 = 18.75$ mg in 50 mL, i.e. $18.75 \times 1000/50 = 375$ ppm.
Permanent (boiled): $12 \times 1.0417 = 12.5$ mg in 50 mL, i.e. $250$ ppm.
Temporary $= 375 - 250 = 125$ ppm.`,
      points: [String.raw`1 mL standard hard water = 1 mg $\ce{CaCO3}$`, String.raw`1 mL EDTA = 1.0417 mg $\ce{CaCO3}$`, 'Total hardness 375 ppm', 'Permanent hardness 250 ppm (boiled sample)', 'Temporary = total − permanent = 125 ppm'],
    },
    {
      id: 'materials-water-ex2',
      marks: 5,
      prompt: String.raw`What is caustic embrittlement? How is it caused and prevented? What are priming and foaming?`,
      model: String.raw`Caustic embrittlement is the cracking and brittleness of boiler steel at stressed places such as rivets, bends and joints. In high-pressure boilers, sodium carbonate left after softening hydrolyses: $\ce{Na2CO3 + H2O -> 2NaOH + CO2}$. The $\ce{NaOH}$ seeps into hairline cracks, gets concentrated as water evaporates, and attacks the iron along the grain boundaries.
Prevention: soften with sodium phosphate instead of sodium carbonate; add tannin, lignin or $\ce{Na2SO4}$, which block the cracks.
Foaming is the formation of stable bubbles on the water surface (due to oil, grease, alkali). Priming is the carrying of water droplets with the steam (wet steam) due to high water level, sudden steam demand or dissolved solids. Together they are carry-over, which damages turbines.`,
      points: ['Definition: cracking at stressed parts', String.raw`$\ce{Na2CO3}$ hydrolyses to $\ce{NaOH}$`, 'NaOH concentrates in cracks, attacks grain boundaries', 'Prevention: phosphate, tannin/lignin/Na2SO4', 'Foaming and priming defined with causes'],
    },
    {
      id: 'materials-water-ex3',
      marks: 5,
      prompt: String.raw`What are conducting polymers? Explain how polyacetylene is made conducting by p-doping and n-doping. Give two applications.`,
      model: String.raw`Conducting polymers are polymers that conduct electricity, made from chains with a conjugated backbone of alternating single and double bonds, so the $\pi$ electrons are spread along the chain (polyacetylene $\ce{-CH=CH-CH=CH-}$, polyaniline, polypyrrole). On its own polyacetylene is a poor conductor.
p-doping: treatment with an oxidising agent such as iodine removes electrons from the chain: $\ce{(CH)_{n}} + \tfrac{3x}{2}\ce{I2} \ce{->} \ce{(CH)_{n}^{x+}} + x\ce{I3-}$; the positive holes move along the chain.
n-doping: treatment with a reducing agent such as sodium adds electrons to the chain, which move along it.
Either way conductivity rises close to that of metals.
Applications: rechargeable batteries, antistatic coatings, sensors, organic LEDs, EM shielding.`,
      points: ['Definition and conjugated backbone', 'p-doping with iodine (oxidation), holes', 'n-doping with sodium (reduction), electrons', 'Conductivity rises to near-metallic', 'Two applications'],
    },
    {
      id: 'materials-water-ex4',
      marks: 15,
      prompt: String.raw`(a) Distinguish temporary and permanent hardness. Write the reactions that occur when temporary hardness is removed by boiling. [4]
(b) A water sample contains per litre: $\ce{Ca(HCO3)2} = 24.3$ mg, $\ce{Mg(HCO3)2} = 7.3$ mg, $\ce{CaSO4} = 13.6$ mg, $\ce{MgCl2} = 9.5$ mg and $\ce{CO2} = 2.2$ mg. Find the lime ($80\%$ pure) and soda (pure) needed to soften $20000$ L. [7]
(c) What is break-point chlorination? Why is it preferred? [4]`,
      model: String.raw`(a) Temporary hardness comes from $\ce{Ca(HCO3)2}$ and $\ce{Mg(HCO3)2}$ and is removed by boiling; permanent hardness comes from chlorides and sulphates of Ca and Mg and is not removed by boiling. On boiling: $\ce{Ca(HCO3)2 -> CaCO3 v + H2O + CO2 ^}$ and $\ce{Mg(HCO3)2 -> Mg(OH)2 v + 2CO2 ^}$.
(b) $\ce{CaCO3}$ equivalents (mg/L): $\ce{Ca(HCO3)2}$ $24.3\times100/162 = 15$ (temp Ca); $\ce{Mg(HCO3)2}$ $7.3\times100/146 = 5$ (temp Mg); $\ce{CaSO4}$ $13.6\times100/136 = 10$ (perm Ca); $\ce{MgCl2}$ $9.5\times100/95 = 10$ (perm Mg); $\ce{CO2}$ $2.2\times100/44 = 5$.
Lime $= \frac{74}{100}[15 + 2(5) + 10 + 5] = \frac{74}{100}\times40 = 29.6$ mg/L. For $20000$ L: $592000$ mg $= 0.592$ kg; at $80\%$ purity $0.592\times100/80 = 0.74$ kg.
Soda $= \frac{106}{100}[10 + 10] = 21.2$ mg/L. For $20000$ L: $424000$ mg $= 0.424$ kg.
(c) When chlorine is added to water it is first used up by ammonia, organic matter and reducing agents, so free residual chlorine stays low. Beyond a certain dose (the break point) these are all destroyed and any extra chlorine appears as free residual chlorine. Dosing just past the break point ensures complete disinfection, removes taste and odour causing organics, and leaves a small residual (about 0.2 ppm) that protects water in the pipes, without the excess that spoils taste.`,
      points: ['Temporary vs permanent with causes', 'Boiling reactions for Ca and Mg bicarbonates', String.raw`All five $\ce{CaCO3}$ equivalents correct (15, 5, 10, 10, 5)`, 'Lime bracket with 2 × temp Mg and CO2 = 40', 'Lime 0.74 kg after purity correction', 'Soda 0.424 kg', 'Break point: chlorine demand then free residual', 'Advantages: full disinfection, small residual'],
    },
    {
      id: 'materials-water-ex5',
      marks: 15,
      prompt: String.raw`(a) Describe the zeolite process of softening water with reactions for softening and regeneration. Give two limitations. [5]
(b) A zeolite softener is exhausted after softening $8000$ L of hard water. It is regenerated with $40$ L of brine containing $150$ g of NaCl per litre. Find the hardness of the water. [4]
(c) What are nanomaterials? Why do their properties differ from bulk materials? Name two nanomaterials and two applications. [6]`,
      model: String.raw`(a) Sodium zeolite $\ce{Na2Ze}$ (hydrated sodium aluminosilicate) is packed in a cylinder. Hard water passes through; $\ce{Ca^2+}$ and $\ce{Mg^2+}$ replace $\ce{Na+}$: $\ce{Na2Ze + Ca^2+ -> CaZe + 2Na+}$ (same for $\ce{Mg^2+}$). Soft water (up to about 10 ppm) comes out. When exhausted, 10% brine regenerates it: $\ce{CaZe + 2NaCl -> Na2Ze + CaCl2}$. Limitations: turbid water clogs the bed; acidic water destroys zeolite; $\ce{Fe^2+}$/$\ce{Mn^2+}$ form non-regenerable zeolites; anions remain, so $\ce{NaHCO3}$ in the output causes caustic embrittlement in boilers.
(b) NaCl used $= 40 \times 150 = 6000$ g. $\ce{CaCO3}$ equivalent $= 6000 \times \dfrac{50}{58.5} = 5128$ g $= 5.128\times10^6$ mg. Hardness $= \dfrac{5.128\times10^6}{8000} = 641$ ppm.
(c) Nanomaterials have at least one dimension between 1 and 100 nm. At this size the surface-to-volume ratio ($3/r$ for a sphere) becomes very large, so a big fraction of atoms is at the surface, and quantum effects appear; colour, melting point, strength, conductivity and reactivity change with size. Examples: fullerene $\ce{C60}$, carbon nanotubes, graphene, quantum dots, nano-$\ce{TiO2}$, nano-silver. Applications: catalysts, drug delivery, sunscreens, sensors, transistors and solar cells, antibacterial coatings.`,
      points: ['Zeolite exchange reaction', 'Regeneration with brine', 'Two limitations', 'NaCl 6000 g → 5128 g CaCO3', 'Hardness 641 ppm', 'Definition 1–100 nm', 'Large surface/volume and size-dependent properties', 'Two examples and two applications'],
    },
  ],
};

export default chapter;
