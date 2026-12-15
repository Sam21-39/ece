import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'reading',
  title: 'Reading',
  blurb: 'Skimming, scanning, technical passages, note-making, summarising and reading tables and figures.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'skimming-scanning',
      title: 'Skimming and scanning',
      steps: [
        {
          text: String.raw`Good readers change how they read depending on WHY they are reading.
- Skimming: reading fast to get the gist (the main idea).
- Scanning: hunting fast for one specific fact (a number, a name, a date).
- Intensive reading: reading slowly and carefully to understand everything, for example a lab procedure or an exam passage.
- Extensive reading: reading longer texts (books, articles) for general understanding or pleasure.`,
        },
        {
          text: String.raw`How to skim:
1. Read the title and any headings.
2. Read the first paragraph fully (it usually states the topic).
3. Read the first sentence of each middle paragraph (the topic sentence).
4. Read the last paragraph (it usually sums up).
5. Glance at figures, tables, bold words and captions.
Then ask yourself: what is this text about, in one sentence?`,
        },
        {
          text: String.raw`How to scan:
1. Be clear what you are looking for, for example "a capacity in kW".
2. Predict what it will look like: digits followed by "kW".
3. Run your eyes quickly down the page looking only for that shape. Do not read every word.
4. When you find it, read the sentence around it to confirm.
You scan every day: a train timetable, a result list, a phone contact list.`,
        },
        {
          text: String.raw`Try it on this passage.
"Rooftop solar on campus. Last year our college installed solar panels on the roofs of the library and the main academic block. The system has a capacity of 120 kW and supplies about one-third of the college's daytime demand. Electricity bills have already fallen noticeably. The next phase will add panels to the hostel roofs."
Skim → gist: "The college has installed rooftop solar, which is cutting its electricity bills, and plans to expand it."
Scan for the capacity → "120 kW".`,
        },
        {
          text: String.raw`The topic sentence of a paragraph states its main idea. It is most often the first sentence, sometimes the last. The other sentences support it with details, examples or reasons.
When skimming, topic sentences give you the skeleton of the whole text in a few seconds.`,
        },
        {
          text: String.raw`Signal words tell you where the writer is going:
- contrast: however, but, although, on the other hand
- result: therefore, thus, as a result, hence
- addition: moreover, in addition, also, furthermore
- example: for example, for instance, such as
- sequence: first, next, then, finally
- summary: in short, to sum up, in conclusion
After "however", expect the opposite of what came before. After "therefore", expect a conclusion.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'technical-passages',
      title: 'Reading technical passages',
      steps: [
        {
          text: String.raw`Technical passages (from textbooks, manuals, articles) have some common features:
- exact technical terms, often defined in the text
- numbers with units
- many passive sentences ("The signal is filtered …")
- cause and effect ("because", "as a result")
- process steps in order
- comparisons ("higher than", "unlike")
Read them slowly. Every number and every "not" matters.`,
        },
        {
          text: String.raw`A method for study reading: SQ3R.
- Survey: skim the title, headings, figures and summary.
- Question: turn each heading into a question ("What is total internal reflection?").
- Read: read the section actively to answer your question.
- Recite: say or write the answer in your own words without looking.
- Review: at the end, go over all the questions again.`,
        },
        {
          text: String.raw`Guessing a new word from context. Look for clues in the same or the next sentence:
- definition clue: "The signal is attenuated, that is, it becomes weaker over distance." → attenuated = made weaker
- example clue: "Insulators, such as rubber, glass and PVC, do not let current flow easily." → insulator = a material that blocks current
- contrast clue: "Unlike a volatile memory, ROM keeps its data when the power is off." → volatile = loses data without power
Words like "that is", "i.e.", "such as", "unlike" and "but" point to these clues.`,
        },
        {
          text: String.raw`Worked passage.
"An optical fibre is a thin strand of very pure glass. Its central part, the core, is surrounded by a layer called the cladding. The core has a slightly higher refractive index than the cladding. When light inside the core strikes the boundary at an angle greater than the critical angle, it is reflected back completely. This total internal reflection keeps the light trapped in the core over long distances."`,
        },
        {
          text: String.raw`Questions on that passage, one of each common type:
- Main idea: "How light is kept inside an optical fibre."
- Factual (stated): What surrounds the core? → the cladding.
- Vocabulary in context: "strand" means a thin thread or fibre.
- Inference (not stated, but follows): If the cladding had a higher refractive index than the core, total internal reflection would not happen, so light would leak out.
Answer factual questions only from the passage, not from what you already know.`,
        },
        {
          text: String.raw`Common traps in comprehension questions:
- A choice that is true in real life but not stated in the passage.
- A choice that copies words from the passage but changes the meaning (for example, swaps "higher" and "lower").
- Extreme words: "always", "never", "all", "only" are often wrong unless the passage says so.
- Answering from the first half of a sentence and missing a "however" in the second half.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'note-making',
      title: 'Note-making',
      steps: [
        {
          text: String.raw`Notes are a short, organised record of the main points of a text, for later revision. Good notes:
- have a title
- use numbered headings and sub-headings (1, 1.1, 1.2, 2 …)
- use key words and phrases, not full sentences
- use abbreviations and symbols to save time
- follow the logical order of the passage
- end with a key that explains the abbreviations used`,
        },
        {
          text: String.raw`The standard exam format:
Title: …
1. Main point
  1.1 sub-point
  1.2 sub-point
2. Main point
  2.1 sub-point
     (a) detail
     (b) detail
Key to abbreviations: … (usually 4 or 5 abbreviations)`,
        },
        {
          text: String.raw`Abbreviations and symbols:
- standard ones: e.g. (for example), i.e. (that is), etc., approx. (approximately), temp. (temperature), govt. (government), info. (information)
- your own: shorten a long word you repeat, keep it readable: effcy. (efficiency), elec. (electricity), mfr. (manufacturer)
- symbols: → (leads to), ↑ (increase), ↓ (decrease), & (and), = (equals), ∴ (therefore)
Do not shorten so much that you cannot read your own notes a month later.`,
        },
        {
          text: String.raw`Worked passage.
"LED lamps have largely replaced incandescent bulbs and CFLs in Indian homes. The main reason is efficiency: an LED lamp gives the same light as an incandescent bulb while using far less electricity. LEDs also last much longer, so they need to be replaced less often. Unlike CFLs, they contain no mercury, which makes them safer to dispose of. However, LEDs have some drawbacks. Cheap LED lamps may use poor-quality drivers that fail early, and their light may flicker. Good heat dissipation is also needed, because high temperature shortens the life of an LED. Buyers should therefore choose lamps from reliable makers and check the BIS mark."`,
        },
        {
          text: String.raw`Notes on that passage.
Title: LED Lamps: Advantages and Drawbacks
1. Advantages
  1.1 high effcy.: same light, much less elec.
  1.2 long life → fewer replacements
  1.3 no mercury (unlike CFLs) → safer disposal
2. Drawbacks
  2.1 cheap lamps: poor drivers → early failure, flicker
  2.2 need gd. heat dissipation; high temp. ↓ life
3. Advice to buyers
  3.1 choose reliable mfrs.
  3.2 check BIS mark
Key: effcy. = efficiency; elec. = electricity; gd. = good; temp. = temperature; mfrs. = manufacturers`,
        },
        {
          text: String.raw`How the notes were made:
- The "However" in the middle split the passage into two halves: advantages, then drawbacks. Those became headings 1 and 2.
- The last sentence ("Buyers should therefore …") became heading 3.
- Each supporting detail became one numbered sub-point with no articles or extra words.
- Cause and effect was shown with "→".`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'summarising',
      title: 'Summarising',
      steps: [
        {
          text: String.raw`A summary is a short version of a passage in your own words. It keeps only the main ideas and is written as connected sentences in a paragraph, not as points.
A summary (or précis) is usually about one-third of the original length, and in exams it often needs a title.
Notes vs summary: notes are points with abbreviations, for you; a summary is a paragraph in full sentences, for a reader.`,
        },
        {
          text: String.raw`Steps to write a summary:
1. Read the passage twice: once for the gist, once carefully.
2. Find the main idea of each paragraph (look for topic sentences).
3. Make rough notes of only those ideas.
4. Write a first draft from your notes, in your own words, without looking at the passage.
5. Count the words; cut or add to reach about one-third.
6. Add a short title.`,
        },
        {
          text: String.raw`What to leave out:
- examples and illustrations
- repetitions (the same point said twice)
- figures of speech and decorative adjectives
- direct speech (report it in a few words instead)
What to keep: the central idea, the key supporting points, and any conclusion.
Do not add your own opinions or new information.`,
        },
        {
          text: String.raw`Worked passage (117 words).
"Many students think that a mobile phone charger uses no electricity once the phone is fully charged, so they leave it plugged into the socket all day. In fact, a charger that is left switched on still draws a small amount of power even when no phone is connected to it. This is called standby or no-load power. For a single charger the amount is tiny, perhaps not worth worrying about. But there are crores of chargers in India, and together they waste a noticeable amount of electricity every year, enough to matter to the country. The solution is simple and costs nothing: switch off the socket, or unplug the charger, as soon as charging is complete."`,
        },
        {
          text: String.raw`Main idea of each part:
1. People wrongly think an idle charger uses no power.
2. It does draw a small standby power.
3. Small for one, but large across the whole country.
4. Solution: switch off or unplug after charging.
Summary (46 words, about one-third of 117):
Title: Idle Chargers Waste Power
"Chargers left plugged in and switched on keep drawing a small standby power even when no phone is connected. Across the very large number of chargers in India, this wastes a noticeable amount of electricity. Switching off or unplugging a charger after use avoids the waste."`,
        },
        {
          text: String.raw`Check what changed in that summary:
- The wrong belief in sentence 1 was merged into the point it leads to.
- "perhaps not worth worrying about" and "enough to matter to the country" were dropped as repetition.
- "costs nothing" was dropped as a detail.
- The words are new ("idle", "across the very large number"), not copied sentences.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'tables-figures',
      title: 'Reading tables and figures',
      steps: [
        {
          text: String.raw`Before reading any number in a table or figure, read:
1. the title (what the data is about),
2. the row and column headings,
3. the units (W or kW? per day or per month?),
4. any notes or source line under it.
Most mistakes in data questions come from skipping the units.`,
        },
        {
          text: String.raw`Example table: daily use in one household.
$$\begin{array}{l|r|r|r}
\text{Appliance} & \text{Power (W)} & \text{Hours per day} & \text{Energy (kWh/day)} \\ \hline
\text{Ceiling fan} & 75 & 10 & 0.75 \\
\text{4 LED bulbs (9 W each)} & 36 & 6 & 0.216 \\
\text{Television} & 100 & 4 & 0.4 \\
\text{Water pump} & 750 & 0.5 & 0.375
\end{array}$$
Energy (kWh) = power (W) × hours ÷ 1000. For the fan: 75 × 10 ÷ 1000 = 0.75 kWh.`,
        },
        {
          text: String.raw`Reading that table:
- The pump has the highest POWER (750 W), but the fan uses the most ENERGY (0.75 kWh), because it runs much longer.
- Total energy = 0.75 + 0.216 + 0.4 + 0.375 = 1.741 kWh per day.
- The fan's share = 0.75 ÷ 1.741 × 100 ≈ 43%.
Lesson: power and energy are different columns. Read the one the question asks about.`,
        },
        {
          text: String.raw`Which figure shows what:
- line graph: a trend over time (monthly electricity use)
- bar chart: comparing separate categories (energy used by each appliance)
- pie chart: parts of a whole, usually in percentages (share of each appliance in the total)
- flowchart: the steps of a process in order
- table: exact values when the reader needs the numbers themselves`,
        },
        {
          text: String.raw`Words for describing data:
- going up: rise, increase, climb, grow; a peak = the highest point
- going down: fall, decrease, decline, drop
- no change: remain steady, stay stable, level off
- up and down: fluctuate
- how much: sharply, steeply, steadily, gradually, slightly
- comparing: twice as much as, half of, the highest, the lowest, account for 43% of
Percentages vs percentage points: a rate going from 20% to 25% has risen by 5 percentage points, which is a 25% increase.`,
        },
        {
          text: String.raw`Writing a paragraph from data, in four moves:
1. Introduce: what the data shows, for whom, and when.
2. Overview: the main trend or the most striking feature.
3. Details: two or three key numbers that support it (not every number).
4. Conclude: a short closing remark that the data supports. Do not invent causes the data does not give.`,
        },
        {
          text: String.raw`Worked example. Monthly electricity use of a flat (kWh): January 120, February 115, March 140, April 210, May 260, June 245.
Paragraph: "The figures show the monthly electricity consumption of a flat from January to June. Consumption stayed fairly low in the first three months, between 115 and 140 kWh, and then rose sharply from April, peaking at 260 kWh in May. This was more than twice the January figure. In June it fell slightly to 245 kWh. Overall, use was much higher in the hotter months."
Check: 260 − 120 = 140 kWh more in May than January; 260 ÷ 120 ≈ 2.2, so "more than twice" is correct.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'reading-q01',
      prompt: String.raw`You have two minutes to find out what a five-page article is about. You should`,
      choices: ['scan it for numbers', 'skim it', 'read it intensively', 'read only the last line'],
      answer: 1,
      solution: [String.raw`Getting the general idea quickly is skimming: title, headings, first and last paragraphs, topic sentences.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'reading-q02',
      prompt: String.raw`Looking for the departure time of one train in a railway timetable is an example of`,
      choices: ['skimming', 'scanning', 'extensive reading', 'summarising'],
      answer: 1,
      solution: [String.raw`Searching quickly for one specific fact is scanning.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'reading-q03',
      prompt: String.raw`The topic sentence of a paragraph is most often`,
      choices: ['the first sentence', 'the second sentence', 'a sentence with a number in it', 'the longest sentence'],
      answer: 0,
      solution: [String.raw`The topic sentence states the main idea and is usually the first sentence (sometimes the last).`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q04',
      prompt: String.raw`"Copper is an excellent conductor. However, it is heavier and costlier than aluminium." The word "However" signals`,
      choices: ['an example', 'a result', 'a contrast', 'a sequence'],
      answer: 2,
      solution: [String.raw`"However" introduces something that contrasts with what came before: after a strength, a drawback.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'reading-q05',
      prompt: String.raw`In the SQ3R study method, the three R's stand for`,
      choices: ['Read, Recite, Review', 'Read, Revise, Repeat', 'Recall, Read, Rewrite', 'Read, Record, Report'],
      answer: 0,
      solution: [String.raw`SQ3R = Survey, Question, Read, Recite, Review.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q06',
      prompt: String.raw`Read: "A fuse is a thin wire that melts when the current through it exceeds a safe value. Once it melts, the circuit is broken and the appliance is protected. A fuse must then be replaced, whereas an MCB can simply be switched on again."
What is the main idea?`,
      choices: [
        'MCBs are cheaper than fuses.',
        'How a fuse protects a circuit, and how it differs from an MCB after operating.',
        'Wires always melt when current flows.',
        'Appliances should never be switched on.',
      ],
      answer: 1,
      solution: [
        String.raw`The passage explains how a fuse works and contrasts it with an MCB ("whereas …").`,
        String.raw`Cost is never mentioned, and choices 3 and 4 are extreme statements the passage does not make.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q07',
      prompt: String.raw`Same passage as before: "A fuse is a thin wire that melts when the current through it exceeds a safe value. Once it melts, the circuit is broken and the appliance is protected. A fuse must then be replaced, whereas an MCB can simply be switched on again."
Which statement can be INFERRED?`,
      choices: [
        'An MCB can be reused after it trips.',
        'A fuse is made of copper.',
        'MCBs are found only in factories.',
        'A fuse never melts.',
      ],
      answer: 0,
      solution: [
        String.raw`"an MCB can simply be switched on again" implies it is reusable after it operates.`,
        String.raw`The passage says nothing about what a fuse is made of or where MCBs are used.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q08',
      prompt: String.raw`"Unlike a volatile memory, ROM keeps its data when the power is switched off." Here "volatile" means`,
      choices: ['very fast', 'loses its data when power is removed', 'easy to carry', 'read-only'],
      answer: 1,
      solution: [String.raw`"Unlike" is a contrast clue: ROM keeps data without power, so a volatile memory is one that loses it.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'reading-q09',
      prompt: String.raw`Which of these is NOT a feature of good notes?`,
      choices: ['numbered headings and sub-headings', 'abbreviations with a key', 'long, complete sentences', 'a title'],
      answer: 2,
      solution: [String.raw`Notes use key words and short phrases. Complete sentences belong in a summary.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q10',
      prompt: String.raw`A summary of a 300-word passage should usually be about`,
      choices: ['30 words', '100 words', '200 words', '300 words'],
      answer: 1,
      solution: [String.raw`A summary is usually about one-third of the original: 300 ÷ 3 = 100 words.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q11',
      prompt: String.raw`To show what percentage of a hostel's total electricity goes to lighting, fans, geysers and computers, the best figure is a`,
      choices: ['line graph', 'pie chart', 'flowchart', 'scatter plot'],
      answer: 1,
      solution: [String.raw`Parts of a whole, in percentages, are best shown in a pie chart.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'reading-q12',
      prompt: String.raw`A college's pass rate went from 20% to 25%. Which statement is correct?`,
      choices: [
        'It rose by 5%.',
        'It rose by 5 percentage points, which is a 25% increase.',
        'It rose by 25 percentage points.',
        'It doubled.',
      ],
      answer: 1,
      solution: [
        String.raw`25 − 20 = 5 percentage points.`,
        String.raw`Relative increase = 5 ÷ 20 × 100 = 25%.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q13',
      prompt: String.raw`A table gives each appliance's power (W) and hours of use per day. To find which appliance uses the most energy per day, you should`,
      choices: [
        'pick the one with the highest power',
        'pick the one with the most hours',
        'multiply power by hours for each and compare',
        'add power and hours for each and compare',
      ],
      answer: 2,
      solution: [String.raw`Energy = power × time. A 750 W pump used for half an hour uses less energy (0.375 kWh) than a 75 W fan used for 10 hours (0.75 kWh).`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'reading-q14',
      prompt: String.raw`"Sales of electric scooters rose sharply in 2024 and then levelled off." This describes a trend that`,
      choices: [
        'went up slowly and kept going up',
        'went up quickly and then stayed about the same',
        'went down and then up',
        'went up and down many times',
      ],
      answer: 1,
      solution: [String.raw`"rose sharply" = went up quickly; "levelled off" = stopped changing much.`],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'reading-s01',
      prompt: String.raw`Which kind of reading do you use to find one particular fact, such as a phone number in a list? (one word)`,
      answer: 'scanning',
      text: true,
      accept: ['scan'],
      solution: [String.raw`Searching quickly for one specific item is scanning.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'reading-s02',
      prompt: String.raw`Which kind of reading do you use to get only the gist of a text quickly? (one word)`,
      answer: 'skimming',
      text: true,
      accept: ['skim'],
      solution: [String.raw`Reading fast for the main idea is skimming.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'reading-s03',
      prompt: String.raw`Scan this notice: "The Microprocessor Lab (Room 214) will be closed from 9 to 11 December for maintenance. Practical classes will resume on 12 December in Room 118."
In which room will classes resume? (number only)`,
      answer: '118',
      text: true,
      accept: ['room 118'],
      solution: [String.raw`Scan for "resume": "… will resume on 12 December in Room 118". Room 214 is the lab that is closed.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'reading-s04',
      prompt: String.raw`In notes, what does the abbreviation "approx." stand for? (one word)`,
      answer: 'approximately',
      text: true,
      accept: ['approximate'],
      solution: [String.raw`approx. = approximately.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'reading-s05',
      prompt: String.raw`In note-making, what does the symbol "↑" usually mean? (one word)`,
      answer: 'increase',
      text: true,
      accept: ['increases', 'increased', 'increasing', 'rise', 'rises', 'rising'],
      solution: [String.raw`↑ = increase, ↓ = decrease, → = leads to.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'reading-s06',
      prompt: String.raw`What is the first step of the SQ3R method? (one word)`,
      answer: 'survey',
      text: true,
      solution: [String.raw`SQ3R begins with Survey: skim the title, headings, figures and summary.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'reading-s07',
      prompt: String.raw`Which type of graph is best for showing how a quantity changes over time? (two words)`,
      answer: 'line graph',
      text: true,
      accept: ['line chart', 'line'],
      solution: [String.raw`A line graph joins the values month by month (or year by year), so the trend is easy to see.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'reading-s08',
      prompt: String.raw`"The signal is attenuated, that is, it becomes weaker as it travels along the cable." From the context, "attenuated" means ___ . (one word)`,
      answer: 'weakened',
      text: true,
      accept: ['weaker', 'reduced', 'diminished'],
      solution: [String.raw`The definition clue "that is, it becomes weaker" tells us attenuated = weakened.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'reading-s09',
      prompt: String.raw`A household uses a 75 W fan for 10 h, four 9 W LED bulbs for 6 h, a 100 W TV for 4 h and a 750 W pump for 0.5 h each day. Find the total energy used per day.`,
      answer: '1.741',
      unit: 'kWh',
      tol: 0.01,
      solution: [
        String.raw`Energy (kWh) = power (W) × hours ÷ 1000.`,
        String.raw`Fan: 75 × 10 ÷ 1000 = 0.75 kWh. Bulbs: 36 × 6 ÷ 1000 = 0.216 kWh. TV: 100 × 4 ÷ 1000 = 0.4 kWh. Pump: 750 × 0.5 ÷ 1000 = 0.375 kWh.`,
        String.raw`Total = 0.75 + 0.216 + 0.4 + 0.375 = 1.741 kWh.`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'reading-s10',
      prompt: String.raw`In the same household (total 1.741 kWh per day), what percentage of the daily energy does the 0.75 kWh fan use? (to the nearest whole number)`,
      answer: '43',
      unit: '%',
      tol: 0.02,
      solution: [String.raw`Share = 0.75 ÷ 1.741 × 100 = 43.08 ≈ 43%.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'reading-s11',
      prompt: String.raw`A summary should usually be about what fraction of the original passage? (one word)`,
      answer: 'one-third',
      text: true,
      accept: ['one third', 'a third', 'third', '1/3'],
      solution: [String.raw`A summary or précis is usually about one-third of the original length.`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'hard',
      id: 'reading-l01',
      prompt: String.raw`Read the passage and answer the questions.
"Optical fibres now carry most of the world's long-distance internet and telephone traffic. An optical fibre is a strand of very pure glass, about as thin as a human hair. Its core is surrounded by a layer called the cladding, which has a slightly lower refractive index than the core. Light sent into the core strikes the boundary at a large angle and is totally reflected back, again and again, so it travels along the fibre even when the fibre bends gently. This effect is called total internal reflection.
Compared with copper cables, fibres can carry far more data, lose much less signal over long distances, and are not affected by electrical interference from nearby motors or power lines. They are also lighter. For these reasons, India's BharatNet project uses optical fibre to bring broadband to village panchayats."`,
      parts: [
        { prompt: String.raw`What is the layer around the core called? (one word)`, answer: 'cladding', text: true, accept: ['the cladding'] },
        { prompt: String.raw`Name the effect that keeps light inside the fibre. (three words)`, answer: 'total internal reflection', text: true, accept: ['TIR'] },
        {
          prompt: String.raw`According to the passage, why are optical fibres preferred to copper cables? Give the reasons in your own words.`,
          model: String.raw`Fibres can carry much more data than copper, they lose far less signal over long distances, they are not disturbed by electrical interference from nearby machines or power lines, and they weigh less.`,
          points: ['more data / higher capacity', 'less signal loss over long distances', 'immune to electrical interference', 'lighter'],
        },
        {
          prompt: String.raw`Suggest a suitable title and say in one sentence what the second paragraph is about.`,
          model: String.raw`Title: "Optical Fibres: Light That Carries Our Data" (any short title naming optical fibres and how/why they are used). The second paragraph explains the advantages of optical fibres over copper cables and gives an Indian example of their use.`,
          points: ['short title that names optical fibres', 'second paragraph = advantages over copper (plus BharatNet example)'],
        },
      ],
      solution: [
        String.raw`(a) "Its core is surrounded by a layer called the cladding."`,
        String.raw`(b) "This effect is called total internal reflection."`,
        String.raw`(c) and (d): the four advantages are listed in the topic sentence of paragraph 2; a title should cover the whole passage, not one detail.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'reading-l02',
      prompt: String.raw`Read the passage and make notes.
"Electronic waste, or e-waste, means discarded electrical and electronic goods such as phones, laptops, televisions and chargers. India is among the largest producers of e-waste in the world, and the amount grows every year as devices are replaced more often.
E-waste is both dangerous and valuable. It contains toxic substances such as lead, mercury and cadmium, which can poison soil and water if the waste is dumped or burnt. At the same time, it contains useful metals such as copper, silver and gold that can be recovered.
Much of India's e-waste is handled by the informal sector, where workers often burn cables or use acid baths without protection, harming their health and the environment. To improve this, India's E-Waste (Management) Rules make producers responsible for collecting and recycling their products at the end of their life. This idea is known as extended producer responsibility. Consumers can help by giving old devices only to authorised collectors."`,
      parts: [
        {
          prompt: String.raw`What name is given to the idea that producers must collect and recycle their own products? (three words)`,
          answer: 'extended producer responsibility',
          text: true,
          accept: ['EPR'],
        },
        { prompt: String.raw`Which metal named in the passage is both very valuable and recovered from e-waste, and begins with "g"? (one word)`, answer: 'gold', text: true },
        {
          prompt: String.raw`Make notes on the passage with a title, numbered headings and sub-headings, and a key to at least four abbreviations.`,
          model: String.raw`Title: E-waste in India
1. Meaning
  1.1 discarded elec. & electronic goods (phones, laptops, TVs, chargers)
  1.2 India among largest producers; amt. ↑ every yr.
2. Nature of e-waste
  2.1 dangerous: toxic lead, mercury, cadmium → poison soil & water
  2.2 valuable: copper, silver, gold can be recovered
3. Problems in handling
  3.1 mostly informal sector
  3.2 burning cables, acid baths, no protection → harm to health & env.
4. Solutions
  4.1 E-Waste (Mgmt.) Rules: EPR, producers collect & recycle
  4.2 consumers: give devices only to authorised collectors
Key: elec. = electrical; amt. = amount; yr. = year; env. = environment; Mgmt. = Management; EPR = extended producer responsibility`,
          points: [
            'suitable title',
            'meaning and growth of e-waste',
            'dangerous (toxic metals) and valuable (recoverable metals)',
            'informal-sector problems',
            'solutions: rules/EPR and consumer action',
            'numbered format, abbreviations and a key',
          ],
        },
      ],
      solution: [
        String.raw`(a) "This idea is known as extended producer responsibility."`,
        String.raw`(b) The valuable metals listed are copper, silver and gold.`,
        String.raw`(c) Each paragraph's topic gives a heading: meaning, dangerous-and-valuable, informal handling, solutions.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'reading-l03',
      prompt: String.raw`Read the passage (about 150 words) and summarise it.
"Every monsoon, rainwater pours off the roofs of our college buildings and flows straight into the drains. Yet in summer the college buys water from tankers because the borewell level falls. Last year the students' engineering club proposed a simple fix: rooftop rainwater harvesting.
The idea is to collect rain from the roofs through pipes, pass it through a filter of sand, gravel and charcoal to remove dirt, and then send it either into a storage tank or into a recharge pit that lets it soak into the ground. The stored water can be used for gardening and toilets, while the recharge pit helps raise the groundwater level near the borewell.
The club estimated that the system would pay for itself within a few years through lower tanker bills. The college has approved a pilot on the library roof, and if it works well, it will be extended to every building on campus."`,
      parts: [
        {
          prompt: String.raw`Write the main idea of each of the three paragraphs in one line each.`,
          model: String.raw`1. The college wastes monsoon rain but buys water in summer; students proposed rooftop rainwater harvesting.
2. How it works: collect, filter, then store for use or recharge the groundwater.
3. It should save money; a pilot is approved and may be extended to all buildings.`,
          points: ['problem and proposal', 'how the system works', 'benefit and the pilot plan'],
        },
        {
          prompt: String.raw`Write a summary of about 50 words with a title.`,
          model: String.raw`Title: Harvesting Rain on Campus
Although rain from the college roofs is lost to drains, the college buys tanker water in summer. A student club proposed collecting roof water, filtering it, and either storing it for non-drinking use or recharging groundwater. Expected to save money, the system will be piloted on the library and later extended.`,
          points: [
            'title',
            'states the problem (wasted rain, tanker water in summer)',
            'states the solution and how it works in brief',
            'states the benefit and the pilot/extension plan',
            'own words, about one-third length, no examples or extra detail',
          ],
        },
      ],
      solution: [
        String.raw`(a) Use the topic of each paragraph: problem → method → outcome.`,
        String.raw`(b) Drop details such as "sand, gravel and charcoal" and "gardening and toilets"; keep problem, solution, benefit and plan.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'reading-l04',
      prompt: String.raw`The monthly electricity use of a flat in Kolkata was recorded as follows.
$$\begin{array}{l|r}
\text{Month} & \text{Energy used (kWh)} \\ \hline
\text{January} & 120 \\
\text{February} & 115 \\
\text{March} & 140 \\
\text{April} & 210 \\
\text{May} & 260 \\
\text{June} & 245
\end{array}$$`,
      parts: [
        { prompt: String.raw`In which month was use the highest? (one word)`, answer: 'May', text: true },
        { prompt: String.raw`How much more energy was used in May than in January?`, answer: '140', unit: 'kWh', tol: 0.01 },
        { prompt: String.raw`By what percentage did use rise from March to April?`, answer: '50', unit: '%', tol: 0.01 },
        {
          prompt: String.raw`Write a paragraph (80 to 100 words) describing the data.`,
          model: String.raw`The table shows the monthly electricity use of a flat in Kolkata from January to June. Use stayed fairly low in the first three months, between 115 and 140 kWh, with a small dip in February. It then rose sharply, increasing by 50% from March to April and reaching a peak of 260 kWh in May, more than twice the January figure. In June it fell slightly to 245 kWh. Overall, consumption was much higher in the hotter months of April to June than in the cooler months at the start of the year.`,
          points: [
            'opening sentence: what, where, when',
            'overall trend (low, then sharp rise, peak in May)',
            'two or three key figures quoted correctly',
            'trend words (rose sharply, peak, fell slightly)',
            'closing remark without invented causes',
          ],
        },
      ],
      solution: [
        String.raw`(a) The largest value, 260 kWh, is in May.`,
        String.raw`(b) 260 − 120 = 140 kWh.`,
        String.raw`(c) Rise = 210 − 140 = 70 kWh; percentage = 70 ÷ 140 × 100 = 50%.`,
        String.raw`(d) See the model; quote only the figures that support the main trend.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'reading-l05',
      prompt: String.raw`Skim and scan this notice.
"NOTICE: Inter-College Robotics Contest. The Department of ECE will host a line-follower robot contest on 24 January in the Seminar Hall. Teams of up to four students may take part. Registration is free but closes on 15 January; register at the department office (Room 205). Each robot must run on batteries of not more than 12 V and must fit in a 25 cm × 25 cm square. The first three teams will receive certificates and cash prizes."`,
      parts: [
        { prompt: String.raw`Scan: what is the last date for registration? (day and month)`, answer: '15 January', text: true, accept: ['january 15', '15 jan', '15th january', 'jan 15', '15th jan', 'january 15th'] },
        { prompt: String.raw`Scan: what is the maximum battery voltage allowed?`, answer: '12', unit: 'V', tol: 0.01 },
        { prompt: String.raw`Scan: what is the largest number of students in one team?`, answer: '4', tol: 0.01 },
        {
          prompt: String.raw`Skim: state the gist of the notice in one sentence.`,
          model: String.raw`The ECE department is holding a free line-follower robot contest on 24 January, for teams of up to four, with registration closing on 15 January.`,
          points: ['what (robot contest) and who hosts it', 'when (24 January)', 'key condition (registration by 15 January)'],
        },
      ],
      solution: [
        String.raw`(a) Scan for "closes": registration closes on 15 January (the contest itself is on 24 January).`,
        String.raw`(b) Scan for "V": "not more than 12 V".`,
        String.raw`(c) Scan for "Teams": "up to four students".`,
        String.raw`(d) The gist keeps the event, date and main condition; leaves out room numbers and size rules.`,
      ],
    },
    // ───── Added: harder practice ─────
    {
      type: 'mcq', level: 'hard',
      id: 'reading-q15',
      prompt: String.raw`Read: "Lithium-ion batteries store more energy per kilogram than lead-acid batteries, which is why they are used in phones and electric vehicles. However, they are more expensive and can catch fire if they are overcharged or physically damaged. For this reason, every lithium-ion pack is fitted with a battery management system that stops charging at a safe limit."
Which statement is SUPPORTED by the passage?`,
      choices: [
        'Lithium-ion batteries never catch fire.',
        'Lead-acid batteries store more energy per kilogram than lithium-ion batteries.',
        'A battery management system helps to prevent overcharging.',
        'Electric vehicles use only lead-acid batteries.',
      ],
      answer: 2,
      solution: [
        String.raw`Choice 1 uses an extreme word ("never"); the passage says they CAN catch fire.`,
        String.raw`Choice 2 swaps the comparison; the passage says lithium-ion stores MORE.`,
        String.raw`Choice 4 contradicts the first sentence (lithium-ion is used in electric vehicles) and uses "only".`,
        String.raw`Choice 3 matches the last sentence: the system "stops charging at a safe limit", i.e. prevents overcharging.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'reading-q16',
      prompt: String.raw`Same passage: "Lithium-ion batteries store more energy per kilogram than lead-acid batteries, which is why they are used in phones and electric vehicles. However, they are more expensive and can catch fire if they are overcharged or physically damaged. For this reason, every lithium-ion pack is fitted with a battery management system that stops charging at a safe limit."
Which statement can be INFERRED (it is not stated, but follows)?`,
      choices: [
        'A lithium-ion pack without a battery management system would be riskier to charge.',
        'Lithium-ion batteries are cheaper than lead-acid batteries.',
        'Lead-acid batteries are used in most phones.',
        'All battery fires are caused by physical damage.',
      ],
      answer: 0,
      solution: [
        String.raw`The system is fitted "for this reason", i.e. because overcharging can cause a fire. Without it, overcharging would be more likely, so charging would be riskier. That follows from the passage without being stated.`,
        String.raw`Choice 2 contradicts "more expensive"; choice 3 contradicts the first sentence; choice 4 is extreme ("All") and ignores overcharging.`,
      ],
    },
    {
      type: 'short', level: 'hard',
      id: 'reading-s12',
      prompt: String.raw`A hostel notice reads: "All 200 tube lights of 40 W each have been replaced with 18 W LED tubes. The lights are on for 8 hours a day." Using these figures, how much energy is saved per day?`,
      answer: '35.2',
      unit: 'kWh',
      tol: 0.01,
      hint: 'Saving per tube × number of tubes × hours, then convert Wh to kWh.',
      solution: [
        String.raw`Saving per tube = 40 − 18 = 22 W.`,
        String.raw`Saving for all tubes = 22 × 200 = 4400 W.`,
        String.raw`Energy saved per day = 4400 W × 8 h = 35 200 Wh.`,
        String.raw`35 200 ÷ 1000 = 35.2 kWh per day.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'reading-l06',
      prompt: String.raw`Read the passage and answer the questions.
"A smart meter is an electricity meter that records consumption every few minutes and sends the readings automatically to the supply company over a mobile or radio network. Unlike the old electromechanical meter, it does not need a meter reader to visit the house every month.
Smart meters benefit both sides. Consumers can see their daily use on a phone app and shift heavy loads, such as washing machines, to cheaper off-peak hours. Supply companies get accurate bills without estimation, detect theft and faults quickly, and can disconnect or reconnect supply remotely.
However, the change is not free of problems. The meters cost more, they depend on a reliable network, and some consumers worry about the privacy of their data. Many states in India are now replacing old meters with prepaid smart meters in phases."`,
      parts: [
        { prompt: String.raw`Find a word in paragraph 1 that means "by itself, without a person doing it". (one word)`, answer: 'automatically', text: true },
        { prompt: String.raw`Which word in the last sentence tells us the kind of smart meters being installed? (one word)`, answer: 'prepaid', text: true, accept: ['pre-paid'] },
        {
          prompt: String.raw`Give two benefits for consumers and two for supply companies, in your own words.`,
          model: String.raw`Consumers: they can track their daily use on a phone, and they can save money by running heavy appliances in cheaper off-peak hours.
Supply companies: they can bill accurately without guessing, and they can find theft and faults quickly (and switch supply off or on from a distance).`,
          points: ['consumer benefit 1 (see use on app)', 'consumer benefit 2 (shift loads to off-peak)', 'company benefit 1 (accurate bills)', 'company benefit 2 (theft/fault detection or remote control)'],
        },
        {
          prompt: String.raw`Inference: why might smart meters cause trouble in a remote village with poor mobile coverage? Base your answer on the passage.`,
          model: String.raw`The passage says smart meters send readings over a mobile or radio network and depend on a reliable network. With poor coverage, readings may not reach the company, so billing, remote reconnection and (for prepaid meters) recharges could fail or be delayed.`,
          points: ['links to "depend on a reliable network"', 'gives a sensible consequence (missed readings, billing or recharge problems)'],
        },
        {
          prompt: String.raw`Write a summary of the passage in about 50 words with a title.`,
          model: String.raw`Title: Smart Meters: Gains and Concerns
Smart meters record electricity use frequently and send it to the supplier automatically. They help consumers track and reduce bills, and help companies bill accurately, catch theft and control supply remotely. However, they are costlier, need a reliable network and raise privacy concerns. Indian states are installing prepaid smart meters gradually.`,
          points: [
            'title',
            'what a smart meter does',
            'benefits to both sides, briefly',
            'problems (cost, network, privacy)',
            'own words, about 50 words, no examples like washing machines',
          ],
        },
      ],
      solution: [
        String.raw`(a) "sends the readings automatically" = without a person doing it.`,
        String.raw`(b) "replacing old meters with prepaid smart meters".`,
        String.raw`(c) Paragraph 2 lists the benefits; split them by who gains.`,
        String.raw`(d) An inference must rest on a line of the passage; here, the dependence on a reliable network.`,
        String.raw`(e) Follow the paragraph plan: what it is → benefits → problems and the Indian rollout.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Skimming`, back: String.raw`Reading fast for the gist: title, headings, first and last paragraphs, topic sentences, figures.` },
    { front: String.raw`Scanning`, back: String.raw`Hunting fast for one fact (a date, number, name). Predict its shape, run your eyes down, confirm the sentence around it.` },
    { front: String.raw`Intensive vs extensive reading`, back: String.raw`Intensive: slow and careful, every detail (lab procedure, exam passage). Extensive: long texts for general understanding.` },
    { front: String.raw`Topic sentence`, back: String.raw`States the main idea of a paragraph; usually the first sentence, sometimes the last.` },
    { front: String.raw`Signal words`, back: String.raw`contrast: however, although; result: therefore, hence; addition: moreover; example: such as; summary: in short.` },
    { front: String.raw`SQ3R`, back: String.raw`Survey, Question, Read, Recite, Review.` },
    { front: String.raw`Context clues`, back: String.raw`definition ("that is", "i.e."), example ("such as"), contrast ("unlike", "but") help you guess a new word.` },
    { front: String.raw`Comprehension traps`, back: String.raw`true-in-life but not in the passage; copied words with changed meaning; extreme words (always, never, only); missing a "however".` },
    { front: String.raw`Format of notes`, back: String.raw`Title; numbered headings 1, 2 with sub-points 1.1, 1.2; key words not sentences; abbreviations; a key (4–5 abbreviations).` },
    { front: String.raw`Notes vs summary`, back: String.raw`Notes: points and abbreviations, for yourself. Summary: a paragraph in full sentences, own words, for a reader.` },
    { front: String.raw`Summary length and content`, back: String.raw`About one-third of the original, with a title. Keep main ideas; drop examples, repetition, figures of speech, direct speech; add no opinions.` },
    { front: String.raw`Which figure?`, back: String.raw`line graph: trend over time; bar chart: compare categories; pie chart: parts of a whole; flowchart: process steps; table: exact values.` },
    { front: String.raw`Percentage points`, back: String.raw`20% → 25% is a rise of 5 percentage points, which is a 25% increase (5 ÷ 20 × 100).` },
    { front: String.raw`Paragraph from data: four moves`, back: String.raw`Introduce (what, where, when) → overview (main trend) → 2–3 key figures → short conclusion without invented causes.` },
  ],
  examSet: [
    {
      id: 'reading-ex1',
      marks: 5,
      prompt: String.raw`Distinguish between skimming and scanning. When would an engineering student use each? Give one example of each.`,
      model: String.raw`Skimming is reading quickly to get the general idea (gist) of a text. The reader looks at the title, headings, the first and last paragraphs, topic sentences and figures, and ignores details. Scanning is searching quickly for one particular piece of information, such as a number, a name or a date, without reading the rest.
An engineering student skims a research article or a textbook chapter before a lecture to see what it covers, or skims several datasheets to decide which one is relevant. The student scans a datasheet to find one value, such as the maximum collector current of a transistor, or scans the exam routine to find the date of the Mathematics paper.`,
      points: [
        'skimming defined: fast reading for the gist',
        'how to skim (title, headings, topic sentences)',
        'scanning defined: fast search for one specific fact',
        'one correct example of skimming',
        'one correct example of scanning',
      ],
    },
    {
      id: 'reading-ex2',
      marks: 5,
      prompt: String.raw`Make notes of the following passage with a title and a key to abbreviations.
"Wind energy is produced by turbines that turn the kinetic energy of moving air into electricity. India has one of the largest installed wind capacities in the world, mainly in Tamil Nadu, Gujarat, Karnataka and Maharashtra. Wind power is clean, since it produces no smoke or greenhouse gases while running, and its fuel is free. However, it is variable: turbines generate little when the wind is weak, so grid operators need storage or backup sources. Wind farms also need large open areas and may disturb birds. Offshore wind farms, built in the sea where winds are stronger and steadier, are seen as the next step for India."`,
      model: String.raw`Title: Wind Energy in India
1. Basics
  1.1 turbines: kinetic energy of air → elec.
  1.2 India: among largest installed capacity; TN, Guj., Karnataka, Maha.
2. Advantages
  2.1 clean: no smoke / GHG while running
  2.2 fuel free
3. Disadvantages
  3.1 variable output → storage / backup needed
  3.2 needs large open area; may disturb birds
4. Future
  4.1 offshore farms: stronger, steadier winds
Key: elec. = electricity; TN = Tamil Nadu; Guj. = Gujarat; Maha. = Maharashtra; GHG = greenhouse gases`,
      points: [
        'suitable title',
        'basics and Indian context',
        'advantages',
        'disadvantages (with "however" split)',
        'future: offshore wind',
        'numbered format, phrases not sentences, key to 4–5 abbreviations',
      ],
    },
    {
      id: 'reading-ex3',
      marks: 5,
      prompt: String.raw`The table shows the number of students from one college placed in core electronics jobs.
$$\begin{array}{l|r}
\text{Year} & \text{Students placed} \\ \hline
2021 & 40 \\
2022 & 55 \\
2023 & 52 \\
2024 & 80 \\
2025 & 96
\end{array}$$
Write a paragraph of about 80 words describing the data.`,
      model: String.raw`The table shows the number of students of a college placed in core electronics jobs from 2021 to 2025. Overall, placements rose strongly over the five years. They went up from 40 in 2021 to 55 in 2022, and then dipped slightly to 52 in 2023. After that they climbed sharply, to 80 in 2024 and a peak of 96 in 2025, which is 2.4 times the 2021 figure. In short, apart from a small fall in 2023, core placements grew strongly over the period.`,
      points: [
        'introduction: what the data shows and the period',
        'overall trend stated (strong rise)',
        'the dip in 2023 noted',
        'key figures quoted correctly (40, 96; 2.4 times or +56)',
        'trend vocabulary and a conclusion with no invented causes',
      ],
    },
    {
      id: 'reading-ex4',
      marks: 15,
      prompt: String.raw`Read the passage and answer the questions.
"Most of us carry a powerful computer in our pocket, yet few of us think about the energy it uses outside the phone. Every photo uploaded, every video streamed and every message sent passes through data centres: huge buildings filled with servers that run day and night. These servers produce so much heat that a large part of a data centre's electricity is spent only on cooling.
Engineers are attacking the problem in several ways. Some data centres are built in cold places, where outside air can cool the machines for free. Others use liquid cooling, in which water or a special fluid carries heat away far better than air. Chip designers, meanwhile, are making processors that do more work for each watt they consume.
Users can help too. Deleting unwanted files from the cloud, streaming videos at a lower resolution on small screens and switching off auto-play are small steps. Multiplied by millions of users, they add up."
(a) Answer the following. [6]
(i) Why does a data centre use so much electricity apart from running the servers?
(ii) Name two ways engineers are reducing the cooling load.
(iii) What can ordinary users do? Give two examples.
(b) Find words in the passage that mean: (i) enormous (ii) taken away by a flow (iii) take in and use up. [3]
(c) Write a summary of the passage in about 70 words and give it a suitable title. [6]`,
      model: String.raw`(a) (i) The servers produce a great deal of heat, so a large part of the electricity is used for cooling them.
(ii) Building data centres in cold places so that outside air cools the servers free of cost, and using liquid cooling, which removes heat better than air. (Designing chips that do more work per watt is a third.)
(iii) Delete unwanted files from the cloud, stream at lower resolution on small screens, and switch off auto-play (any two).
(b) (i) huge (ii) carries (heat away) (iii) consume
(c) Title: The Hidden Energy Cost of Our Phones
Every online action we take depends on data centres whose servers run constantly and produce so much heat that much of their electricity goes into cooling. Engineers are reducing this by placing centres in cold regions, using liquid cooling and designing more efficient chips. Users can also help by deleting unneeded cloud files and streaming at lower quality, small steps that matter when millions follow them.`,
      points: [
        '(a)(i) heat from servers → electricity for cooling',
        '(a)(ii) two correct methods (cold locations, liquid cooling, efficient chips)',
        '(a)(iii) two correct user actions',
        '(b) huge, carries, consume',
        '(c) suitable title',
        '(c) main ideas of all three paragraphs in own words',
        '(c) about 70 words, no examples copied in full',
      ],
    },
    {
      id: 'reading-ex5',
      marks: 15,
      prompt: String.raw`Read the passage.
"Printed circuit boards, or PCBs, are the backbone of almost every electronic device. A PCB is a flat board of insulating material, usually fibreglass, with thin copper tracks that connect the components. Before PCBs, circuits were wired by hand, point to point, which was slow and full of errors.
Making a PCB involves several stages. The circuit is first drawn using design software. The layout is then transferred to a copper-coated board, and the unwanted copper is removed by etching, leaving only the tracks. Holes are drilled for the component leads, and a green solder mask is applied to protect the tracks. Finally, the components are placed and soldered, often by machines.
PCBs make devices smaller, cheaper and more reliable, because every board of a design is identical. Their main weakness is that a design error, once manufactured, is repeated on every board, so careful checking before production is essential."
(a) Make notes on the passage using a title, headings, sub-headings and a key to abbreviations. [8]
(b) Write a summary of the passage in about 60 words. [4]
(c) Explain the SQ3R method of study reading, showing how you would apply its first two steps to this passage. [3]`,
      model: String.raw`(a) Title: Printed Circuit Boards (PCBs)
1. Meaning
  1.1 flat insulating board (usu. fibreglass) + thin Cu tracks connecting components
  1.2 earlier: hand wiring, point to point → slow, errors
2. Stages of mfg.
  2.1 design drawn on s/w
  2.2 layout transferred to Cu-coated board
  2.3 etching removes unwanted Cu → tracks left
  2.4 holes drilled; green solder mask applied
  2.5 components placed & soldered (often by m/c)
3. Merits
  3.1 smaller, cheaper, more reliable (identical boards)
4. Limitation
  4.1 design error repeated on every board → check before prodn.
Key: usu. = usually; Cu = copper; mfg. = manufacturing; s/w = software; m/c = machine; prodn. = production
(b) A PCB is an insulating board whose copper tracks connect electronic components, replacing slow and error-prone hand wiring. It is made by designing the circuit on software, etching a copper-coated board, drilling holes, applying a solder mask and soldering components. PCBs make devices smaller, cheaper and more reliable, but any design error is copied onto every board, so designs must be checked carefully.
(c) SQ3R stands for Survey, Question, Read, Recite and Review. Survey: glance at the passage and its topic sentences to see that it covers what a PCB is, how it is made, and its merits and weakness. Question: turn these into questions such as "What is a PCB?", "What are the stages of making a PCB?" and "Why are PCBs reliable?" Then read to answer them, recite the answers without looking, and review them later.`,
      points: [
        '(a) title and four logical headings (meaning, stages, merits, limitation)',
        '(a) all five manufacturing stages in order',
        '(a) phrases, abbreviations and symbols; key to abbreviations',
        '(b) about 60 words, connected sentences, own words',
        '(b) covers meaning, process in brief, merits and weakness',
        '(c) all five steps of SQ3R named',
        '(c) Survey and Question applied to this passage',
      ],
    },
  ],
};

export default chapter;
