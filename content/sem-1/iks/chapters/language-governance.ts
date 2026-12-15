import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'language-governance',
  title: 'Language, Governance and Society',
  blurb: 'Panini\'s grammar, phonetics and language technology, the Arthashastra, local self-government, ethics and the arts.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'panini',
      title: 'Panini and Sanskrit grammar',
      steps: [
        {
          text: String.raw`Panini (c. 5th to 4th century BCE), from Shalatula in the Gandhara region (in present Pakistan), wrote the Ashtadhyayi, "eight chapters". It describes Sanskrit in about 4,000 short rules (sutras). Each chapter has 4 sections (padas), so there are 32 padas in all.
It is one of the most complete and compact grammars of any language ever written.`,
        },
        {
          text: String.raw`The Ashtadhyayi works with supporting lists:
- Shiva Sutras (Maheshvara Sutras): 14 lines listing the sounds of Sanskrit in a special order
- Dhatupatha: about 2,000 verb roots with their meanings
- Ganapatha: lists of words that follow the same rule.
The rules then build every correct word form from a root plus suffixes, step by step. In modern terms, it is a generative grammar: a set of rules that produces all, and only, the correct forms.`,
        },
        {
          text: String.raw`Pratyahara, a compression trick. Each Shiva Sutra ends with a marker letter (it). A sound plus a later marker names the whole run of sounds in between.
- The first sutras run: a i u (marker ṇ), ṛ ḷ (marker k), e o (marker ṅ), ai au (marker c) …
- "ac" = from a up to marker c = all the vowels: a i u ṛ ḷ e o ai au
- "hal" = all consonants; "al" = all sounds.
One two-letter name replaces a long list, much like a range "A1:A9" in a spreadsheet.`,
        },
        {
          text: String.raw`The first two sutras show the style:
- 1.1.1 "vṛddhir ādaic": the sounds ā, ai, au are called vriddhi.
- 1.1.2 "adeṅ guṇaḥ": the sounds a, e, o are called guna.
These are definitions, like declaring variables, used by hundreds of later rules.
Meta-rules (paribhasha) say how rules interact. Example (1.4.2): when two rules conflict, the one that comes later in the text applies. This is very like rule priority in programming.`,
        },
        {
          text: String.raw`Later grammarians:
- Katyayana: short additions and corrections (varttikas)
- Patanjali: the Mahabhashya ("great commentary", c. 2nd century BCE). Tradition sometimes identifies him with the author of the Yoga Sutras; most scholars treat them as different people.
- Bhartrihari (c. 5th century CE): Vakyapadiya, a philosophy of language that treats the sentence as the real unit of meaning.
Panini, Katyayana and Patanjali are called the "three sages" (munitraya) of grammar.`,
        },
        {
          text: String.raw`Panini's influence on modern linguistics and computing:
- The American linguist Leonard Bloomfield called his grammar "one of the greatest monuments of human intelligence".
- Ferdinand de Saussure, a founder of modern linguistics, trained in Sanskrit.
- In 1959 to 1960 John Backus and Peter Naur created a notation (BNF) for defining the syntax of programming languages. In 1967 Peter Ingerman suggested calling it "Panini-Backus form", because Panini had used a similar rule-based approach.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'phonetics-language-tech',
      title: 'Phonetics, scripts and language technology',
      steps: [
        {
          text: String.raw`The Indian alphabet (varnamala) is arranged by how sounds are made: vowels first, then consonants. The 25 stop consonants form a 5 × 5 grid, rows going from the back of the mouth to the lips:
- velar (throat): k kh g gh ṅ
- palatal: c ch j jh ñ
- retroflex (tongue curled back): ṭ ṭh ḍ ḍh ṇ
- dental: t th d dh n
- labial (lips): p ph b bh m
Then semivowels (y r l v), sibilants (ś ṣ s) and h.`,
        },
        {
          text: String.raw`The columns are just as systematic. In each row:
1. unvoiced, unaspirated (k)
2. unvoiced, aspirated: with a puff of air (kh)
3. voiced, unaspirated (g)
4. voiced, aspirated (gh)
5. nasal (ṅ).
Try it: say "ka, kha, ga, gha" with a hand in front of your mouth; you feel the puff on kha and gha. Bengali (ক খ গ ঘ ঙ), Devanagari and most Indian scripts keep this order, unlike the English A, B, C, which follows no sound logic.`,
        },
        {
          text: String.raw`Scripts:
- Brahmi is the ancestor of almost all Indian scripts (Devanagari, Bengali, Tamil, Telugu, Kannada, Gujarati …) and also of Tibetan, Thai, Khmer and others.
- Ashoka's inscriptions (3rd century BCE) are the earliest well-dated Brahmi writing.
- James Prinsep, working at the Asiatic Society in Calcutta, deciphered Brahmi in 1837, which made Ashoka's edicts readable again.`,
        },
        {
          text: String.raw`Yaska's Nirukta (before Panini; often placed c. 6th to 5th century BCE, date uncertain) explains difficult Vedic words by tracing them to verb roots. Yaska divided words into four classes:
- nama: nouns
- akhyata: verbs
- upasarga: prefixes
- nipata: particles.
Tamil has its own ancient grammar tradition, the Tolkappiyam (date debated).`,
        },
        {
          text: String.raw`Karaka theory: Panini describes how each noun relates to the action in a sentence. In "Rama cut the mango with a knife for Sita, taking it from the basket, in the kitchen":
- karta (agent): Rama
- karma (object): the mango
- karana (instrument): the knife
- sampradana (recipient): Sita
- apadana (source, point of separation): the basket
- adhikarana (location): the kitchen.
These are what computational linguists today call semantic roles.`,
        },
        {
          text: String.raw`Sanskrit and computers: separating fact from myth.
- Fact: Indian researchers built a "Paninian framework" for processing Indian languages using karaka relations, and a 1985 paper by Rick Briggs compared Sanskrit grammarians' analysis to knowledge representation in AI.
- Myth: claims that "NASA declared Sanskrit the best language for computers" are not true. Computers run on programming languages; the real lesson from Panini is the power of precise, formal rules.
Today, India's Bhashini mission (2022) builds AI tools for translation between Indian languages.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'arthashastra',
      title: 'Governance: the Arthashastra and beyond',
      steps: [
        {
          text: String.raw`The Arthashastra is a treatise on statecraft, economics and administration attributed to Kautilya (also called Chanakya or Vishnugupta), traditionally the minister of Chandragupta Maurya (c. 4th century BCE). Many scholars think the text was compiled and revised over several centuries, roughly up to the early centuries CE.
It was lost for centuries. R. Shamasastry found a manuscript in 1905 and published it in 1909.`,
        },
        {
          text: String.raw`Saptanga: the state has seven limbs (angas), like a living body:
1. Swami: the ruler
2. Amatya: ministers and officials
3. Janapada: territory and people
4. Durga: the fortified capital
5. Kosha: the treasury
6. Danda: the army, the power to enforce law
7. Mitra: allies.
If one limb is weak, the whole state suffers.`,
        },
        {
          text: String.raw`The ruler's duty, in Kautilya's words: "In the happiness of the subjects lies the happiness of the king; in their welfare, his welfare. What pleases himself is not good for the king; what pleases the subjects is good for him."
He also describes officials (adhyakshas) in charge of trade, mines, agriculture, weights and measures, and more. Traders using false weights were to be fined: an early form of consumer protection.`,
        },
        {
          text: String.raw`Kautilya on corruption: "Just as it is impossible not to taste honey or poison placed on the tip of the tongue, so it is impossible for a government servant not to taste at least a little of the king's revenue." He lists about forty ways officials could embezzle money and recommends audits, transfers and spies to check them.
He also says that, like fish moving in water, officials misusing money are hard to detect: so systems of checking are needed.`,
        },
        {
          text: String.raw`Foreign policy:
- Mandala theory: picture rings of states around a kingdom. A neighbouring state is a natural rival; the state beyond it is a natural ally ("the enemy of my enemy is my friend").
- Four upayas (means): sama (persuasion), dana (gifts), bheda (dividing the opponents), danda (force), in roughly that order of preference.
- Six policies (shadgunya), including sandhi (treaty), vigraha (war) and samshraya (seeking an alliance).`,
        },
        {
          text: String.raw`Other examples of governance in Indian history:
- Rigvedic assemblies called sabha and samiti.
- Ashoka's edicts (3rd century BCE) speak of dhamma: tolerance, honesty, and public welfare such as wells, shade trees, rest houses and medical care for people and animals.
- Uttaramerur inscriptions (Tamil Nadu, Chola king Parantaka I, c. 920 CE) describe how village assembly members were chosen by kudavolai: names written on palm leaves were put in a pot and a young child drew one. Candidates had to meet rules: own some land and a house, be aged 35 to 70, know the scriptures, and not have served in the previous three years; those found corrupt, and their relatives, were barred.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'ethics-arts',
      title: 'Ethics, society and the arts',
      steps: [
        {
          text: String.raw`The four goals of human life (purusharthas):
- dharma: duty, right conduct
- artha: wealth, livelihood
- kama: pleasure, love, enjoyment
- moksha: liberation.
Artha and kama are accepted as normal human aims, but they should be pursued within dharma. Earning well is good; earning by cheating is not.`,
        },
        {
          text: String.raw`Some ethical ideas that come up often:
- Rta (Rigveda): the natural and moral order of the universe; later ideas of dharma grew from it.
- Ahimsa: non-violence, central to Jainism, Buddhism and the Yoga Sutras.
- Vasudhaiva kutumbakam: "the world is one family", from the Maha Upanishad. It was the theme of India's G20 presidency in 2023: "One Earth, One Family, One Future".`,
        },
        {
          text: String.raw`The Natyashastra, attributed to Bharata (c. 200 BCE to 200 CE), is a huge treatise on drama, dance and music, traditionally called the "fifth Veda".
Its rasa theory: a performance makes the audience taste an aesthetic emotion (rasa). Bharata lists 8 rasas: shringara (love), hasya (humour), karuna (compassion), raudra (fury), vira (heroism), bhayanaka (fear), bibhatsa (disgust), adbhuta (wonder). Later writers added shanta (peace) as the ninth, giving navarasa; Abhinavagupta (c. 10th to 11th century) defended it.`,
        },
        {
          text: String.raw`Music:
- The seven svaras: sa re ga ma pa dha ni; the octave is also divided into 22 shrutis (microtones).
- Raga (melodic framework) and tala (rhythmic cycle) are the two pillars.
- Sharngadeva's Sangita Ratnakara (13th century) is a key text. From about that time Hindustani (north) and Carnatic (south) music developed as two traditions.
Dance: the Sangeet Natak Akademi recognises eight classical dance forms: Bharatanatyam, Kathak, Odissi, Kathakali, Kuchipudi, Manipuri, Mohiniyattam and Sattriya.`,
        },
        {
          text: String.raw`The 64 arts (chatuh-shashti kala): traditional lists of 64 skills an educated person might learn, given in texts such as the Kamasutra. They include singing, instrumental music, dance, painting, garland making, cooking, carpentry, architecture, perfume mixing, riddles and knowledge of languages. Education was meant to be broad: practical skills alongside learning.`,
        },
        {
          text: String.raw`Visual arts across India:
- Ajanta cave paintings (Maharashtra, c. 2nd century BCE to 5th century CE), a UNESCO World Heritage Site.
- Patachitra: painted scrolls, sung as stories by patuas in Medinipur and Birbhum (West Bengal) and in Odisha.
- Kalighat painting: bold, quick watercolours sold near the Kalighat temple in 19th-century Kolkata.
- Madhubani (Bihar), Warli (Maharashtra) and Gond (Madhya Pradesh) are living community traditions.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'iks5-m1',
      prompt: String.raw`The Ashtadhyayi was written by`,
      choices: ['Yaska', 'Panini', 'Patanjali', 'Bhartrihari'],
      answer: 1,
      solution: [String.raw`Panini, c. 5th–4th century BCE. Yaska wrote the Nirukta; Patanjali the Mahabhashya; Bhartrihari the Vakyapadiya.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks5-m2',
      prompt: String.raw`"Ashtadhyayi" means`,
      choices: ['eight chapters', 'eight thousand rules', 'grammar of sounds', 'eight sages'],
      answer: 0,
      solution: [String.raw`ashta = eight, adhyaya = chapter.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks5-m3',
      prompt: String.raw`The Arthashastra is traditionally attributed to`,
      choices: ['Ashoka', 'Kautilya', 'Kalidasa', 'Megasthenes'],
      answer: 1,
      solution: [String.raw`Kautilya (Chanakya, Vishnugupta), minister of Chandragupta Maurya.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks5-m4',
      prompt: String.raw`Which of these is NOT one of the four purusharthas?`,
      choices: ['dharma', 'artha', 'moksha', 'ahimsa'],
      answer: 3,
      solution: [String.raw`The purusharthas are dharma, artha, kama and moksha. Ahimsa is an ethical principle (a yama).`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks5-m5',
      prompt: String.raw`In Panini's system, the pratyahara "ac" stands for`,
      choices: ['all consonants', 'all vowels', 'all nasal sounds', 'all sounds'],
      answer: 1,
      solution: [String.raw`From "a" up to the marker "c" at the end of the fourth Shiva Sutra: a i u ṛ ḷ e o ai au, the vowels. "hal" = consonants, "al" = all.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks5-m6',
      prompt: String.raw`The consonants k, kh, g, gh, ṅ are produced at the`,
      choices: ['lips', 'teeth', 'back of the mouth (velum, throat)', 'hard palate'],
      answer: 2,
      solution: [String.raw`They are velar (kanthya). The grid runs back to front: velar, palatal, retroflex, dental, labial.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks5-m7',
      prompt: String.raw`In Kautilya's saptanga theory, "kosha" means`,
      choices: ['the army', 'the treasury', 'the fort', 'the ally'],
      answer: 1,
      solution: [String.raw`Kosha = treasury. Danda = army, durga = fort, mitra = ally.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks5-m8',
      prompt: String.raw`The Uttaramerur inscriptions (c. 920 CE) are famous for describing`,
      choices: [
        'the rules of Sanskrit grammar',
        'how village assembly members were chosen by drawing lots (kudavolai)',
        'the construction of the Grand Anicut',
        'Ashoka\'s conversion to Buddhism',
      ],
      answer: 1,
      solution: [String.raw`Chola-period inscriptions laying down qualifications, disqualifications and a lot-drawing procedure for the village sabha.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks5-m9',
      prompt: String.raw`Panini's meta-rule (1.4.2) "vipratishedhe param karyam" means that`,
      choices: [
        'every rule must be applied twice',
        'when two rules conflict, the one that comes later in the text applies',
        'the shortest rule always wins',
        'rules apply only to vowels',
      ],
      answer: 1,
      solution: [String.raw`It sets priority between conflicting rules, much like rule-ordering in programming languages.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks5-m10',
      prompt: String.raw`Which statement about Sanskrit and computing is accurate?`,
      choices: [
        'NASA has officially declared Sanskrit the best language for computers.',
        'Modern computers run programs written in Sanskrit.',
        'Panini\'s grammar is an early formal rule system, and its ideas (e.g. karaka roles) have been used in natural language processing research.',
        'Sanskrit grammar has no connection with linguistics.',
      ],
      answer: 2,
      solution: [
        String.raw`The NASA claim is a myth; computers use programming languages.`,
        String.raw`Panini's formal method has been compared to BNF, and the karaka-based Paninian framework is used in Indian NLP research.`,
      ],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'iks5-s1',
      prompt: String.raw`How many chapters does the Ashtadhyayi have?`,
      answer: '8',
      solution: [String.raw`Eight, hence the name.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks5-s2',
      prompt: String.raw`How many Shiva Sutras list the sounds of Sanskrit?`,
      answer: '14',
      solution: [String.raw`14 Shiva (Maheshvara) Sutras.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks5-s3',
      prompt: String.raw`According to Kautilya's saptanga theory, how many limbs does a state have?`,
      answer: '7',
      solution: [String.raw`Swami, amatya, janapada, durga, kosha, danda, mitra.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks5-s4',
      prompt: String.raw`Who deciphered the Brahmi script in 1837? (surname)`,
      answer: 'Prinsep',
      text: true,
      accept: ['james prinsep', 'j prinsep'],
      solution: [String.raw`James Prinsep of the Asiatic Society, Calcutta.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks5-s5',
      prompt: String.raw`How many rasas does Bharata list in the Natyashastra (before shanta was added)?`,
      answer: '8',
      solution: [String.raw`Eight; with shanta, later writers count nine (navarasa).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks5-s6',
      prompt: String.raw`In karaka theory, what is the instrument of an action called? (one word)`,
      answer: 'karana',
      text: true,
      accept: ['karan', 'karanam', 'karana karaka'],
      solution: [String.raw`Karana, e.g. "the knife" in "cut with a knife".`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks5-s7',
      prompt: String.raw`How many stop consonants are there in the 5 × 5 grid of the Indian alphabet?`,
      answer: '25',
      solution: [String.raw`5 places of articulation × 5 kinds = 25 (sparsha).`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks5-s8',
      prompt: String.raw`In "The leaf falls from the tree", which karaka is "the tree" (the point of separation)? (one word)`,
      answer: 'apadana',
      text: true,
      accept: ['apadan', 'apaadana', 'apadana karaka'],
      solution: [String.raw`Apadana: the fixed point from which something moves away.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks5-s9',
      prompt: String.raw`In which year did R. Shamasastry discover the manuscript of the Arthashastra?`,
      answer: '1905',
      solution: [String.raw`1905; he published the text in 1909.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks5-s10',
      prompt: String.raw`According to the Uttaramerur inscriptions, what was the minimum age for a candidate to the village assembly?`,
      answer: '35',
      tol: 0.001,
      unit: 'years',
      solution: [String.raw`Candidates had to be aged between 35 and 70.`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'medium',
      id: 'iks5-l1',
      prompt: String.raw`Panini's Ashtadhyayi.`,
      parts: [
        { prompt: String.raw`Each of the eight chapters has 4 padas. How many padas are there in all?`, answer: '32' },
        {
          prompt: String.raw`Describe the structure and techniques of the Ashtadhyayi.`,
          model: String.raw`The Ashtadhyayi has about 4,000 short sutras in 8 chapters of 4 padas each. It works with the 14 Shiva Sutras (the sound list), the Dhatupatha (about 2,000 roots) and the Ganapatha (word lists). Its techniques include pratyaharas, which name a whole group of sounds with two letters (e.g. "ac" for vowels); technical definitions such as vriddhi and guna; and meta-rules that decide which rule applies when two conflict. Starting from roots and suffixes, the rules generate all correct word forms, so it is a generative grammar.`,
          points: ['~4,000 sutras, 8 chapters', 'Shiva Sutras, Dhatupatha, Ganapatha', 'pratyahara with example', 'definitions and meta-rules', 'generative: roots + suffixes → words'],
        },
      ],
      solution: [
        String.raw`(a) $8 \times 4 = 32$.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks5-l2',
      prompt: String.raw`Karaka theory. Sentence: "Rama cut the mango with a knife for Sita."`,
      parts: [
        { prompt: String.raw`Which karaka is "the knife"? (one word)`, answer: 'karana', text: true, accept: ['karan', 'karanam'] },
        { prompt: String.raw`Which karaka is "Sita", for whom the action is done? (one word)`, answer: 'sampradana', text: true, accept: ['sampradan', 'sampradaana'] },
        {
          prompt: String.raw`Explain how karaka theory is relevant to natural language processing, and comment on popular claims about Sanskrit and computers.`,
          model: String.raw`Karaka theory describes the role each noun plays in an action: agent (karta), object (karma), instrument (karana), recipient (sampradana), source (apadana) and location (adhikarana). These are what NLP calls semantic roles. Indian researchers built a "Paninian framework" that analyses Indian-language sentences through karaka relations, which suits languages with flexible word order. However, claims such as "NASA declared Sanskrit the best language for computers" are myths: computers run on programming languages. Panini's real contribution is a precise, formal rule system, later compared to BNF.`,
          points: ['karaka = semantic roles of nouns', 'Paninian framework in Indian NLP', 'suits flexible word order', 'NASA/"best language" claim is a myth', 'real lesson: formal rules (BNF comparison)'],
        },
      ],
      solution: [
        String.raw`Rama = karta, mango = karma, knife = karana, Sita = sampradana.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks5-l3',
      prompt: String.raw`Kautilya's Arthashastra.`,
      parts: [
        {
          prompt: String.raw`Explain the saptanga theory of the state.`,
          model: String.raw`Kautilya compares the state to a body with seven limbs: swami (ruler), amatya (ministers and officials), janapada (territory and people), durga (fortified capital), kosha (treasury), danda (army and power to enforce law) and mitra (allies). Each limb supports the others, and weakness in one weakens the whole state.`,
          points: ['all seven limbs named', 'meaning of each', 'interdependence of limbs'],
        },
        {
          prompt: String.raw`Describe the mandala theory and the four upayas.`,
          model: String.raw`In the mandala theory a kingdom is surrounded by rings of states: an immediate neighbour is a natural rival, while the state beyond the neighbour is a natural ally. The four upayas for dealing with others are sama (persuasion), dana (gifts or concessions), bheda (creating division among opponents) and danda (force), generally tried in that order.`,
          points: ['rings of states', 'neighbour = rival, beyond = ally', 'four upayas named and explained'],
        },
        { prompt: String.raw`Which upaya means creating division among opponents? (one word)`, answer: 'bheda', text: true, accept: ['bhed', 'bhedha'] },
      ],
      solution: [
        String.raw`Kautilya's ruler is bound to the welfare of the subjects: "in the happiness of the subjects lies the happiness of the king".`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks5-l4',
      prompt: String.raw`Ethics and aesthetics.`,
      parts: [
        {
          prompt: String.raw`Explain the four purusharthas and how they are related.`,
          model: String.raw`The purusharthas are the four aims of life: dharma (duty and right conduct), artha (wealth and livelihood), kama (pleasure and love) and moksha (liberation). Artha and kama are accepted as normal human goals, but they should be pursued within the limits of dharma; moksha is the final aim.`,
          points: ['four aims named and explained', 'artha and kama within dharma', 'moksha as the final aim'],
        },
        { prompt: String.raw`How many rasas are there in navarasa?`, answer: '9' },
        {
          prompt: String.raw`Explain Bharata's rasa theory.`,
          model: String.raw`In the Natyashastra, Bharata explains that a performance combines situations, actions and transient feelings to produce a dominant emotion that the audience "tastes" as rasa, an aesthetic experience. He lists eight rasas: love, humour, compassion, fury, heroism, fear, disgust and wonder. Later writers added shanta (peace), giving nine (navarasa).`,
          points: ['rasa = aesthetic emotion tasted by audience', 'eight rasas listed', 'shanta added later as ninth'],
        },
      ],
      solution: [
        String.raw`(b) 8 rasas of Bharata + shanta = 9.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Panini`, back: String.raw`c. 5th–4th century BCE, Gandhara. Ashtadhyayi: ~4,000 sutras, 8 chapters × 4 padas.` },
    { front: String.raw`Shiva Sutras and pratyahara`, back: String.raw`14 sound lists with end markers. "ac" = vowels, "hal" = consonants, "al" = all sounds.` },
    { front: String.raw`Munitraya`, back: String.raw`Panini (sutras), Katyayana (varttikas), Patanjali (Mahabhashya).` },
    { front: String.raw`Panini and computing`, back: String.raw`Formal generative rules; Ingerman (1967) proposed "Panini-Backus form" for BNF. "NASA/best language" = myth.` },
    { front: String.raw`Varnamala grid`, back: String.raw`Rows: velar, palatal, retroflex, dental, labial. Columns: unvoiced, aspirated, voiced, voiced aspirated, nasal.` },
    { front: String.raw`Brahmi`, back: String.raw`Ancestor of most Indian scripts; Ashokan edicts (3rd century BCE); deciphered by James Prinsep, 1837.` },
    { front: String.raw`Karakas`, back: String.raw`Karta (agent), karma (object), karana (instrument), sampradana (recipient), apadana (source), adhikarana (location).` },
    { front: String.raw`Arthashastra`, back: String.raw`Kautilya; statecraft and economy; rediscovered 1905, published 1909 (Shamasastry).` },
    { front: String.raw`Saptanga`, back: String.raw`Swami, amatya, janapada, durga, kosha, danda, mitra.` },
    { front: String.raw`Four upayas`, back: String.raw`Sama (persuasion), dana (gifts), bheda (division), danda (force).` },
    { front: String.raw`Uttaramerur`, back: String.raw`Chola, c. 920 CE: village sabha chosen by kudavolai (lots); age 35–70, property, learning; corrupt barred.` },
    { front: String.raw`Purusharthas`, back: String.raw`Dharma, artha, kama, moksha; artha and kama within dharma.` },
    { front: String.raw`Rasa theory`, back: String.raw`Natyashastra (Bharata): 8 rasas + shanta = navarasa.` },
  ],
  examSet: [
    {
      id: 'iks5-e1',
      marks: 5,
      prompt: String.raw`Explain the phonetic arrangement of consonants in the Indian alphabet. Why is it called scientific?`,
      model: String.raw`The 25 stop consonants are arranged in a 5 × 5 grid. Rows follow the place of articulation from the back of the mouth to the lips: velar (k kh g gh ṅ), palatal (c ch j jh ñ), retroflex (ṭ ṭh ḍ ḍh ṇ), dental (t th d dh n) and labial (p ph b bh m). Columns follow the manner: unvoiced unaspirated, unvoiced aspirated, voiced unaspirated, voiced aspirated and nasal. After them come semivowels (y r l v), sibilants (ś ṣ s) and h; vowels come first.
It is scientific because the order follows how sounds are physically produced, so the position of a letter tells you how to pronounce it. Most Indian scripts, including Bengali and Devanagari, keep this order, unlike the arbitrary order of the English alphabet.`,
      points: ['5 × 5 grid of stops', 'rows by place of articulation (back to front)', 'columns by voicing, aspiration, nasality', 'semivowels, sibilants, h', 'why scientific: order reflects production'],
    },
    {
      id: 'iks5-e2',
      marks: 5,
      prompt: String.raw`Write a note on local self-government in early India with reference to the Uttaramerur inscriptions.`,
      model: String.raw`Early Indian polities had assemblies: the Rigveda mentions the sabha and samiti, and Buddhist sanghas took decisions by procedures including voting. The best-documented example is from Uttaramerur in Tamil Nadu, where Chola inscriptions of Parantaka I (c. 920 CE) set rules for the village assembly (sabha). Members were chosen by kudavolai: names written on palm leaves were placed in a pot and drawn by a young child. Candidates had to own some land and a house, be aged 35 to 70 and be learned; people who had served in the previous three years, and those found corrupt and their relatives, were excluded. Committees managed gardens, tanks, justice and other village affairs.`,
      points: ['sabha/samiti or other early assemblies', 'Uttaramerur: Chola, c. 920 CE', 'kudavolai lot system', 'qualifications (property, age 35–70, learning)', 'disqualifications and committees'],
    },
    {
      id: 'iks5-e3',
      marks: 5,
      prompt: String.raw`What is the Natyashastra? Explain the theory of rasa and name the nine rasas.`,
      model: String.raw`The Natyashastra, attributed to Bharata (c. 200 BCE–200 CE), is a comprehensive treatise on drama, dance and music, traditionally called the fifth Veda. Its rasa theory says that a performance, through situations, actions, expressions and passing feelings, evokes a dominant emotion that the audience tastes as an aesthetic experience called rasa. Bharata lists eight: shringara (love), hasya (humour), karuna (compassion), raudra (fury), vira (heroism), bhayanaka (fear), bibhatsa (disgust) and adbhuta (wonder). Later writers, defended by Abhinavagupta, added shanta (peace) as the ninth, giving navarasa.`,
      points: ['Natyashastra: Bharata, scope', 'rasa as aesthetic emotion of the audience', 'eight rasas named', 'shanta as ninth (navarasa)'],
    },
    {
      id: 'iks5-e4',
      marks: 15,
      prompt: String.raw`(a) Discuss Panini's contribution to linguistics and its relevance to computer science. [6]
(b) Explain Kautilya's saptanga theory and his view of the ruler's duty and of corruption. [6]
(c) Explain the four purusharthas. [3]`,
      model: String.raw`(a) Panini's Ashtadhyayi (c. 5th–4th century BCE) describes Sanskrit in about 4,000 sutras in 8 chapters. With the 14 Shiva Sutras, the Dhatupatha and Ganapatha, it uses pratyaharas (e.g. "ac" = vowels), technical definitions (vriddhi, guna) and meta-rules for conflicts, and generates all correct words from roots and suffixes: a generative grammar. Its karaka theory gives semantic roles (karta, karma, karana …). Bloomfield praised it, Saussure trained in Sanskrit, and Ingerman (1967) proposed "Panini-Backus form" for BNF, the notation for programming-language syntax. Karaka-based Paninian frameworks are used in Indian NLP. Popular claims that Sanskrit is "the best language for computers" are, however, myths.
(b) Kautilya's Arthashastra sees the state as seven limbs: swami (ruler), amatya (ministers), janapada (territory and people), durga (fort), kosha (treasury), danda (army) and mitra (ally), each supporting the others. The ruler's happiness lies in the happiness of his subjects and his welfare in theirs. On corruption he says that, as one cannot avoid tasting honey on the tongue, officials will taste the revenue; he lists about forty forms of embezzlement and recommends audits, transfers and spies.
(c) The purusharthas are dharma (duty, right conduct), artha (wealth), kama (pleasure and love) and moksha (liberation). Artha and kama are legitimate but must be pursued within dharma; moksha is the highest goal.`,
      points: [
        'Ashtadhyayi structure',
        'pratyahara, meta-rules, generative method',
        'karaka theory',
        'influence: Bloomfield/Saussure, BNF, NLP; myth noted',
        'seven limbs of the state',
        'ruler\'s duty: subjects\' welfare',
        'corruption: honey analogy and checks',
        'four purusharthas and their relation',
      ],
    },
  ],
};

export default chapter;
