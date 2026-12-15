import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'science-engineering',
  title: 'Science, Engineering and Technology',
  blurb: 'Harappan town planning, metals and metallurgy, textiles and dyes, water management, traditional materials and architecture.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'harappan-planning',
      title: 'Town planning in the Harappan cities',
      steps: [
        {
          text: String.raw`The Harappan (Indus) civilisation had its mature, urban phase c. 2600 to 1900 BCE. Its cities spread over a very large area:
- Harappa and Mohenjo-daro (now in Pakistan)
- Dholavira and Lothal (Gujarat), Kalibangan (Rajasthan), Rakhigarhi (Haryana).
Their script has not been deciphered, so most of what we know comes from archaeology, that is, from the buildings and objects themselves.`,
        },
        {
          text: String.raw`City layout:
- a raised citadel, usually on the west, with large public buildings
- a lower town where most people lived
- main streets running roughly north-south and east-west, meeting at right angles in a grid
- house doors usually opening onto side lanes, not the main street, which kept homes quieter and cleaner.`,
        },
        {
          text: String.raw`Drainage was the outstanding feature:
- Many houses had a bathing area and a toilet connected to a street drain.
- Street drains were made of brick and covered with bricks or stone slabs.
- They had openings at intervals for cleaning (like the manholes of today) and sloped so that water flowed away.
Mohenjo-daro had hundreds of wells for drinking water.`,
        },
        {
          text: String.raw`Bricks were made to a standard proportion:
$$\text{thickness} : \text{width} : \text{length} = 1 : 2 : 4$$
for example about 7 cm × 14 cm × 28 cm. With this ratio, two bricks laid side by side equal one laid lengthwise, so walls can be built with alternating rows of long and short faces that lock together. The same ratio is found at sites hundreds of kilometres apart, which shows shared standards.`,
        },
        {
          text: String.raw`Standard weights and measures:
- Weights were small cubes, often of chert. Their ratios go 1, 2, 4, 8, 16, 32, 64 (a doubling series), then 160, 200, 320, 640 and so on.
- A shell scale from Mohenjo-daro and an ivory scale from Lothal have fine, evenly spaced markings.
Common standards across a huge area point to organised trade and administration.`,
        },
        {
          text: String.raw`Three famous structures:
- The Great Bath, Mohenjo-daro: about 12 m × 7 m and 2.4 m deep, made watertight with finely fitted bricks, gypsum mortar and a layer of bitumen (natural tar).
- Dholavira: large reservoirs cut into rock and dams across seasonal streams to store rainwater in a dry region. It became a UNESCO World Heritage Site in 2021.
- Lothal: a large brick-lined basin, about 214 m × 36 m, commonly identified as a dockyard (some scholars think it was a water reservoir).`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'metallurgy',
      title: 'Metals and metallurgy',
      steps: [
        {
          text: String.raw`Lost-wax casting (cire perdue) is a way of making detailed metal objects:
1. Make a model in wax (beeswax mixed with resin).
2. Cover it with fine clay, leaving a small channel, and let it dry.
3. Heat the mould; the wax melts and runs out, leaving a hollow of the exact shape.
4. Pour molten bronze or brass into the hollow.
5. When it cools, break the clay to take out the casting.
Since the mould is broken every time, each piece is unique.`,
        },
        {
          text: String.raw`Lost-wax casting in India:
- the bronze "Dancing Girl" of Mohenjo-daro (c. 2500 BCE)
- the Chola bronzes of Tamil Nadu (c. 9th to 13th century CE), such as the famous Nataraja (dancing Shiva)
- Dhokra (Dokra) metal craft, still practised in Bankura and Bardhaman in West Bengal, and in Odisha and Chhattisgarh. Dhokra artisans build the wax model from thin wax threads.`,
        },
        {
          text: String.raw`The Iron Pillar of Delhi stands in the Qutb complex. Its inscription names a king "Chandra", usually identified with the Gupta king Chandragupta II, so it is dated c. 4th to 5th century CE.
- total height about 7.2 m (about 1.1 m of it below ground, so about 6.1 m stands above), mass more than 6 tonnes
- made by forge-welding lumps of wrought iron together
- it has stood in the open for about 1,600 years with very little rust.`,
        },
        {
          text: String.raw`Why does the pillar resist rust? Studies, especially by R. Balasubramaniam of IIT Kanpur, point to:
- a fairly high phosphorus content in the iron (from the traditional smelting process)
- this helps a thin, dense protective film (including iron phosphate compounds) form on the surface and slows further corrosion
- Delhi's fairly dry climate.
It is excellent traditional metallurgy, not a mystery metal.`,
        },
        {
          text: String.raw`Wootz steel was a high-carbon steel (about 1.5% carbon) made in south India and Sri Lanka:
- pieces of iron were sealed in small clay crucibles with carbon-rich material such as wood and leaves
- the crucibles were heated for many hours, so the iron absorbed carbon and melted
- the result was a small ingot of very uniform, hard steel.
The word "wootz" comes from the Kannada/Telugu word for steel (ukku / hukku).`,
        },
        {
          text: String.raw`Wootz ingots were traded to Persia and the Middle East and forged into "Damascus" swords with a wavy surface pattern, famous for being both hard and tough. In the 19th century European scientists, including Michael Faraday, studied wootz to understand steel. A 2006 study reported carbon nanotube-like structures inside a 17th-century Damascus sabre.
Crucible steel production is attested in south India from at least the early first millennium CE, possibly earlier.`,
        },
        {
          text: String.raw`Zinc is hard to extract: it boils at about 907 °C, which is lower than the temperature needed to reduce its ore. So in an ordinary furnace the zinc escapes as vapour.
At Zawar, near Udaipur in Rajasthan, workers solved this by downward distillation: ore and charcoal were heated in clay retorts placed upside down, and the zinc vapour passed down into cooler vessels below where it condensed. Zinc was being distilled there by about the 11th to 13th century CE (some studies suggest earlier), and later on a large scale. It is one of the earliest known examples of producing zinc metal by distillation.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'textiles-chemistry',
      title: 'Textiles, dyes and chemical practice',
      steps: [
        {
          text: String.raw`Cotton: the earliest known cotton fibres in the world come from Mehrgarh (in present Pakistan), preserved inside a copper bead, c. 6th millennium BCE. Harappan sites have cotton cloth impressions.
The Greek historian Herodotus (5th century BCE) wrote that in India wild trees bear a "wool" finer than that of sheep.`,
        },
        {
          text: String.raw`Famous Indian textiles:
- Dhaka muslin (Bengal): so fine it was called "woven air"; Jamdani weaving of Bengal is on UNESCO's list of intangible heritage (2013, Bangladesh)
- Baluchari silk saris of Bishnupur, West Bengal, with woven scenes
- Kalamkari (hand-painted cotton), ikat (threads tie-dyed before weaving), bandhani (tie-dye), Kashmir shawls.
Painted and printed cotton (chintz) was in huge demand in Europe in the 17th and 18th centuries.`,
        },
        {
          text: String.raw`Indigo: the blue dye from the Indigofera plant. The word comes from the Greek indikon, "from India".
The chemistry of the vat:
1. Indigo does not dissolve in water.
2. In a fermenting vat it is reduced to a soluble, pale yellow-green form (leuco-indigo).
3. Cloth is dipped in this solution.
4. When lifted out, air oxidises it back to insoluble blue indigo, now locked in the fibres.
(In Bengal, forced indigo cultivation under British planters led to the Indigo Revolt of 1859 to 1860.)`,
        },
        {
          text: String.raw`Mordant dyeing: many plant dyes do not stick to cotton by themselves. A mordant, usually a metal salt such as alum, is applied first. It binds to the fibre and to the dye, forming an insoluble coloured complex, so the colour does not wash out.
- Madder (manjishtha) + alum → red
- with an iron mordant → dark brown or black
- Using different mordants on one cloth before a single dye bath gives several colours, the trick behind chintz and Kalamkari.`,
        },
        {
          text: String.raw`Rasashastra was the medieval Indian tradition of working with mercury (rasa) and minerals, mainly to prepare medicines. Its texts (for example the Rasaratnasamuccaya, c. 13th century) describe apparatus and processes such as distillation, sublimation and calcination (strong heating to a powder called bhasma).
Some such preparations contain heavy metals like mercury, lead or arsenic, which can be toxic; this is a real safety concern today.`,
        },
        {
          text: String.raw`Other chemical crafts:
- Kannauj (Uttar Pradesh) attar: perfumes made by distilling flowers in copper stills (deg-bhapka) and catching the vapour in sandalwood oil, a method still used.
- Lac (from an insect) used as a red dye and as a varnish.
- Glass and faience beads from Harappan times onwards.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'water-architecture',
      title: 'Water management, materials and architecture',
      steps: [
        {
          text: String.raw`Stepwells (vav in Gujarat, baori or baoli in Rajasthan and north India) are wells reached by long flights of steps.
- In dry regions the water table rises after the monsoon and falls in summer; steps let people reach the water at any level.
- The deep stone structure keeps the air cool, so stepwells were also resting places.
Examples: Rani ki Vav at Patan, Gujarat (c. 11th century CE, seven levels with hundreds of sculptures, UNESCO site 2014, shown on the ₹100 note) and Chand Baori at Abhaneri, Rajasthan (c. 8th to 9th century CE, about 13 storeys deep with about 3,500 steps).`,
        },
        {
          text: String.raw`Dams and tanks:
- Sudarshana lake at Girnar (Junagadh, Gujarat): first built in the time of Chandragupta Maurya; an inscription of Rudradaman (c. 150 CE) records its repair after a storm, and it was repaired again under Skandagupta (5th century).
- Grand Anicut (Kallanai) across the Kaveri in Tamil Nadu: traditionally attributed to the Chola king Karikala (c. 2nd century CE); much modified later and still part of the irrigation system.
- Tank (eri) networks in Tamil Nadu and Karnataka: chains of tanks where the overflow of one feeds the next.`,
        },
        {
          text: String.raw`Local water systems suited to local conditions:
- johads (earthen check dams) in Rajasthan, to recharge groundwater
- ahar-pyne in south Bihar: channels (pyne) feeding embanked fields (ahar)
- kuls in Himachal: channels carrying glacier water
- bamboo drip irrigation in Meghalaya.
They show an engineering habit worth copying: design with the local climate, materials and community.`,
        },
        {
          text: String.raw`Traditional building materials were chosen from what was local:
- fired brick and terracotta in the river plains (Harappan cities, Bengal temples)
- stone where it was available: sandstone in Rajasthan and central India, granite in the south, laterite in parts of Bengal, Odisha and Kerala
- mud, wattle and daub, timber and bamboo for houses, especially in the north-east and Kerala.
These materials keep homes cool in summer, are repairable with local skills, and return to the earth at the end of their life.`,
        },
        {
          text: String.raw`Lime mortar and plaster (chuna) held most historic Indian buildings together. Its chemistry is a cycle:
1. Burn limestone: $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$ (quicklime)
2. Add water (slaking): $\text{CaO} + \text{H}_2\text{O} \rightarrow \text{Ca(OH)}_2$ (slaked lime)
3. In the wall it slowly takes $\text{CO}_2$ from the air and hardens: $\text{Ca(OH)}_2 + \text{CO}_2 \rightarrow \text{CaCO}_3 + \text{H}_2\text{O}$.
Builders often added surkhi (crushed burnt brick) and organic additives such as jaggery, plant gums or fruit pulp, which studies of old mortars have found to improve strength and setting.`,
        },
        {
          text: String.raw`Vastu Shastra and Shilpa Shastra are traditional texts on architecture and sculpture (for example Mayamata and Manasara from south India; their dates are uncertain, with estimates from about the 6th to the 12th century CE). They give rules for:
- choosing and testing a site
- orienting buildings to the cardinal directions
- proportions, often based on a grid called the vastu-purusha-mandala (8 × 8 = 64 or 9 × 9 = 81 squares)
- placing rooms for sunlight and air flow.
Some rules fit good climatic design (for example, use of morning sun from the east); many popular Vastu claims today have not been tested and should be treated as tradition, not engineering.`,
        },
        {
          text: String.raw`Temple architecture has three main styles:
- Nagara (north): a curved tower (shikhara) over the sanctum, e.g. Kandariya Mahadeva temple, Khajuraho (c. 11th century).
- Dravida (south): a stepped, pyramid-like tower (vimana) and tall gateway towers (gopurams), e.g. Brihadisvara temple, Thanjavur, completed c. 1010 CE under Rajaraja I, with a granite vimana about 66 m high.
- Vesara (Deccan): a blend of the two, e.g. Hoysala temples of Karnataka.`,
        },
        {
          text: String.raw`Two engineering feats:
- Kailasa temple, Ellora (Cave 16, c. 8th century CE, Rashtrakuta king Krishna I): a complete temple carved top-down out of a single hillside of rock, with no blocks added.
- Bishnupur temples, West Bengal (17th century, Malla kings): good building stone is scarce in Bengal, so builders mostly used brick covered with carved terracotta panels (a few temples use the local laterite stone). Their curved roofs copy village huts, whose sloping eaves shed the heavy monsoon rain.
Good engineering starts from the materials and climate you have.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'iks3-m1',
      prompt: String.raw`Harappan bricks were made in the ratio thickness : width : length =`,
      choices: ['1 : 1 : 2', '1 : 2 : 3', '1 : 2 : 4', '1 : 3 : 9'],
      answer: 2,
      solution: [String.raw`1 : 2 : 4, e.g. about 7 × 14 × 28 cm.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks3-m2',
      prompt: String.raw`The Iron Pillar of Delhi is famous because`,
      choices: [
        'it is made of pure gold',
        'it has resisted rusting for about 1,600 years',
        'it is the tallest pillar in the world',
        'it was cast in a single piece of steel',
      ],
      answer: 1,
      solution: [String.raw`It is forge-welded wrought iron, about 7.2 m long in total, and has stood since c. 4th–5th century CE with very little rust.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks3-m3',
      prompt: String.raw`Rani ki Vav at Patan in Gujarat is a`,
      choices: ['fort', 'stepwell', 'temple tank', 'Buddhist stupa'],
      answer: 1,
      solution: [String.raw`A richly sculpted stepwell of the 11th century, a UNESCO World Heritage Site since 2014.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks3-m4',
      prompt: String.raw`The word "indigo" comes from a Greek word meaning`,
      choices: ['blue', 'from India', 'plant', 'river'],
      answer: 1,
      solution: [String.raw`Greek indikon = "from India", the source of the dye.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks3-m5',
      prompt: String.raw`In lost-wax casting, what is done right after the wax model is covered in clay and dried?`,
      choices: [
        'Molten metal is poured onto the wax',
        'The mould is heated so the wax melts and drains out',
        'The clay is broken off',
        'The model is painted',
      ],
      answer: 1,
      solution: [String.raw`Order: wax model → clay coat → heat out the wax → pour metal → break the mould.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks3-m6',
      prompt: String.raw`Wootz steel was`,
      choices: [
        'a low-carbon wrought iron used for pillars',
        'a high-carbon crucible steel from south India used for Damascus blades',
        'an alloy of copper and tin',
        'a zinc alloy from Rajasthan',
      ],
      answer: 1,
      solution: [String.raw`Iron and carbon-rich material were heated in sealed crucibles to give ~1.5% carbon steel, traded west for "Damascus" swords.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks3-m7',
      prompt: String.raw`Zinc at Zawar was extracted by downward distillation because`,
      choices: [
        'zinc is denser than iron',
        'zinc boils (about 907 °C) below the temperature needed to reduce its ore, so it leaves as vapour',
        'zinc ore dissolves in water',
        'zinc does not react with carbon',
      ],
      answer: 1,
      solution: [String.raw`The zinc forms as vapour; it must be led away and condensed in a cool vessel, which the inverted retorts did.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks3-m8',
      prompt: String.raw`A temple with a pyramid-shaped vimana over the sanctum and tall gateway towers (gopurams) is in the`,
      choices: ['Nagara style', 'Dravida style', 'Vesara style', 'Indo-Islamic style'],
      answer: 1,
      solution: [String.raw`Dravida (south Indian) style, e.g. the Brihadisvara temple at Thanjavur.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks3-m9',
      prompt: String.raw`In madder dyeing of cotton, alum is applied first because it`,
      choices: [
        'bleaches the cotton white',
        'binds to both fibre and dye, forming an insoluble coloured complex so the colour does not wash out',
        'reduces the dye to a soluble form',
        'makes the cloth waterproof',
      ],
      answer: 1,
      solution: [String.raw`Alum is a mordant. (Reducing an insoluble dye to a soluble form is what happens in an indigo vat, not with mordants.)`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks3-m10',
      prompt: String.raw`The 17th-century temples of Bishnupur in West Bengal are built of brick and terracotta with curved roofs mainly because`,
      choices: [
        'stone was forbidden by the kings',
        'good building stone is scarce in Bengal, and curved roofs copied village huts that shed heavy rain',
        'terracotta was cheaper to import',
        'Vastu texts require brick for all temples',
      ],
      answer: 1,
      solution: [String.raw`Builders used the local material (clay, fired into brick and terracotta) and a roof form proven for the monsoon climate.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks3-m11',
      prompt: String.raw`Lime mortar in a wall slowly hardens because slaked lime`,
      choices: [
        'dries out and loses all its water',
        'takes in carbon dioxide from the air and turns back into calcium carbonate',
        'reacts with sand to form glass',
        'melts in the sun and fuses the bricks',
      ],
      answer: 1,
      solution: [String.raw`$\text{Ca(OH)}_2 + \text{CO}_2 \rightarrow \text{CaCO}_3 + \text{H}_2\text{O}$: the lime cycle ends where it began, as calcium carbonate (limestone).`],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'iks3-s1',
      prompt: String.raw`Name the Harappan site in Gujarat, famous for its rock-cut reservoirs, that became a UNESCO World Heritage Site in 2021.`,
      answer: 'Dholavira',
      text: true,
      accept: ['dholaveera', 'dholavira kutch'],
      solution: [String.raw`Dholavira, in the Rann of Kutch.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks3-s2',
      prompt: String.raw`In which Harappan city is the Great Bath? (name)`,
      answer: 'Mohenjo-daro',
      text: true,
      accept: ['mohenjodaro', 'mohenjo daro', 'moenjodaro', 'mohanjodaro', 'mohen jo daro'],
      solution: [String.raw`Mohenjo-daro, in Sindh (Pakistan).`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks3-s3',
      prompt: String.raw`Which dynasty's bronzes, such as the Nataraja, are famous examples of lost-wax casting? (one word)`,
      answer: 'Chola',
      text: true,
      accept: ['cholas', 'chola dynasty', 'chozha'],
      solution: [String.raw`The Cholas of Tamil Nadu, c. 9th–13th century CE.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks3-s4',
      prompt: String.raw`About how tall is the Iron Pillar of Delhi in total, including the part below ground?`,
      answer: '7.2',
      tol: 0.05,
      unit: 'm',
      solution: [String.raw`About 7.2 m in total (about 1.1 m is below ground), with a mass of more than 6 tonnes.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks3-s5',
      prompt: String.raw`A Harappan brick is 7 cm thick and follows the ratio 1 : 2 : 4. How long is it?`,
      answer: '28',
      tol: 0.001,
      unit: 'cm',
      solution: [String.raw`Length = 4 × thickness = 4 × 7 = 28 cm (width 14 cm).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks3-s6',
      prompt: String.raw`Harappan weights follow the series 1, 2, 4, 8, 16, 32, … What is the next weight ratio?`,
      answer: '64',
      solution: [String.raw`Each weight doubles the previous: 32 × 2 = 64.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks3-s7',
      prompt: String.raw`The Grand Anicut (Kallanai) was built across which river? (one word)`,
      answer: 'Kaveri',
      text: true,
      accept: ['cauvery', 'kaveri river', 'cauvery river', 'kavery'],
      solution: [String.raw`The Kaveri (Cauvery), traditionally by Karikala Chola, c. 2nd century CE.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks3-s8',
      prompt: String.raw`Treat the Great Bath as a box 12 m long, 7 m wide and 2.4 m deep. How many cubic metres of water does it hold when full?`,
      answer: '12*7*2.4',
      tol: 0.001,
      solution: [String.raw`$V = 12 \times 7 \times 2.4 = 201.6$ cubic metres (about 2 lakh litres).`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks3-s9',
      prompt: String.raw`Take the Iron Pillar's mass as 6,000 kg. Taking the density of iron as 7,870 kg per cubic metre, estimate its volume in cubic metres (2 decimal places).`,
      answer: '6000/7870',
      tol: 0.01,
      solution: [String.raw`$V = m/\rho = 6000 / 7870 \approx 0.76$ cubic metres.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks3-s10',
      prompt: String.raw`Name the Chola king under whom the Brihadisvara temple at Thanjavur was completed (c. 1010 CE).`,
      answer: 'Rajaraja I',
      text: true,
      accept: ['rajaraja', 'rajaraja chola', 'raja raja chola', 'rajaraja chola i', 'raja raja', 'raja raja i'],
      solution: [String.raw`Rajaraja I (Rajaraja Chola).`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks3-s11',
      prompt: String.raw`What is crushed burnt brick, added to traditional lime mortar, called? (one word)`,
      answer: 'surkhi',
      text: true,
      accept: ['surki', 'surkhee'],
      solution: [String.raw`Surkhi: crushed burnt brick mixed with lime to make a strong mortar or plaster.`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'medium',
      id: 'iks3-l1',
      prompt: String.raw`Harappan town planning.`,
      parts: [
        { prompt: String.raw`A brick of ratio 1 : 2 : 4 is 14 cm wide. How long is it?`, answer: '28', tol: 0.001, unit: 'cm' },
        {
          prompt: String.raw`Describe four features of Harappan town planning.`,
          model: String.raw`Harappan cities were divided into a raised citadel and a lower town. Main streets ran north-south and east-west, crossing at right angles in a grid, and house doors opened onto side lanes. Houses had bathing areas connected to covered brick drains with openings for cleaning. Buildings used standardised baked bricks in the ratio 1 : 2 : 4, and the cities had many wells and public structures such as the Great Bath.`,
          points: ['citadel and lower town', 'grid of streets', 'covered drains with cleaning openings', 'standard 1:2:4 bricks', 'wells / Great Bath / granaries'],
        },
      ],
      solution: [
        String.raw`(a) width = 2 units = 14 cm, so 1 unit = 7 cm and length = 4 × 7 = 28 cm.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks3-l2',
      prompt: String.raw`Iron and steel in ancient India.`,
      parts: [
        { prompt: String.raw`The Iron Pillar of Delhi is usually dated to the reign of which dynasty? (one word)`, answer: 'Gupta', text: true, accept: ['guptas', 'gupta dynasty', 'gupta empire'] },
        {
          prompt: String.raw`Why has the Iron Pillar resisted rusting?`,
          model: String.raw`The iron has a fairly high phosphorus content, a result of the traditional smelting process. This helps a thin, dense protective film (including iron phosphate compounds) form on the surface, which slows further corrosion. Delhi's fairly dry climate also helps. Studies by R. Balasubramaniam of IIT Kanpur explained this.`,
          points: ['high phosphorus content', 'protective surface film', 'dry climate'],
        },
        {
          prompt: String.raw`How was wootz steel made, and why was it famous?`,
          model: String.raw`Pieces of iron were sealed in clay crucibles with carbon-rich material such as wood and leaves and heated for many hours. The iron absorbed carbon and melted, giving small ingots of uniform high-carbon steel (about 1.5% carbon). Wootz was exported to Persia and the Middle East and forged into Damascus swords with a wavy pattern that were both hard and tough; European scientists including Faraday later studied it.`,
          points: ['iron + carbon material in sealed crucibles', 'long heating, high carbon (~1.5%)', 'exported, Damascus swords', 'hard and tough, studied in Europe'],
        },
      ],
      solution: [
        String.raw`(a) Inscription of "Chandra", identified with Chandragupta II: Gupta, c. 4th–5th century CE.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks3-l3',
      prompt: String.raw`Traditional water management.`,
      parts: [
        {
          prompt: String.raw`Explain how a stepwell works and why stepwells were built in Gujarat and Rajasthan.`,
          model: String.raw`A stepwell is a well reached by flights of steps going down several storeys. In these dry regions the water table rises after the monsoon and drops in summer; the steps let people reach the water at any level. The deep stone structure also stays cool, so it served as a resting and social place. Examples are Rani ki Vav (Patan) and Chand Baori (Abhaneri).`,
          points: ['steps down to water', 'water table changes with season', 'dry climate needs stored groundwater', 'cool shelter / social space', 'correct example'],
        },
        { prompt: String.raw`Name the stepwell shown on the ₹100 note (2018 series).`, answer: 'Rani ki Vav', text: true, accept: ['rani ki vav', 'rani ni vav', 'rani ki vaav', 'ranki vav', 'rani ki baori'] },
        {
          prompt: String.raw`What do the Sudarshana lake and the Grand Anicut tell us about water engineering in early India?`,
          model: String.raw`The Sudarshana lake at Girnar was built in Mauryan times and repaired under Rudradaman (inscription c. 150 CE) and Skandagupta, showing that reservoirs were state projects that were maintained for centuries. The Grand Anicut across the Kaveri, traditionally attributed to Karikala Chola (c. 2nd century CE), diverted river water for irrigation and, though modified later, is still in use. Both show long-term planning, maintenance and durable construction.`,
          points: ['Sudarshana: Mauryan origin, repairs recorded in inscriptions', 'Grand Anicut: Kaveri diversion for irrigation, still in use', 'long-term planning and maintenance'],
        },
      ],
      solution: [
        String.raw`Stepwells store groundwater; dams and tanks store surface water.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks3-l4',
      prompt: String.raw`Dyes and textiles.`,
      parts: [
        {
          prompt: String.raw`Explain the chemistry of indigo vat dyeing.`,
          model: String.raw`Indigo is insoluble in water. In a fermenting vat it is reduced to a soluble, pale yellow-green form called leuco-indigo. The cloth is dipped in this solution and the dye enters the fibres. When the cloth is lifted into the air, oxygen oxidises the leuco-indigo back to insoluble blue indigo, which stays trapped in the fibres.`,
          points: ['indigo insoluble', 'reduced in vat to soluble leuco form', 'air oxidation back to blue', 'dye trapped in fibre'],
        },
        { prompt: String.raw`Name the mordant most commonly used with madder to give red. (one word)`, answer: 'alum', text: true, accept: ['potash alum', 'phitkari', 'fitkari'] },
        {
          prompt: String.raw`What is a mordant, and how can one dye bath give several colours on one cloth?`,
          model: String.raw`A mordant is a substance, usually a metal salt, that binds both to the fibre and to the dye, forming an insoluble coloured complex so the colour is fast. Different mordants give different colours with the same dye: with madder, alum gives red and iron gives dark brown or black. If different areas of the cloth are painted with different mordants before one dye bath, each area takes a different colour, as in chintz and Kalamkari.`,
          points: ['mordant binds dye to fibre (fast colour)', 'different mordants → different colours', 'painting mordants before one bath (chintz, Kalamkari)'],
        },
      ],
      solution: [
        String.raw`Vat dyes work by reduction and oxidation; mordant dyes work by forming metal-dye complexes.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Harappan mature phase`, back: String.raw`c. 2600–1900 BCE. Harappa, Mohenjo-daro, Dholavira, Lothal, Kalibangan, Rakhigarhi. Script undeciphered.` },
    { front: String.raw`Harappan planning`, back: String.raw`Citadel + lower town, grid streets, covered drains with cleaning holes, wells, 1:2:4 bricks, standard weights (1, 2, 4, 8 …).` },
    { front: String.raw`Great Bath`, back: String.raw`Mohenjo-daro, ~12 × 7 × 2.4 m, watertight with fitted bricks, gypsum mortar and bitumen.` },
    { front: String.raw`Lost-wax casting`, back: String.raw`Wax model → clay coat → heat out wax → pour metal → break mould. Dancing Girl, Chola bronzes, Dhokra of Bengal.` },
    { front: String.raw`Delhi Iron Pillar`, back: String.raw`c. 4th–5th century CE (Gupta), ~7.2 m total (~6.1 m above ground), >6 t, forge-welded. Rust-resistant: high phosphorus → protective film; dry climate.` },
    { front: String.raw`Wootz steel`, back: String.raw`South Indian crucible steel, ~1.5% C; ingots made into Damascus blades. From Kannada/Telugu ukku/hukku.` },
    { front: String.raw`Zawar zinc`, back: String.raw`Zinc boils ~907 °C; downward distillation in inverted retorts, vapour condensed below. By c. 11th–13th century CE.` },
    { front: String.raw`Indigo vat`, back: String.raw`Insoluble indigo → reduced to soluble leuco-indigo → cloth dipped → air oxidises back to blue.` },
    { front: String.raw`Mordant`, back: String.raw`Metal salt (alum, iron) binding dye to fibre. Madder + alum = red; + iron = dark brown/black.` },
    { front: String.raw`Stepwells`, back: String.raw`Reach groundwater at any season. Rani ki Vav (Patan, 11th c., UNESCO 2014, ₹100 note), Chand Baori (Abhaneri).` },
    { front: String.raw`Dams and tanks`, back: String.raw`Sudarshana lake (Mauryan; repaired c. 150 CE, Rudradaman); Grand Anicut on Kaveri (Karikala Chola, c. 2nd century CE).` },
    { front: String.raw`Lime cycle`, back: String.raw`$\text{CaCO}_3 \rightarrow \text{CaO}$ (burn) $\rightarrow \text{Ca(OH)}_2$ (slake) $\rightarrow \text{CaCO}_3$ (sets in air). Surkhi and organic additives (jaggery, gums).` },
    { front: String.raw`Temple styles`, back: String.raw`Nagara (curved shikhara, north), Dravida (pyramidal vimana, gopurams; Brihadisvara 1010 CE), Vesara (Deccan blend).` },
    { front: String.raw`Vastu Shastra`, back: String.raw`Traditional architecture texts (Mayamata, Manasara): site, orientation, proportions, grid mandala (64 or 81 squares).` },
  ],
  examSet: [
    {
      id: 'iks3-e1',
      marks: 5,
      prompt: String.raw`Describe the lost-wax method of metal casting. Give two Indian examples, one ancient and one still practised today.`,
      model: String.raw`In lost-wax casting a model is first made in wax. It is covered with fine clay, leaving a channel, and dried. The mould is heated so that the wax melts and drains out, leaving a hollow of exactly the model's shape. Molten bronze or brass is poured in, and after cooling the clay is broken to remove the casting, so each piece is unique.
Ancient example: the bronze Dancing Girl of Mohenjo-daro (c. 2500 BCE); also the Chola bronzes such as the Nataraja (c. 9th–13th century CE).
Still practised: Dhokra metal craft of Bankura and Bardhaman (West Bengal), Odisha and Chhattisgarh.`,
      points: ['wax model and clay coating', 'wax melted out', 'metal poured, mould broken (unique piece)', 'ancient example', 'living example (Dhokra)'],
    },
    {
      id: 'iks3-e2',
      marks: 5,
      prompt: String.raw`Write a short note on traditional water management in India, with at least three examples.`,
      model: String.raw`Traditional Indian water systems were designed for local climate and terrain.
- Harappan Dholavira stored monsoon run-off in rock-cut reservoirs.
- Stepwells such as Rani ki Vav (Patan) and Chand Baori (Abhaneri) let people reach groundwater as the water table rose and fell.
- The Sudarshana lake at Girnar, built in Mauryan times and repaired under Rudradaman (c. 150 CE), was an early state reservoir.
- The Grand Anicut on the Kaveri (traditionally Karikala Chola) diverted river water for irrigation.
- Tank cascades (eri), johads, ahar-pyne and kuls served villages.
They show local materials, community maintenance and long-term planning.`,
      points: ['design for local climate', 'stepwells with example', 'dam/reservoir with example', 'community systems (eri, johad, ahar-pyne, kul)', 'lesson: local materials and maintenance'],
    },
    {
      id: 'iks3-e3',
      marks: 5,
      prompt: String.raw`Distinguish between the Nagara, Dravida and Vesara styles of temple architecture with one example of each.`,
      model: String.raw`Nagara (north India): the sanctum is topped by a curved, beehive-like tower called the shikhara; example: Kandariya Mahadeva temple, Khajuraho (c. 11th century).
Dravida (south India): a stepped, pyramid-shaped tower called the vimana over the sanctum, with tall gateway towers (gopurams) and enclosure walls; example: Brihadisvara temple, Thanjavur (c. 1010 CE, Rajaraja I), whose granite vimana is about 66 m high.
Vesara (Deccan): a blend of Nagara and Dravida features, often on star-shaped plans; example: Hoysala temples of Karnataka such as Belur and Halebidu.`,
      points: ['Nagara: curved shikhara', 'Nagara example', 'Dravida: vimana and gopurams', 'Dravida example', 'Vesara: blend, with example'],
    },
    {
      id: 'iks3-e4',
      marks: 15,
      prompt: String.raw`(a) Describe the main features of Harappan town planning and standardisation. [5]
(b) Discuss the Iron Pillar of Delhi and wootz steel as examples of Indian metallurgy. [6]
(c) Explain how zinc was produced at Zawar and why a special method was needed. [4]`,
      model: String.raw`(a) The Harappan cities (c. 2600–1900 BCE) had a raised citadel and a lower town, with main streets in a north-south and east-west grid and houses opening on side lanes. Houses had bathing areas linked to covered brick street drains with openings for cleaning, and the cities had many wells and public structures like the Great Bath. Standardisation: baked bricks in the ratio 1 : 2 : 4 at sites far apart; cubic weights following 1, 2, 4, 8, 16, 32, 64 and then decimal multiples; finely marked measuring scales.
(b) The Iron Pillar (c. 4th–5th century CE, Gupta; about 7.2 m in total, more than 6 t) was forge-welded from wrought iron and has resisted rust for about 1,600 years, because its high phosphorus content helps a thin protective film form and Delhi's climate is fairly dry. Wootz steel was made by sealing iron with carbon-rich material in clay crucibles and heating for hours, giving uniform high-carbon steel (~1.5% C); its ingots were exported and forged into Damascus swords, famous for hardness and toughness and later studied by European scientists.
(c) Zinc boils at about 907 °C, below the temperature needed to reduce its ore, so in an open furnace it escapes as vapour. At Zawar (Rajasthan), by about the 11th to 13th century CE, ore and charcoal were heated in inverted clay retorts; zinc vapour passed downwards into cooler vessels and condensed as metal. This downward distillation is one of the earliest known ways of producing zinc metal on an industrial scale.`,
      points: [
        'citadel/lower town and grid streets',
        'covered drainage system',
        '1:2:4 bricks and standard weights',
        'Iron Pillar: date, size, forge welding',
        'reason for rust resistance',
        'wootz: crucible process and high carbon',
        'wootz: Damascus swords, reputation',
        'zinc: boiling point problem and downward distillation',
      ],
    },
  ],
};

export default chapter;
