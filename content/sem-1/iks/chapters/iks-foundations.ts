import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'iks-foundations',
  title: 'Foundations of IKS',
  blurb: 'What IKS is, the Vedic corpus (Vedas, Upavedas, Vedangas), the Darshanas, ways of knowing, and wisdom texts.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'what-is-iks',
      title: 'What is IKS and how to study it',
      steps: [
        {
          text: String.raw`Indian Knowledge System (IKS) means the knowledge built up in the Indian subcontinent over several thousand years: mathematics, astronomy, medicine, metallurgy, architecture, language, philosophy, arts and ways of running a state.
It is kept in two forms:
- texts, written in Sanskrit, Tamil, Pali, Prakrit, Persian, Bengali and many other languages
- living practice, passed from teacher to student, from parent to child, from master craftsperson to apprentice.`,
        },
        {
          text: String.raw`Why it is in your syllabus:
- The National Education Policy 2020 asks colleges to include Indian knowledge in their courses.
- In 2020 an IKS Division was set up in the Ministry of Education, housed at AICTE, to support research and teaching in this area.
The aim is not to praise the past blindly. It is to know what was actually achieved, connect it with modern science, and learn from the methods.`,
        },
        {
          text: String.raw`Two kinds of traditional knowledge:
- Classical (shastra) knowledge: written systematically in texts, for example the Ayurveda text Charaka Samhita or Panini's grammar.
- Folk or community knowledge (lok parampara): held by farmers, artisans and healers and rarely written down, for example the Dhokra metal casters of Bankura and Bardhaman in West Bengal, or a village's way of storing rainwater.
Both are part of IKS.`,
        },
        {
          text: String.raw`Some features that appear again and again in IKS:
- strong oral tradition, with careful memory techniques
- a practical aim: knowledge for life, health, building and farming
- a long continuity: some practices have been followed for many centuries
- a culture of debate: before answering an opponent, a scholar first stated the opponent's view fairly (purva-paksha) and then gave the answer (uttara-paksha or siddhanta).
That last habit is useful for engineers too: understand the other design before you reject it.`,
        },
        {
          text: String.raw`A traditional way of classifying learning: the 14 seats of knowledge (chaturdasha vidya-sthana).
- 4 Vedas
- 6 Vedangas (supporting subjects)
- 4 more: Purana (old stories and history), Nyaya (logic), Mimamsa (interpretation of texts), Dharmashastra (law and duty).
4 + 6 + 4 = 14. Adding the 4 Upavedas gives 18 (ashtadasha vidya).`,
        },
        {
          text: String.raw`Another old classification, from the Mundaka Upanishad:
- apara vidya (lower knowledge): the four Vedas and the six Vedangas, that is, all knowledge of the world
- para vidya (higher knowledge): knowledge of the ultimate reality (brahman).
Note that even the Vedas themselves are put in the "lower" group. Knowing about the world and knowing the self were treated as different kinds of knowledge.`,
        },
        {
          text: String.raw`How to study IKS critically. For any claim, ask three questions:
1. What does the original text actually say?
2. What evidence supports it and dates it: archaeology, inscriptions, dated manuscripts?
3. Has a later writer exaggerated it?
Example: Aryabhata (c. 499 CE) clearly wrote that the earth rotates on its axis; the text survives. Popular claims that ancient India built aeroplanes have no such evidence and are not accepted by historians of science.`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'vedic-corpus',
      title: 'The Vedic corpus',
      steps: [
        {
          text: String.raw`The word Veda comes from the root vid, "to know". There are four Vedas:
- Rigveda: hymns of praise to deities such as Agni and Indra
- Yajurveda: formulas, many in prose, used during rituals (yajna)
- Samaveda: melodies for singing, mostly set to verses taken from the Rigveda
- Atharvaveda: hymns for everyday life: healing, household matters, protection and kingship.
The Rigveda is usually dated c. 1500 to 1200 BCE; the other Vedas are somewhat later.`,
        },
        {
          text: String.raw`The Rigveda is arranged in 10 books called mandalas, with about 1,028 hymns (suktas) and roughly 10,600 verses.
It is one of the oldest texts in any Indo-European language that is still recited today.`,
        },
        {
          text: String.raw`Each Veda has four layers, from oldest to newest:
1. Samhita: the collection of hymns or formulas
2. Brahmana: prose explaining how and why rituals are done
3. Aranyaka: "forest texts", reflections on the meaning of ritual
4. Upanishad: philosophy: the self (atman), ultimate reality (brahman), knowledge and liberation.
Because the Upanishads come at the end, they are also called Vedanta ("end of the Veda"). Tradition counts 108 Upanishads; about ten to thirteen are treated as the principal ones (for example Isha, Kena, Katha, Mundaka, Chandogya, Brihadaranyaka).`,
        },
        {
          text: String.raw`Shruti and smriti:
- Shruti ("what is heard"): the Vedas, regarded as revealed and passed on exactly, word for word.
- Smriti ("what is remembered"): texts composed and handed down by human authors, such as the epics, Puranas and Dharmashastras.
For centuries the Vedas were not written down at all. They were learned by heart and chanted.`,
        },
        {
          text: String.raw`How was such a huge text kept without errors? By chanting it in several fixed patterns (pathas). Suppose four words are a, b, c, d.
- Samhita patha: a b c d (normal recitation)
- Pada patha: each word separately, a | b | c | d
- Krama patha: pairs, ab, bc, cd
- Ghana patha: ab ba abc cba abc, then bc cb bcd dcb bcd, and so on.
A mistake in one pattern does not match the others, so it is caught, much like a checksum catches an error in data sent over a network. UNESCO recognised the tradition of Vedic chanting as intangible cultural heritage (proclaimed 2003, inscribed 2008).`,
        },
        {
          text: String.raw`Upavedas ("subsidiary Vedas") are applied fields linked to the Vedas. A common list:
- Ayurveda: medicine and health
- Dhanurveda: archery and military science
- Gandharvaveda: music, dance and performing arts
- Sthapatyaveda: architecture and building (some lists give Arthashastra, statecraft, instead).
Traditional lists differ on which Upaveda belongs to which Veda.`,
        },
        {
          text: String.raw`Vedangas ("limbs of the Veda") are six supporting subjects needed to recite, understand and use the Vedas correctly:
- Shiksha: phonetics, how sounds are pronounced
- Vyakarana: grammar (Panini's work is the best known)
- Nirukta: etymology, the meaning of difficult words (Yaska's Nirukta)
- Chandas: metre of verses (Pingala's Chandahshastra)
- Kalpa: procedures for rituals, household rites and law; it includes the Shulba Sutras, rules for building fire altars, which contain early geometry
- Jyotisha: astronomy and time-keeping, to fix the right day and hour for rituals.`,
        },
        {
          text: String.raw`An old verse (from the Paniniya Shiksha) pictures the Veda as a person and the Vedangas as its body parts:
- Chandas = feet, Kalpa = hands
- Jyotisha = eyes, Nirukta = ears
- Shiksha = nose, Vyakarana = mouth.
Memory trick: you see time and the sky with your eyes (Jyotisha); you speak grammar with your mouth (Vyakarana).`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'darshanas',
      title: 'Darshanas: Indian philosophical systems',
      steps: [
        {
          text: String.raw`Darshana comes from drish, "to see". A darshana is a way of seeing reality: a full system of ideas about the world, knowledge and how to live.
Two broad groups:
- Astika: schools that accept the authority of the Vedas
- Nastika: schools that do not: Charvaka (materialism), Buddhism and Jainism.`,
        },
        {
          text: String.raw`The six astika schools are usually taught in three pairs:
- Nyaya (founder Gautama, also called Akshapada): logic and the rules of valid reasoning
- Vaisheshika (Kanada): the categories of everything that exists, and atoms
- Samkhya (Kapila): two basic realities, purusha (consciousness) and prakriti (matter), and the three gunas
- Yoga (Patanjali): discipline of the mind; it shares much of Samkhya's theory
- Mimamsa (Jaimini): how to interpret Vedic sentences and duties; important ideas on the meaning of sentences
- Vedanta (Badarayana's Brahma Sutras): the nature of brahman; later schools include Advaita (Shankara, c. 8th century CE), Vishishtadvaita (Ramanuja, c. 11th to 12th century) and Dvaita (Madhva, c. 13th century).`,
        },
        {
          text: String.raw`Vaisheshika's idea of atoms (paramanu):
- All physical things are made of tiny, indivisible, eternal particles of four kinds: earth, water, fire and air.
- Two atoms join to form a dyad (dvyanuka); three dyads form a triad (tryanuka), the smallest thing that can be seen, like a speck of dust in a sunbeam.
Be careful with the comparison: this was a philosophical theory reached by reasoning. Dalton's atomic theory (1808) was based on measured weights in chemical reactions. Both say "atom", but the methods are very different.`,
        },
        {
          text: String.raw`The nastika schools:
- Charvaka (Lokayata): only what we perceive is real; no life after death.
- Buddhism (Gautama Buddha, c. 5th century BCE): the Four Noble Truths, the Middle Path between luxury and harsh self-denial, and dependent origination (everything arises from causes).
- Jainism (Mahavira, c. 6th to 5th century BCE): ahimsa (non-violence) and anekantavada, "many-sidedness": reality has many aspects and no single view captures all of it, like the blind men who each touched a different part of an elephant.`,
        },
        {
          text: String.raw`Pramana means a valid means of knowledge. The knowledge triangle:
- pramata: the knower
- pramana: the means of knowing
- prameya: the thing known.
When all three work properly, we get prama, valid knowledge.`,
        },
        {
          text: String.raw`Schools accept different numbers of pramanas:
- Charvaka: 1, perception (pratyaksha) only
- Buddhism and Vaisheshika: 2, perception and inference (anumana)
- Nyaya: 4, perception, inference, comparison (upamana) and reliable testimony (shabda)
- Mimamsa (Bhatta school) and Advaita Vedanta: 6, adding postulation (arthapatti) and non-perception (anupalabdhi).
Example of arthapatti: "Devadatta is fat but never eats in the day" → he must eat at night.`,
        },
        {
          text: String.raw`Nyaya's five-step inference (panchavayava), the classic example:
1. Pratijna (claim): The hill has fire.
2. Hetu (reason): Because it has smoke.
3. Udaharana (example with rule): Wherever there is smoke there is fire, as in a kitchen.
4. Upanaya (application): This hill has smoke, which always goes with fire.
5. Nigamana (conclusion): Therefore the hill has fire.
A faulty reason is called hetvabhasa. Example: mistaking mist over a lake for smoke and concluding "the lake has fire": the reason is not actually present.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'wisdom-texts',
      title: 'Wisdom through the ages',
      steps: [
        {
          text: String.raw`Itihasa ("so indeed it was") means the two great epics:
- Ramayana, attributed to Valmiki: about 24,000 verses in 7 books (kandas).
- Mahabharata, attributed to Vyasa: about 100,000 verses in 18 books (parvas), one of the longest poems in the world.
Both grew over several centuries; most scholars place their main composition roughly between c. 500 BCE and c. 400 CE (dates are approximate and debated).`,
        },
        {
          text: String.raw`The Bhagavad Gita is a part of the Mahabharata (in the Bhishma Parva): 700 verses in 18 chapters, a dialogue between Krishna and Arjuna before the battle.
A famous idea (Gita 2.47): you have a right to your work, but not to its fruits. Do your duty well without being driven by anxiety about the result (nishkama karma).
It also describes three paths: karma yoga (action), bhakti yoga (devotion) and jnana yoga (knowledge).`,
        },
        {
          text: String.raw`Puranas are encyclopaedic story-texts. Tradition counts 18 major Puranas (Mahapuranas), for example the Vishnu, Bhagavata, Shiva and Matsya Puranas.
A Purana is traditionally said to have five topics (pancha-lakshana): creation, re-creation after dissolution, genealogies of gods and sages, the ages of Manu (manvantaras), and histories of royal dynasties.
They also preserve geography, pilgrimage routes, festivals, art and social customs.`,
        },
        {
          text: String.raw`Niti texts give practical wisdom for life and for rulers:
- Panchatantra (attributed to Vishnu Sharma): animal fables teaching good judgement; translated into Middle Persian in the 6th century CE and later into Arabic (Kalila wa Dimna) and many European languages.
- Hitopadesha: a later collection based on the Panchatantra.
- Vidura Niti: advice inside the Mahabharata.
- Bhartrihari's Nitishataka: a hundred verses on conduct.
- Thirukkural by Tiruvalluvar (Tamil): 1,330 couplets in three books on virtue (aram), wealth and statecraft (porul) and love (inbam).`,
        },
        {
          text: String.raw`Subhashitas ("well-said things") are short verses carrying a lesson. A well-known one on learning:
"It cannot be stolen by a thief, nor taken by a king, nor divided among brothers, nor is it a burden to carry. It grows the more you spend it. The wealth of knowledge is the greatest of all wealth."
Another says that knowledge gives humility (vidya dadati vinayam), humility gives worthiness, and worthiness leads to wealth and right conduct.`,
        },
        {
          text: String.raw`Centres of learning:
- Takshashila (near present Rawalpindi): a centre of learning from about the 5th century BCE.
- Nalanda (Bihar): a great Buddhist monastery-university from about the 5th century CE to about the 12th century CE; the Chinese scholar Xuanzang studied there in the 7th century. Its ruins are a UNESCO World Heritage Site.
- Vikramashila (Bihar) and Somapura (Paharpur, now in Bangladesh): founded under the Pala kings of Bengal, c. 8th to 9th century CE.`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'iks1-m1',
      prompt: String.raw`Which of these is NOT one of the six Vedangas?`,
      choices: ['Shiksha', 'Chandas', 'Jyotisha', 'Ayurveda'],
      answer: 3,
      solution: [String.raw`The Vedangas are Shiksha, Vyakarana, Nirukta, Chandas, Kalpa and Jyotisha. Ayurveda is an Upaveda.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks1-m2',
      prompt: String.raw`The Samaveda mainly contains`,
      choices: ['prose ritual formulas', 'melodies for singing Vedic verses', 'rules of grammar', 'medical prescriptions'],
      answer: 1,
      solution: [String.raw`The Samaveda is the Veda of chant: its verses, mostly taken from the Rigveda, are set to melodies.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks1-m3',
      prompt: String.raw`The philosophical texts at the end of each Veda, also called Vedanta, are the`,
      choices: ['Brahmanas', 'Aranyakas', 'Upanishads', 'Samhitas'],
      answer: 2,
      solution: [String.raw`Order of layers: Samhita → Brahmana → Aranyaka → Upanishad. The Upanishads come last, hence "Vedanta", the end of the Veda.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'iks1-m4',
      prompt: String.raw`"Shruti" literally means`,
      choices: ['what is heard', 'what is remembered', 'what is written', 'what is seen'],
      answer: 0,
      solution: [String.raw`Shruti = "what is heard" (the Vedas). Smriti = "what is remembered" (epics, Puranas, Dharmashastras).`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks1-m5',
      prompt: String.raw`Which school is correctly matched with its traditional founder?`,
      choices: ['Nyaya: Kapila', 'Vaisheshika: Kanada', 'Yoga: Jaimini', 'Mimamsa: Patanjali'],
      answer: 1,
      solution: [String.raw`Nyaya: Gautama; Vaisheshika: Kanada; Samkhya: Kapila; Yoga: Patanjali; Mimamsa: Jaimini; Vedanta: Badarayana.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks1-m6',
      prompt: String.raw`Which school accepts perception as the ONLY valid means of knowledge?`,
      choices: ['Nyaya', 'Advaita Vedanta', 'Charvaka', 'Buddhism'],
      answer: 2,
      solution: [String.raw`Charvaka (Lokayata) accepts only pratyaksha. Buddhism accepts two, Nyaya four, Advaita six.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks1-m7',
      prompt: String.raw`If four words of a hymn are a, b, c, d, the krama patha recites them as`,
      choices: ['a b c d', 'a | b | c | d', 'ab bc cd', 'ab ba abc cba abc'],
      answer: 2,
      solution: [String.raw`Krama joins each word with the next: ab, bc, cd. Option 1 is samhita patha, option 2 pada patha, option 4 the start of ghana patha.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'iks1-m8',
      prompt: String.raw`In the traditional picture of the Veda as a body, which Vedanga is called its "eyes"?`,
      choices: ['Vyakarana', 'Jyotisha', 'Chandas', 'Nirukta'],
      answer: 1,
      solution: [String.raw`Jyotisha (astronomy) = eyes; Vyakarana = mouth; Chandas = feet; Nirukta = ears; Shiksha = nose; Kalpa = hands.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks1-m9',
      prompt: String.raw`In the Nyaya inference about fire on the hill, "Wherever there is smoke there is fire, as in a kitchen" is the`,
      choices: ['pratijna', 'hetu', 'udaharana', 'nigamana'],
      answer: 2,
      solution: [String.raw`Udaharana states the general rule with an example. Pratijna is the claim, hetu the reason, nigamana the conclusion.`],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'iks1-m10',
      prompt: String.raw`Which statement about the Vaisheshika theory of atoms is most accurate?`,
      choices: [
        'It was confirmed by measuring the masses of atoms.',
        'It is a philosophical theory of indivisible particles reached by reasoning, not by experiment.',
        'It describes protons, neutrons and electrons.',
        'It is the same as Dalton\'s atomic theory of 1808.',
      ],
      answer: 1,
      solution: [
        String.raw`Kanada's paramanus were reached by reasoning about divisibility. Dalton used measured combining weights.`,
        String.raw`Subatomic particles were discovered only from the 1890s onwards.`,
      ],
    },
    // ───── Short ─────
    {
      type: 'short', level: 'easy',
      id: 'iks1-s1',
      prompt: String.raw`How many Vedangas are there?`,
      answer: '6',
      solution: [String.raw`Shiksha, Vyakarana, Nirukta, Chandas, Kalpa, Jyotisha: 6.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks1-s2',
      prompt: String.raw`Name the Upaveda that deals with medicine and health. (one word)`,
      answer: 'Ayurveda',
      text: true,
      accept: ['ayurved', 'aayurveda'],
      solution: [String.raw`Ayurveda, "the knowledge of life".`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks1-s3',
      prompt: String.raw`The Bhagavad Gita is a part of which epic? (one word)`,
      answer: 'Mahabharata',
      text: true,
      accept: ['mahabharat', 'mahabharatham', 'the mahabharata'],
      solution: [String.raw`It is in the Bhishma Parva of the Mahabharata.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'iks1-s4',
      prompt: String.raw`Which Veda is the oldest? (one word)`,
      answer: 'Rigveda',
      text: true,
      accept: ['rig veda', 'rgveda', 'rugveda', 'rig'],
      solution: [String.raw`The Rigveda, usually dated c. 1500 to 1200 BCE.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks1-s5',
      prompt: String.raw`How many verses does the Bhagavad Gita have?`,
      answer: '700',
      solution: [String.raw`700 verses in 18 chapters.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks1-s6',
      prompt: String.raw`Give the Sanskrit name of the pramana "inference". (one word)`,
      answer: 'anumana',
      text: true,
      accept: ['anuman', 'anumaana'],
      solution: [String.raw`Anumana: knowing something (fire) through a sign that always goes with it (smoke).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'iks1-s7',
      prompt: String.raw`Who is the traditional author of the Yoga Sutras? (one word)`,
      answer: 'Patanjali',
      text: true,
      accept: ['patanjala', 'maharshi patanjali', 'maharishi patanjali'],
      solution: [String.raw`Patanjali, founder of the Yoga darshana.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks1-s8',
      prompt: String.raw`The 14 seats of knowledge are 4 Vedas, 6 Vedangas, and Purana, Nyaya, Mimamsa and Dharmashastra. If the Upavedas are added, how many branches of learning are there?`,
      answer: '18',
      solution: [String.raw`14 + 4 Upavedas = 18 (ashtadasha vidya).`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks1-s9',
      prompt: String.raw`Name the Jain doctrine that reality has many aspects and no single viewpoint captures all of it. (one word)`,
      answer: 'anekantavada',
      text: true,
      accept: ['anekantvad', 'anekantavad', 'anekanta', 'anekantvada', 'anekantwad'],
      solution: [String.raw`Anekantavada, "many-sidedness", illustrated by the blind men and the elephant.`],
    },
    {
      type: 'short', level: 'hard',
      id: 'iks1-s10',
      prompt: String.raw`Which Upanishad divides knowledge into para vidya and apara vidya? (one word)`,
      answer: 'Mundaka',
      text: true,
      accept: ['mundaka upanishad', 'mundakopanishad', 'mundak'],
      solution: [String.raw`The Mundaka Upanishad puts the four Vedas and six Vedangas under apara (lower) knowledge, and knowledge of brahman under para (higher).`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'medium',
      id: 'iks1-l1',
      prompt: String.raw`The structure of a Veda.`,
      parts: [
        { prompt: String.raw`Which layer of a Veda is the collection of hymns? (one word)`, answer: 'Samhita', text: true, accept: ['samhitas', 'sanhita'] },
        { prompt: String.raw`How many layers does each Veda have?`, answer: '4' },
        {
          prompt: String.raw`Explain the difference between shruti and smriti with one example of each.`,
          model: String.raw`Shruti means "what is heard". It is the Vedic literature (Samhitas, Brahmanas, Aranyakas, Upanishads), regarded as revealed and passed down orally word for word without change. Smriti means "what is remembered". It is literature composed by human authors and handed down, such as the Ramayana, the Mahabharata, the Puranas and the Dharmashastras. Example: the Rigveda is shruti; the Mahabharata is smriti.`,
          points: ['shruti = heard, revealed Vedic texts', 'smriti = remembered, human-composed texts', 'correct example of shruti', 'correct example of smriti'],
        },
      ],
      solution: [
        String.raw`(a), (b) Samhita → Brahmana → Aranyaka → Upanishad: four layers.`,
        String.raw`(c) Shruti is kept exactly; smriti can be retold and expanded.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks1-l2',
      prompt: String.raw`The Darshanas.`,
      parts: [
        {
          prompt: String.raw`List the six astika darshanas in their usual pairs, with the founder and one key idea of each.`,
          model: String.raw`Nyaya (Gautama): rules of logic and valid knowledge. Vaisheshika (Kanada): categories of reality and indivisible atoms (paramanu). Samkhya (Kapila): two realities, purusha and prakriti, and three gunas. Yoga (Patanjali): discipline and stilling of the mind through eight limbs. Mimamsa (Jaimini): interpretation of Vedic sentences and duties. Vedanta (Badarayana): the nature of brahman, developed by Advaita, Vishishtadvaita and Dvaita.`,
          points: ['three pairs correctly grouped', 'correct founders', 'a key idea for Nyaya and Vaisheshika', 'a key idea for Samkhya and Yoga', 'a key idea for Mimamsa and Vedanta'],
        },
        {
          prompt: String.raw`What makes a school nastika? Name the three nastika schools and give one teaching of each.`,
          model: String.raw`A nastika school does not accept the authority of the Vedas. Charvaka: only perception is a valid means of knowledge; there is no life after death. Buddhism: the Four Noble Truths and the Middle Path; everything arises from causes. Jainism: ahimsa (non-violence) and anekantavada (many-sidedness of truth).`,
          points: ['rejects Vedic authority', 'Charvaka with a correct teaching', 'Buddhism with a correct teaching', 'Jainism with a correct teaching'],
        },
      ],
      solution: [
        String.raw`Remember the pairs: Nyaya-Vaisheshika, Samkhya-Yoga, Mimamsa-Vedanta.`,
        String.raw`Astika / nastika is about accepting the Vedas, not about belief in God: Samkhya and Mimamsa, for example, are astika but do not centre on a creator God.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks1-l3',
      prompt: String.raw`Nyaya logic.`,
      parts: [
        {
          prompt: String.raw`Write the five-membered inference (panchavayava) for "There is fire on the hill", naming each member.`,
          model: String.raw`Pratijna: The hill has fire. Hetu: Because it has smoke. Udaharana: Wherever there is smoke there is fire, as in a kitchen. Upanaya: This hill has smoke, which always goes with fire. Nigamana: Therefore the hill has fire.`,
          points: ['pratijna (claim)', 'hetu (reason)', 'udaharana (rule with example)', 'upanaya (application)', 'nigamana (conclusion)'],
        },
        { prompt: String.raw`What is a fallacious reason called in Nyaya? (one word)`, answer: 'hetvabhasa', text: true, accept: ['hetvabhas', 'hetwabhasa', 'hetvaabhaasa'] },
        {
          prompt: String.raw`Name the three corners of the knowledge triangle and say what each means.`,
          model: String.raw`Pramata is the knower, the person who knows. Pramana is the means of knowing, such as perception or inference. Prameya is the object that is known. When the three work properly, the result is prama, valid knowledge.`,
          points: ['pramata = knower', 'pramana = means of knowledge', 'prameya = object known'],
        },
      ],
      solution: [
        String.raw`(a) The order matters: claim, reason, rule with example, application, conclusion.`,
        String.raw`(b) Hetvabhasa means "a reason that only looks like a reason".`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'iks1-l4',
      prompt: String.raw`Studying IKS critically.`,
      parts: [
        {
          prompt: String.raw`A friend says "Aryabhata knew the earth rotates" and also "ancient Indians flew aeroplanes". How would you check each claim? Which one is supported by evidence?`,
          model: String.raw`For each claim I would ask what the original text says, whether there is a dated text, inscription or archaeological find to support it, and whether a later writer has exaggerated it. Aryabhata's Aryabhatiya (c. 499 CE) survives and clearly states that the earth rotates on its axis, so the first claim is supported. There is no archaeological or reliable textual evidence for ancient aeroplanes; historians of science do not accept it, so the second claim is not supported.`,
          points: ['check the original text', 'look for dated evidence (manuscripts, inscriptions, archaeology)', 'watch for later exaggeration', 'Aryabhata claim supported by the Aryabhatiya', 'aeroplane claim not supported'],
        },
        {
          prompt: String.raw`What is the purva-paksha method of debate, and why is it useful for an engineer?`,
          model: String.raw`In purva-paksha the scholar first states the opponent's position fully and fairly, then answers it (uttara-paksha) and finally gives the settled conclusion (siddhanta). For an engineer this means understanding a competing design or a reviewer's objection properly before rejecting it, which leads to better decisions and fewer blind spots.`,
          points: ['state the opposing view fairly first', 'then answer and conclude (siddhanta)', 'engineering use: weigh rival designs or objections honestly'],
        },
      ],
      solution: [
        String.raw`Good IKS study separates what texts say, what evidence shows, and what later writers added.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`IKS`, back: String.raw`Knowledge developed in the Indian subcontinent over thousands of years, kept in texts and in living practice (crafts, farming, healing).` },
    { front: String.raw`Four Vedas`, back: String.raw`Rig (hymns), Yajur (ritual formulas), Sama (melodies), Atharva (everyday life, healing). Rigveda c. 1500–1200 BCE.` },
    { front: String.raw`Four layers of a Veda`, back: String.raw`Samhita → Brahmana → Aranyaka → Upanishad (Vedanta).` },
    { front: String.raw`Upavedas`, back: String.raw`Ayurveda (medicine), Dhanurveda (archery, warfare), Gandharvaveda (music, dance), Sthapatyaveda (architecture).` },
    { front: String.raw`Six Vedangas`, back: String.raw`Shiksha (phonetics), Vyakarana (grammar), Nirukta (etymology), Chandas (metre), Kalpa (ritual, incl. Shulba Sutras), Jyotisha (astronomy).` },
    { front: String.raw`Vedic chanting pathas`, back: String.raw`Samhita (a b c d), pada (a|b|c|d), krama (ab bc cd), ghana (ab ba abc cba abc…). Cross-checking patterns catch errors.` },
    { front: String.raw`Six astika darshanas`, back: String.raw`Nyaya (Gautama), Vaisheshika (Kanada), Samkhya (Kapila), Yoga (Patanjali), Mimamsa (Jaimini), Vedanta (Badarayana).` },
    { front: String.raw`Nastika schools`, back: String.raw`Charvaka, Buddhism, Jainism: they do not accept the authority of the Vedas.` },
    { front: String.raw`Pramanas`, back: String.raw`Pratyaksha (perception), anumana (inference), upamana (comparison), shabda (testimony); + arthapatti, anupalabdhi. Charvaka 1, Nyaya 4, Advaita 6.` },
    { front: String.raw`Knowledge triangle`, back: String.raw`Pramata (knower), pramana (means), prameya (object) → prama (valid knowledge).` },
    { front: String.raw`Panchavayava`, back: String.raw`Pratijna, hetu, udaharana, upanaya, nigamana. Faulty reason = hetvabhasa.` },
    { front: String.raw`Itihasa`, back: String.raw`Ramayana (Valmiki, ~24,000 verses), Mahabharata (Vyasa, ~100,000 verses). Gita: 700 verses, 18 chapters.` },
  ],
  examSet: [
    {
      id: 'iks1-e1',
      marks: 5,
      prompt: String.raw`What are the Vedangas? Name all six and state the purpose of each in one line.`,
      model: String.raw`The Vedangas ("limbs of the Veda") are six auxiliary subjects developed to preserve, understand and apply the Vedas correctly.
1. Shiksha: phonetics, correct pronunciation of sounds and accents.
2. Vyakarana: grammar, the rules for forming words and sentences (Panini).
3. Nirukta: etymology, explaining the meaning of difficult Vedic words (Yaska).
4. Chandas: metre, the patterns of syllables in verse (Pingala).
5. Kalpa: procedures for rituals, domestic rites and law; includes the Shulba Sutras on altar geometry.
6. Jyotisha: astronomy and time-keeping, to fix the correct time for rituals.`,
      points: ['definition: auxiliary subjects for the Vedas', 'Shiksha and Vyakarana', 'Nirukta and Chandas', 'Kalpa (with Shulba Sutras)', 'Jyotisha'],
    },
    {
      id: 'iks1-e2',
      marks: 5,
      prompt: String.raw`What is a pramana? Explain the four pramanas accepted by the Nyaya school with an example of each.`,
      model: String.raw`A pramana is a valid means of gaining knowledge. Nyaya accepts four.
1. Pratyaksha (perception): knowledge through the senses, e.g. seeing a pot in front of you.
2. Anumana (inference): knowing something through a sign that always goes with it, e.g. inferring fire on a hill from smoke.
3. Upamana (comparison): knowing a new thing by its likeness to a known thing, e.g. recognising a wild ox (gavaya) because you were told it looks like a cow.
4. Shabda (testimony): knowledge from a reliable person or text, e.g. learning a fact from a trusted teacher.`,
      points: ['definition of pramana', 'pratyaksha with example', 'anumana with example', 'upamana with example', 'shabda with example'],
    },
    {
      id: 'iks1-e3',
      marks: 5,
      prompt: String.raw`Write short notes on (a) the Puranas and (b) Niti literature.`,
      model: String.raw`(a) Puranas are encyclopaedic narrative texts; tradition counts 18 Mahapuranas such as the Vishnu, Bhagavata and Matsya Puranas. Their five traditional topics are creation, re-creation, genealogies, the ages of Manu and dynastic histories. They also preserve geography, festivals, art and customs.
(b) Niti literature teaches practical wisdom for daily life and governance. Examples: the Panchatantra (animal fables, translated into Persian, Arabic and European languages), the Hitopadesha, Vidura Niti in the Mahabharata, Bhartrihari's Nitishataka and the Tamil Thirukkural (1,330 couplets on virtue, wealth and love).`,
      points: ['18 Mahapuranas with examples', 'five topics (pancha-lakshana)', 'Puranas as store of culture and geography', 'meaning of niti', 'at least two niti examples correctly described'],
    },
    {
      id: 'iks1-e4',
      marks: 15,
      prompt: String.raw`(a) What is meant by Indian Knowledge System? Describe four characteristic features of IKS. [5]
(b) Describe the structure of the Vedic corpus: the four Vedas, the four layers of each Veda and the Upavedas. [5]
(c) Distinguish between astika and nastika darshanas and briefly describe any three darshanas. [5]`,
      model: String.raw`(a) IKS is the body of knowledge developed in the Indian subcontinent over thousands of years, in fields such as mathematics, astronomy, medicine, metallurgy, architecture, language, philosophy and governance. It survives both in texts and in living community practice. Features: a strong oral tradition with error-checking memory methods; a practical aim (knowledge for health, building, farming); long continuity of practice; a culture of debate (purva-paksha, uttara-paksha, siddhanta); and a holistic view linking the individual, society and nature.
(b) The four Vedas are the Rigveda (hymns), Yajurveda (ritual formulas), Samaveda (melodies) and Atharvaveda (everyday life and healing). Each has four layers: Samhita (hymns), Brahmana (ritual prose), Aranyaka (forest reflections) and Upanishad (philosophy). The Upavedas are applied fields: Ayurveda, Dhanurveda, Gandharvaveda and Sthapatyaveda (or Arthashastra in some lists).
(c) Astika schools accept the authority of the Vedas; nastika schools do not. Nyaya (Gautama) studies logic and valid knowledge through four pramanas. Vaisheshika (Kanada) classifies reality and holds that matter is made of indivisible atoms. Jainism (a nastika school, Mahavira) teaches ahimsa and anekantavada, the many-sidedness of truth.`,
      points: [
        'definition of IKS (texts and living practice)',
        'four valid features',
        'four Vedas with content',
        'four layers in order',
        'Upavedas',
        'astika vs nastika defined',
        'three darshanas correctly described',
      ],
    },
  ],
};

export default chapter;
