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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
      id: 'reading-q10',
      prompt: String.raw`A summary of a 300-word passage should usually be about`,
      choices: ['30 words', '100 words', '200 words', '300 words'],
      answer: 1,
      solution: [String.raw`A summary is usually about one-third of the original: 300 ÷ 3 = 100 words.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'reading-q11',
      prompt: String.raw`To show what percentage of a hostel's total electricity goes to lighting, fans, geysers and computers, the best figure is a`,
      choices: ['line graph', 'pie chart', 'flowchart', 'scatter plot'],
      answer: 1,
      solution: [String.raw`Parts of a whole, in percentages, are best shown in a pie chart.`],
    },
    {
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'short', level: 'medium',
      id: 'reading-s01',
      prompt: String.raw`Which kind of reading do you use to find one particular fact, such as a phone number in a list? (one word)`,
      answer: 'scanning',
      text: true,
      accept: ['scan'],
      solution: [String.raw`Searching quickly for one specific item is scanning.`],
    },
    {
      type: 'short', level: 'medium',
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
      type: 'short', level: 'medium',
      id: 'reading-s04',
      prompt: String.raw`In notes, what does the abbreviation "approx." stand for? (one word)`,
      answer: 'approximately',
      text: true,
      accept: ['approximate'],
      solution: [String.raw`approx. = approximately.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'reading-s05',
      prompt: String.raw`In note-making, what does the symbol "↑" usually mean? (one word)`,
      answer: 'increase',
      text: true,
      accept: ['increases', 'increased', 'increasing', 'rise', 'rises', 'rising'],
      solution: [String.raw`↑ = increase, ↓ = decrease, → = leads to.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'reading-s06',
      prompt: String.raw`What is the first step of the SQ3R method? (one word)`,
      answer: 'survey',
      text: true,
      solution: [String.raw`SQ3R begins with Survey: skim the title, headings, figures and summary.`],
    },
    {
      type: 'short', level: 'medium',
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
      type: 'short', level: 'medium',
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
        { prompt: String.raw`Name the effect that keeps light inside the fibre. (three words)`, answer: 'total internal reflection', text: true },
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
  ],
};

export default chapter;
