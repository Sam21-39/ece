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
- lead (present tense, rhymes with "feed"; also the metal Pb) / led (past tense of lead): "She led the team."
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
      id: 'vocabulary-q12',
      prompt: String.raw`Which of these is written in the standard SI way?`,
      choices: ['230V, 50 HZ', '230 v, 50 hz', '230 V, 50 Hz', '230 Volts., 50 Hzs'],
      answer: 2,
      solution: [String.raw`A space between number and unit, case-sensitive symbols (V, Hz), no plural "s" and no full stop after a symbol.`],
    },
    {
      type: 'mcq', level: 'easy',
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
      type: 'mcq', level: 'easy',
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
      type: 'short', level: 'medium',
      id: 'vocabulary-s01',
      prompt: String.raw`One word for "writing that cannot be read".`,
      answer: 'illegible',
      text: true,
      solution: [String.raw`il- (not) + legible (readable) = illegible.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s02',
      prompt: String.raw`Write the noun form of "efficient". (one word)`,
      answer: 'efficiency',
      text: true,
      solution: [String.raw`efficient (adjective) → efficiency (noun) → efficiently (adverb). "The efficiency of the motor is 85%."`],
    },
    {
      type: 'short', level: 'medium',
      id: 'vocabulary-s03',
      prompt: String.raw`Write the opposite of "regular" using a prefix. (one word)`,
      answer: 'irregular',
      text: true,
      solution: [String.raw`Before a word starting with r, the "not" prefix in- becomes ir-: irregular.`],
    },
    {
      type: 'short', level: 'medium',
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
      type: 'short', level: 'medium',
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
      type: 'short', level: 'medium',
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
  ],
};

export default chapter;
