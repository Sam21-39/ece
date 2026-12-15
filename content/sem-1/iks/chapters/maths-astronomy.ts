import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'maths-astronomy',
  title: 'Mathematics and Astronomy',
  blurb: 'Place value and zero, Pingala and the Shulba Sutras, Aryabhata, Brahmagupta, the two Bhaskaras, the Kerala school, and the Indian calendar.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'numerals-zero',
      title: 'Numerals, place value and zero',
      steps: [
        {
          text: String.raw`The decimal place-value system uses only ten symbols, 0 to 9. The value of a digit depends on its place:
$$307 = 3\times 100 + 0\times 10 + 7\times 1$$
Without a place value system you need new symbols for bigger numbers (Roman numerals: C, D, M …), and written arithmetic becomes very hard. With it, the same few rules for adding and multiplying work for every number.`,
        },
        {
          text: String.raw`Interest in large numbers is very old in India. The Yajurveda lists names for each power of ten: eka (1), dasha (10), shata (100), sahasra (1,000), ayuta (10,000) … up to parardha ($10^{12}$).
The early Brahmi numerals (seen in Ashoka's inscriptions, c. 3rd century BCE) had separate signs for 1 to 9, for 10, 20, 30 and so on, so they were not yet a place-value system.`,
        },
        {
          text: String.raw`Zero as a placeholder:
- The Bakhshali manuscript (found 1881 near Peshawar) uses a dot for zero inside written numbers. Radiocarbon tests in 2017 gave different dates for different leaves; parts may be as old as c. 3rd to 4th century CE, but the dating is still debated.
- A temple inscription at Gwalior (Chaturbhuj temple, 876 CE) writes the number 270 with a small circle for zero. It is one of the oldest clearly dated zeros in India.`,
        },
        {
          text: String.raw`Zero as a number. Brahmagupta's Brahmasphutasiddhanta (628 CE) gives rules for calculating with zero (shunya):
- $a + 0 = a$, $a - 0 = a$
- $a \times 0 = 0$
He also said $0 \div 0 = 0$, which mathematics today does not accept (it is undefined). Later Bhaskara II (12th century) called $a \div 0$ "khahara", a quantity with zero as divisor, and described it like infinity.`,
        },
        {
          text: String.raw`Brahmagupta also gave rules for negative numbers, calling them "debts" (rina) and positive numbers "fortunes" (dhana):
- a debt minus zero is a debt
- the product of two debts is a fortune: $(-3)\times(-4) = 12$
- the product of a debt and a fortune is a debt: $(-3)\times 4 = -12$
These are exactly the sign rules you use today.`,
        },
        {
          text: String.raw`How the numerals travelled:
- Indian astronomical works reached Baghdad in the 8th century. Al-Khwarizmi (c. 825 CE) wrote a book on calculating with the Indian numerals.
- Fibonacci's Liber Abaci (1202) introduced them to Europe.
That is why we call them Hindu-Arabic numerals. The Devanagari, Bengali and modern Western digits all come from the same family.`,
        },
        {
          text: String.raw`Numbers in words. Since texts were memorised as verse, numbers were also written as words:
- Bhutasankhya: objects stand for numbers, e.g. "eyes" = 2, "Vedas" = 4. Digits are read from the units place first.
- Katapayadi: each consonant stands for a digit, so a meaningful word encodes a number. It was popular in Kerala, and it is used to number the 72 melakarta ragas of Carnatic music.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'pingala-shulba',
      title: 'Pingala and the Shulba Sutras',
      steps: [
        {
          text: String.raw`Pingala's Chandahshastra (a work on metre, dated roughly to the last centuries BCE) studies patterns of syllables:
- laghu (L): a short syllable
- guru (G): a long syllable.
How many patterns are there with $n$ syllables? Each syllable is L or G, so there are $2^n$ patterns. For 3 syllables: $2^3 = 8$ (GGG, LGG, GLG, LLG, GGL, LGL, GLL, LLL). These are the 8 ganas of Sanskrit prosody.`,
        },
        {
          text: String.raw`Pingala listed all patterns in a fixed order (prastara) and gave rules to jump between a pattern and its position, without writing the whole list. Put G = 0 and L = 1, with the first syllable as the units place:
$$\text{position} = 1 + (\text{value of the binary number})$$
LGL: first syllable L → 1, second G → 0, third L → 4. Position $= 1 + 1 + 4 = 6$. Check: GGG, LGG, GLG, LLG, GGL, LGL → sixth.
This is binary counting, about two thousand years before Leibniz wrote about binary numbers (1703).`,
        },
        {
          text: String.raw`How many 4-syllable patterns have exactly two L's? That is the number of ways to choose 2 places out of 4:
$$\binom{4}{2} = 6$$
Commentators on Pingala arranged these counts in a triangle called meru-prastara ("the mountain"). Halayudha (c. 10th century CE) describes it clearly:
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
Europe knows this as Pascal's triangle (Pascal, 1654).`,
        },
        {
          text: String.raw`Counting rhythms by duration. In some metres, L lasts 1 beat (matra) and G lasts 2. How many rhythms fill exactly $n$ beats? Either the last syllable is L (leaving $n-1$ beats) or G (leaving $n-2$):
$$M(n) = M(n-1) + M(n-2)$$
With $M(1) = 1$, $M(2) = 2$: 1, 2, 3, 5, 8, 13, … Virahanka (c. 6th to 8th century), Gopala and Hemachandra (c. 1150) described this sequence before Fibonacci (1202).`,
        },
        {
          text: String.raw`The Shulba Sutras ("rules of the cord") are part of Kalpa, one of the Vedangas. They give methods to build fire altars of exact shapes and areas using only a rope and pegs. Baudhayana's is the oldest (roughly c. 800 to 500 BCE; dates are approximate); others are by Apastamba, Katyayana and Manava.`,
        },
        {
          text: String.raw`Baudhayana states: "The diagonal of a rectangle produces by itself both the areas that its length and breadth produce separately." In symbols, for sides $a$, $b$ and diagonal $d$:
$$d^2 = a^2 + b^2$$
This is the theorem we call Pythagoras's. The Shulba Sutras state it as a construction rule (without a formal proof) and list triples such as (3, 4, 5), (5, 12, 13), (8, 15, 17) and (12, 35, 37).`,
        },
        {
          text: String.raw`To build a square of double area you need $\sqrt{2}$. The Shulba Sutras give:
$$\sqrt{2} \approx 1 + \frac{1}{3} + \frac{1}{3\cdot 4} - \frac{1}{3\cdot 4\cdot 34} = \frac{577}{408} \approx 1.4142157$$
The true value is 1.4142136…, so the rule is correct to five decimal places.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'classical-mathematicians',
      title: 'From Aryabhata to the Kerala school',
      steps: [
        {
          text: String.raw`Aryabhata (born 476 CE) wrote the Aryabhatiya in 499 CE, probably at Kusumapura near present Patna. It has 121 short verses in four parts: Gitika (tables), Ganita (mathematics), Kalakriya (time-reckoning) and Gola (the sphere).
India's first satellite (1975) was named Aryabhata after him.`,
        },
        {
          text: String.raw`Aryabhata's value of $\pi$: "Add 4 to 100, multiply by 8 and add 62,000. This is the approximate circumference of a circle of diameter 20,000."
$$(100 + 4)\times 8 + 62000 = 62832, \qquad \pi \approx \frac{62832}{20000} = 3.1416$$
He called the value asanna, "approximate", which suggests he knew it was not exact.`,
        },
        {
          text: String.raw`Aryabhata also:
- gave a table of sines (ardha-jya, "half-chord") at steps of $3^\circ 45'$
- gave the kuttaka ("pulveriser") method for whole-number solutions of $ax - by = c$.
Where "sine" comes from: Sanskrit jya / jiva → Arabic jiba → misread as jaib ("fold, pocket") → Latin sinus → "sine".`,
        },
        {
          text: String.raw`Bhaskara I (c. 600 to c. 680 CE) explained and extended Aryabhata's work:
- Aryabhatiyabhashya (629 CE), a commentary on the mathematical part of the Aryabhatiya. In it he writes numbers in the decimal place-value system with a small circle for zero, one of the earliest such uses in a dated text.
- Mahabhaskariya and Laghubhaskariya, books on astronomy.
His Mahabhaskariya gives a simple fraction that approximates the sine without any table. With the angle $x$ in degrees:
$$\sin x^\circ \approx \frac{4x(180 - x)}{40500 - x(180 - x)}$$
Check $x = 30$: $\frac{4\cdot 30\cdot 150}{40500 - 4500} = \frac{18000}{36000} = 0.5$, exactly right. Between $0^\circ$ and $180^\circ$ the answer is never off by more than about 0.002.`,
        },
        {
          text: String.raw`Brahmagupta (598 to c. 668 CE) wrote the Brahmasphutasiddhanta (628 CE) at Bhinmal in Rajasthan. Besides the rules for zero and negatives, he gave the area of a cyclic quadrilateral (all four corners on a circle) with sides $a, b, c, d$:
$$s = \frac{a+b+c+d}{2}, \qquad \text{Area} = \sqrt{(s-a)(s-b)(s-c)(s-d)}$$
Check with a square of side 5: $s = 10$, Area $= \sqrt{5\cdot 5\cdot 5\cdot 5} = 25$. Correct.`,
        },
        {
          text: String.raw`Brahmagupta studied equations like $Nx^2 + 1 = y^2$ (today called Pell's equation) and found a way (bhavana) to make new solutions from old ones.
The chakravala ("cyclic") method, which finds a solution for any such $N$, was given by Jayadeva (c. 11th century) and set out fully by Bhaskara II (1114 to c. 1185). A famous case is $61x^2 + 1 = y^2$, whose smallest solution is $x = 226153980$, $y = 1766319049$. Fermat posed the same problem as a challenge in 1657.`,
        },
        {
          text: String.raw`Bhaskara II wrote the Siddhanta Shiromani (1150) in four parts: Lilavati (arithmetic), Bijaganita (algebra), Grahaganita and Goladhyaya (astronomy). Lilavati teaches through verse puzzles. One: a lotus stands $\tfrac12$ hasta above a pond; the wind pushes it over until its tip touches the water 2 hastas away. How deep is the water?
Depth $d$, stem $d + \tfrac12$: $(d+\tfrac12)^2 = d^2 + 2^2 \Rightarrow d + \tfrac14 = 4 \Rightarrow d = 3.75$ hastas.
Earlier, Mahavira (9th century, Ganitasarasangraha) gave a clear general rule for the number of combinations.`,
        },
        {
          text: String.raw`The Kerala school (c. 14th to 16th century) found infinite series. Madhava of Sangamagrama (c. 1340 to 1425) gave series for sine, cosine and arctangent, and for $\pi$:
$$\frac{\pi}{4} = 1 - \frac13 + \frac15 - \frac17 + \cdots$$
In Europe this is credited to Gregory and Leibniz (1670s), more than 250 years later. Madhava also added correction terms so that a few terms give an accurate value; a value of $\pi$ correct to 11 decimal places is attributed to him.`,
        },
        {
          text: String.raw`The work continued through students:
- Nilakantha Somayaji: Tantrasangraha (1500)
- Jyeshthadeva: Yuktibhasha (c. 1530), written in Malayalam, which gives derivations (proofs) of these series.
These ideas are close to what later became calculus in Europe. Whether they reached Europe is still debated; there is no firm evidence either way.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'astronomy-calendar',
      title: 'Astronomy and the Indian calendar',
      steps: [
        {
          text: String.raw`Jyotisha had two sides:
- ganita: mathematical astronomy: positions of the sun, moon and planets, eclipses, calendars
- phalita / hora: astrology, predicting human events.
Modern science accepts only the first as science. The oldest astronomy text is the Vedanga Jyotisha (attributed to Lagadha; its date is debated, often placed in the first millennium BCE). It used a five-year cycle to keep rituals in step with the sun and moon.`,
        },
        {
          text: String.raw`The sky along the sun's path (the ecliptic) was divided in two ways:
- 27 nakshatras (lunar mansions), each $\frac{360^\circ}{27} = 13^\circ 20'$. The moon moves through about one nakshatra a day, since it goes round the sky in about 27.3 days.
- 12 rashis (signs), each $30^\circ$.`,
        },
        {
          text: String.raw`Aryabhata's astronomy:
- The earth rotates on its axis; the stars only seem to move, just as a person in a boat sees the bank moving backwards.
- The moon shines by reflected sunlight.
- A lunar eclipse is the earth's shadow falling on the moon; a solar eclipse is the moon blocking the sun.
Rahu and Ketu, demons in mythology, became names for the two points (nodes) where the moon's path crosses the sun's path, which is where eclipses happen.`,
        },
        {
          text: String.raw`Equinoxes and precession:
- At an equinox (about 21 March and 23 September) the sun crosses the celestial equator and day and night are nearly equal.
- The earth's axis slowly wobbles, so the equinox points drift westward against the stars by about 50 arc-seconds a year, one full circle in about 26,000 years. This is the precession of the equinoxes.
- Sayana (tropical) zodiac is measured from the moving equinox; nirayana (sidereal) zodiac is fixed to the stars. The gap between them, the ayanamsha, is now about 24°.`,
        },
        {
          text: String.raw`The Panchanga ("five limbs") is the traditional almanac. Its five elements for each day:
1. Tithi: lunar day, the time for the moon to gain $12^\circ$ on the sun. $360^\circ \div 12^\circ = 30$ tithis per lunar month: 15 in the bright half (shukla paksha) and 15 in the dark half (krishna paksha).
2. Vara: weekday.
3. Nakshatra: the moon's mansion.
4. Yoga: based on the sum of the sun's and moon's longitudes (27 yogas).
5. Karana: half a tithi.`,
        },
        {
          text: String.raw`The Indian calendar is lunisolar: months follow the moon, years follow the sun.
- One lunar month ≈ 29.53 days, so 12 months ≈ 354.4 days.
- A solar year ≈ 365.25 days, about 11 days longer.
To catch up, an extra month (adhika masa) is added about once every 32 to 33 months; 19 solar years ≈ 235 lunar months, so 7 extra months are needed in 19 years. This keeps festivals in their seasons.`,
        },
        {
          text: String.raw`Eras and calendars in use:
- Vikram Samvat begins in 57 BCE; the Shaka era begins in 78 CE.
- The Indian National Calendar, based on the Shaka era, was adopted on 22 March 1957 on the advice of the Calendar Reform Committee headed by the physicist Meghnad Saha.
- The Bengali calendar (Bangabda) is a solar calendar; its new year, Pohela Boishakh, falls on 14 or 15 April.`,
        },
        {
          text: String.raw`Observatories: between about 1724 and 1738 Sawai Jai Singh II built Jantar Mantar observatories at Jaipur, Delhi, Ujjain, Varanasi and Mathura. They use huge masonry instruments. The Samrat Yantra at Jaipur is a huge sundial about 27 m high; it is reported to give local time to about 2 seconds. The Jaipur Jantar Mantar is a UNESCO World Heritage Site (2010).`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'iks2-m1',
      prompt: String.raw`According to Brahmagupta's rules, for any number $a$, $a \times 0 =$`,
      choices: ['$a$', '$0$', 'infinity', '$1$'],
      answer: 1,
      solution: [String.raw`Brahmagupta (628 CE): a number multiplied by zero is zero.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks2-m2',
      prompt: String.raw`Aryabhata wrote the Aryabhatiya in about`,
      choices: ['499 BCE', '499 CE', '628 CE', '1150 CE'],
      answer: 1,
      solution: [String.raw`499 CE. (628 CE is Brahmagupta's Brahmasphutasiddhanta; 1150 CE is Bhaskara II's Siddhanta Shiromani.)`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks2-m3',
      prompt: String.raw`Which of these is NOT one of the five limbs of the Panchanga?`,
      choices: ['tithi', 'nakshatra', 'karana', 'rashi'],
      answer: 3,
      solution: [String.raw`The five limbs are tithi, vara, nakshatra, yoga and karana.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks2-m4',
      prompt: String.raw`The Shulba Sutras were written mainly to`,
      choices: ['predict eclipses', 'construct fire altars of exact shapes and sizes', 'describe medicines', 'fix the rules of grammar'],
      answer: 1,
      solution: [String.raw`They are rope-and-peg rules for building altars, part of Kalpa, and so contain early geometry.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks2-m5',
      prompt: String.raw`Using Pingala's method, how many different patterns of laghu and guru are possible with 4 syllables?`,
      choices: ['8', '12', '16', '24'],
      answer: 2,
      solution: [String.raw`Each syllable has 2 choices: $2^4 = 16$.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks2-m6',
      prompt: String.raw`Madhava's series for $\pi$ is`,
      choices: [
        '$\\frac{\\pi}{4} = 1 - \\frac13 + \\frac15 - \\frac17 + \\cdots$',
        '$\\pi = 1 + \\frac12 + \\frac13 + \\frac14 + \\cdots$',
        '$\\frac{\\pi}{2} = 1 + \\frac14 + \\frac19 + \\cdots$',
        '$\\pi = \\frac{22}{7}$ exactly',
      ],
      answer: 0,
      solution: [String.raw`$\frac{\pi}{4} = 1 - \frac13 + \frac15 - \cdots$, later called the Gregory-Leibniz series.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks2-m7',
      prompt: String.raw`A tithi is the time taken for`,
      choices: [
        'the earth to rotate once',
        'the moon to gain $12^\\circ$ on the sun',
        'the moon to pass one nakshatra',
        'the sun to move one rashi',
      ],
      answer: 1,
      solution: [String.raw`A tithi ends each time the moon's longitude gains another $12^\circ$ over the sun's: 30 tithis in a lunar month.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks2-m8',
      prompt: String.raw`The English word "sine" comes, through Arabic and Latin, from the Sanskrit word`,
      choices: ['shunya', 'jya (jiva)', 'kuttaka', 'gola'],
      answer: 1,
      solution: [String.raw`jya / jiva → Arabic jiba → read as jaib → Latin sinus → sine. Shunya gave "zero" (via Arabic sifr).`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks2-m9',
      prompt: String.raw`In Pingala's ordered list (prastara) of 3-syllable patterns, starting GGG, LGG, GLG, …, what is the position of LGL?`,
      choices: ['3rd', '5th', '6th', '7th'],
      answer: 2,
      solution: [
        String.raw`G = 0, L = 1, first syllable = units: LGL → $1\cdot 1 + 0\cdot 2 + 1\cdot 4 = 5$.`,
        String.raw`Position = 5 + 1 = 6th.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks2-m10',
      prompt: String.raw`The ayanamsha is`,
      choices: [
        'the time between two new moons',
        'the gap between sayana (tropical) and nirayana (sidereal) longitudes, caused by precession',
        'the extra month in a lunisolar year',
        'the angle of one nakshatra',
      ],
      answer: 1,
      solution: [String.raw`Precession moves the equinox about 50 arc-seconds a year against the stars; the accumulated gap is the ayanamsha, now about 24°.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks2-m11',
      prompt: String.raw`Which mathematician wrote a commentary on the Aryabhatiya in 629 CE and gave a simple fraction formula for the sine?`,
      choices: ['Bhaskara I', 'Bhaskara II', 'Brahmagupta', 'Madhava'],
      answer: 0,
      solution: [String.raw`Bhaskara I (c. 600–680 CE): Aryabhatiyabhashya (629 CE) and the sine approximation in the Mahabhaskariya. Bhaskara II lived in the 12th century.`],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'iks2-s1',
      prompt: String.raw`In which year CE did Brahmagupta write the Brahmasphutasiddhanta?`,
      answer: '628',
      solution: [String.raw`628 CE, at Bhinmal in Rajasthan.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks2-s2',
      prompt: String.raw`Who wrote the Lilavati? (name)`,
      answer: 'Bhaskara II',
      text: true,
      accept: ['bhaskara', 'bhaskaracharya', 'bhaskara 2', 'bhaskar', 'bhaskaracharya ii', 'bhaskara ii'],
      solution: [String.raw`Bhaskara II (Bhaskaracharya), as part of the Siddhanta Shiromani (1150).`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks2-s3',
      prompt: String.raw`How many nakshatras is the ecliptic divided into?`,
      answer: '27',
      solution: [String.raw`27 nakshatras of $13^\circ 20'$ each.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks2-s4',
      prompt: String.raw`Aryabhata gave the circumference of a circle of diameter 20,000 as 62,832. What value of $\pi$ does this give? (4 decimal places)`,
      answer: '62832/20000',
      tol: 0.0001,
      solution: [String.raw`$\pi \approx 62832 / 20000 = 3.1416$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks2-s5',
      prompt: String.raw`How many 4-syllable patterns contain exactly two laghus? (Use the meru-prastara.)`,
      answer: '6',
      solution: [String.raw`Row for 4 syllables: 1 4 6 4 1. Exactly two L's: $\binom42 = 6$.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks2-s6',
      prompt: String.raw`Evaluate the Shulba approximation $1 + \frac13 + \frac{1}{3\cdot 4} - \frac{1}{3\cdot 4\cdot 34}$ (fraction or 6 decimal places).`,
      answer: '577/408',
      tol: 0.00001,
      hint: String.raw`The common denominator is $3\cdot 4\cdot 34 = 408$.`,
      solution: [
        String.raw`$= \frac{408 + 136 + 34 - 1}{408} = \frac{577}{408}$.`,
        String.raw`$\approx 1.414216$, very close to $\sqrt2 = 1.414214$.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks2-s7',
      prompt: String.raw`How many degrees wide is one nakshatra? (2 decimal places)`,
      answer: '360/27',
      tol: 0.001,
      unit: 'degrees',
      solution: [String.raw`$360^\circ / 27 = 13.33^\circ = 13^\circ 20'$.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks2-s8',
      prompt: String.raw`Lilavati's lotus: the flower stands $\frac12$ hasta above the water; pushed by the wind, its tip touches the water 2 hastas away. Find the depth of the water.`,
      answer: '3.75',
      tol: 0.001,
      unit: 'hasta',
      hint: String.raw`The stem is the hypotenuse: $(d + \frac12)^2 = d^2 + 2^2$.`,
      solution: [
        String.raw`$d^2 + d + \frac14 = d^2 + 4$`,
        String.raw`$d = 4 - \frac14 = 3.75$ hastas.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks2-s9',
      prompt: String.raw`A cyclic quadrilateral has sides 3, 4, 5 and 6. Use Brahmagupta's formula to find its area (2 decimal places).`,
      answer: 'sqrt(360)',
      tol: 0.001,
      solution: [
        String.raw`$s = (3+4+5+6)/2 = 9$.`,
        String.raw`Area $= \sqrt{(9-3)(9-4)(9-5)(9-6)} = \sqrt{6\cdot5\cdot4\cdot3} = \sqrt{360} \approx 18.97$.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks2-s10',
      prompt: String.raw`With laghu = 1 beat and guru = 2 beats, how many different rhythms fill exactly 6 beats?`,
      answer: '13',
      hint: String.raw`$M(n) = M(n-1) + M(n-2)$, $M(1)=1$, $M(2)=2$.`,
      solution: [String.raw`1, 2, 3, 5, 8, 13: $M(6) = 13$.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks2-s11',
      prompt: String.raw`Use Bhaskara I's formula $\sin x^\circ \approx \frac{4x(180-x)}{40500 - x(180-x)}$ to estimate $\sin 60^\circ$ (4 decimal places).`,
      answer: '28800/33300',
      tol: 0.0002,
      hint: String.raw`First find $x(180 - x) = 60 \times 120$.`,
      solution: [
        String.raw`$x(180 - x) = 60 \times 120 = 7200$.`,
        String.raw`$\sin 60^\circ \approx \frac{4 \times 7200}{40500 - 7200} = \frac{28800}{33300} \approx 0.8649$.`,
        String.raw`The true value is $0.8660$, so the error is about 0.1%.`,
      ],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'medium',
      id: 'iks2-l1',
      prompt: String.raw`Zero, negatives and place value.`,
      parts: [
        { prompt: String.raw`Using Brahmagupta's rule "the product of two debts is a fortune", find $(-3)\times(-4)$.`, answer: '12' },
        { prompt: String.raw`Using his rules, find $(-3) \times 4$.`, answer: '-12' },
        {
          prompt: String.raw`Explain the decimal place-value system and why zero is essential to it.`,
          model: String.raw`In a place-value system only ten digits are used, and a digit's value depends on its position: in 307 the 3 means 3 hundreds and the 7 means 7 units. Zero is needed to mark an empty place; without it 307 and 37 would look the same. Treating zero as a number with its own rules (Brahmagupta, 628 CE) allowed simple written methods for addition, multiplication and division, and later algebra.`,
          points: ['ten digits, value by position', 'worked example of place value', 'zero as a placeholder for an empty place', 'zero as a number with rules (Brahmagupta)'],
        },
      ],
      solution: [
        String.raw`(a) debt × debt = fortune: 12. (b) debt × fortune = debt: −12.`,
        String.raw`(c) Place value + zero = the system the whole world uses today.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks2-l2',
      prompt: String.raw`Pingala's combinatorics.`,
      parts: [
        { prompt: String.raw`How many laghu-guru patterns are there with 5 syllables?`, answer: '32' },
        { prompt: String.raw`How many 5-syllable patterns have exactly two laghus?`, answer: '10' },
        {
          prompt: String.raw`Explain how Pingala's listing of syllable patterns is related to binary numbers.`,
          model: String.raw`Each syllable has two possible values, laghu or guru, just as each binary digit is 0 or 1. With n syllables there are $2^n$ patterns, as there are $2^n$ binary numbers with n digits. Pingala's prastara lists the patterns in a fixed order, and his rules convert a pattern into its position and back: taking G = 0, L = 1 with the first syllable as the units place, the position is one more than the binary value. This is binary counting, centuries before Leibniz.`,
          points: ['two values per syllable like 0 and 1', '$2^n$ patterns', 'pattern ↔ position rules', 'position = binary value + 1'],
        },
      ],
      solution: [
        String.raw`(a) $2^5 = 32$. (b) $\binom52 = 10$ (row 1 5 10 10 5 1 of the meru-prastara).`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks2-l3',
      prompt: String.raw`The Kerala school.`,
      parts: [
        { prompt: String.raw`Using the first four terms of Madhava's series, $\pi \approx 4\left(1 - \frac13 + \frac15 - \frac17\right)$. Evaluate (3 decimal places).`, answer: '4*(1 - 1/3 + 1/5 - 1/7)', tol: 0.0005 },
        {
          prompt: String.raw`Your answer is far from 3.1416. What did Madhava do about the slow convergence, and who carried his work forward?`,
          model: String.raw`The plain series converges very slowly. Madhava added correction terms at the point where the series is cut off, so that only a few terms give an accurate value; a value of $\pi$ correct to 11 decimal places is attributed to him. His work was continued by Nilakantha Somayaji in the Tantrasangraha (1500) and by Jyeshthadeva, whose Yuktibhasha (c. 1530, in Malayalam) gives derivations of the series.`,
          points: ['series converges slowly', 'correction terms after truncation', 'Nilakantha, Tantrasangraha', 'Jyeshthadeva, Yuktibhasha with proofs'],
        },
        {
          prompt: String.raw`Name two other infinite series found by Madhava and say when similar results appeared in Europe.`,
          model: String.raw`Madhava found power series for sine and cosine (and for the arctangent, of which the $\pi$ series is a special case). In Europe, Gregory and Leibniz gave the arctangent and $\pi$ series in the 1670s and Newton gave sine and cosine series around the same time, roughly 250 years after Madhava.`,
          points: ['sine and cosine (or arctangent) series', 'Europe: Gregory, Leibniz, Newton in the 17th century'],
        },
      ],
      solution: [
        String.raw`(a) $4 \times \frac{76}{105} = \frac{304}{105} \approx 2.895$.`,
        String.raw`(b), (c) Madhava c. 1340–1425; Gregory-Leibniz 1670s.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks2-l4',
      prompt: String.raw`The lunisolar calendar.`,
      parts: [
        { prompt: String.raw`A lunar month is 29.53 days. How long are 12 lunar months?`, answer: '12*29.53', tol: 0.001, unit: 'days' },
        { prompt: String.raw`By how many days is this shorter than a solar year of 365.25 days? (2 decimal places)`, answer: '365.25 - 12*29.53', tol: 0.005, unit: 'days' },
        {
          prompt: String.raw`Explain how the Indian calendar keeps lunar months in step with the seasons.`,
          model: String.raw`Twelve lunar months fall about 11 days short of the solar year, so festivals would drift through the seasons. The Indian calendar adds an extra month, the adhika masa, about once every 32 to 33 months. Since 19 solar years almost equal 235 lunar months, seven extra months are needed in 19 years. Months follow the moon while the year follows the sun, so it is called lunisolar.`,
          points: ['about 11-day shortfall', 'adhika masa about every 32–33 months', '7 extra months in 19 years', 'term "lunisolar"'],
        },
      ],
      solution: [
        String.raw`(a) $12 \times 29.53 = 354.36$ days.`,
        String.raw`(b) $365.25 - 354.36 = 10.89$ days, about 11 days.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Place value`, back: String.raw`Ten digits; a digit's value depends on its position. $307 = 3\times100 + 0\times10 + 7$.` },
    { front: String.raw`Early dated zeros`, back: String.raw`Bakhshali manuscript (dot; date debated, parts maybe c. 3rd–4th century CE). Gwalior inscription, 876 CE (circle in "270").` },
    { front: String.raw`Brahmagupta (628 CE)`, back: String.raw`Brahmasphutasiddhanta: rules for zero and negatives ("debts"), cyclic quadrilateral area $\sqrt{(s-a)(s-b)(s-c)(s-d)}$, $Nx^2+1=y^2$.` },
    { front: String.raw`Pingala`, back: String.raw`Chandahshastra: laghu/guru patterns, $2^n$ patterns, binary-like ordering, meru-prastara (Pascal's triangle).` },
    { front: String.raw`Matra-meru`, back: String.raw`Rhythms of n beats: 1, 2, 3, 5, 8, 13 … ($M(n)=M(n-1)+M(n-2)$). Virahanka, Gopala, Hemachandra before Fibonacci.` },
    { front: String.raw`Shulba Sutras`, back: String.raw`Altar geometry (Baudhayana c. 800–500 BCE): $d^2 = a^2 + b^2$ as a rule; $\sqrt2 \approx 577/408$.` },
    { front: String.raw`Aryabhata (499 CE)`, back: String.raw`Aryabhatiya: $\pi \approx 3.1416$ (asanna), sine table, kuttaka, earth rotates, eclipses by shadows.` },
    { front: String.raw`Bhaskara I (c. 600–680 CE)`, back: String.raw`Aryabhatiyabhashya (629 CE), with zero as a small circle; Mahabhaskariya. Sine formula $\sin x^\circ \approx \frac{4x(180-x)}{40500 - x(180-x)}$.` },
    { front: String.raw`Bhaskara II (1150)`, back: String.raw`Siddhanta Shiromani: Lilavati, Bijaganita, Grahaganita, Goladhyaya. Chakravala method for $Nx^2 + 1 = y^2$ (after Jayadeva).` },
    { front: String.raw`Kerala school`, back: String.raw`Madhava (c. 1340–1425): series for $\pi$, sin, cos, arctan. Nilakantha (Tantrasangraha), Jyeshthadeva (Yuktibhasha, proofs).` },
    { front: String.raw`Panchanga`, back: String.raw`Tithi ($12^\circ$ moon–sun), vara, nakshatra, yoga, karana (half tithi).` },
    { front: String.raw`Lunisolar calendar`, back: String.raw`12 lunar months ≈ 354 days, 11 short of the solar year; adhika masa added ~every 32–33 months (7 in 19 years).` },
    { front: String.raw`Precession and ayanamsha`, back: String.raw`Equinox drifts ~50″/year (~26,000-year cycle). Sayana (tropical) vs nirayana (sidereal); gap now ~24°.` },
    { front: String.raw`Eras`, back: String.raw`Vikram Samvat 57 BCE; Shaka era 78 CE; Indian National Calendar adopted 1957 (Meghnad Saha committee).` },
  ],
  examSet: [
    {
      id: 'iks2-e1',
      marks: 5,
      prompt: String.raw`Explain the importance of the decimal place-value system and zero. How did Indian numerals reach Europe?`,
      model: String.raw`In the decimal place-value system ten digits are enough for any number, because a digit's value depends on its position. Zero marks an empty place (307 vs 37) and, from Brahmagupta's Brahmasphutasiddhanta (628 CE), was treated as a number with rules: $a+0=a$, $a\times0=0$. Early evidence includes the Bakhshali manuscript (dot for zero, date debated) and the Gwalior inscription of 876 CE. This made written arithmetic and algebra simple.
Indian astronomical and mathematical works reached Baghdad in the 8th century; al-Khwarizmi (c. 825 CE) wrote on calculating with Indian numerals, and Fibonacci's Liber Abaci (1202) brought them to Europe. Hence the name Hindu-Arabic numerals.`,
      points: ['value depends on position, ten digits', 'zero as placeholder', 'zero as number: Brahmagupta 628 CE', 'early evidence (Bakhshali, Gwalior 876 CE)', 'route: Baghdad, al-Khwarizmi, Fibonacci 1202'],
    },
    {
      id: 'iks2-e2',
      marks: 5,
      prompt: String.raw`Describe the main contributions of Aryabhata to mathematics and astronomy.`,
      model: String.raw`Aryabhata (born 476 CE) wrote the Aryabhatiya in 499 CE.
Mathematics: he gave $\pi \approx 62832/20000 = 3.1416$ and called it approximate; a table of sines (half-chords) at intervals of $3^\circ45'$; and the kuttaka method for whole-number solutions of $ax - by = c$. The word "sine" descends from his "jya".
Astronomy: he stated that the earth rotates on its axis, explaining the daily motion of the stars; that the moon shines by reflected sunlight; and that eclipses are caused by the shadows of the earth and moon, not by demons.`,
      points: ['Aryabhatiya, 499 CE', 'value of $\\pi$ called approximate', 'sine table / kuttaka', 'earth rotates on its axis', 'scientific explanation of eclipses'],
    },
    {
      id: 'iks2-e3',
      marks: 5,
      prompt: String.raw`What is a Panchanga? Explain its five elements.`,
      model: String.raw`The Panchanga is the traditional Indian almanac; the name means "five limbs". For each day it gives:
1. Tithi: the lunar day, the time for the moon to gain $12^\circ$ in longitude over the sun; 30 tithis in a lunar month, 15 in each paksha.
2. Vara: the weekday.
3. Nakshatra: the lunar mansion (one of 27, each $13^\circ20'$) in which the moon lies.
4. Yoga: one of 27 divisions based on the sum of the sun's and moon's longitudes.
5. Karana: half of a tithi.
It is used to fix festivals, agricultural activities and ceremonies.`,
      points: ['meaning: five limbs, almanac', 'tithi with 12° definition', 'vara and nakshatra', 'yoga and karana', 'use of the Panchanga'],
    },
    {
      id: 'iks2-e4',
      marks: 15,
      prompt: String.raw`(a) What are the Shulba Sutras? State Baudhayana's rule on the diagonal and the Shulba approximation of $\sqrt2$. [5]
(b) Explain Pingala's work on syllable patterns, with the meru-prastara. [5]
(c) Describe the contributions of the Kerala school of mathematics. [5]`,
      model: String.raw`(a) The Shulba Sutras ("rules of the cord") belong to Kalpa, a Vedanga. They give rope-and-peg methods to build fire altars of exact shapes and areas. Baudhayana's (roughly c. 800–500 BCE) is the oldest. His rule: the diagonal of a rectangle produces by itself both the areas produced by its length and breadth, i.e. $d^2 = a^2 + b^2$, with triples such as (3,4,5) and (5,12,13). For doubling a square they give $\sqrt2 \approx 1 + \frac13 + \frac1{12} - \frac1{408} = \frac{577}{408} \approx 1.414216$, correct to five decimals.
(b) Pingala's Chandahshastra studies metres made of laghu (short) and guru (long) syllables. With n syllables there are $2^n$ patterns. He listed them in a fixed order (prastara) and gave rules to find a pattern's position, which amounts to binary counting (G = 0, L = 1). The number of patterns with k laghus is given by the meru-prastara, a triangle 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1, described by Halayudha (c. 10th century) and known in Europe as Pascal's triangle.
(c) The Kerala school (c. 14th–16th century) began with Madhava of Sangamagrama (c. 1340–1425), who found infinite series for sine, cosine and arctangent and $\frac{\pi}{4} = 1 - \frac13 + \frac15 - \cdots$, with correction terms giving $\pi$ to 11 decimals. Nilakantha Somayaji wrote the Tantrasangraha (1500) and Jyeshthadeva the Yuktibhasha (c. 1530, Malayalam) with derivations. These results came about 250 years before Gregory, Leibniz and Newton.`,
      points: [
        'Shulba Sutras: purpose and place in Kalpa',
        'diagonal rule and triples',
        '$\\sqrt2 \\approx 577/408$',
        'laghu/guru and $2^n$ patterns',
        'prastara and binary link',
        'meru-prastara = Pascal\'s triangle',
        'Madhava\'s series for $\\pi$, sin, cos',
        'Nilakantha and Jyeshthadeva; before European calculus',
      ],
    },
  ],
};

export default chapter;
