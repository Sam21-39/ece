import type { Chapter } from '../../../types';

const chapter: Chapter = {
  id: 'grammar',
  title: 'Grammar',
  blurb: 'Sentence structure, tenses, agreement, articles, prepositions, voice, narration, transformation and common errors.',
  lessons: [
    // ───────────────────────── Lesson 1 ─────────────────────────
    {
      id: 'tenses-agreement',
      title: 'Tenses and subject–verb agreement',
      steps: [
        {
          text: String.raw`A tense tells us when an action happens. There are three times (present, past, future), and each time has four forms (simple, continuous, perfect, perfect continuous). That gives 12 tense forms.
Take the verb "test":
- Present: I test / I am testing / I have tested / I have been testing
- Past: I tested / I was testing / I had tested / I had been testing
- Future: I will test / I will be testing / I will have tested / I will have been testing`,
        },
        {
          text: String.raw`Present tense, one form at a time:
- Simple present: habits and facts that are always true. "Copper conducts electricity." "We have a lab class on Tuesdays."
- Present continuous: happening right now. "The lab assistant is checking the CRO."
- Present perfect: an action in the past whose result matters now. "I have submitted the assignment." (it is submitted now)
- Present perfect continuous: started in the past and still going on. "The motor has been running for two hours."`,
        },
        {
          text: String.raw`Past tense:
- Simple past: finished at a known time in the past. "We measured the voltage yesterday."
- Past continuous: was going on when something else happened. "The power went off while we were soldering."
- Past perfect: the earlier of two past actions. "The fuse had blown before the electrician arrived." (first the fuse blew, then the electrician came)
- Past perfect continuous: went on for some time before a past moment. "The machine had been vibrating for a week before it broke down."`,
        },
        {
          text: String.raw`Future tense:
- Simple future: "The results will be declared next week."
- "be going to" for a plan or a sign you can see now: "Look at those clouds. It is going to rain."
- Future continuous: "At 10 a.m. tomorrow we will be writing the exam."
- Future perfect: completed before a future time. "By June we will have completed the project."`,
        },
        {
          text: String.raw`Four tense traps that cost marks:
1. No present perfect with a finished past time. "I have met him yesterday" ✗ → "I met him yesterday" ✓.
2. "since" + a point of time, "for" + a length of time. "since 2022", "since Monday" / "for two years", "for three hours".
3. Verbs of state (know, understand, believe, own, belong, want) are not normally used in the continuous. "I am knowing the answer" ✗ → "I know the answer" ✓.
4. In an "if" clause about the future, use the simple present, not "will". "If it will rain, the survey will be postponed" ✗ → "If it rains, the survey will be postponed" ✓.`,
        },
        {
          text: String.raw`Subject–verb agreement: a singular subject takes a singular verb, a plural subject takes a plural verb.
"The resistor is hot." / "The resistors are hot."
The verb agrees with the head noun of the subject, not with the noun that happens to stand nearest to it:
"The list of components is on the bench." (head noun = list, singular)
"The quality of these cables is poor." (head noun = quality)`,
        },
        {
          text: String.raw`More agreement rules:
- each, every, either, neither, everyone, nobody → singular verb. "Each of the students was given a helmet."
- "either … or", "neither … nor" → the verb agrees with the nearer subject. "Neither the teacher nor the students were present." / "Neither the students nor the teacher was present."
- "along with", "as well as", "together with", "with" do not change the number of the subject. "The HOD, along with the students, is visiting the plant."
- "A number of" + plural verb; "The number of" + singular verb. "A number of students are absent." / "The number of students is 60."`,
        },
        {
          text: String.raw`Last set of agreement rules:
- Uncountable nouns are singular and never take "-s": information, equipment, furniture, advice, luggage, software. "The equipment is new." (not "equipments are")
- "One of the" + plural noun + singular verb. "One of the resistors is faulty."
- Subjects that look plural but mean one thing take a singular verb: "Mathematics is my favourite subject." "The news is good." "Physics is interesting."
- An amount taken as one total is singular: "Five hundred rupees is a fair price." "Ten kilometres is a long walk."
- A collective noun acting as one unit is singular: "The committee has approved the budget."`,
        },
      ],
    },
    // ───────────────────────── Lesson 2 ─────────────────────────
    {
      id: 'articles-prepositions-modifiers',
      title: 'Articles, prepositions and modifiers',
      steps: [
        {
          text: String.raw`Articles: "a" and "an" (indefinite, any one), "the" (definite, a particular one).
Choose "a" or "an" by the first SOUND, not the first letter:
- an hour, an honest engineer (the h is silent)
- a university, a European, a one-way street (they start with a "y" or "w" sound)
- an MCB ("em"), an LED ("el"), an X-ray ("ex"), an SMS ("es")
- a PCB ("pee"), a USB port ("yoo")`,
        },
        {
          text: String.raw`Use "the":
- for something already mentioned or known to both: "I bought a multimeter. The multimeter has a 10 A range."
- for things that are unique: the sun, the earth, the Internet
- with superlatives and ordinals: the best design, the first semester
- with rivers, seas, oceans and mountain ranges: the Ganga, the Bay of Bengal, the Himalayas
- with musical instruments: She plays the sitar.`,
        },
        {
          text: String.raw`Use no article:
- before most names of people, cities and countries: Kolkata, India (but: the USA, the UK)
- before languages and subjects: "She speaks Bengali." "We study physics."
- before uncountable or plural nouns used in a general sense: "Water boils at 100 °C at sea level." "Engineers solve problems."`,
        },
        {
          text: String.raw`Prepositions of time:
- at + an exact time: at 9 a.m., at noon, at night
- on + days and dates: on Monday, on 15 August
- in + months, years, seasons, parts of the day: in July, in 2025, in winter, in the morning
- by = not later than: "Submit the report by Friday."
- since / for: see the tense lesson.`,
        },
        {
          text: String.raw`Prepositions of place: at (a point: at the gate), in (inside: in the lab), on (a surface: on the bench).
Many words take a fixed preposition. Learn them as pairs:
depend on, consist of, comply with, different from, aware of, capable of, interested in, good at, superior to, inferior to, senior to, junior to, prefer X to Y, emphasis on.
Some verbs take NO preposition: discuss (not "discuss about"), reach (not "reach at"), emphasise (not "emphasise on"), enter a room (not "enter into a room"), order a part (not "order for a part").`,
        },
        {
          text: String.raw`Modifiers. An adjective describes a noun; an adverb describes a verb, an adjective or another adverb.
"He solders careful" ✗ → "He solders carefully" ✓ (describes the verb "solders").
"The signal is real weak" ✗ → "The signal is really weak" ✓ (describes the adjective "weak").
Do not double a comparative: "more better" ✗ → "better" ✓.`,
        },
        {
          text: String.raw`Where you put a modifier changes the meaning. Look at "only":
- "Only I tested the circuit." (nobody else tested it)
- "I only tested the circuit." (I tested it, I did not repair it)
- "I tested only the circuit." (I tested the circuit and nothing else)
Put "only" just before the word it limits.`,
        },
        {
          text: String.raw`Dangling and misplaced modifiers.
Dangling: "Walking into the lab, the smell of burnt insulation was strong." The smell was not walking. Fix it by naming who did the action: "Walking into the lab, I noticed a strong smell of burnt insulation."
Misplaced: "He sold the motor to a dealer with a burnt winding." Did the dealer have the burnt winding? Move the phrase next to what it describes: "He sold the motor with a burnt winding to a dealer."`,
        },
      ],
    },
    // ───────────────────────── Lesson 3 ─────────────────────────
    {
      id: 'voice-narration',
      title: 'Active and passive voice, direct and indirect speech',
      steps: [
        {
          text: String.raw`Active voice: the subject does the action. "The technician repairs the motor."
Passive voice: the subject receives the action. "The motor is repaired by the technician."
Passive = a form of "be" + past participle (repaired, written, tested, made).
The doer ("by the technician") is often left out when it is unknown or unimportant.`,
        },
        {
          text: String.raw`Converting active to passive, step by step, for "The students will submit the report.":
1. Find the object: "the report". It becomes the new subject.
2. Keep the tense of the original verb ("will submit" is simple future), so use "will be".
3. Add the past participle: "submitted".
4. Old subject goes after "by" (optional): "by the students".
Result: "The report will be submitted by the students."`,
        },
        {
          text: String.raw`The same sentence in each tense (active → passive):
- repairs → is repaired
- is repairing → is being repaired
- repaired → was repaired
- was repairing → was being repaired
- has repaired → has been repaired
- had repaired → had been repaired
- will repair → will be repaired
- can / must / should repair → can / must / should be repaired
Perfect continuous and future continuous forms are normally not put in the passive.`,
        },
        {
          text: String.raw`Special cases:
- Pronouns change form after "by": I → me, we → us, he → him, she → her, they → them. "She wrote the report." → "The report was written by her."
- Questions stay questions: "Did you check the fuse?" → "Was the fuse checked by you?"
- Commands use "let" or "should": "Switch off the mains." → "Let the mains be switched off." or "The mains should be switched off."
- Verbs with no object (arrive, sleep, happen) have no passive.`,
        },
        {
          text: String.raw`Why engineers use the passive: in lab reports and process descriptions the action matters, not the person. "The solution was heated to 80 °C." "The readings were noted every 30 seconds."
But do not overuse it. When the doer matters, the active voice is shorter and clearer: "The committee approved the proposal."`,
        },
        {
          text: String.raw`Direct speech gives the exact words inside quotation marks: He said, "I am testing the circuit."
Indirect (reported) speech gives the meaning without quotation marks: He said that he was testing the circuit.
When the reporting verb is in the past (said, told, asked), the tense moves one step back:
- simple present → simple past (am → was)
- present continuous → past continuous
- present perfect → past perfect
- simple past → past perfect
- will → would, can → could, may → might, shall → should
Past perfect and past perfect continuous do not change. "must" usually becomes "had to" (or stays "must").`,
        },
        {
          text: String.raw`Other changes in indirect speech:
- Pronouns change to fit the speaker and listener: "I" → he/she, "you" → I/he/she/they as the meaning needs.
- Time and place words: now → then, today → that day, yesterday → the previous day, tomorrow → the next day (or the following day), ago → before, here → there, this → that.
- A universal truth stays in the present: The teacher said that light travels faster than sound.`,
        },
        {
          text: String.raw`Questions and commands:
- Yes/no question → "asked if / whether" + statement word order. He said to me, "Have you finished the experiment?" → He asked me whether I had finished the experiment.
- Wh-question → keep the wh-word, statement order. She said, "Where is the oscilloscope?" → She asked where the oscilloscope was.
- Command → told / ordered / requested + to + verb; a negative command uses "not to". The instructor said, "Do not touch the live wire." → The instructor told us not to touch the live wire.`,
        },
      ],
    },
    // ───────────────────────── Lesson 4 ─────────────────────────
    {
      id: 'transformation',
      title: 'Sentence transformation',
      steps: [
        {
          text: String.raw`Three kinds of sentences by structure:
- Simple: one main clause. "The motor stopped."
- Compound: two or more main clauses joined by and, but, or, so, yet. "The fuse blew, so the motor stopped."
- Complex: one main clause plus at least one subordinate clause (because, although, when, if, who, which, that). "The motor stopped because the fuse blew."
Transformation means changing the form without changing the meaning.`,
        },
        {
          text: String.raw`Example 1, one idea in all three forms:
- Simple: "Being ill, Ravi could not attend the lab."
- Complex: "As Ravi was ill, he could not attend the lab."
- Compound: "Ravi was ill, so he could not attend the lab."
Notice: simple uses a phrase ("being ill"), complex uses a subordinate clause ("as Ravi was ill"), compound uses two main clauses joined by "so".`,
        },
        {
          text: String.raw`Example 2, a contrast:
- Simple: "In spite of the heavy rain, the class went on."
- Complex: "Although it rained heavily, the class went on."
- Compound: "It rained heavily, but the class went on."
Never write "Although … but" together. One contrast word is enough.`,
        },
        {
          text: String.raw`Degrees of comparison: positive, comparative, superlative.
- Superlative: "Silver is the best conductor of electricity among metals."
- Comparative: "Silver is a better conductor of electricity than any other metal."
- Positive: "No other metal is as good a conductor of electricity as silver."
Note "any other": "better than any metal" would wrongly compare silver with itself.`,
        },
        {
          text: String.raw`"too … to" and "so … that":
"The signal is too weak to be detected." → "The signal is so weak that it cannot be detected."
The "too … to" sentence is negative in meaning, so the "so … that" sentence needs "cannot" / "could not".
"He is old enough to vote." → "He is so old that he can vote."`,
        },
        {
          text: String.raw`Affirmative ↔ negative, without changing meaning:
- "He is always punctual." → "He is never late."
- "Only a fool would ignore this warning." → "None but a fool would ignore this warning."
- "The bridge is strong." → "The bridge is not weak."
Interrogative ↔ assertive (a question that expects no answer):
- "Who does not know about ISRO?" → "Everybody knows about ISRO."
- "Is this the way to treat equipment?" → "This is not the way to treat equipment."`,
        },
        {
          text: String.raw`Exclamatory ↔ assertive:
"What a clever design this is!" → "This is a very clever design."
"How fast the train is moving!" → "The train is moving very fast."
Combining two simple sentences with a relative pronoun:
"Rina designed the bridge. She won an award." → "Rina, who designed the bridge, won an award."
"This is the laptop. I bought it last week." → "This is the laptop that I bought last week."`,
        },
      ],
    },
    // ───────────────────────── Lesson 5 ─────────────────────────
    {
      id: 'errors-punctuation',
      title: 'Common errors and punctuation',
      steps: [
        {
          text: String.raw`Errors examiners love (wrong → right):
- "Myself Rahul." → "I am Rahul." / "My name is Rahul."
- "I am having a laptop." → "I have a laptop."
- "We discussed about the result." → "We discussed the result."
- "Please return back the book." → "Please return the book."
- "Repeat it again." → "Repeat it."
- "I cannot cope up with the syllabus." → "I cannot cope with the syllabus."
- "One of my friend is in ECE." → "One of my friends is in ECE."`,
        },
        {
          text: String.raw`More common errors:
- "He is senior than me." → "He is senior to me."
- "Although he worked hard, but he failed." → "Although he worked hard, he failed."
- "Unless you do not study, you will fail." → "Unless you study, you will fail." ("unless" already means "if not")
- "The reason is because the supply failed." → "The reason is that the supply failed."
- "Each and every students were present." → "Each and every student was present."
- "Give me some advices." → "Give me some advice."`,
        },
        {
          text: String.raw`How to spot an error in a sentence: check in this order.
1. Subject–verb agreement
2. Tense (and since/for)
3. Articles
4. Prepositions (missing, extra or wrong)
5. Pronouns and their forms
6. Repeated meaning (return back, repeat again)
Most exam sentences have exactly one error. Find it, then rewrite the whole sentence correctly.`,
        },
        {
          text: String.raw`Punctuation, part 1:
- Full stop (.) ends a statement.
- Comma (,) separates items in a list: "voltage, current and resistance"; follows an introductory phrase: "After the test, we switched off the supply."; and sets off extra information: "Copper, which is cheap, is used for wiring."
- Semicolon (;) joins two closely related main clauses without "and/but": "The voltage dropped; the motor stalled."
- Colon (:) introduces a list or an explanation: "You need three things: a battery, a bulb and a switch."`,
        },
        {
          text: String.raw`Comma splice: two main clauses joined only by a comma.
"The voltage dropped, the motor stalled." ✗
Fix it in one of three ways:
- full stop: "The voltage dropped. The motor stalled."
- semicolon: "The voltage dropped; the motor stalled."
- conjunction: "The voltage dropped, and the motor stalled."`,
        },
        {
          text: String.raw`The apostrophe (') has two jobs.
1. Possession: the student's coat (one student), the students' coats (many students), the children's books.
2. Missing letters: it's = it is, don't = do not.
"its" (no apostrophe) is the possessive: "The transformer hummed; its core was loose."
Same trap: they're (they are) / their (belonging to them) / there (that place); you're (you are) / your.`,
        },
        {
          text: String.raw`Hyphen and capitals:
- Use a hyphen in a compound adjective before a noun: "a well-known method", "a 230-volt supply", "a step-down transformer". After the noun, usually no hyphen: "The method is well known."
- Capital letters: start of a sentence, "I", names of people, places, days, months, languages, and organisations (Monday, July, Bengali, Indian Railways). Not for seasons: "in winter".`,
        },
        {
          text: String.raw`Defining and non-defining clauses:
- Defining (no commas, "that" or "which"): "The resistor that is burnt must be replaced." It tells WHICH resistor.
- Non-defining (commas, "which", never "that"): "Copper, which is cheap, is used for house wiring." It adds extra information about copper; remove it and the sentence still makes sense.`,
        },
      ],
    },
    // ───────────────────────── Lesson 6 ─────────────────────────
    {
      id: 'sentence-structure',
      title: 'Sentence structure: parts, patterns and fragments',
      steps: [
        {
          text: String.raw`A sentence is a group of words that has a subject and a finite verb (a verb with a tense) and gives a complete thought.
The parts of a sentence:
- Subject (S): who or what the sentence is about. "The technician …"
- Verb (V): the action or state. "… repaired …"
- Object (O): who or what receives the action. "… the motor."
- Complement (C): a word that describes the subject or the object. "The output is unstable."
- Adverbial (A): where, when, how or why. "… in the workshop", "… yesterday".`,
        },
        {
          text: String.raw`English sentences are built on a few basic patterns:
- S V: "The motor stopped."
- S V O: "The technician repaired the motor."
- S V C: "The output is unstable." (C describes the subject; common after be, seem, become)
- S V A: "The lab is on the second floor."
- S V O O: "The instructor gave us a circuit diagram." (us = indirect object, a circuit diagram = direct object)
- S V O C: "The students found the test easy." (C describes the object)
- S V O A: "She put the probe in the socket."
Longer sentences are these patterns with extra phrases and clauses added.`,
        },
        {
          text: String.raw`Phrase or clause?
- A phrase has no subject + finite verb of its own: "in the lab", "after the test", "a well-designed circuit".
- A clause has a subject and a finite verb: "after we finished the test".
- A main clause can stand alone as a sentence. A subordinate clause (starting with because, although, when, if, which, who, that …) cannot.`,
        },
        {
          text: String.raw`Four kinds of sentence by purpose:
- Declarative (statement), ends with a full stop: "The fuse has blown."
- Interrogative (question), ends with a question mark: "Has the fuse blown?"
- Imperative (command or request), subject "you" is understood: "Replace the fuse."
- Exclamatory (strong feeling), ends with an exclamation mark: "What a loud bang that was!"`,
        },
        {
          text: String.raw`Two structure errors to avoid:
1. Fragment: a piece of a sentence written as if it were complete. "Because the fuse blew." ✗ (a subordinate clause alone). Fix: join it to a main clause: "The lights went out because the fuse blew."
2. Run-on: two main clauses with no punctuation or joining word. "The fuse blew the lights went out." ✗ Fix: "The fuse blew, so the lights went out." or "The fuse blew. The lights went out."`,
        },
        {
          text: String.raw`Word order rules that Indian learners often break:
- In a direct question, put the helping verb before the subject: "Why you are late?" ✗ → "Why are you late?" ✓
- In an indirect (embedded) question, keep statement order and no question mark inside: "Can you tell me where is the lab?" ✗ → "Can you tell me where the lab is?" ✓
- Adverbs of frequency (always, often, never) go before the main verb but after "be": "We always check the fuse." / "He is always late."`,
        },
      ],
    },
  ],
  questions: [
    // ───── MCQ ─────
    {
      type: 'mcq', level: 'hard',
      id: 'grammar-q01',
      prompt: String.raw`Choose the correct verb: "Neither the voltmeter nor the ammeters ___ working."`,
      choices: ['was', 'were', 'has', 'is being'],
      answer: 1,
      solution: [
        String.raw`With "neither … nor", the verb agrees with the nearer subject.`,
        String.raw`The nearer subject is "the ammeters", which is plural, so the verb is "were".`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q02',
      prompt: String.raw`Choose the correct sentence.`,
      choices: ['The equipments in the lab are new.', 'The equipment in the lab are new.', 'The equipment in the lab is new.', 'The equipments in the lab is new.'],
      answer: 2,
      solution: [
        String.raw`"Equipment" is uncountable: it has no plural "-s".`,
        String.raw`An uncountable noun takes a singular verb, so "The equipment in the lab is new."`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q03',
      prompt: String.raw`Fill in "a" or "an": "___ LED glows when it is forward biased."`,
      choices: ['A', 'An', 'Either one', 'No article'],
      answer: 1,
      solution: [
        String.raw`"LED" is read letter by letter: "el-ee-dee". It starts with a vowel sound "e".`,
        String.raw`Before a vowel sound we use "an": "An LED glows …".`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q04',
      prompt: String.raw`"She has been working at the design centre ___ 2022."`,
      choices: ['for', 'from', 'since', 'by'],
      answer: 2,
      solution: [
        String.raw`2022 is a point of time, not a length of time.`,
        String.raw`With the present perfect continuous, a point of time takes "since": "since 2022".`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q05',
      prompt: String.raw`Choose the passive form of: "The students will submit the report."`,
      choices: [
        'The report will submit by the students.',
        'The report will be submitted by the students.',
        'The report would be submitted by the students.',
        'The report will have submitted by the students.',
      ],
      answer: 1,
      solution: [
        String.raw`Object "the report" becomes the subject.`,
        String.raw`"will submit" is simple future, so the passive is "will be" + past participle "submitted".`,
        String.raw`Answer: "The report will be submitted by the students."`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q06',
      prompt: String.raw`Choose the indirect speech: He said, "I am testing the circuit."`,
      choices: [
        'He said that I am testing the circuit.',
        'He said that he is testing the circuit.',
        'He said that he was testing the circuit.',
        'He said that he had been tested the circuit.',
      ],
      answer: 2,
      solution: [
        String.raw`"I" becomes "he" because the speaker is reported in the third person.`,
        String.raw`The reporting verb "said" is past, so present continuous "am testing" moves back to past continuous "was testing".`,
        String.raw`(In everyday English "he is testing" is sometimes kept if it is still true, but exam answers follow the backshift rule.)`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q07',
      prompt: String.raw`Choose the correct sentence.`,
      choices: [
        'The HOD, along with the lab assistants, are inspecting the lab.',
        'The HOD, along with the lab assistants, is inspecting the lab.',
        'The HOD, along with the lab assistants, were inspecting the lab.',
        'The HOD, along with the lab assistants, have inspected the lab.',
      ],
      answer: 1,
      solution: [
        String.raw`"along with the lab assistants" does not change the number of the subject.`,
        String.raw`The real subject is "The HOD" (singular), so the verb is "is inspecting".`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q08',
      prompt: String.raw`Which sentence uses the apostrophe correctly?`,
      choices: [
        "The amplifier lost it's gain at high frequency.",
        "The amplifier lost its' gain at high frequency.",
        'The amplifier lost its gain at high frequency.',
        "The amplifiers' lost its gain at high frequency.",
      ],
      answer: 2,
      solution: [
        String.raw`The sentence needs the possessive "belonging to it", which is "its" with no apostrophe.`,
        String.raw`"it's" means "it is", which does not fit; "its'" is not a word.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'grammar-q09',
      prompt: String.raw`Which sentence has a dangling modifier?`,
      choices: [
        'After checking the connections, I switched on the supply.',
        'After checking the connections, the supply was switched on.',
        'I switched on the supply after checking the connections.',
        'The supply was switched on after I had checked the connections.',
      ],
      answer: 1,
      solution: [
        String.raw`In choice 2 the phrase "After checking the connections" has no doer in the main clause.`,
        String.raw`Grammatically it says the supply checked the connections, which is impossible. That is a dangling modifier.`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q10',
      prompt: String.raw`"Although the supply failed, the UPS kept the server running." This sentence is`,
      choices: ['simple', 'compound', 'complex', 'compound-complex'],
      answer: 2,
      solution: [
        String.raw`"the UPS kept the server running" is a main clause.`,
        String.raw`"Although the supply failed" is a subordinate clause (it cannot stand alone).`,
        String.raw`One main clause + one subordinate clause = complex sentence.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q11',
      prompt: String.raw`Choose the correct sentence.`,
      choices: [
        'We discussed about the project in the meeting.',
        'We discussed on the project in the meeting.',
        'We discussed the project in the meeting.',
        'We have discussed about the project in the meeting yesterday.',
      ],
      answer: 2,
      solution: [
        String.raw`"discuss" takes a direct object with no preposition: "discussed the project".`,
        String.raw`Choice 4 has two errors: "about", and present perfect with "yesterday".`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q12',
      prompt: String.raw`Transform without changing the meaning: "The current is too small to be measured with this meter."`,
      choices: [
        'The current is so small that it can be measured with this meter.',
        'The current is so small that it cannot be measured with this meter.',
        'The current is very small and is measured with this meter.',
        'The current is small enough to be measured with this meter.',
      ],
      answer: 1,
      solution: [
        String.raw`"too … to" carries a negative meaning: the current cannot be measured.`,
        String.raw`So the "so … that" form needs "cannot": "so small that it cannot be measured".`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q13',
      prompt: String.raw`"If it ___ tomorrow, the field survey will be postponed."`,
      choices: ['will rain', 'rains', 'rained', 'would rain'],
      answer: 1,
      solution: [
        String.raw`In an "if" clause about the future, English uses the simple present.`,
        String.raw`So: "If it rains tomorrow, … will be postponed."`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q14',
      prompt: String.raw`Which sentence is punctuated correctly?`,
      choices: [
        'The voltage dropped, the motor stalled.',
        'The voltage dropped; the motor stalled.',
        'The voltage dropped the motor stalled.',
        'The voltage dropped: and the motor stalled.',
      ],
      answer: 1,
      solution: [
        String.raw`Two main clauses cannot be joined by a comma alone (comma splice) or by nothing at all (run-on).`,
        String.raw`A semicolon correctly joins two closely related main clauses.`,
      ],
    },
    // ───── Short (text) ─────
    {
      type: 'short', level: 'medium',
      id: 'grammar-s01',
      prompt: String.raw`Fill in the correct form of "run": "The motor ___ for three hours now, so it is hot." (three words)`,
      answer: 'has been running',
      text: true,
      hint: 'Started in the past and still going on.',
      solution: [
        String.raw`The action started in the past and is still continuing ("for three hours now").`,
        String.raw`That is the present perfect continuous: has/have + been + -ing. The subject "the motor" is singular, so "has been running".`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s02',
      prompt: String.raw`Write the article: "The lab test took ___ hour." (one word)`,
      answer: 'an',
      text: true,
      solution: [String.raw`In "hour" the h is silent, so the word starts with a vowel sound. Use "an": "an hour".`],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s03',
      prompt: String.raw`Fill in the preposition: "The output voltage depends ___ the load current." (one word)`,
      answer: 'on',
      text: true,
      accept: ['upon'],
      solution: [String.raw`"depend" takes the fixed preposition "on" (or the formal "upon").`],
    },
    {
      type: 'short', level: 'medium',
      id: 'grammar-s04',
      prompt: String.raw`Fill in the passive of "replace": "The blown fuse ___ yesterday." (two words)`,
      answer: 'was replaced',
      text: true,
      solution: [
        String.raw`"yesterday" means simple past. The subject "the blown fuse" is singular.`,
        String.raw`Simple past passive = was/were + past participle, so "was replaced".`,
      ],
    },
    {
      type: 'short', level: 'medium',
      id: 'grammar-s05',
      prompt: String.raw`In indirect speech after "said", what does "tomorrow" usually become? (a short phrase)`,
      answer: 'the next day',
      text: true,
      accept: ['the following day', 'next day', 'the day after', 'following day'],
      solution: [String.raw`Time words shift away from the moment of speaking: tomorrow → the next day (or the following day).`],
    },
    {
      type: 'short', level: 'medium',
      id: 'grammar-s06',
      prompt: String.raw`Correct the sentence by replacing one word: "My elder brother is senior than me in college." Which word should replace "than"?`,
      answer: 'to',
      text: true,
      solution: [String.raw`"senior", "junior", "superior" and "inferior" take "to", not "than": "senior to me".`],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s07',
      prompt: String.raw`Fill in "is" or "are": "Mathematics ___ the subject Riya finds hardest."`,
      answer: 'is',
      text: true,
      solution: [String.raw`"Mathematics" looks plural but names one subject, so it takes a singular verb: "is".`],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s08',
      prompt: String.raw`Write the past participle of "write". (one word)`,
      answer: 'written',
      text: true,
      solution: [String.raw`write – wrote – written. The passive uses the past participle: "The report was written by her."`],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s09',
      prompt: String.raw`Name the punctuation mark that joins two closely related main clauses without a conjunction. (one word)`,
      answer: 'semicolon',
      text: true,
      accept: ['semi colon', 'semi-colon'],
      solution: [String.raw`A semicolon (;) joins two main clauses: "The voltage dropped; the motor stalled."`],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s10',
      prompt: String.raw`Fill in the superlative of "good": "Silver is the ___ conductor of electricity among metals." (one word)`,
      answer: 'best',
      text: true,
      solution: [String.raw`good – better – best. With "the … among metals" we need the superlative: "the best".`],
    },
    {
      type: 'short', level: 'medium',
      id: 'grammar-s11',
      prompt: String.raw`Fill in the reporting verb: Mou said to the instructor, "May I leave early?" → Mou ___ the instructor if she might leave early. (one word, past tense)`,
      answer: 'asked',
      text: true,
      solution: [
        String.raw`A question is reported with "asked". ("requested" does not fit here, because it cannot be followed by "if".)`,
        String.raw`"may" moves back to "might" because the reporting verb is past.`,
      ],
    },
    // ───── Long ─────
    {
      type: 'long', level: 'hard',
      id: 'grammar-l01',
      prompt: String.raw`Read this paragraph from a student's field-visit report. Each sentence has one or more errors.
(1) Yesterday our class visit a 132 kV substation near the college. (2) Each of the students were given a safety helmet. (3) The engineer explained us how the transformers steps down the voltage. (4) We have seen many breaker and an huge control panel. (5) Although it was very hot, but everyone enjoyed the visit.`,
      parts: [
        { prompt: String.raw`Sentence 1: write the correct form of the verb "visit". (one word)`, answer: 'visited', text: true },
        { prompt: String.raw`Sentence 2: which verb should replace "were"? (one word)`, answer: 'was', text: true },
        { prompt: String.raw`Sentence 4: which article should replace "an" before "huge"? (one word)`, answer: 'a', text: true },
        {
          prompt: String.raw`Rewrite the whole paragraph correctly.`,
          model: String.raw`Yesterday our class visited a 132 kV substation near the college. Each of the students was given a safety helmet. The engineer explained to us how the transformers step down the voltage. We saw many breakers and a huge control panel. Although it was very hot, everyone enjoyed the visit.`,
          points: [
            'visit → visited (simple past with "yesterday")',
            'were → was (after "each of")',
            'explained us → explained to us; transformers steps → transformers step',
            'have seen → saw; breaker → breakers; an huge → a huge',
            'removed "but" after "although"',
          ],
        },
      ],
      solution: [
        String.raw`(a) "Yesterday" is a finished past time, so simple past: "visited".`,
        String.raw`(b) "Each of the students" is singular: "was given".`,
        String.raw`(c) "huge" starts with a consonant sound "h", so "a huge".`,
        String.raw`(d) Other fixes: "explain" takes "to" before the listener; plural subject "transformers" takes "step"; "yesterday" needs simple past "saw"; "many" needs plural "breakers"; "although" and "but" must not be used together.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'grammar-l02',
      prompt: String.raw`A lab manual has these four sentences in the active voice:
(i) The technician is calibrating the oscilloscope.
(ii) We noted the readings every 30 seconds.
(iii) The department has bought three new function generators.
(iv) Switch off the power supply before you change the connections.`,
      parts: [
        { prompt: String.raw`Sentence (i) in the passive: type only the verb phrase (three words).`, answer: 'is being calibrated', text: true },
        { prompt: String.raw`Sentence (iii) in the passive: type only the verb phrase (three words).`, answer: 'have been bought', text: true },
        {
          prompt: String.raw`Rewrite all four sentences in the passive voice.`,
          model: String.raw`(i) The oscilloscope is being calibrated by the technician.
(ii) The readings were noted every 30 seconds (by us).
(iii) Three new function generators have been bought by the department.
(iv) Let the power supply be switched off before the connections are changed. (or: The power supply should be switched off before the connections are changed.)`,
          points: [
            '(i) is being calibrated',
            '(ii) were noted (agent "by us" may be dropped)',
            '(iii) have been bought (plural subject "generators")',
            '(iv) imperative turned with "let … be" or "should be"',
          ],
        },
        {
          prompt: String.raw`In two or three sentences, explain why the passive voice is common in lab reports.`,
          model: String.raw`In a lab report the reader cares about what was done, not who did it. The passive puts the process or the object first ("The readings were noted …") and keeps the writing impersonal and objective. The doer can be dropped because it is usually obvious or unimportant.`,
          points: ['focus on the action or process, not the doer', 'impersonal / objective tone', 'agent can be left out'],
        },
      ],
      solution: [
        String.raw`(a) Present continuous active → passive: is + being + past participle = "is being calibrated".`,
        String.raw`(b) Present perfect active with a plural new subject "three new function generators" → "have been bought".`,
        String.raw`(c) and (d): see the model answers.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'grammar-l03',
      prompt: String.raw`Read this exchange in the electrical lab.
The instructor said to Arjun, "Have you connected the earth wire?"
Arjun said, "I connected it ten minutes ago."
The instructor said, "Do not touch the terminals now."`,
      parts: [
        { prompt: String.raw`Which reporting verb should replace "said to" in the first line? (one word, past tense)`, answer: 'asked', text: true },
        { prompt: String.raw`In indirect speech, what does "ago" become? (one word)`, answer: 'before', text: true, accept: ['earlier'] },
        {
          prompt: String.raw`Write the whole exchange in indirect speech.`,
          model: String.raw`The instructor asked Arjun whether he had connected the earth wire. Arjun replied that he had connected it ten minutes before. The instructor told him not to touch the terminals then.`,
          points: [
            'question reported with "asked … whether/if" and statement word order',
            'have connected → had connected; connected → had connected',
            'ago → before; now → then',
            'command reported with "told … not to touch"',
          ],
        },
      ],
      solution: [
        String.raw`(a) A question is reported with "asked".`,
        String.raw`(b) "ago" becomes "before" because the time is now seen from a later point.`,
        String.raw`(c) Tenses move back one step (present perfect → past perfect, simple past → past perfect); the negative command becomes "told … not to + verb".`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'grammar-l04',
      prompt: String.raw`Transform each sentence as directed, without changing its meaning.
(i) The current is too small for the meter to read. (rewrite using "so … that")
(ii) Being late, Priya missed the safety briefing. (make it complex)
(iii) Although the cable was old, it carried the load. (make it compound)
(iv) Silver is the best conductor of electricity among metals. (make it comparative)
(v) Who does not know about Chandrayaan-3? (make it assertive)`,
      parts: [
        { prompt: String.raw`In your rewrite of (i), which word comes right after "so small"? (one word)`, answer: 'that', text: true },
        {
          prompt: String.raw`Write all five transformed sentences.`,
          model: String.raw`(i) The current is so small that the meter cannot read it.
(ii) As Priya was late, she missed the safety briefing.
(iii) The cable was old, but it carried the load.
(iv) Silver is a better conductor of electricity than any other metal.
(v) Everybody knows about Chandrayaan-3.`,
          points: [
            '(i) "so small that … cannot read it"',
            '(ii) subordinate clause with as / because / since',
            '(iii) two main clauses joined by "but"',
            '(iv) "better … than any other metal"',
            '(v) affirmative statement with "everybody/everyone"',
          ],
        },
      ],
      solution: [
        String.raw`(a) The pattern is "so + adjective + that + clause".`,
        String.raw`(b) Simple → complex adds a subordinate clause; complex → compound swaps "although" for "but"; superlative → comparative needs "than any other"; a rhetorical negative question becomes a positive statement.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'grammar-l05',
      prompt: String.raw`This note has no punctuation or capitals:
the multimeter is a useful instrument it can measure voltage current and resistance however its probes must be connected correctly otherwise the fuse inside may blow`,
      parts: [
        {
          prompt: String.raw`Which punctuation mark should come after "instrument" if you do not want to start a new sentence? (one word)`,
          answer: 'semicolon',
          text: true,
          accept: ['semi colon', 'semi-colon', 'colon'],
        },
        {
          prompt: String.raw`Rewrite the note with correct punctuation and capitals.`,
          model: String.raw`The multimeter is a useful instrument; it can measure voltage, current and resistance. However, its probes must be connected correctly; otherwise, the fuse inside may blow.`,
          points: [
            'capital T at the start; full stop at the end',
            'semicolon or full stop after "instrument"',
            'commas in the list "voltage, current and resistance"',
            '"However," starts a new sentence (or follows a semicolon) with a comma after it',
            '"its" kept without an apostrophe (possessive)',
          ],
        },
      ],
      solution: [
        String.raw`(a) "the multimeter is a useful instrument" and "it can measure …" are both main clauses; a semicolon joins them. A colon is also correct, because the second clause explains the first. (A full stop also works if you start a new sentence.)`,
        String.raw`(b) "its probes" means the probes belonging to the multimeter, so no apostrophe.`,
      ],
    },
    // ───── Added: harder practice ─────
    {
      type: 'mcq', level: 'hard',
      id: 'grammar-q15',
      prompt: String.raw`Only ONE of these sentences is free of errors. Which one?`,
      choices: [
        'One of the transistors in these amplifiers are damaged.',
        'The number of complaints have risen this year.',
        'A number of students have applied for the internship.',
        'Neither of the two circuits work properly.',
      ],
      answer: 2,
      solution: [
        String.raw`Check the head noun of each subject.`,
        String.raw`Choice 1: "One of the transistors" → head noun "one", singular → "is damaged". Wrong.`,
        String.raw`Choice 2: "The number of" is singular → "has risen". Wrong.`,
        String.raw`Choice 4: "Neither of the two" is singular → "works". Wrong.`,
        String.raw`Choice 3: "A number of" means "many", so a plural verb "have applied" is correct.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'grammar-q16',
      prompt: String.raw`Choose the correct indirect speech: She said to me, "Why didn't you attend the lab yesterday?"`,
      choices: [
        'She asked me why didn\'t I attend the lab yesterday.',
        'She asked me why I had not attended the lab the previous day.',
        'She told me why I did not attend the lab the previous day.',
        'She asked me that why I had not attended the lab yesterday.',
      ],
      answer: 1,
      solution: [
        String.raw`A wh-question is reported with "asked" + the wh-word + statement word order (subject before verb): "why I had not attended".`,
        String.raw`Simple past "didn't attend" moves back to past perfect "had not attended".`,
        String.raw`"yesterday" becomes "the previous day".`,
        String.raw`Choice 4 is wrong because "that" is never added before "why"; choice 1 keeps question word order; choice 3 uses "told" for a question.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'grammar-l06',
      prompt: String.raw`Each sentence below has exactly one error. Find it and correct it.
(i) Myself Sourav, a first-year student of ECE.
(ii) Unless you do not wear gloves, you will get a shock.
(iii) The reason for the delay is because the transformer failed.
(iv) Each and every components were tested before assembly.
(v) I cannot cope up with so many assignments.
(vi) The new software have many useful features.`,
      parts: [
        { prompt: String.raw`Sentence (vi): which verb should replace "have"? (one word)`, answer: 'has', text: true },
        { prompt: String.raw`Sentence (v): which word must be removed? (one word)`, answer: 'up', text: true },
        {
          prompt: String.raw`Rewrite all six sentences correctly and name the rule broken in each.`,
          model: String.raw`(i) I am Sourav, a first-year student of ECE. ("Myself" cannot be the subject.)
(ii) Unless you wear gloves, you will get a shock. ("unless" already means "if not".)
(iii) The reason for the delay is that the transformer failed. ("reason … because" repeats the meaning.)
(iv) Each and every component was tested before assembly. ("each and every" takes a singular noun and verb.)
(v) I cannot cope with so many assignments. (the verb is "cope with", not "cope up with".)
(vi) The new software has many useful features. ("software" is uncountable, so singular.)`,
          points: [
            '(i) Myself → I am',
            '(ii) "do not" removed after "unless"',
            '(iii) because → that',
            '(iv) components were → component was',
            '(v) "up" removed',
            '(vi) have → has',
          ],
        },
      ],
      solution: [
        String.raw`(a) "Software" is uncountable and takes a singular verb: "has".`,
        String.raw`(b) "cope with" is the correct phrase; "cope up with" is a common Indian-English error.`,
        String.raw`(c) Go through the error checklist: agreement, tense, articles, prepositions, pronouns, repeated meaning. Each sentence breaks one of these.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'grammar-l07',
      prompt: String.raw`Combine each pair into ONE sentence as directed.
(i) The engineer designed the circuit. She is from Durgapur. (use "who")
(ii) The rain was heavy. The match was not stopped. (use "in spite of")
(iii) The signal was very weak. We could not decode it. (use "too … to")
(iv) He repaired the radio. He also tuned it. (use "not only … but also")
(v) I bought a soldering iron. It has stopped working. (use "that" or "which")`,
      parts: [
        { prompt: String.raw`Complete your answer to (iii): "The signal was too weak ___ us to decode." (one word)`, answer: 'for', text: true },
        {
          prompt: String.raw`Write all five combined sentences.`,
          model: String.raw`(i) The engineer who designed the circuit is from Durgapur.
(ii) In spite of the heavy rain, the match was not stopped.
(iii) The signal was too weak for us to decode.
(iv) He not only repaired the radio but also tuned it.
(v) The soldering iron that I bought has stopped working.`,
          points: [
            '(i) relative clause "who designed the circuit" placed right after "the engineer"',
            '(ii) "in spite of" + noun phrase (not a full clause)',
            '(iii) "too weak for us to decode" with no "not"',
            '(iv) "not only" and "but also" before matching verbs',
            '(v) relative clause with "that/which I bought"',
          ],
        },
      ],
      solution: [
        String.raw`(a) "too … to" already carries the negative idea, so we write "too weak for us to decode" (no "not"); "for us" names who could not decode it.`,
        String.raw`(b) "in spite of" is a preposition, so it is followed by a noun phrase ("the heavy rain"), not by "the rain was heavy".`,
        String.raw`(c) In "not only … but also", put both parts before the same kind of word (here both before verbs: repaired / tuned).`,
      ],
    },
    // ───── Added: sentence structure ─────
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q17',
      prompt: String.raw`"The instructor gave the students a circuit diagram." Which pattern does this sentence follow?`,
      choices: ['S V O', 'S V C', 'S V O O', 'S V O C'],
      answer: 2,
      solution: [
        String.raw`Subject: "The instructor". Verb: "gave".`,
        String.raw`"the students" is the indirect object (who receives) and "a circuit diagram" is the direct object (what is given).`,
        String.raw`Two objects, so the pattern is S V O O.`,
      ],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'grammar-q18',
      prompt: String.raw`Which of these is a sentence fragment (not a complete sentence)?`,
      choices: [
        'The fuse blew.',
        'Because the fuse blew.',
        'The fuse blew, so the lights went out.',
        'When the fuse blew, the lights went out.',
      ],
      answer: 1,
      solution: [
        String.raw`"Because the fuse blew" is a subordinate clause. It cannot stand alone; it needs a main clause.`,
        String.raw`Fix: "The lights went out because the fuse blew."`,
      ],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'grammar-q19',
      prompt: String.raw`Choose the correct sentence.`,
      choices: [
        'Can you tell me where is the seminar hall?',
        'Can you tell me where the seminar hall is?',
        'Can you tell me where the seminar hall is located at?',
        'Can you tell me that where the seminar hall is?',
      ],
      answer: 1,
      solution: [
        String.raw`"where the seminar hall is" is an embedded (indirect) question inside a question, so it keeps statement word order: subject before verb.`,
        String.raw`Choice 1 uses question order inside; choice 3 adds an unneeded "at"; choice 4 adds "that" before "where".`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'grammar-s12',
      prompt: String.raw`"Switch off the soldering iron after use." What kind of sentence is this by purpose? (one word)`,
      answer: 'imperative',
      text: true,
      accept: ['imperative sentence', 'command'],
      solution: [String.raw`It gives a command, with the subject "you" understood, so it is an imperative sentence.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'grammar-s13',
      prompt: String.raw`"The test results made the team happy." Which word is the complement that describes the object? (one word)`,
      answer: 'happy',
      text: true,
      solution: [
        String.raw`Subject "The test results", verb "made", object "the team".`,
        String.raw`"happy" describes the object (the team), so it is the object complement. Pattern: S V O C.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Present perfect vs simple past`, back: String.raw`No present perfect with a finished time. "I met him yesterday" ✓, "I have met him yesterday" ✗.` },
    { front: String.raw`since / for`, back: String.raw`since + a point of time (since 2022, since Monday); for + a length of time (for two years).` },
    { front: String.raw`"If" clause about the future`, back: String.raw`Use the simple present, not "will": "If it rains, the survey will be postponed."` },
    { front: String.raw`Head noun rule`, back: String.raw`The verb agrees with the head noun: "The list of components is on the bench." "One of the resistors is faulty."` },
    { front: String.raw`either/neither … or/nor`, back: String.raw`The verb agrees with the nearer subject: "Neither the teacher nor the students were present."` },
    { front: String.raw`A number of / The number of`, back: String.raw`"A number of students are absent" (plural). "The number of students is 60" (singular).` },
    { front: String.raw`Uncountable nouns`, back: String.raw`information, equipment, advice, furniture, luggage, software: no "-s", singular verb. "The equipment is new."` },
    { front: String.raw`a or an?`, back: String.raw`Go by the first SOUND: an hour, an LED, an MCB; a university, a PCB, a one-way street.` },
    { front: String.raw`Verbs with no preposition`, back: String.raw`discuss, reach, emphasise, enter, order. "We discussed the result" (not "discussed about").` },
    { front: String.raw`Passive voice formula`, back: String.raw`be (in the original tense) + past participle. will repair → will be repaired; is repairing → is being repaired.` },
    { front: String.raw`Indirect speech: tense shift`, back: String.raw`After a past reporting verb move one step back: am → was, has done → had done, did → had done, will → would. Universal truths stay present.` },
    { front: String.raw`Indirect speech: time words`, back: String.raw`now → then, today → that day, yesterday → the previous day, tomorrow → the next day, ago → before, here → there.` },
    { front: String.raw`Comma splice`, back: String.raw`Two main clauses joined only by a comma ✗. Fix with a full stop, a semicolon, or ", and / but / so".` },
    { front: String.raw`Basic sentence patterns`, back: String.raw`S V, S V O, S V C, S V A, S V O O, S V O C, S V O A. "The instructor gave us a diagram" = S V O O; "They found the test easy" = S V O C.` },
    { front: String.raw`Fragment and run-on`, back: String.raw`Fragment: part of a sentence alone ("Because the fuse blew."). Run-on: two main clauses with no punctuation. Join or split them.` },
    { front: String.raw`Although … but`, back: String.raw`Never together. "Although he worked hard, he failed." or "He worked hard, but he failed."` },
  ],
  examSet: [
    {
      id: 'grammar-ex1',
      marks: 5,
      prompt: String.raw`Correct the following sentences. (5 × 1)
(i) He is working in this company since 2021.
(ii) The furnitures of the new lab is expensive.
(iii) She is more cleverer than her brother.
(iv) We reached at the station late.
(v) One of my friend have joined ISRO.`,
      model: String.raw`(i) He has been working in this company since 2021. (an action continuing from a point of time needs the present perfect continuous)
(ii) The furniture of the new lab is expensive. ("furniture" is uncountable)
(iii) She is cleverer than her brother. (no double comparative; "more clever" is also accepted)
(iv) We reached the station late. ("reach" takes no preposition)
(v) One of my friends has joined ISRO. ("one of" + plural noun + singular verb)`,
      points: [
        '(i) is working → has been working',
        '(ii) furnitures → furniture',
        '(iii) "more cleverer" → "cleverer" (or "more clever")',
        '(iv) "at" removed after "reached"',
        '(v) friend → friends and have → has',
      ],
    },
    {
      id: 'grammar-ex2',
      marks: 5,
      prompt: String.raw`Change the voice of the following sentences. (5 × 1)
(i) The lab assistant has repaired the CRO.
(ii) Who wrote this program?
(iii) Close the door.
(iv) The transformer was being tested by the engineers.
(v) They will announce the results tomorrow.`,
      model: String.raw`(i) The CRO has been repaired by the lab assistant.
(ii) By whom was this program written?
(iii) Let the door be closed.
(iv) The engineers were testing the transformer.
(v) The results will be announced (by them) tomorrow.`,
      points: [
        '(i) has been repaired',
        '(ii) "By whom was … written?" kept as a question',
        '(iii) command turned with "Let … be closed"',
        '(iv) passive changed back to active past continuous: "were testing"',
        '(v) will be announced',
      ],
    },
    {
      id: 'grammar-ex3',
      marks: 5,
      prompt: String.raw`Change into indirect speech.
The professor said to the students, "Light travels faster than sound."
Ritu said, "I will finish the project tomorrow."
The guard said to us, "Please show your ID cards."
Amit said to me, "Are you coming to the seminar?"
The mechanic said, "What a noisy motor this is!"`,
      model: String.raw`The professor told the students that light travels faster than sound.
Ritu said that she would finish the project the next day.
The guard requested us to show our ID cards.
Amit asked me whether I was coming to the seminar.
The mechanic exclaimed that it was a very noisy motor. (or: … that that was a very noisy motor.)`,
      points: [
        'universal truth kept in the present tense',
        'will → would; tomorrow → the next day; I → she',
        'polite command reported with "requested … to"',
        'yes/no question reported with "asked whether/if" and statement order',
        'exclamation reported with "exclaimed that" and "very"',
      ],
    },
    {
      id: 'grammar-ex4',
      marks: 15,
      prompt: String.raw`(a) Transform the sentences as directed. [5]
(i) As he was tired, he went to bed early. (simple)
(ii) No other metal is as malleable as gold. (superlative)
(iii) He is so weak that he cannot walk. (use "too … to")
(iv) Though the test was hard, she passed. (compound)
(v) How beautiful the campus looks! (assertive)
(b) Fill in the blanks with suitable articles or prepositions. [5]
(i) She is ___ honest engineer. (ii) He was born ___ 2006. (iii) Ice is different ___ water in density. (iv) ___ Ganga flows through Bengal. (v) We will meet ___ Monday.
(c) Write a paragraph of about 100 words on "A day in the electronics lab", using at least three sentences in the passive voice. Underline the passive verbs. [5]`,
      model: String.raw`(a) (i) Being tired, he went to bed early. (ii) Gold is the most malleable metal. (iii) He is too weak to walk. (iv) The test was hard, but she passed. (v) The campus looks very beautiful.
(b) (i) an (ii) in (iii) from (iv) The (v) on
(c) Our electronics lab session starts at 10 a.m. First, the components are issued by the lab assistant and the instructions are explained by our teacher. Today we built a full-wave rectifier. The circuit was assembled on a breadboard and the output was observed on a CRO. The readings were noted in a table every few minutes. One diode was found to be faulty, so it was replaced. At the end, the equipment was returned and the bench was cleaned. Working in the lab teaches us patience and care, which no textbook can teach.
(Passive verbs: are issued, are explained, was assembled, was observed, were noted, was found, was replaced, was returned, was cleaned.)`,
      points: [
        '(a) all five transformations correct, meaning unchanged',
        '(a) no "not" in the "too … to" sentence; no "although … but"',
        '(b) an / in / from / The / on',
        '(c) about 100 words, on topic, in a logical order',
        '(c) at least three correct passive verbs (be + past participle), underlined',
        '(c) correct tense and agreement throughout',
      ],
    },
    {
      id: 'grammar-ex5',
      marks: 15,
      prompt: String.raw`(a) Read the passage and correct the errors. Rewrite the passage. [8]
"Last week our department organise a workshop on robotics. More than fifty student was attended it. The trainer, along with his assistants, were very helpful. He explained us the working of an servo motor. Although the session was long but nobody felt bored. Everyone have learnt something new."
(b) Punctuate the following and add capital letters where needed. [4]
"after the test we packed the equipment a multimeter a CRO and two probes its case was damaged"
(c) Explain, with one example each, the difference between a defining and a non-defining relative clause. [3]`,
      model: String.raw`(a) Last week our department organised a workshop on robotics. More than fifty students attended it. The trainer, along with his assistants, was very helpful. He explained to us the working of a servo motor. Although the session was long, nobody felt bored. Everyone learnt something new. (or: Everyone has learnt something new.)
(b) After the test, we packed the equipment: a multimeter, a CRO and two probes. Its case was damaged.
(c) A defining clause tells us WHICH one we mean and has no commas: "The resistor that is burnt must be replaced." A non-defining clause only adds extra information, sits between commas and never uses "that": "Copper, which is cheap, is used for wiring." Removing it does not change which thing we mean.`,
      points: [
        '(a) organise → organised; student → students; "was attended" → attended',
        '(a) were → was (after "along with"); explained us → explained to us; an servo → a servo',
        '(a) "but" removed after "although"; have learnt → learnt / has learnt',
        '(b) comma after the introductory phrase; colon before the list; commas in the list',
        '(b) capital A and I; "Its" with no apostrophe; full stops',
        '(c) defining: identifies, no commas, that/which, with example',
        '(c) non-defining: extra information, commas, "which" not "that", with example',
      ],
    },
  ],
};

export default chapter;
