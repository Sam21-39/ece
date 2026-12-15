import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'vocabulary',
  title: 'Vocabulary',
  blurb: 'Word formation, synonyms and confusables, one-word substitutes, idioms, phrasal verbs and technical register.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'word-formation',
      title: 'Word formation',
      steps: [
        {
          text: String.raw`Most long English words are built from parts:
- root: the core meaning ("predict")
- prefix: added in front, changes the meaning ("un-")
- suffix: added at the end, usually changes the word class ("-able")
un + predict + able = unpredictable ("cannot be predicted").
If you know the parts, you can often guess a new word.`,
        },
        {
          text: String.raw`Prefixes that mean "not" or "opposite":
- un-: unknown, unstable
- in- / im- / il- / ir-: incorrect, impossible, illegal, irregular (im- before b, m, p; il- before l; ir- before r)
- dis-: disconnect, disagree
- non-: non-linear, non-conductor
- mis- (wrongly): misuse, misread
- de- (remove or reverse): decode, demodulate, defrost`,
        },
        {
          text: String.raw`Prefixes you meet in engineering:
- re- (again): rewire, recharge
- pre- (before) / post- (after): preheat, post-processing
- inter- (between): interconnect, interface
- trans- (across): transmit, transformer
- sub- (under): substation, subsystem
- semi- (half): semiconductor, semicircle
- micro- (very small): microcontroller
- multi- (many): multimeter, multiplexer
- tele- (far): telecommunication
- auto- (self): automatic
- bi- (two): bidirectional; co- (together): coaxial`,
        },
        {
          text: String.raw`Suffixes change the word class:
- nouns: -tion (amplification), -ment (measurement), -ness (thickness), -ity (conductivity), -ance / -ence (resistance, interference), -er / -or (amplifier, conductor)
- adjectives: -able / -ible (reliable, flexible), -ive (conductive), -al (electrical), -ous (hazardous), -ful (useful), -less (wireless)
- verbs: -ise / -ize (digitise), -ify (amplify), -en (strengthen)
- adverbs: -ly (efficiently)`,
        },
        {
          text: String.raw`A word family: one root, many forms. Use the form the sentence needs.
- conduct (verb) → conductor (thing or person) → conduction (process) → conductivity (property) → conductive (adjective)
- rely (verb) → reliable (adjective) → reliability (noun) → reliably (adverb)
- efficient (adjective) → efficiency (noun) → efficiently (adverb)
Example: "The ___ of this motor is 85%." needs a noun → "efficiency".`,
        },
        {
          text: String.raw`Other ways English makes new words:
- compounding: two words joined: software, feedback, bandwidth, breakdown
- conversion: same word, new class: a test → to test; to upgrade → an upgrade
- clipping: a short form: lab (laboratory), exam (examination), phone (telephone)
- blending: parts of two words: smog (smoke + fog), transistor (transfer + resistor)
- acronyms read as words: RADAR, LASER
- initialisms read letter by letter: LED, CPU, MCB`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'synonyms-antonyms-confusables',
      title: 'Synonyms, antonyms and confusable words',
      steps: [
        {
          text: String.raw`Synonyms are words with nearly the same meaning: big / large, begin / start, error / mistake.
"Nearly" matters. Synonyms are not always swappable:
- "a large amount" is fine, but "a big amount" sounds informal.
- "make a mistake" is natural; "make an error" is more formal.
In technical English some apparent synonyms are NOT the same: accuracy = how close a reading is to the true value; precision = how close repeated readings are to each other.`,
        },
        {
          text: String.raw`Antonyms are words with opposite meanings.
Some are formed with a prefix: legal → illegal, efficient → inefficient, connect → disconnect, stable → unstable.
Others are different words:
increase / decrease, amplify / attenuate, maximum / minimum, permanent / temporary, expand / contract, accept / reject, input / output, analogue / digital.`,
        },
        {
          text: String.raw`Confusable pairs, set 1:
- affect (verb, to influence) / effect (noun, a result): "Heat affects resistance. The effect is clear."
- advice (noun) / advise (verb): "Take my advice. I advise you to rest."
- practice (noun) / practise (verb) in Indian and British English: "Practice makes perfect. Practise every day."
- principal (head of a college; main) / principle (a basic rule): "the principle of superposition"
- stationary (not moving) / stationery (paper, pens)`,
        },
        {
          text: String.raw`Confusable pairs, set 2:
- lose (verb, opposite of find) / loose (adjective, not tight): "A loose wire can make you lose data."
- precede (come before) / proceed (go on)
- complement (completes something) / compliment (praise)
- discrete (separate, distinct: a discrete-time signal) / discreet (careful not to embarrass)
- economic (about the economy) / economical (not wasteful, saving money)
- continual (repeated, with breaks) / continuous (without a break)`,
        },
        {
          text: String.raw`Confusable pairs, set 3:
- fewer (countable nouns) / less (uncountable nouns): "fewer components", "less noise"
- lead (verb, present tense, rhymes with "feed") / led (its past tense): "She leads the team now; last year she led it too." Careful: the metal lead (Pb) is spelt "lead" but sounds like "led".
- ensure (make certain) / insure (take insurance)
- accept (receive, agree) / except (excluding)
- eminent (famous) / imminent (about to happen)
Tip: first decide which part of speech the sentence needs (noun, verb, adjective). That often settles it.`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'one-word-idioms-phrasal',
      title: 'One-word substitution, idioms and phrasal verbs',
      steps: [
        {
          text: String.raw`One-word substitution: replace a phrase with one exact word. Set 1:
- a list of topics to be discussed at a meeting → agenda
- a written record of what was said at a meeting → minutes
- a speech made without preparation → extempore (also impromptu)
- writing that cannot be read → illegible
- that which cannot be avoided → inevitable
- fit to be eaten → edible
- a person who is new to a job or activity → novice
- a cure for all problems → panacea`,
        },
        {
          text: String.raw`One-word substitution, set 2:
- a person who knows many languages → polyglot
- one who can use both hands equally well → ambidextrous
- a period of ten years → decade; of a hundred years → century; of a thousand years → millennium
- a place where aircraft are kept → hangar
- government by the people → democracy
- a person who leaves his or her own country to settle in another → emigrant (seen from the new country: immigrant)
- an instrument that measures electric current → ammeter
- the science of sound → acoustics`,
        },
        {
          text: String.raw`Idioms: the meaning of the whole is not the meaning of the words.
- a piece of cake: very easy
- burn the midnight oil: study or work late into the night
- call it a day: stop working for now
- back to square one: back to the start after a failure
- the ball is in your court: it is your turn to act
- cut corners: do something cheaply or carelessly to save time or money
- hit the nail on the head: say exactly the right thing
- once in a blue moon: very rarely`,
        },
        {
          text: String.raw`More idioms:
- in hot water: in trouble
- break the ice: start a conversation when people feel awkward
- get the hang of something: learn how to do it
- on the same page: agreeing; sharing the same understanding
- bite the bullet: face something unpleasant bravely
- a blessing in disguise: something that seemed bad but turned out good
Idioms are fine in conversation and informal e-mail, but avoid them in reports, formal letters and answer scripts.`,
        },
        {
          text: String.raw`Phrasal verbs = verb + particle (up, out, off, in, down …), with a new meaning.
- carry out: perform (carry out an experiment)
- set up: arrange or install (set up the apparatus)
- break down: stop working (the generator broke down)
- look into: investigate (look into the complaint)
- put off: postpone (put off the meeting)
- call off: cancel (call off the strike)
- come up with: think of (come up with a design)
- run out of: have none left (run out of solder)
- phase out: gradually stop using (phase out old meters)
- back up: make a copy of data`,
        },
        {
          text: String.raw`In formal writing a single, more precise verb often reads better than a phrasal verb:
- carry out → conduct / perform
- look into → investigate
- put off → postpone
- find out → determine / discover
- set up → install / establish
- go up → increase / rise
Example: "We carried out the test and found out the fault." → "We conducted the test and identified the fault."`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'technical-vocabulary-register',
      title: 'Technical vocabulary and register',
      steps: [
        {
          text: String.raw`Technical vocabulary: words with one exact meaning inside a subject. Many are ordinary words with a special technical meaning:
- current: everyday "present, recent"; technical "rate of flow of charge" (ampere)
- power: everyday "strength, control"; technical "rate of doing work or using energy" (watt)
- load: everyday "a weight carried"; technical "the device that draws power from a source"
- gain: technical "ratio of output to input" in an amplifier
- noise: technical "unwanted random signal"
- bias: technical "a steady DC voltage or current that sets a device's operating point"`,
        },
        {
          text: String.raw`Use the exact term, not a near one:
- Voltage (potential difference) is measured in volts; current is measured in amperes. Do not write "the current is 230 V".
- tolerance: the allowed variation from the stated value (a 100 Ω resistor with ±5% tolerance)
- efficiency: useful output ÷ input, often as a percentage
- accuracy vs precision (see the synonyms lesson)
Write an abbreviation in full the first time: "a light-emitting diode (LED)". After that, "LED" alone is fine.`,
        },
        {
          text: String.raw`Units and symbols, the standard way:
- leave a space between number and unit: 230 V, 50 Hz, 5 kΩ
- symbols are case-sensitive: kHz (not KHZ), mA (milliampere) is not MA (megaampere)
- unit names are written in lower case even when named after a person: volt, ampere, hertz, newton; only the symbol is capital: V, A, Hz, N
- symbols take no plural "s" and no full stop: 5 kg (not 5 kgs.)`,
        },
        {
          text: String.raw`Register = the level of formality. Formal register is used in reports, letters, e-mails to officials and exam answers. Informal register is for friends and chat.
Formal register:
- no contractions (do not, not don't)
- no slang or idioms ("awesome", "a piece of cake")
- precise, neutral words, not vague ones ("thing", "stuff", "a lot of", "very very")
- objective tone: report facts, not feelings`,
        },
        {
          text: String.raw`Everyday word → formal word:
- get → obtain / receive
- check → verify / examine
- need → require
- help → assist
- tell → inform
- start → begin / commence
- end → conclude
- buy → purchase
- show → demonstrate / indicate
- enough → sufficient
- about (a number) → approximately
But do not overdo it: "use" is better than "utilise" in most sentences. Clear beats fancy.`,
        },
        {
          text: String.raw`Worked example. Informal: "We got the readings and they were kind of off, so we checked the wires again and stuff. Turns out one was loose. After fixing it, the circuit worked awesome."
Formal: "The initial readings were inaccurate. On re-examining the connections, we found a loose wire. After it was tightened, the circuit performed as expected."
What changed: vague words removed ("kind of", "and stuff"), slang removed ("awesome", "turns out"), precise words added ("inaccurate", "re-examining", "performed as expected").`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q01',
      prompt: String.raw`Choose the word closest in meaning to "commence".`,
      choices: ['finish', 'begin', 'comment', 'combine'],
      answer: 1,
      solution: [String.raw`"Commence" is a formal word for "begin": "The examination will commence at 10 a.m."`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q02',
      prompt: String.raw`Choose the word opposite in meaning to "amplify" (as used for a signal).`,
      choices: ['magnify', 'attenuate', 'modulate', 'rectify'],
      answer: 1,
      solution: [
        String.raw`To amplify a signal is to make it stronger.`,
        String.raw`To attenuate a signal is to make it weaker, so "attenuate" is the antonym.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q03',
      prompt: String.raw`"Rising temperature ___ the resistance of a copper wire."`,
      choices: ['effects', 'affects', 'effect', 'affection'],
      answer: 1,
      solution: [
        String.raw`The blank needs a verb (the subject is "Rising temperature").`,
        String.raw`"affect" is the verb meaning "influence"; with a singular subject it is "affects". "effect" is normally a noun.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q04',
      prompt: String.raw`Choose the correct word: "Please collect your ___ (paper, pens, files) from the office."`,
      choices: ['stationary', 'stationery', 'stationory', 'stationaries'],
      answer: 1,
      solution: [String.raw`"stationery" (with -ery) means writing materials. "stationary" (with -ary) means not moving.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q05',
      prompt: String.raw`One word for "a written record of what was discussed and decided at a meeting":`,
      choices: ['agenda', 'minutes', 'memo', 'circular'],
      answer: 1,
      solution: [
        String.raw`The record made during or after a meeting is the "minutes".`,
        String.raw`The "agenda" is the list of topics prepared BEFORE the meeting.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q06',
      prompt: String.raw`"We stayed up all week and burnt the midnight oil before the exam." The idiom means`,
      choices: ['wasted electricity', 'studied late into the night', 'cooked at night', 'had a power cut'],
      answer: 1,
      solution: [String.raw`"Burn the midnight oil" means to work or study late into the night.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q07',
      prompt: String.raw`"The college has decided to ___ the old analogue meters over the next two years." Choose the phrasal verb meaning "gradually stop using".`,
      choices: ['phase out', 'set up', 'look into', 'carry out'],
      answer: 0,
      solution: [String.raw`"phase out" = gradually stop using. "set up" = install, "look into" = investigate, "carry out" = perform.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q08',
      prompt: String.raw`The prefix "inter-" in "interconnect" and "interface" means`,
      choices: ['inside', 'between', 'under', 'across'],
      answer: 1,
      solution: [String.raw`"inter-" means between: an interface is the boundary between two systems. ("intra-" means inside, "sub-" under, "trans-" across.)`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q09',
      prompt: String.raw`Which sentence is in a formal register suitable for a lab report?`,
      choices: [
        'The circuit worked awesome after we fixed the stuff.',
        "We didn't get proper readings 'cause of a loose wire.",
        'The readings were inaccurate because of a loose connection.',
        'The readings were kind of off, so we checked things again.',
      ],
      answer: 2,
      solution: [String.raw`Choice 3 has no slang ("awesome"), no contractions ("didn't", "'cause") and no vague words ("stuff", "kind of", "things").`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q10',
      prompt: String.raw`"A discrete-time signal" means a signal that`,
      choices: ['is kept secret', 'is defined only at separate instants of time', 'never changes', 'has no noise'],
      answer: 1,
      solution: [
        String.raw`"discrete" means separate, distinct. A discrete-time signal has values only at separate instants.`,
        String.raw`Do not confuse it with "discreet" (careful, tactful).`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q11',
      prompt: String.raw`Choose the correct sentence.`,
      choices: [
        'This design has less components than the old one.',
        'This design has fewer components than the old one.',
        'This design has lesser components than the old one.',
        'This design has few components than the old one.',
      ],
      answer: 1,
      solution: [String.raw`"components" is a countable plural noun, so use "fewer". "less" goes with uncountable nouns: less noise, less power.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q12',
      prompt: String.raw`Which of these is written in the standard SI way?`,
      choices: ['230V, 50 HZ', '230 v, 50 hz', '230 V, 50 Hz', '230 Volts., 50 Hzs'],
      answer: 2,
      solution: [String.raw`A space between number and unit, case-sensitive symbols (V, Hz), no plural "s" and no full stop after a symbol.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q13',
      prompt: String.raw`"Transistor" was formed by joining parts of two words. This process is called`,
      choices: ['clipping', 'blending', 'conversion', 'compounding'],
      answer: 1,
      solution: [
        String.raw`transfer + resistor → transistor. Joining PARTS of two words is blending (like smog = smoke + fog).`,
        String.raw`Compounding joins two WHOLE words (software); clipping shortens one word (lab).`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'vocabulary-q14',
      prompt: String.raw`In a technical sense, "precision" of an instrument means`,
      choices: [
        'how close a reading is to the true value',
        'how close repeated readings are to each other',
        'the largest value it can measure',
        'how cheap the instrument is',
      ],
      answer: 1,
      solution: [String.raw`Precision = closeness of repeated readings to each other. Closeness to the true value is accuracy.`],
    },
    // ───── Short (text) ─────
    {
      type: 'short', level: 'easy',
      id: 'vocabulary-s01',
      prompt: String.raw`One word for "writing that cannot be read".`,
      answer: 'illegible',
      text: true,
      solution: [String.raw`il- (not) + legible (readable) = illegible.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'vocabulary-s02',
      prompt: String.raw`Write the noun form of "efficient". (one word)`,
      answer: 'efficiency',
      text: true,
      solution: [String.raw`efficient (adjective) → efficiency (noun) → efficiently (adverb). "The efficiency of the motor is 85%."`],
    },
    {
      type: 'short', level: 'easy',
      id: 'vocabulary-s03',
      prompt: String.raw`Write the opposite of "regular" using a prefix. (one word)`,
      answer: 'irregular',
      text: true,
      solution: [String.raw`Before a word starting with r, the "not" prefix in- becomes ir-: irregular.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'vocabulary-s04',
      prompt: String.raw`One word for "a speech made without any preparation".`,
      answer: 'extempore',
      text: true,
      accept: ['impromptu', 'extempore speech'],
      solution: [String.raw`An unprepared speech is extempore (also called impromptu).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s05',
      prompt: String.raw`Give one formal verb for the phrasal verb "put off" (as in "put off the meeting").`,
      answer: 'postpone',
      text: true,
      accept: ['defer'],
      solution: [String.raw`"put off" = postpone (or defer): "The meeting has been postponed to Monday."`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s06',
      prompt: String.raw`Fill in "practice" or "practise": "You must ___ soldering before the lab exam."`,
      answer: 'practise',
      text: true,
      solution: [String.raw`The blank follows "must", so it needs a verb. In Indian and British English the verb is "practise"; "practice" is the noun.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'vocabulary-s07',
      prompt: String.raw`One word for "a person who knows many languages".`,
      answer: 'polyglot',
      text: true,
      solution: [String.raw`poly- (many) + glot (tongue) = polyglot.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s08',
      prompt: String.raw`Write the formal word for "enough", as in "There is ___ evidence." (one word)`,
      answer: 'sufficient',
      text: true,
      accept: ['adequate', 'ample'],
      solution: [String.raw`"enough" → "sufficient" (or "adequate") in formal writing.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s09',
      prompt: String.raw`Fill in "loose" or "lose": "A ___ connection can cause the meter reading to flicker."`,
      answer: 'loose',
      text: true,
      solution: [String.raw`The blank describes the noun "connection", so it needs an adjective: "loose" (not tight). "lose" is a verb.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s10',
      prompt: String.raw`What does the prefix "semi-" mean, as in "semiconductor"? (one word)`,
      answer: 'half',
      text: true,
      accept: ['partly', 'partial', 'partially'],
      solution: [String.raw`"semi-" means half or partly: a semiconductor conducts better than an insulator but much less than a conductor.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'vocabulary-s11',
      prompt: String.raw`Complete the idiom meaning "it is now your turn to act": "The ball is in your ___." (one word)`,
      answer: 'court',
      text: true,
      solution: [String.raw`"The ball is in your court" comes from tennis: the other player must now act.`],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l01',
      prompt: String.raw`A student wrote this e-mail update to the Head of Department:
"Hi Sir, we got the new oscilloscopes yesterday. They look awesome. We checked them and two are kind of not working. We need to find out what's wrong, so we'll look into it and tell you soon. Thanks a lot!"`,
      parts: [
        { prompt: String.raw`Give one formal verb for "got" in the first sentence. (one word)`, answer: 'received', text: true, accept: ['obtained', 'acquired'] },
        { prompt: String.raw`Give one formal verb for "look into". (one word)`, answer: 'investigate', text: true, accept: ['examine'] },
        {
          prompt: String.raw`Rewrite the message in a formal register.`,
          model: String.raw`Dear Sir,
The new oscilloscopes were received yesterday. On inspection, two of them were found to be faulty. We are investigating the cause and will inform you of our findings shortly.
Regards,
(name)`,
          points: [
            'formal greeting and closing (Dear Sir / Regards)',
            'no slang ("awesome", "kind of") and no contractions',
            'precise formal verbs (received, investigating, inform)',
            'states the fault clearly ("two … found to be faulty")',
          ],
        },
      ],
      solution: [
        String.raw`(a) got → received. (b) look into → investigate.`,
        String.raw`(c) Remove slang and vague words, expand contractions, use precise verbs, keep it short and factual.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l02',
      prompt: String.raw`Word formation. Fill each blank with the correct form of the word in brackets.
(i) The ___ (reliable) of the system was tested for 500 hours.
(ii) Copper has high electrical ___ (conduct). [the property]
(iii) The signal was ___ (amplify) by a factor of 10.
(iv) The new pump runs more ___ (efficient) than the old one.`,
      parts: [
        { prompt: String.raw`(i)`, answer: 'reliability', text: true },
        { prompt: String.raw`(ii)`, answer: 'conductivity', text: true },
        { prompt: String.raw`(iii)`, answer: 'amplified', text: true },
        { prompt: String.raw`(iv)`, answer: 'efficiently', text: true },
      ],
      solution: [
        String.raw`(i) After "The", a noun is needed: reliable → reliability.`,
        String.raw`(ii) The property of conducting is conductivity.`,
        String.raw`(iii) "was ___ by" is passive, so the past participle: amplified.`,
        String.raw`(iv) "runs more ___" describes a verb, so an adverb: efficiently.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l03',
      prompt: String.raw`Read the passage and answer.
"The principle of the new metro project is simple: trains must proceed only after the signal ahead turns green. Engineers have tried to ensure that a fault in one section does not effect the whole line. The design is economical, and the coaches are cooled continuously during the journey."`,
      parts: [
        { prompt: String.raw`One word in the passage is used wrongly (a confusable). Write the wrong word.`, answer: 'effect', text: true },
        { prompt: String.raw`Write the correct word that should replace it.`, answer: 'affect', text: true },
        {
          prompt: String.raw`Explain the difference between these pairs, with one example sentence each: principle / principal, proceed / precede, continuous / continual.`,
          model: String.raw`principle = a basic rule ("the principle of superposition"); principal = head of a college, or main ("The principal opened the lab").
proceed = go on ("Proceed to the next step"); precede = come before ("Theory classes precede the lab").
continuous = without a break ("a continuous supply"); continual = repeated, with breaks ("continual complaints about power cuts").`,
          points: ['principle vs principal with examples', 'proceed vs precede with examples', 'continuous vs continual with examples'],
        },
      ],
      solution: [
        String.raw`(a)–(b) "does not effect the whole line" needs a verb meaning "influence", which is "affect".`,
        String.raw`"principle", "proceed", "ensure", "economical" and "continuously" are all correct here.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l04',
      prompt: String.raw`Read this conversation between two students.
Asha: "The project review got called off, so we're back to square one with the schedule."
Neel: "Don't worry. Fixing the code was a piece of cake. Let's not cut corners now."
Asha: "Right. I'll come up with a new plan tonight."`,
      parts: [
        { prompt: String.raw`Which idiom means "very easy"? (write the idiom)`, answer: 'a piece of cake', text: true, accept: ['piece of cake'] },
        { prompt: String.raw`Give one formal verb for "called off". (one word)`, answer: 'cancelled', text: true, accept: ['canceled', 'cancel'] },
        {
          prompt: String.raw`Explain "back to square one", "cut corners" and "come up with", and say why such expressions should be avoided in a project report.`,
          model: String.raw`"back to square one" = back to the starting point after a setback. "cut corners" = do something cheaply or carelessly to save time or effort. "come up with" = think of or produce (an idea or plan).
Reports use a formal, precise register. Idioms are informal and may not be understood by every reader, and phrasal verbs often have a more exact one-word equivalent (devise, cancel), so they are avoided.`,
          points: [
            'back to square one = back to the start',
            'cut corners = do carelessly/cheaply to save time',
            'come up with = think of / devise',
            'reason: reports need formal, precise language; idioms are informal or unclear',
          ],
        },
      ],
      solution: [String.raw`(a) "a piece of cake". (b) called off → cancelled. (c) See the model answer.`],
    },
    // ───── Added: harder practice ─────
    {
      type: 'mcq', level: 'hard',
      id: 'vocabulary-q15',
      prompt: String.raw`In which sentence is the confusable word used correctly?`,
      choices: [
        'The principle of our college inaugurated the new lab.',
        "Please be discrete when you discuss a classmate's marks.",
        'Theory lectures precede the laboratory sessions.',
        'We must insure that the earthing is proper before switching on.',
      ],
      answer: 2,
      solution: [
        String.raw`Choice 1: the head of a college is the "principal", not the "principle".`,
        String.raw`Choice 2: "careful, tactful" is "discreet"; "discrete" means separate.`,
        String.raw`Choice 4: "make certain" is "ensure"; "insure" is about insurance.`,
        String.raw`Choice 3: "precede" = come before. Lectures come before the lab, so it is correct.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'vocabulary-q16',
      prompt: String.raw`In which word does the prefix "in-" NOT mean "not"?`,
      choices: ['invisible', 'inactive', 'inject', 'incomplete'],
      answer: 2,
      solution: [
        String.raw`invisible = not visible, inactive = not active, incomplete = not complete.`,
        String.raw`In "inject" the prefix "in-" means "into": to inject is to force something into a body or a circuit (inject a signal).`,
        String.raw`Lesson: the same letters can be two different prefixes. Check the meaning, not just the spelling.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'vocabulary-q17',
      prompt: String.raw`Choose the best formal version of: "We need to check if the stuff we bought is good enough."`,
      choices: [
        'We need to check if the things we bought are okay.',
        'We must verify whether the purchased components are adequate.',
        'It is required to be verified by us whether the purchased stuff is of sufficient goodness.',
        'We gotta make sure the stuff is fine.',
      ],
      answer: 1,
      solution: [
        String.raw`Choices 1 and 4 keep informal words ("things", "okay", "gotta", "stuff").`,
        String.raw`Choice 3 sounds formal at first but is wordy, keeps "stuff" and invents "sufficient goodness". Formal does not mean long.`,
        String.raw`Choice 2 replaces each informal word with a precise one: need to check → must verify, stuff → components, good enough → adequate.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l05',
      prompt: String.raw`One-word substitution. Give one word for each, then use it in a sentence of your own.
(i) a cure for all problems
(ii) one who is new to a job or activity
(iii) a period of a thousand years
(iv) the science of sound
(v) one who can use both hands equally well`,
      parts: [
        { prompt: String.raw`(i) one word`, answer: 'panacea', text: true },
        { prompt: String.raw`(ii) one word`, answer: 'novice', text: true, accept: ['beginner', 'newcomer', 'tyro'] },
        { prompt: String.raw`(iii) one word`, answer: 'millennium', text: true },
        { prompt: String.raw`(iv) one word`, answer: 'acoustics', text: true },
        { prompt: String.raw`(v) one word`, answer: 'ambidextrous', text: true },
        {
          prompt: String.raw`Use each of the five words in a sentence that shows its meaning.`,
          model: String.raw`(i) Automation is useful, but it is not a panacea for every problem in a factory.
(ii) As a novice, Rohan asked the senior technician to check his soldering.
(iii) The first millennium of the Common Era ended in the year 1000.
(iv) The acoustics of the new auditorium are so good that no microphone is needed.
(v) Being ambidextrous, she can write on the board with either hand.`,
          points: [
            'each word spelt correctly',
            'each sentence makes the meaning clear from context',
            'grammar of each sentence correct',
          ],
        },
      ],
      solution: [
        String.raw`(i) panacea (pan = all, akos = cure). (ii) novice. (iii) millennium (mille = thousand; note the double l and double n). (iv) acoustics. (v) ambidextrous (ambi = both).`,
        String.raw`A good sentence makes the meaning clear: a reader who did not know the word could guess it from the sentence.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l06',
      prompt: String.raw`Many everyday words have a special meaning in electronics. Consider "current", "load", "gain" and "noise".`,
      parts: [
        {
          prompt: String.raw`For each word give its everyday meaning and its technical meaning.`,
          model: String.raw`current: everyday = present or recent ("current affairs"); technical = rate of flow of electric charge, measured in amperes.
load: everyday = a weight that is carried; technical = the device or circuit that draws power from a source.
gain: everyday = an increase or profit; technical = the ratio of output to input of an amplifier (often in dB).
noise: everyday = an unpleasant loud sound; technical = an unwanted random signal mixed with the wanted signal.`,
          points: ['current: both meanings', 'load: both meanings', 'gain: both meanings', 'noise: both meanings'],
        },
        {
          prompt: String.raw`Write a short paragraph (4 to 5 sentences) describing an amplifier test, using all four words in their technical sense.`,
          model: String.raw`The amplifier was tested with a 1 kHz input signal of 10 mV. A 1 kΩ resistor was connected as the load, and the output voltage was measured on a CRO. The voltage gain was found to be about 50. At higher input levels the output current rose and the waveform began to clip. Some noise was visible on the trace, which was reduced by using shielded cables.`,
          points: [
            'all four words used in the technical sense',
            'formal register, no slang or contractions',
            'units written correctly with a space (10 mV, 1 kΩ)',
          ],
        },
      ],
      solution: [
        String.raw`(a) The trick is to keep both meanings in mind and pick the one the context needs.`,
        String.raw`(b) In technical writing use the exact term with its unit: current in amperes, gain as a ratio or in dB.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'vocabulary-l07',
      prompt: String.raw`A student's lab notebook says:
"we set up the circuit with a 10 kohms resistor and a 9 volts battery. then we found out the current, it came out to be like 0.9 MA. we went over the readings again cause they looked a bit off. turns out the meter was set to the wrong range lol."`,
      parts: [
        {
          prompt: String.raw`List the vocabulary and unit errors in the note and correct each one.`,
          model: String.raw`set up → assembled / connected; found out → measured / determined; went over → re-checked / verified; "like", "a bit off", "turns out", "lol", "cause" → remove (slang or informal).
Units: "10 kohms" → 10 kΩ; "9 volts" → 9 V; "0.9 MA" → 0.9 mA (MA means megaampere, which is absurd here).`,
          points: [
            'phrasal verbs replaced by precise verbs',
            'slang and vague words identified',
            'kΩ and V written as symbols with a space',
            'MA corrected to mA, with the reason (case-sensitive prefixes)',
          ],
        },
        {
          prompt: String.raw`Rewrite the note as a formal paragraph for a lab report.`,
          model: String.raw`The circuit was assembled with a 10 kΩ resistor and a 9 V battery. The current was measured as 0.9 mA. As the readings appeared inaccurate, they were re-checked, and the multimeter was found to be set to the wrong range. After the range was corrected, the readings were consistent with the expected value.`,
          points: [
            'formal register, no slang or contractions',
            'capital letters and complete sentences',
            'correct units and symbols',
            'clear cause and correction stated',
          ],
        },
      ],
      solution: [
        String.raw`Check three things in technical writing: precise verbs, no informal words, and correct unit symbols.`,
        String.raw`Note that $V = IR$ gives $9/10\,000 = 0.0009$ A $= 0.9$ mA, so mA (milli) is the only sensible prefix.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Root, prefix, suffix`, back: String.raw`un + predict + able = unpredictable. The prefix changes the meaning; the suffix usually changes the word class.` },
    { front: String.raw`in- / im- / il- / ir-`, back: String.raw`All mean "not": incorrect, impossible (before b, m, p), illegal (before l), irregular (before r).` },
    { front: String.raw`Word family of "conduct"`, back: String.raw`conduct (verb), conductor (thing), conduction (process), conductivity (property), conductive (adjective).` },
    { front: String.raw`Accuracy vs precision`, back: String.raw`Accuracy = closeness to the true value. Precision = closeness of repeated readings to each other.` },
    { front: String.raw`affect / effect`, back: String.raw`affect = verb (influence); effect = noun (result). "Heat affects resistance. The effect is clear."` },
    { front: String.raw`principle / principal`, back: String.raw`principle = a basic rule (principle of superposition); principal = head of a college, or main.` },
    { front: String.raw`discrete / discreet`, back: String.raw`discrete = separate (discrete-time signal); discreet = careful, tactful.` },
    { front: String.raw`fewer / less`, back: String.raw`fewer + countable plural (fewer components); less + uncountable (less noise).` },
    { front: String.raw`practice / practise`, back: String.raw`Indian and British English: practice = noun, practise = verb. "Practise daily; practice makes perfect."` },
    { front: String.raw`agenda / minutes`, back: String.raw`agenda = list of topics BEFORE a meeting; minutes = written record AFTER it.` },
    { front: String.raw`Phrasal verb → formal verb`, back: String.raw`carry out → conduct, look into → investigate, put off → postpone, find out → determine, set up → install, call off → cancel.` },
    { front: String.raw`Formal register`, back: String.raw`No contractions, no slang or idioms, no vague words (stuff, a lot of), objective tone. Clear beats fancy.` },
    { front: String.raw`Writing units`, back: String.raw`Space between number and unit (230 V); case-sensitive symbols (mA ≠ MA, kHz not KHZ); no plural s, no full stop (5 kg).` },
    { front: String.raw`Blending vs compounding vs clipping`, back: String.raw`blending: parts of two words (transistor); compounding: two whole words (software); clipping: shortening (lab).` },
  ],
  examSet: [
    {
      id: 'vocabulary-ex1',
      marks: 5,
      prompt: String.raw`Give one word for each of the following. (5 × 1)
(i) a list of items to be discussed at a meeting
(ii) that which cannot be read
(iii) fit to be eaten
(iv) a person who leaves his or her country to settle in another
(v) government by the people`,
      model: String.raw`(i) agenda (ii) illegible (iii) edible (iv) emigrant (v) democracy`,
      points: ['agenda', 'illegible', 'edible', 'emigrant (not immigrant)', 'democracy'],
    },
    {
      id: 'vocabulary-ex2',
      marks: 5,
      prompt: String.raw`Use each pair of words in separate sentences to bring out the difference in meaning: (i) lose / loose (ii) stationary / stationery (iii) economic / economical (iv) complement / compliment (v) eminent / imminent`,
      model: String.raw`(i) Do not lose your ID card. / A loose wire caused the spark.
(ii) The bus was stationary at the signal. / Buy the stationery from the college store.
(iii) India's economic growth depends on industry. / LED bulbs are more economical than incandescent bulbs.
(iv) The software is a good complement to the hardware kit. / The examiner paid her a compliment on her presentation.
(v) An eminent scientist addressed the seminar. / Seeing the dark clouds, we knew rain was imminent.`,
      points: [
        'lose (verb) vs loose (adjective)',
        'stationary (not moving) vs stationery (writing materials)',
        'economic (of the economy) vs economical (saving money)',
        'complement (completes) vs compliment (praise)',
        'eminent (famous) vs imminent (about to happen)',
      ],
    },
    {
      id: 'vocabulary-ex3',
      marks: 5,
      prompt: String.raw`Write short notes, with one example each, on (a) phrasal verbs and (b) idioms, and say where each is suitable.`,
      model: String.raw`(a) A phrasal verb is a verb plus a particle (up, out, off, into …) that together have a new meaning, for example "carry out" (perform), "break down" (stop working), "put off" (postpone): "The generator broke down during the test." Phrasal verbs are common in speech; in formal writing a single precise verb is often better ("conducted" for "carried out").
(b) An idiom is a fixed expression whose meaning cannot be worked out from its words, for example "burn the midnight oil" (study late into the night) or "a piece of cake" (very easy). Idioms make conversation lively but should be avoided in reports, formal letters and answer scripts.`,
      points: [
        'phrasal verb defined (verb + particle, new meaning)',
        'phrasal verb example used correctly',
        'idiom defined (meaning not from the words)',
        'idiom example used correctly',
        'suitability: informal speech vs formal writing',
      ],
    },
    {
      id: 'vocabulary-ex4',
      marks: 15,
      prompt: String.raw`(a) Fill in the blanks with the correct form of the word in brackets. [5]
(i) The ___ (measure) was repeated three times. (ii) Rubber is a poor ___ (conduct). (iii) The data was ___ (digit) before transmission. (iv) The engine works ___ (reliable) in winter. (v) Safety is of great ___ (important).
(b) Rewrite the following informal message in a formal register. [6]
"Hey, the lab's projector is kinda broken again. Pls get someone to fix it asap cause we've got a seminar on Friday. Thanks a ton!"
(c) Write a short note on the importance of using exact technical terms in engineering writing. [4]`,
      model: String.raw`(a) (i) measurement (ii) conductor (iii) digitised / digitized (iv) reliably (v) importance
(b) Dear Sir/Madam,
The projector in the laboratory is not working again. As a seminar is scheduled for Friday, I request you to arrange for its repair at the earliest.
Thank you.
Yours faithfully,
(name)
(c) In engineering, one word must mean one thing to every reader. Everyday words such as "current" or "load" have exact technical meanings, and a near word can change the meaning: accuracy is not precision, and voltage is not current. Exact terms with correct units (230 V, 5 mA) prevent costly mistakes in design, testing and maintenance, and make reports clear to readers anywhere in the world. Abbreviations should be written in full the first time they appear.`,
      points: [
        '(a) measurement, conductor, digitised, reliably, importance',
        '(b) formal salutation and closing',
        '(b) no slang, abbreviations like "pls/asap" or contractions',
        '(b) problem, reason (Friday seminar) and request stated politely',
        '(c) one term = one meaning; examples of exact terms',
        '(c) correct units and expanded abbreviations; why it matters (safety, cost, clarity)',
      ],
    },
    {
      id: 'vocabulary-ex5',
      marks: 15,
      prompt: String.raw`(a) Give one synonym and one antonym for each: increase, permanent, accept, maximum, expand. [5]
(b) Replace each phrasal verb with a single formal verb and rewrite the sentence. [5]
(i) We carried out the experiment twice. (ii) The committee looked into the complaint. (iii) They called off the strike. (iv) Prices went up last year. (v) She came up with a new circuit design.
(c) Explain how prefixes and suffixes help an engineering student understand new words. Give at least four examples. [5]`,
      model: String.raw`(a) increase: synonym rise / grow; antonym decrease. permanent: synonym lasting; antonym temporary. accept: synonym receive / agree to; antonym reject. maximum: synonym highest / greatest; antonym minimum. expand: synonym enlarge / widen; antonym contract.
(b) (i) We conducted the experiment twice. (ii) The committee investigated the complaint. (iii) They cancelled the strike. (iv) Prices rose (increased) last year. (v) She devised a new circuit design.
(c) Most technical words are built from a root plus prefixes and suffixes, so knowing the parts lets a student guess a new word. The prefix gives the meaning: "trans-" (across) in transmit and transformer, "semi-" (half) in semiconductor, "micro-" (very small) in microcontroller, "multi-" (many) in multimeter, "de-" (reverse) in demodulate. The suffix gives the word class: "-tion" makes a noun (amplification), "-ity" a property (conductivity), "-ive" an adjective (conductive), "-ify" a verb (amplify). So from "conduct" a student can understand conductor, conduction and conductivity without a dictionary.`,
      points: [
        '(a) five correct synonym–antonym pairs',
        '(b) conducted, investigated, cancelled, rose/increased, devised',
        '(c) prefixes carry meaning, with examples',
        '(c) suffixes change word class, with examples',
        '(c) at least four correct examples and a word-family illustration',
      ],
    },
  ],
};

export default chapter;
