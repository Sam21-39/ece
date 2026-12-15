import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'health-wellness',
  title: 'Health, Wellness and Yoga',
  blurb: 'Ayurveda principles, daily routine and food, Sushruta\'s surgery, Patanjali\'s yoga, Indian ideas of the mind, and sustainability.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'ayurveda-foundations',
      title: 'Ayurveda: foundations',
      steps: [
        {
          text: String.raw`Ayurveda = ayus (life) + veda (knowledge): "the knowledge of life". The Charaka Samhita states its two aims:
1. to protect the health of the healthy
2. to cure the disease of the sick.
Notice that prevention comes first.`,
        },
        {
          text: String.raw`The three great classical texts (brihat-trayi):
- Charaka Samhita: mainly internal medicine (kaya chikitsa). Charaka's version is usually dated c. 1st century BCE to 2nd century CE, revised later by Dridhabala.
- Sushruta Samhita: mainly surgery (shalya). Its core may be older; the surviving version took shape in the early centuries CE.
- Ashtanga Hridaya by Vagbhata (c. 7th century CE): a compact summary of both.`,
        },
        {
          text: String.raw`Ashtanga Ayurveda: the eight branches.
1. Kaya chikitsa: internal medicine
2. Kaumarabhritya: care of children (and mothers)
3. Bhuta vidya / Graha chikitsa: mental disorders
4. Shalakya tantra: diseases of eye, ear, nose, throat and head
5. Shalya tantra: surgery
6. Agada tantra: toxicology (poisons and bites)
7. Rasayana: rejuvenation and care in old age
8. Vajikarana: reproductive health.
The list looks a lot like the departments of a modern hospital.`,
        },
        {
          text: String.raw`Ayurveda describes the body using the five great elements (panchamahabhuta): prithvi (earth), jala (water), agni (fire), vayu (air) and akasha (space).
From them come three doshas, the functional forces of the body:
- Vata (air + space): movement: breathing, nerve impulses, circulation
- Pitta (fire + water): transformation: digestion, metabolism, body heat
- Kapha (earth + water): structure and lubrication: stability, joints, immunity.
These are traditional functional ideas, not the same as modern physiology's cells and organs.`,
        },
        {
          text: String.raw`More key terms:
- Dhatus (7 tissues): rasa (plasma), rakta (blood), mamsa (muscle), meda (fat), asthi (bone), majja (marrow), shukra (reproductive tissue)
- Malas (wastes): faeces, urine, sweat
- Agni: the digestive and metabolic "fire"
- Prakriti: a person's natural constitution from birth, depending on which dosha dominates (a "vata type", "pitta type" and so on).`,
        },
        {
          text: String.raw`Sushruta's definition of a healthy person (svastha): one whose doshas are in balance, whose agni (digestion) is balanced, whose dhatus and excretion of malas work properly, and whose self, senses and mind are cheerful (prasanna).
It is a whole-person definition: body, digestion and mind together. Compare the WHO definition (1948): health is complete physical, mental and social well-being, not merely the absence of disease.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'routine-food-surgery',
      title: 'Daily routine, food and surgery',
      steps: [
        {
          text: String.raw`Three supporting pillars of life (trayopastambha), from the Charaka Samhita:
- ahara: food
- nidra: sleep
- brahmacharya: disciplined, moderate conduct.
A student's version: eat well, sleep enough, and keep your habits regular.`,
        },
        {
          text: String.raw`Dinacharya (daily routine) in classical texts:
- wake early, in brahma muhurta, about an hour and a half before sunrise (two muhurtas of 48 minutes = 96 minutes)
- clean teeth (traditionally with twigs of neem or babool) and scrape the tongue
- oil massage (abhyanga) and bathing
- exercise, but only up to about half of one's capacity
- regular meal times and timely sleep.
Ritucharya adapts diet and habits to the six seasons: Vasanta (spring), Grishma (summer), Varsha (monsoon), Sharad (autumn), Hemanta (early winter), Shishira (late winter).`,
        },
        {
          text: String.raw`Food guidance:
- Eat only when the previous meal is digested and you feel hungry.
- Quantity: Charaka divides the stomach into three parts: one part solid food, one part liquid, and one part left empty.
- Six tastes (shad rasa): sweet (madhura), sour (amla), salty (lavana), pungent (katu), bitter (tikta), astringent (kashaya). A balanced meal includes all six.
- Food should suit the season, the place and the person.
Millets (ragi, jowar, bajra) are traditional Indian grains; at India's proposal the UN declared 2023 the International Year of Millets.`,
        },
        {
          text: String.raw`Sushruta, the surgeon. The Sushruta Samhita:
- is often said to describe over 300 surgical procedures, and lists 101 blunt instruments (yantras) and 20 sharp instruments (shastras)
- describes reconstructing a nose using a flap of skin from the cheek, one of the earliest written accounts of plastic surgery
- describes couching for cataract: pushing the clouded lens out of the line of sight.`,
        },
        {
          text: String.raw`How Sushruta's students trained:
- practising incisions on fruits and vegetables such as gourds and cucumbers
- practising stitching on cloth and leather, and puncturing on the veins of large leaves or dead animals
- studying anatomy on a body softened in water for about a week and then scraped layer by layer with a brush.
In 1794 a London magazine described a nose reconstruction (using a forehead flap) performed near Pune; it helped start modern plastic surgery in Europe.`,
        },
        {
          text: String.raw`Ayurveda today:
- It is a recognised traditional system in India, under the Ministry of AYUSH (Ayurveda, Yoga and Naturopathy, Unani, Siddha, Sowa-Rigpa, Homoeopathy), set up in 2014.
- Many Ayurvedic treatments have not yet been tested in proper controlled clinical trials; research is ongoing.
- Some preparations have been found to contain heavy metals such as lead or mercury.
Sensible rule: use the lifestyle wisdom freely, but for illness see a qualified doctor and never stop prescribed medicine on your own.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'yoga',
      title: 'Yoga: Patanjali and the eight limbs',
      steps: [
        {
          text: String.raw`Yoga comes from the root yuj, "to join" or "to yoke". The classical text is Patanjali's Yoga Sutras, compiled in the early centuries CE (its exact date is debated). It has 196 short sutras in four chapters (padas): Samadhi, Sadhana, Vibhuti and Kaivalya.
The famous definition (sutra 1.2): "yogash chitta-vritti-nirodhah", yoga is the stilling of the fluctuations of the mind.`,
        },
        {
          text: String.raw`Ashtanga yoga, the eight limbs:
1. Yama: ethical restraints
2. Niyama: personal disciplines
3. Asana: posture
4. Pranayama: regulation of breath
5. Pratyahara: withdrawing the senses from their objects
6. Dharana: concentration on one point
7. Dhyana: meditation, an unbroken flow of attention
8. Samadhi: complete absorption.
The first five are outer (bahiranga) limbs; the last three are inner (antaranga) and together are called samyama.`,
        },
        {
          text: String.raw`The five yamas (how to treat others):
- ahimsa: non-violence
- satya: truthfulness
- asteya: not stealing
- brahmacharya: self-control, moderation
- aparigraha: not grabbing more than you need.
The five niyamas (how to treat yourself):
- shaucha: cleanliness
- santosha: contentment
- tapas: discipline, effort
- svadhyaya: self-study
- ishvara pranidhana: surrender to the divine.`,
        },
        {
          text: String.raw`Asana in Patanjali means a seat for meditation: "sthira-sukham asanam" (2.46), a posture that is steady and comfortable. Patanjali names no list of poses.
Many postures were described later in Hatha yoga texts such as the Hatha Yoga Pradipika (Svatmarama, c. 15th century). Today's posture-centred yoga classes took shape largely in the 20th century.`,
        },
        {
          text: String.raw`Pranayama examples:
- Nadi shodhana / anulom-vilom: breathing in through one nostril and out through the other, alternately
- Bhramari: humming while breathing out.
Slow, regular breathing calms the body. Studies suggest yoga can help with stress, flexibility and some kinds of back pain, though results vary and research continues.`,
        },
        {
          text: String.raw`Yoga in the Bhagavad Gita:
- "samatvam yoga uchyate" (2.48): evenness of mind in success and failure is yoga
- "yogah karmasu kaushalam" (2.50): yoga is skill in action.
Yoga worldwide: the UN General Assembly declared 21 June the International Day of Yoga (resolution of December 2014, first observed 2015), and UNESCO added yoga to its list of intangible cultural heritage in 2016.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'mind-wellbeing',
      title: 'Mind and wellbeing in Indian thought',
      steps: [
        {
          text: String.raw`The three gunas (from Samkhya), qualities present in everything, including our minds:
- Sattva: clarity, calm, balance
- Rajas: activity, desire, restlessness
- Tamas: inertia, dullness, laziness.
Example: studying calmly with full attention is sattvic; scrolling restlessly from one app to the next is rajasic; sleeping through the alarm and skipping class is tamasic. The Gita even classifies foods as sattvic, rajasic or tamasic.`,
        },
        {
          text: String.raw`The five sheaths (panchakosha), from the Taittiriya Upanishad, describe a person in layers from outer to inner:
1. Annamaya: the physical body, built from food
2. Pranamaya: vital energy, breath
3. Manomaya: mind, emotions, senses
4. Vijnanamaya: intellect, judgement
5. Anandamaya: bliss, deepest contentment.
Wellbeing means caring for all five: food and exercise, breathing, emotions, clear thinking and inner peace.`,
        },
        {
          text: String.raw`The inner instrument (antahkarana) in Vedanta has four functions:
- manas: the mind that receives sense inputs and wavers ("should I or shouldn't I?")
- buddhi: the intellect that decides
- ahamkara: the sense of "I", ego
- chitta: the store of memories and impressions.
Example: manas notices the phone buzzing, chitta recalls the last fun video, buddhi decides "exam first, phone later".`,
        },
        {
          text: String.raw`The Gita traces how distraction becomes self-destruction (2.62–63):
dwelling on an object → attachment → desire → (frustrated desire) anger → delusion → loss of memory → loss of judgement (buddhi) → ruin.
The cure it offers: notice the first step. Guiding attention early is easier than controlling anger later.`,
        },
        {
          text: String.raw`The Gita's sthitaprajna, the person of steady wisdom (2.55–72), is not shaken by pleasure or pain and works without anxiety about results (nishkama karma, 2.47).
For exam stress: give full effort to preparation (what you control) and accept the result calmly (what you do not).
Buddhist meditation on mindful attention (sati) inspired modern programmes such as Mindfulness-Based Stress Reduction (1979), now used in hospitals worldwide.`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'sustainability',
      title: 'Health and sustainability: an outline',
      steps: [
        {
          text: String.raw`Ayurveda links a person's health with the health of their surroundings:
- The same five elements make up the body and the world outside it.
- Ritucharya and the advice to eat food that suits the place (desha) and season (kala) tie daily life to local nature.
- The Charaka Samhita (Vimana Sthana, chapter 3) explains epidemics that strike a whole region (janapadodhvamsa) by the spoiling of four shared things: air (vayu), water (jala), land (desha) and season (kala). It traces this back to wrong human conduct (adharma).
The idea for today: clean air, water and land are part of public health.`,
        },
        {
          text: String.raw`Respect for the earth in early texts and edicts:
- The Bhumi Sukta of the Atharvaveda (12.1) calls the earth a mother: "mata bhumih putro aham prithivyah", "the earth is my mother, I am her son".
- Ashoka's fifth Pillar Edict (3rd century BCE) lists animals that must not be killed and forbids burning forests without reason.
- The Arthashastra describes forests kept for elephants and for timber and forest produce, and sanctuaries (abhayaranya) where animals were protected, with fines for harming them.`,
        },
        {
          text: String.raw`Communities that protect nature:
- Sacred groves (devrai in Maharashtra, kavu in Kerala, sarna groves in Jharkhand, the law kyntang of Meghalaya): patches of forest left uncut for religious reasons. They now shelter rare plants and protect springs.
- The Bishnoi community of Rajasthan follows rules that forbid cutting green trees and harming animals. In 1730 at Khejarli, Amrita Devi and 363 Bishnois are remembered for giving their lives to stop the felling of khejri trees.
- The Chipko movement (1973 onwards, in the Himalayan hills of present Uttarakhand) saw villagers, many of them women, hug trees to stop commercial logging.`,
        },
        {
          text: String.raw`Everyday habits that waste little:
- leaf plates (pattal) and clay cups (kulhad) that return to the soil
- repairing, reusing and handing down clothes and tools
- storing rainwater in tanks and stepwells (see the chapter on science and engineering).
India's Mission LiFE ("Lifestyle for Environment", launched 2022) asks people to choose such habits. A fair view: old practices were shaped by small populations and local needs, so they guide our thinking but do not solve modern problems on their own.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'iks4-m1',
      prompt: String.raw`The word "Ayurveda" means`,
      choices: ['science of plants', 'knowledge of life', 'art of surgery', 'study of the stars'],
      answer: 1,
      solution: [String.raw`ayus = life, veda = knowledge.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks4-m2',
      prompt: String.raw`The three doshas of Ayurveda are`,
      choices: ['sattva, rajas, tamas', 'vata, pitta, kapha', 'rasa, rakta, mamsa', 'yama, niyama, asana'],
      answer: 1,
      solution: [String.raw`Vata, pitta and kapha. Sattva-rajas-tamas are the gunas; rasa-rakta-mamsa are dhatus.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks4-m3',
      prompt: String.raw`Which classical text is best known for surgery?`,
      choices: ['Charaka Samhita', 'Sushruta Samhita', 'Yoga Sutras', 'Arthashastra'],
      answer: 1,
      solution: [String.raw`The Sushruta Samhita (shalya tantra). Charaka focuses on internal medicine.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks4-m4',
      prompt: String.raw`The International Day of Yoga is observed on`,
      choices: ['21 March', '21 June', '5 September', '2 October'],
      answer: 1,
      solution: [String.raw`21 June, declared by the UN General Assembly in 2014.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks4-m5',
      prompt: String.raw`Which of these is NOT one of Patanjali's five yamas?`,
      choices: ['ahimsa', 'satya', 'santosha', 'aparigraha'],
      answer: 2,
      solution: [String.raw`Santosha (contentment) is a niyama. Yamas: ahimsa, satya, asteya, brahmacharya, aparigraha.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks4-m6',
      prompt: String.raw`Pitta dosha is made of which elements and governs what?`,
      choices: [
        'air and space; movement',
        'fire and water; digestion and metabolism',
        'earth and water; structure',
        'earth and fire; sleep',
      ],
      answer: 1,
      solution: [String.raw`Pitta = fire + water: transformation, digestion, body heat.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks4-m7',
      prompt: String.raw`Patanjali defines yoga (sutra 1.2) as`,
      choices: [
        'a set of physical exercises',
        'the stilling of the fluctuations of the mind',
        'union with nature through diet',
        'skill in action',
      ],
      answer: 1,
      solution: [String.raw`"yogash chitta-vritti-nirodhah". "Skill in action" is the Gita's phrase (2.50).`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks4-m8',
      prompt: String.raw`In the panchakosha model, which sheath is associated with intellect and judgement?`,
      choices: ['annamaya', 'pranamaya', 'manomaya', 'vijnanamaya'],
      answer: 3,
      solution: [String.raw`Vijnanamaya = intellect. Annamaya = body, pranamaya = breath/energy, manomaya = mind and emotions.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks4-m9',
      prompt: String.raw`According to Bhagavad Gita 2.62–63, anger directly gives rise to`,
      choices: ['attachment', 'desire', 'delusion', 'contentment'],
      answer: 2,
      solution: [String.raw`Chain: dwelling → attachment → desire → anger → delusion → loss of memory → loss of judgement → ruin.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks4-m10',
      prompt: String.raw`Which statement about Ayurveda today is the most accurate?`,
      choices: [
        'All Ayurvedic medicines have been proven by modern clinical trials.',
        'Ayurveda is a recognised traditional system; many of its treatments still need controlled trials, so they should not replace proven treatment.',
        'Ayurveda has no ideas on prevention.',
        'Ayurvedic preparations can never contain harmful substances.',
      ],
      answer: 1,
      solution: [
        String.raw`It is officially recognised (Ministry of AYUSH), and its emphasis on prevention and lifestyle is valuable.`,
        String.raw`But many remedies lack trial evidence and some have contained heavy metals.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks4-m11',
      prompt: String.raw`In the Charaka Samhita, epidemics that strike a whole region (janapadodhvamsa) are explained by the spoiling of`,
      choices: [
        'the three doshas of one person',
        'air, water, land and season, which everyone shares',
        'the seven dhatus',
        'the six tastes in food',
      ],
      answer: 1,
      solution: [String.raw`Charaka (Vimana Sthana 3): when air, water, land and season are spoiled, many people fall ill together, whatever their own constitution.`],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'iks4-s1',
      prompt: String.raw`How many limbs are there in Patanjali's ashtanga yoga?`,
      answer: '8',
      solution: [String.raw`Ashta = eight: yama, niyama, asana, pranayama, pratyahara, dharana, dhyana, samadhi.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks4-s2',
      prompt: String.raw`How many tastes (rasas) does Ayurveda recognise in food?`,
      answer: '6',
      solution: [String.raw`Sweet, sour, salty, pungent, bitter, astringent.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks4-s3',
      prompt: String.raw`Name the eighth and final limb of ashtanga yoga. (one word)`,
      answer: 'samadhi',
      text: true,
      accept: ['samadhee', 'samaadhi'],
      solution: [String.raw`Samadhi, complete absorption.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks4-s4',
      prompt: String.raw`How many doshas are there in Ayurveda?`,
      answer: '3',
      solution: [String.raw`Vata, pitta, kapha (tridosha).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks4-s5',
      prompt: String.raw`How many sutras are there in Patanjali's Yoga Sutras?`,
      answer: '196',
      solution: [String.raw`196 sutras in four padas (some editions count 195).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks4-s6',
      prompt: String.raw`What is the Ayurvedic term for a person's natural constitution from birth? (one word)`,
      answer: 'prakriti',
      text: true,
      accept: ['prakruti', 'prakrti', 'deha prakriti'],
      solution: [String.raw`Prakriti, decided by which dosha dominates.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks4-s7',
      prompt: String.raw`Who wrote the Ashtanga Hridaya? (one word)`,
      answer: 'Vagbhata',
      text: true,
      accept: ['vagbhatta', 'vagbhat', 'vaghbhata', 'vagbhatacharya'],
      solution: [String.raw`Vagbhata, c. 7th century CE.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks4-s8',
      prompt: String.raw`Charaka divides the stomach into parts for solid food, liquid and empty space. What fraction should be left empty?`,
      answer: '1/3',
      tol: 0.01,
      solution: [String.raw`Three equal parts: one solid, one liquid, one empty: $\frac13$.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks4-s9',
      prompt: String.raw`Brahma muhurta begins two muhurtas before sunrise, and one muhurta is 48 minutes. How many minutes before sunrise does it begin?`,
      answer: '96',
      tol: 0.001,
      unit: 'min',
      solution: [String.raw`$2 \times 48 = 96$ minutes, about an hour and a half.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks4-s10',
      prompt: String.raw`Which branch of Ashtanga Ayurveda deals with poisons and bites? (one word)`,
      answer: 'Agada',
      text: true,
      accept: ['agada tantra', 'agadatantra', 'agad tantra', 'agad'],
      solution: [String.raw`Agada tantra, toxicology.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks4-s11',
      prompt: String.raw`Name the Rajasthan community known for protecting trees and animals, remembered for the Khejarli sacrifice of 1730. (one word)`,
      answer: 'Bishnoi',
      text: true,
      accept: ['bishnois', 'vishnoi', 'bishnoi community'],
      solution: [String.raw`The Bishnois. At Khejarli in 1730, Amrita Devi and 363 Bishnois are remembered for dying to save khejri trees.`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'medium',
      id: 'iks4-l1',
      prompt: String.raw`Elements, doshas and health.`,
      parts: [
        { prompt: String.raw`Which dosha governs movement (breathing, nerve impulses, circulation)? (one word)`, answer: 'vata', text: true, accept: ['vaata', 'vayu'] },
        {
          prompt: String.raw`Name the five elements and explain which elements form each dosha.`,
          model: String.raw`The five elements (panchamahabhuta) are prithvi (earth), jala (water), agni (fire), vayu (air) and akasha (space). Vata is formed from air and space and governs movement. Pitta is formed from fire and water and governs digestion, metabolism and heat. Kapha is formed from earth and water and governs structure, stability and lubrication.`,
          points: ['five elements named', 'vata = air + space, movement', 'pitta = fire + water, transformation', 'kapha = earth + water, structure'],
        },
        {
          prompt: String.raw`Give Sushruta's definition of a healthy person.`,
          model: String.raw`According to Sushruta, a person is healthy (svastha) when the doshas are in balance, agni (digestion and metabolism) is balanced, the dhatus and the excretion of malas function properly, and the self, senses and mind are cheerful. It covers body, digestion and mind together.`,
          points: ['balanced doshas and agni', 'proper dhatus and excretion', 'cheerful self, senses and mind'],
        },
      ],
      solution: [
        String.raw`(a) Vata. (b), (c) Health in Ayurveda is balance, physical and mental.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks4-l2',
      prompt: String.raw`Sushruta and surgery.`,
      parts: [
        { prompt: String.raw`Reconstruction of which part of the body is Sushruta especially famous for? (one word)`, answer: 'nose', text: true, accept: ['the nose', 'nasal'] },
        {
          prompt: String.raw`Describe the surgical knowledge recorded in the Sushruta Samhita.`,
          model: String.raw`The Sushruta Samhita describes over 300 surgical procedures and lists over 100 blunt instruments and 20 sharp instruments. It describes nose reconstruction using a skin flap from the cheek, couching for cataract, and the treatment of wounds and fractures. Surgery (shalya) is one of the eight branches of Ayurveda.`,
          points: ['300+ procedures', 'many instruments (blunt and sharp)', 'nose reconstruction (plastic surgery)', 'cataract couching'],
        },
        {
          prompt: String.raw`How were surgeons trained according to Sushruta?`,
          model: String.raw`Students practised incisions on fruits and vegetables such as gourds and cucumbers, stitching on cloth and leather, and puncturing on the veins of leaves or dead animals before operating on patients. They learnt anatomy by softening a body in water for about a week and scraping it layer by layer. This is an early example of practical, simulation-based training.`,
          points: ['practice on fruits/vegetables', 'stitching and puncture practice on models', 'anatomy by dissection of softened body', 'idea of simulation before real surgery'],
        },
      ],
      solution: [
        String.raw`A 1794 report of an Indian nose reconstruction helped start modern plastic surgery in Europe.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks4-l3',
      prompt: String.raw`Patanjali's ashtanga yoga.`,
      parts: [
        {
          prompt: String.raw`List the eight limbs in order and say which are outer and which inner.`,
          model: String.raw`Yama, niyama, asana, pranayama, pratyahara, dharana, dhyana and samadhi. The first five (yama to pratyahara) are the outer limbs (bahiranga). The last three (dharana, dhyana, samadhi) are the inner limbs (antaranga), together called samyama.`,
          points: ['all eight in correct order', 'first five outer (bahiranga)', 'last three inner (antaranga) = samyama'],
        },
        { prompt: String.raw`How many yamas and niyamas are there in total?`, answer: '10' },
        {
          prompt: String.raw`Explain the five yamas and five niyamas briefly.`,
          model: String.raw`Yamas (conduct towards others): ahimsa (non-violence), satya (truthfulness), asteya (not stealing), brahmacharya (self-control), aparigraha (not grabbing more than needed). Niyamas (personal discipline): shaucha (cleanliness), santosha (contentment), tapas (disciplined effort), svadhyaya (self-study), ishvara pranidhana (surrender to the divine).`,
          points: ['five yamas named', 'yamas explained', 'five niyamas named', 'niyamas explained'],
        },
      ],
      solution: [
        String.raw`(b) 5 yamas + 5 niyamas = 10.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks4-l4',
      prompt: String.raw`The mind in Indian thought.`,
      parts: [
        {
          prompt: String.raw`Explain the three gunas with one example of each from a student's day.`,
          model: String.raw`Sattva is clarity and balance, e.g. studying calmly with full attention. Rajas is activity and restlessness, e.g. switching between apps and unable to settle. Tamas is inertia and dullness, e.g. oversleeping and skipping class. All three are present in everyone; the aim is to increase sattva.`,
          points: ['sattva with example', 'rajas with example', 'tamas with example'],
        },
        {
          prompt: String.raw`Describe the panchakosha model.`,
          model: String.raw`The Taittiriya Upanishad describes a person as five sheaths from outer to inner: annamaya (physical body made from food), pranamaya (vital energy and breath), manomaya (mind, emotions and senses), vijnanamaya (intellect and judgement) and anandamaya (bliss). Wellbeing means caring for all five levels.`,
          points: ['source: Taittiriya Upanishad', 'five koshas in order', 'meaning of each', 'holistic wellbeing'],
        },
        {
          prompt: String.raw`How can ideas from the Bhagavad Gita help a student handle exam stress?`,
          model: String.raw`The Gita (2.47) advises full effort on one's work without anxiety about its fruits: focus on preparation, which you control, and accept results calmly. Its ideal of the sthitaprajna is a person steady in success and failure (samatvam, 2.48). Its chain from dwelling on objects to anger and loss of judgement (2.62–63) teaches noticing distractions early. Together these reduce worry and improve focus.`,
          points: ['effort without anxiety about results (2.47)', 'equanimity / sthitaprajna', 'catch distraction early (2.62–63)'],
        },
      ],
      solution: [
        String.raw`Gunas, koshas and antahkarana are Indian models of mind; mindfulness programmes draw on similar meditation traditions.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Aims of Ayurveda`, back: String.raw`Protect the health of the healthy; cure the disease of the sick (Charaka).` },
    { front: String.raw`Brihat-trayi`, back: String.raw`Charaka Samhita (medicine), Sushruta Samhita (surgery), Ashtanga Hridaya (Vagbhata, c. 7th c.).` },
    { front: String.raw`Ashtanga Ayurveda`, back: String.raw`Kaya, Kaumarabhritya, Bhuta vidya, Shalakya, Shalya, Agada, Rasayana, Vajikarana.` },
    { front: String.raw`Tridosha`, back: String.raw`Vata (air+space, movement), Pitta (fire+water, metabolism), Kapha (earth+water, structure).` },
    { front: String.raw`Sapta dhatu`, back: String.raw`Rasa, rakta, mamsa, meda, asthi, majja, shukra.` },
    { front: String.raw`Svastha (Sushruta)`, back: String.raw`Balanced doshas, agni, dhatus and malas, plus cheerful self, senses and mind.` },
    { front: String.raw`Trayopastambha`, back: String.raw`Three pillars: ahara (food), nidra (sleep), brahmacharya (moderate conduct).` },
    { front: String.raw`Shad rasa`, back: String.raw`Sweet, sour, salty, pungent, bitter, astringent. Stomach: ⅓ solid, ⅓ liquid, ⅓ empty.` },
    { front: String.raw`Sushruta`, back: String.raw`300+ procedures, 100+ blunt and 20 sharp instruments, nose reconstruction, cataract couching, training on models.` },
    { front: String.raw`Yoga Sutras`, back: String.raw`Patanjali, 196 sutras, 4 padas. 1.2: yoga = stilling the fluctuations of the mind.` },
    { front: String.raw`Ashtanga yoga`, back: String.raw`Yama, niyama, asana, pranayama, pratyahara, dharana, dhyana, samadhi. Last three = samyama.` },
    { front: String.raw`Yamas / Niyamas`, back: String.raw`Ahimsa, satya, asteya, brahmacharya, aparigraha / shaucha, santosha, tapas, svadhyaya, ishvara pranidhana.` },
    { front: String.raw`Triguna`, back: String.raw`Sattva (clarity), rajas (restlessness), tamas (inertia).` },
    { front: String.raw`Health and environment`, back: String.raw`Charaka: regional epidemics from spoiled air, water, land and season. Bhumi Sukta: "the earth is my mother".` },
    { front: String.raw`Traditions of conservation`, back: String.raw`Sacred groves, Bishnois (Khejarli 1730), Ashoka's fifth Pillar Edict, Chipko (1973), Mission LiFE (2022).` },
    { front: String.raw`Panchakosha`, back: String.raw`Annamaya, pranamaya, manomaya, vijnanamaya, anandamaya (Taittiriya Upanishad).` },
  ],
  examSet: [
    {
      id: 'iks4-e1',
      marks: 5,
      prompt: String.raw`What is Ashtanga Ayurveda? Name the eight branches and state what each deals with.`,
      model: String.raw`Ashtanga Ayurveda is the division of Ayurveda into eight specialised branches:
1. Kaya chikitsa: internal medicine.
2. Kaumarabhritya: care of children and mothers.
3. Bhuta vidya (Graha chikitsa): mental disorders.
4. Shalakya tantra: diseases of the eye, ear, nose, throat and head.
5. Shalya tantra: surgery.
6. Agada tantra: toxicology.
7. Rasayana: rejuvenation and geriatrics.
8. Vajikarana: reproductive health.
The scheme resembles the departments of a modern hospital.`,
      points: ['meaning of Ashtanga Ayurveda', 'branches 1–2', 'branches 3–4', 'branches 5–6', 'branches 7–8'],
    },
    {
      id: 'iks4-e2',
      marks: 5,
      prompt: String.raw`Explain dinacharya and ritucharya. Why are they relevant for students today?`,
      model: String.raw`Dinacharya is the daily routine recommended in Ayurveda: rising early (brahma muhurta), cleaning teeth and tongue, oil massage and bath, moderate exercise up to about half one's capacity, regular meals and timely sleep. Ritucharya is the adjustment of food and habits to the six seasons: Vasanta, Grishma, Varsha, Sharad, Hemanta and Shishira; for example lighter food in summer and more nourishing food in winter.
For students, a regular sleep-wake cycle, fixed meal times, daily exercise and season-appropriate food improve concentration, energy and resistance to illness, and reduce the damage of late nights and irregular eating.`,
      points: ['dinacharya with at least three practices', 'ritucharya and the six seasons', 'example of seasonal adjustment', 'relevance: regular sleep, meals, exercise'],
    },
    {
      id: 'iks4-e3',
      marks: 5,
      prompt: String.raw`Describe the panchakosha model of the human being and its relevance to wellbeing.`,
      model: String.raw`The Taittiriya Upanishad describes the human being as five sheaths (koshas), from outer to inner:
1. Annamaya kosha: the physical body, nourished by food.
2. Pranamaya kosha: vital energy, linked with breath.
3. Manomaya kosha: the mind, emotions and senses.
4. Vijnanamaya kosha: intellect, discrimination and judgement.
5. Anandamaya kosha: bliss, the deepest contentment.
Relevance: wellbeing needs attention at every level: good food and exercise (annamaya), breathing practice (pranamaya), emotional balance (manomaya), clear thinking and good decisions (vijnanamaya) and inner peace (anandamaya). Yoga practices are often mapped onto these layers.`,
      points: ['source text', 'five koshas in order', 'meaning of each', 'link to holistic wellbeing'],
    },
    {
      id: 'iks4-e4',
      marks: 15,
      prompt: String.raw`(a) Explain the basic principles of Ayurveda: panchamahabhuta, tridosha, dhatus, agni and prakriti. [6]
(b) Describe Patanjali's eight limbs of yoga. [5]
(c) How should a modern student view traditional health systems like Ayurveda and yoga? [4]`,
      model: String.raw`(a) Ayurveda sees the body as made of five elements (panchamahabhuta): earth, water, fire, air and space. They combine into three doshas: vata (air + space, movement), pitta (fire + water, digestion and metabolism) and kapha (earth + water, structure and lubrication). Their balance is health; imbalance is disease. The body has seven dhatus (rasa, rakta, mamsa, meda, asthi, majja, shukra) and three malas (wastes). Agni is the digestive and metabolic fire whose balance is central to health. Prakriti is one's constitution from birth, depending on the dominant dosha, so advice is personalised.
(b) Yama (non-violence, truth, non-stealing, self-control, non-possessiveness); niyama (cleanliness, contentment, discipline, self-study, surrender to the divine); asana (a steady, comfortable posture); pranayama (regulation of breath); pratyahara (withdrawing the senses); dharana (concentration); dhyana (meditation); samadhi (absorption). The first five are outer limbs; the last three, samyama, are inner.
(c) A student should value their strengths (prevention, routine, diet, exercise, breathing and meditation, a whole-person view of health) and use them freely. At the same time, many traditional remedies still need testing by controlled clinical trials, and some preparations have contained heavy metals. So for illness one should consult a qualified doctor and not stop proven treatment. Evidence, not tradition alone, should decide what works.`,
      points: [
        'five elements',
        'three doshas with elements and functions',
        'dhatus, malas and agni',
        'prakriti (personalised constitution)',
        'eight limbs in order with meaning',
        'outer vs inner limbs',
        'value of prevention and lifestyle',
        'need for evidence and caution',
      ],
    },
  ],
};

export default chapter;
