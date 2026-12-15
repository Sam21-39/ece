import type { Chapter } from '../../../types';

// Join lines of a model format (CV, cover letter, script) into one text block.
const L = (...lines: string[]) => lines.join('\n');

const chapter: Chapter = {
  id: 'speaking-career',
  title: 'Speaking, Listening and Career Skills',
  blurb: 'Pronunciation, listening, group discussion, interviews, presentations, CV and cover letter.',
  lessons: [
    {
      id: 'pronunciation',
      title: 'Pronunciation: stress, sounds and intonation',
      steps: [
        {
          text: L(
            `How this lesson writes sounds: we split a word into syllables and put the STRESSED syllable in capitals.`,
            `engineer → en-gi-NEER`,
            `circuit → SUR-kit`,
            `The stressed syllable is said a little louder, longer and higher than the others.`,
          ),
        },
        {
          text: L(
            `Word stress changes with the suffix. Learn these families:`,
            `PHO-to-graph → pho-TOG-ra-pher → pho-to-GRAPH-ic`,
            `e-CON-o-my → e-co-NOM-ic`,
            `e-LEC-tric → e-lec-TRIC-i-ty`,
            `Getting the stress wrong confuses a listener more than a slightly wrong vowel.`,
          ),
        },
        {
          text: L(
            `Three useful stress rules:`,
            `1. Words ending in -tion, -sion, -ical, -ity: stress the syllable just BEFORE the ending. Words ending in -ic: stress the second-to-last syllable.`,
            `   com-mu-ni-CA-tion, TECH-ni-cal, e-lec-TRIC-i-ty; e-lec-TRON-ic, e-LEC-tric`,
            `2. Words ending in -eer, -ee, -ese: stress the ending itself (a few exceptions, such as com-MIT-tee and COF-fee).`,
            `   en-gi-NEER, em-ploy-EE, Jap-a-NESE`,
            `3. Two-syllable words used as noun and verb: noun stresses the first, verb the second.`,
            `   a RE-cord / to re-CORD;  a PRE-sent / to pre-SENT;  an OB-ject / to ob-JECT`,
          ),
        },
        {
          text: L(
            `Silent letters (written but not spoken):`,
            `b: debt, doubt, subtle, climb`,
            `k: knowledge, knife`,
            `p: psychology, receipt`,
            `n: column, autumn`,
            `s: island, aisle`,
            `d: Wednesday`,
          ),
        },
        {
          text: L(
            `The -ed ending has three sounds:`,
            `/t/ after a voiceless sound (p, k, f, s, sh, ch): walked → wawkt, fixed → fikst`,
            `/d/ after a voiced sound (vowels, b, g, v, z, l, m, n, r): played → playd, called → cawld`,
            `/id/ (extra syllable) after t or d: wanted → WON-tid, needed → NEE-did`,
            `Do not say "walk-ed" with an extra syllable.`,
          ),
        },
        {
          text: L(
            `Pairs that Indian speakers often merge; keep them apart:`,
            `ship / sheep (short i vs long ee)`,
            `full / fool (short u vs long oo)`,
            `vest / west (v: teeth on lip; w: rounded lips)`,
            `The plural -s also has three sounds: cats (s), dogs (z), buses (iz).`,
          ),
        },
        {
          text: L(
            `Intonation is the rise and fall of the voice across a sentence:`,
            `Falling ↘ for statements, commands and wh-questions: "Where is the lab ↘?"`,
            `Rising ↗ for yes/no questions: "Is the lab open ↗?"`,
            `A flat voice sounds bored; a falling tone at the end of a statement sounds confident.`,
          ),
        },
      ],
    },
    {
      id: 'listening',
      title: 'Listening skills',
      steps: [
        { text: `Hearing is the physical act of sound reaching the ear. Listening is active: you pay attention, understand, interpret and respond. You can hear a lecture without listening to it.` },
        {
          text: L(
            `Kinds of listening:`,
            `Informational (comprehensive): to learn facts (a lecture, instructions).`,
            `Critical (evaluative): to judge an argument (a debate, an advertisement).`,
            `Empathetic: to understand someone's feelings (a friend's problem).`,
            `Appreciative: for enjoyment (music, a story).`,
          ),
        },
        {
          text: L(
            `Barriers to listening:`,
            `Physical: noise from a generator, poor acoustics, a bad phone line.`,
            `Physiological: tiredness, hunger, a hearing problem.`,
            `Psychological: prejudice against the speaker, worry, a closed mind.`,
            `Linguistic (semantic): unfamiliar accent or jargon, words with two meanings.`,
          ),
        },
        {
          text: L(
            `Active listening: show and check that you have understood.`,
            `• Look at the speaker, nod, do not interrupt.`,
            `• Paraphrase: "So you mean the report is due on Friday, not Monday?"`,
            `• Ask questions to clarify.`,
            `• Note key points, not every word.`,
          ),
        },
        {
          text: L(
            `Listening to a lecture: listen for signposts that tell you what is coming:`,
            `"There are three types ..." → get ready for a list.`,
            `"The main point is ..." → note it.`,
            `"For example ..." → an example, optional in notes.`,
            `"To sum up ..." → the summary; check your notes against it.`,
          ),
        },
        {
          text: L(
            `Listening tasks in a lab or exam: before the audio starts, read the questions so you know what to listen for (a number, a name, a time). This is scanning by ear.`,
            `Write short forms while listening (e.g. "temp", "approx", "→" for "leads to") and complete them afterwards.`,
          ),
        },
        {
          text: L(
            `Practice. Imagine you HEAR this announcement once:`,
            `"Attention, first-year ECE students. The Basic Electrical lab test for Group A has been moved from Monday to Wednesday, at 10 a.m., in Lab 2. Please bring your lab record and a scientific calculator. Mobile phones are not allowed inside the lab."`,
            `What to note: who (Group A), what (lab test), when (Wednesday 10 a.m.), where (Lab 2), bring (record, calculator), rule (no phones).`,
            `Watch for change words such as "moved from … to", "instead of", "not … but": the NEW value is the one that counts (Wednesday, not Monday).`,
          ),
        },
      ],
    },
    {
      id: 'group-discussion',
      title: 'Group discussion (GD)',
      steps: [
        { text: `In a GD a group of candidates (often 8 to 12) discusses a topic for about 15 to 20 minutes while evaluators watch. Companies and colleges use it to see how you think and behave in a team, not just what you know.` },
        {
          text: L(
            `What evaluators look for:`,
            `Content: relevant points, facts, examples.`,
            `Communication: clear, audible, simple English.`,
            `Listening: you respond to what others say.`,
            `Leadership: you start, guide or sum up the discussion.`,
            `Teamwork and body language: calm, polite, eye contact with the whole group.`,
          ),
        },
        {
          text: L(
            `Useful roles:`,
            `Initiator: opens the GD by defining the topic and giving a direction.`,
            `Contributor: adds new points with facts and examples.`,
            `Moderator: brings the group back to the topic and invites quiet members.`,
            `Summariser: closes by summing up the main points from both sides.`,
          ),
        },
        {
          text: L(
            `Phrases that help:`,
            `To start: "Let us first understand what the topic means ..."`,
            `To agree and add: "I agree with Ravi, and I would like to add that ..."`,
            `To disagree politely: "I see your point, but the data suggests otherwise ..."`,
            `To enter: "If I may come in here ..."`,
            `To bring back: "We seem to be moving away from the topic. Coming back to ..."`,
            `To sum up: "To sum up, we discussed ... Most of us felt that ..."`,
          ),
        },
        {
          text: L(
            `Do:`,
            `• Speak early, briefly and to the point.`,
            `• Support points with an example or a figure.`,
            `• Address the group, not the evaluators.`,
            `Do not:`,
            `• Shout, interrupt rudely or attack a person.`,
            `• Repeat what has already been said.`,
            `• Stay silent for the whole GD.`,
          ),
        },
      ],
    },
    {
      id: 'interviews',
      title: 'Interviews',
      steps: [
        {
          text: L(
            `Common types of interview for engineering students:`,
            `Technical interview: subject questions (Ohm's law, a project you built).`,
            `HR interview: personality, goals, attitude, willingness to relocate.`,
            `Panel interview: several interviewers at once.`,
            `Telephonic / video interview: often a first screening.`,
            `Stress interview: deliberately pressured questions to see how you stay calm.`,
          ),
        },
        {
          text: L(
            `Before the interview:`,
            `• Read about the company: what it makes, where it works.`,
            `• Know every line of your own CV; they will ask about it.`,
            `• Revise basics of your core subjects.`,
            `• Prepare answers to common questions and say them aloud.`,
            `• Keep documents ready; arrive 15 minutes early, or test your camera and network for a video call.`,
          ),
        },
        {
          text: L(
            `"Tell me about yourself": a 60 to 90 second answer in three parts:`,
            `Present: who you are now (course, college, main interest).`,
            `Past: one or two things that prove it (a project, an internship, a result).`,
            `Future: why this role fits your next step.`,
            `Do not narrate your family history or repeat your whole CV.`,
          ),
        },
        {
          text: L(
            `For "Tell me about a time when ..." questions, use STAR:`,
            `S — Situation: where and when.`,
            `T — Task: what you had to do.`,
            `A — Action: what YOU did (say "I", not only "we").`,
            `R — Result: what happened, with a number if possible.`,
            ``,
            `Example: "In our first-year project (S), our sensor gave unstable readings two days before the demo (T). I checked the wiring and found a loose ground connection, then re-soldered it and added a capacitor (A). The readings became stable and we scored 18 out of 20 (R)."`,
          ),
        },
        {
          text: L(
            `"What is your weakness?": name a real but small weakness, then show how you are working on it.`,
            `"I used to hesitate to speak in large groups, so I joined the college debating club and now speak in every class seminar."`,
            `Avoid fake weaknesses like "I work too hard."`,
          ),
        },
        {
          text: L(
            `Body language and manners:`,
            `• Greet, wait to be offered a seat, sit straight.`,
            `• Eye contact with every panel member.`,
            `• If you do not know an answer, say so honestly and say how you would find out.`,
            `• At the end, ask one sensible question ("What would a typical first project look like?") and thank them.`,
          ),
        },
      ],
    },
    {
      id: 'presentations',
      title: 'Presentations',
      steps: [
        {
          text: L(
            `Plan first: who is the audience, what is the purpose, how much time?`,
            `A talk has three parts: introduction, body, conclusion. An old rule: "Tell them what you are going to tell them, tell them, then tell them what you told them."`,
          ),
        },
        {
          text: L(
            `A good opening (first 30 seconds):`,
            `1. Greet and introduce yourself.`,
            `2. A hook: a question, a striking fact or a short story.`,
            `3. State the purpose.`,
            `4. Give the outline.`,
            ``,
            `"Good morning. I am Arjun from ECE first year. How many of you paid an electricity bill of more than ₹2,000 last month? Today I will show how a rooftop solar panel can cut that bill. I will cover how it works, what it costs, and how long it takes to pay back."`,
          ),
        },
        {
          text: L(
            `Signposting: phrases that guide the listener through the body:`,
            `"First, let us look at ..."`,
            `"Moving on to the cost ..."`,
            `"This brings me to my last point ..."`,
            `"To sum up ..."`,
          ),
        },
        {
          text: L(
            `Slides support you; they do not replace you.`,
            `• One idea per slide, a clear title.`,
            `• Few words: a common guide is at most six bullet points of about six words each.`,
            `• Large, readable font; a simple chart instead of a table of numbers.`,
            `• Do not read the slides aloud word for word.`,
          ),
        },
        {
          text: L(
            `Delivery:`,
            `• Speak slowly and clearly; pause after key points.`,
            `• Look at different parts of the audience.`,
            `• Stand straight; use open hand gestures; do not hide behind the screen.`,
            `• Rehearse aloud with a timer at least twice.`,
          ),
        },
        {
          text: L(
            `Conclusion and questions:`,
            `• Restate the main message in one or two sentences, then thank the audience.`,
            `• For questions: listen fully, repeat or rephrase the question, answer briefly.`,
            `• If you do not know: "That is a good question. I do not have the exact figure now, but I will find out and share it with you."`,
          ),
        },
      ],
    },
    {
      id: 'cv-cover-letter',
      title: 'CV and cover letter',
      steps: [
        {
          text: L(
            `A CV (curriculum vitae) or résumé is a summary of your education, skills and experience, used to apply for a job or internship.`,
            `In Indian usage a "biodata" is different: it adds personal details such as date of birth, parents' names and religion, and is used for some government forms and for marriage proposals. For a company job, send a CV/résumé, not a biodata.`,
          ),
        },
        {
          text: L(
            `Sections of a fresher's CV:`,
            `1. Name and contact details (phone, e-mail, LinkedIn/GitHub, city)`,
            `2. Career objective or profile summary (2 lines)`,
            `3. Education`,
            `4. Technical skills`,
            `5. Projects`,
            `6. Internships / training`,
            `7. Achievements and certifications`,
            `8. Extra-curricular activities`,
            `For a fresher, keep it to one page.`,
          ),
        },
        {
          text: L(
            `Write education and experience in REVERSE CHRONOLOGICAL order: the most recent first.`,
            ``,
            `EDUCATION`,
            `B.Tech, Electronics and Communication Engineering, 2026-2030`,
            `ABC Institute of Technology (MAKAUT), Kolkata | SGPA 8.4 (Semester 1)`,
            `Class XII (WBCHSE), 2026 | 86%`,
            `Class X (WBBSE), 2024 | 91%`,
          ),
        },
        {
          text: L(
            `Describe projects with action verbs and results:`,
            `Weak: "Responsible for a line follower robot."`,
            `Strong: "Built a line-following robot with two IR sensors and an Arduino Uno; it completed the 10 m college track in 42 s."`,
            `Action verbs: built, designed, tested, led, organised, reduced, improved.`,
          ),
        },
        {
          text: L(
            `CV checklist:`,
            `• Professional e-mail address (firstname.lastname@..., not coolboy99@...).`,
            `• No photo, age or religion unless the employer asks.`,
            `• Same font and date format throughout; no spelling mistakes.`,
            `• Only true claims; you will be asked about every line.`,
          ),
        },
        {
          text: L(
            `A cover letter goes with the CV. It shows why you fit THIS job. Three paragraphs:`,
            `1. Opening: the post you are applying for and where you saw it.`,
            `2. Middle: two or three skills or experiences that match the job, with evidence.`,
            `3. Closing: request an interview; thank the reader.`,
            `If you know the reader's name, use it and close with "Yours sincerely".`,
          ),
        },
        {
          text: L(
            `Model cover letter (e-mail body):`,
            ``,
            `Subject: Application for Summer Intern (Embedded Systems), ref. SI-2027-04`,
            ``,
            `Dear Ms Kapoor,`,
            ``,
            `I am applying for the Summer Intern (Embedded Systems) position advertised on your careers page. I am a first-year B.Tech ECE student at ABC Institute of Technology, Kolkata.`,
            ``,
            `In my first semester I built a line-following robot with an Arduino Uno and IR sensors, and I completed an online course in C programming. I enjoy debugging hardware, and I work well in teams, as I showed while leading a four-member group in our college tech fest.`,
            ``,
            `My CV is attached. I would welcome the chance to discuss how I can contribute to your team.`,
            ``,
            `Yours sincerely,`,
            `Riya Sen`,
            `Phone: 98XXX XXXXX`,
          ),
        },
      ],
    },
  ],
  questions: [
    // ---------- MCQ ----------
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m01',
      prompt: `Which syllable is stressed in "photography"?`,
      choices: ['PHO (first)', 'TOG (second)', 'RA (third)', 'PHY (fourth)'],
      answer: 1,
      solution: [`pho-TOG-ra-phy. Compare PHO-to-graph and pho-to-GRAPH-ic: the stress moves with the suffix.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m02',
      prompt: `"Please keep a record of the readings." Here "record" is a noun. It is pronounced`,
      choices: ['RE-cord', 're-CORD', 'with equal stress on both syllables', 'RE-CORD with two stresses'],
      answer: 0,
      solution: [`Noun–verb pairs: the noun stresses the first syllable (a RE-cord), the verb the second (to re-CORD).`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m03',
      prompt: `Which letter is silent in "debt"?`,
      choices: ['d', 'e', 'b', 't'],
      answer: 2,
      solution: [`"debt" is said "det": the b is silent, as in "doubt".`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m04',
      prompt: `In which word is the -ed ending pronounced as an extra syllable /id/?`,
      choices: ['walked', 'played', 'needed', 'fixed'],
      answer: 2,
      solution: [`-ed is /id/ only after t or d: need → NEE-did.`, `walked and fixed end in /t/; played ends in /d/.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m05',
      prompt: `"Is the lab open today?" The voice at the end usually`,
      choices: ['falls', 'rises', 'stays flat', 'falls then rises then falls'],
      answer: 1,
      solution: [`Yes/no questions usually end with a rising tone.`, `Statements and wh-questions (where, what, why) usually fall.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m06',
      prompt: `A diesel generator outside the classroom makes it hard to follow the lecture. This is a`,
      choices: ['psychological barrier', 'physical barrier', 'semantic barrier', 'physiological barrier'],
      answer: 1,
      solution: [`Noise from the surroundings is a physical (environmental) barrier.`, `Physiological = the body (tiredness); psychological = the mind (prejudice); semantic = language.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m07',
      prompt: `Which best describes listening, as different from hearing?`,
      choices: ['Sound reaching the ear', 'An active process of attending, understanding and responding', 'Something that needs no effort', 'Remembering every word exactly'],
      answer: 1,
      solution: [`Hearing is physical; listening is active: attention, understanding, interpretation and response.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m08',
      prompt: `In a GD, one member keeps talking and you cannot get a chance. The best move is to`,
      choices: ['speak louder to take over', 'stay silent until the end', 'wait for a pause and say "If I may add to that point ..."', 'complain to the evaluator'],
      answer: 2,
      solution: [`Enter politely at a pause by linking to the last point. Shouting or complaining shows poor teamwork.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m09',
      prompt: `In an interview, the STAR method is used to answer`,
      choices: ['technical numerical problems', 'questions about a past experience ("Tell me about a time when ...")', 'questions about salary', 'questions about your family'],
      answer: 1,
      solution: [`STAR = Situation, Task, Action, Result: a structure for describing a past experience.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m10',
      prompt: `In a CV, education should be listed`,
      choices: ['from Class I upwards', 'in reverse chronological order (latest first)', 'in alphabetical order of school names', 'in any order'],
      answer: 1,
      solution: [`Most recent first: B.Tech, then Class XII, then Class X.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m11',
      prompt: `The main purpose of a cover letter is to`,
      choices: ['repeat the whole CV', 'show why you fit this particular job and request an interview', 'give your date of birth and religion', 'ask about the salary first'],
      answer: 1,
      solution: [`A cover letter matches your skills to the job, points to the CV, and asks for an interview.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m12',
      prompt: `Which is the best opening for a presentation?`,
      choices: ['"Sorry, I am not well prepared."', '"I will just read the slides."', 'A greeting, a hook question, the purpose and an outline', 'Starting straight on slide 5'],
      answer: 2,
      solution: [`Greet, hook, purpose, outline. Never apologise or announce that you will read the slides.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m13',
      prompt: `Which slide is best?`,
      choices: ['A full paragraph of 120 words', 'A title and three short bullet points', 'A table of 40 numbers', 'Six different fonts and colours'],
      answer: 1,
      solution: [`One idea per slide, few words, readable. A common guide is at most six bullets of about six words.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'speaking-career-m14',
      prompt: `"Where is the seminar hall?" is spoken with`,
      choices: ['a rising tone at the end', 'a falling tone at the end', 'no change in tone', 'stress on every word'],
      answer: 1,
      solution: [`Wh-questions (where, what, when, why, how) usually end with a falling tone.`],
    },
    // ---------- Short (text) ----------
    {
      type: 'short', level: 'medium',
      id: 'speaking-career-s01',
      prompt: `"engineer" = en-gi-neer. Which syllable is stressed? (first, second or third)`,
      answer: 'third',
      text: true,
      accept: ['3', '3rd', 'third syllable', 'neer', 'the third', 'last'],
      solution: [`Words ending in -eer stress the ending: en-gi-NEER.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s02',
      prompt: `Which letter is silent in "psychology"?`,
      answer: 'p',
      text: true,
      accept: ['the p', 'p is silent'],
      solution: [`"psychology" is said sy-KOL-o-jee: the p is silent.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'speaking-career-s03',
      prompt: `"walked" ends in which sound: t, d or id?`,
      answer: 't',
      text: true,
      accept: ['/t/', 't sound'],
      solution: [`k is voiceless, so -ed sounds /t/: "wawkt".`],
    },
    {
      type: 'short', level: 'medium',
      id: 'speaking-career-s04',
      prompt: `"economic" = e-co-nom-ic. Which syllable is stressed? (first, second, third or fourth)`,
      answer: 'third',
      text: true,
      accept: ['3', '3rd', 'third syllable', 'nom', 'the third'],
      solution: [`Words ending in -ic stress the syllable just before -ic: e-co-NOM-ic.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s05',
      prompt: `What does the interview method for "Tell me about a time when ..." questions stand for? Give the acronym.`,
      answer: 'STAR',
      text: true,
      accept: ['situation task action result', 'star method'],
      solution: [`STAR = Situation, Task, Action, Result.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s06',
      prompt: `In what order are education and experience listed in a CV? (two words)`,
      answer: 'reverse chronological',
      text: true,
      accept: ['reverse chronological order', 'reversechronological', 'latest first', 'most recent first'],
      solution: [`Reverse chronological: the most recent first.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s07',
      prompt: `What is the GD role of the person who opens the discussion by defining the topic called? (one word)`,
      answer: 'initiator',
      text: true,
      accept: ['the initiator', 'opener'],
      solution: [`The initiator opens; the summariser closes.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s08',
      prompt: `Looking at the speaker, nodding and paraphrasing ("So you mean ...?") are signs of what kind of listening? (two words)`,
      answer: 'active listening',
      text: true,
      accept: ['active'],
      solution: [`Active listening: showing and checking that you have understood.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'speaking-career-s09',
      prompt: `Phrases like "Moving on to ..." and "This brings me to my last point" are called ______ in a presentation.`,
      answer: 'signposts',
      text: true,
      accept: ['signposting', 'signpost', 'signposting language', 'signposting phrases', 'transitions', 'transition phrases'],
      solution: [`Signposts tell the audience where the talk is going.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'speaking-career-s10',
      prompt: `A cover letter starts "Dear Ms Kapoor,". Write the complimentary close.`,
      answer: 'Yours sincerely',
      text: true,
      accept: ['sincerely', 'sincerely yours'],
      solution: [`Named salutation → "Yours sincerely".`],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s11',
      prompt: `In Indian usage, which document (one word) lists personal details such as date of birth, parents' names and religion, and should not be sent for a company job instead of a CV?`,
      answer: 'biodata',
      text: true,
      accept: ['bio-data', 'bio data'],
      solution: [`A biodata adds personal details; companies expect a CV/résumé.`],
    },
    // ---------- Long (written) ----------
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l01',
      prompt: `TechNova Systems Pvt. Ltd., Bengaluru, has advertised on its careers page a six-week Summer Intern (Electronics Testing) position for first- and second-year B.Tech students, ref. TN-SI-27. They want students who know basic circuit theory, can use a multimeter and soldering iron, and work well in a team. Applications go to Mr Arvind Rao, HR Executive.`,
      parts: [
        {
          prompt: `Write a cover letter (as an e-mail body with subject line) applying for this internship. Use details of your own or invent suitable ones.`,
          model: L(
            `Subject: Application for Summer Intern (Electronics Testing), ref. TN-SI-27`,
            ``,
            `Dear Mr Rao,`,
            ``,
            `I wish to apply for the six-week Summer Intern (Electronics Testing) position advertised on the TechNova careers page. I am a first-year B.Tech ECE student at ABC Institute of Technology, Kolkata.`,
            ``,
            `In our Basic Electrical lab I have verified KCL, KVL and Thevenin's theorem, and I use a digital multimeter in every experiment. I have also soldered a small LED flasher circuit on a PCB for a college workshop. As the leader of a four-member team in our tech fest, I learnt to divide work and meet deadlines.`,
            ``,
            `My CV is attached. I would be glad to attend an interview at your convenience. Thank you for considering my application.`,
            ``,
            `Yours sincerely,`,
            `(Name)`,
            `Phone: 98XXX XXXXX | E-mail: firstname.lastname@example.com`,
          ),
          points: [
            'Specific subject line with the post and reference number',
            'Opening names the post and where it was advertised',
            'Middle matches skills to the stated needs (circuit theory, multimeter, soldering, teamwork) with evidence',
            'Closing requests an interview and mentions the attached CV',
            '"Dear Mr Rao" matched with "Yours sincerely"',
            'Formal, positive tone; no exaggerated claims',
          ],
        },
        {
          prompt: `Write the Education and Projects sections of your CV for this application.`,
          model: L(
            `EDUCATION`,
            `B.Tech, Electronics and Communication Engineering, 2026-2030`,
            `ABC Institute of Technology (MAKAUT), Kolkata | SGPA 8.4 (Semester 1)`,
            `Class XII (WBCHSE), 2026 | 86%`,
            `Class X (WBBSE), 2024 | 91%`,
            ``,
            `PROJECTS`,
            `LED flasher circuit (college workshop, Nov 2026)`,
            `• Assembled and soldered a two-transistor LED flasher on a PCB.`,
            `• Tested it with a multimeter and corrected one reversed capacitor.`,
            `Automatic street light model (team of 4, Dec 2026)`,
            `• Designed an LDR-based switching circuit that turns an LED lamp on at dusk.`,
            `• Led the team and presented the model at the college tech fest.`,
          ),
          points: [
            'Clear section headings',
            'Education in reverse chronological order (latest first)',
            'Board/university, year and marks given consistently',
            'Projects begin with action verbs and state what was done',
            'Projects relate to the internship (testing, soldering, teamwork)',
          ],
        },
      ],
      solution: [`Compare with the model answers and tick the points you covered.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l02',
      prompt: `You are at a campus interview for a Graduate Engineer Trainee post in a power distribution company.`,
      parts: [
        {
          prompt: `Write your answer (100-120 words) to "Tell me about yourself."`,
          model: `Good morning. I am Ritam Basu, a B.Tech student in Electronics and Communication Engineering at ABC Institute of Technology, Kolkata. My main interest is power electronics and how electricity reaches homes safely. Last summer I did a four-week internship at a local electrical contractor, where I helped test domestic wiring and learnt how MCBs and RCCBs protect a circuit. In college I am the coordinator of our electronics club, and I led a team that built a smart energy meter model that displays units used. I want to begin my career in power distribution because it combines field work with technology, and this trainee programme would give me exactly that experience.`,
          points: [
            'Present: course, college and main interest',
            'Past: one or two proofs (internship, project, responsibility)',
            'Future: why this role fits the next step',
            'Within 100-120 words; no family history or full CV repetition',
            'Confident, positive tone',
          ],
        },
        {
          prompt: `Using the STAR method, answer "Tell me about a time you solved a problem in a team."`,
          model: `Situation: In our first-semester project, our team of four was building an automatic street-light model for the college tech fest. Task: Two days before the fest the lamp kept flickering at dusk, and I was asked to find the fault. Action: I measured the LDR voltage with a multimeter and saw that it hovered near the switching point. I suggested adding a small hysteresis by changing one resistor, tested three values, and explained the change to the team. Result: The lamp switched cleanly, our model worked throughout the fest, and we won second prize among 25 teams.`,
          points: [
            'Situation clearly set (where, when, team)',
            'Task: the specific problem and your responsibility',
            'Action: what YOU did, step by step',
            'Result: outcome, ideally with a number',
          ],
        },
      ],
      solution: [`Compare with the model answers and tick the points you covered.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l03',
      prompt: `GD topic: "Mobile phones should be allowed in college classrooms."`,
      parts: [
        {
          prompt: `Write what you would say as the initiator (about 60 words).`,
          model: `Good morning, everyone. Our topic is whether mobile phones should be allowed in college classrooms. Before we take sides, let us look at what "allowed" could mean: free use at all times, or use only for class work such as looking up data sheets or answering online quizzes. On one hand, phones give instant access to information; on the other, they can distract students and disturb the class. I suggest we discuss three areas: learning, discipline and fairness to students who cannot afford smartphones.`,
          points: [
            'Greets the group and restates the topic',
            'Defines or clarifies key terms',
            'Presents both sides briefly without dominating',
            'Gives the group a direction (areas to discuss)',
          ],
        },
        {
          prompt: `Another member says: "Phones are only for games and social media; they should be banned completely." Write a polite disagreement (2-3 sentences), and then a summary (about 60 words) to close the GD.`,
          model: L(
            `Disagreement: "I understand your concern about distraction, and it is a real problem. However, many of us use phones to read e-books, check data sheets and join class quizzes, so a complete ban would also remove these benefits. Perhaps clear rules would work better than a ban."`,
            ``,
            `Summary: "To sum up, we agreed that phones can support learning through e-books, quizzes and quick reference, but they also cause distraction. Several members suggested a middle path: phones allowed only for class activities, on silent mode, with teachers deciding when. We also noted that colleges must make sure students without smartphones are not left out."`,
          ),
          points: [
            'Acknowledges the other view before disagreeing',
            'Uses polite phrases (I understand / However), no personal attack',
            'Gives a reason or example for the counter-view',
            'Summary covers both sides and the group consensus',
            'Summary adds no new arguments',
          ],
        },
      ],
      solution: [`Compare with the model answers and tick the points you covered.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l04',
      prompt: `You must give a 5-minute presentation in class on "Rooftop solar panels for Indian homes".`,
      parts: [
        {
          prompt: `Write the opening (about 60 words) and a slide-by-slide outline (4-5 slides with titles).`,
          model: L(
            `Opening: "Good morning, everyone. I am Arjun from ECE first year. How many of you know your family's electricity bill last month? For many families it is a big monthly expense. Today I will show how a rooftop solar panel can reduce that bill. I will cover how it works, what it costs and how quickly it pays for itself."`,
            ``,
            `Slide outline:`,
            `1. Title: Rooftop Solar for Indian Homes (name, class)`,
            `2. How a rooftop system works: panel → inverter → home / grid`,
            `3. Costs and subsidies`,
            `4. Savings and payback time (one simple chart)`,
            `5. Summary and questions`,
          ),
          points: [
            'Greeting and self-introduction',
            'A hook (question or striking fact)',
            'Purpose stated clearly',
            'Outline of what will be covered',
            'Logical slide sequence with short titles, ending in summary/questions',
          ],
        },
        {
          prompt: `Write a short conclusion (40-60 words), and explain in 2-3 sentences how you would handle a question you cannot answer.`,
          model: L(
            `Conclusion: "To sum up, a rooftop solar panel turns sunlight into electricity for the home, subsidies reduce its starting cost, and the savings on the monthly bill pay it back over a few years. It is good for the family budget and for the environment. Thank you. I am happy to take your questions."`,
            ``,
            `Unknown question: I would listen to the full question and repeat it so everyone hears it. Then I would say honestly that I do not have the exact answer now, and offer to find out and share it after the class. I would not guess or make up a figure.`,
          ),
          points: [
            'Conclusion restates the main message without new points',
            'Thanks the audience and invites questions',
            'Listens and repeats/rephrases the question',
            'Admits honestly and promises to follow up; does not bluff',
          ],
        },
      ],
      solution: [`Compare with the model answers and tick the points you covered.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l05',
      prompt: `Pronunciation and listening.`,
      parts: [
        {
          prompt: `Split each word into syllables and mark the stressed syllable in capitals: communication, develop, electricity, photographer, technology, employee. Give the rule that explains each where one applies.`,
          model: L(
            `com-mu-ni-CA-tion: -tion words stress the syllable before -tion.`,
            `de-VEL-op: no suffix rule; learn it (stress on the second syllable).`,
            `e-lec-TRIC-i-ty: -ity words stress the syllable before -ity.`,
            `pho-TOG-ra-pher: stress moves from PHO-to-graph to the second syllable.`,
            `tech-NOL-o-gy: -logy words stress the syllable before -logy.`,
            `em-ploy-EE: -ee endings are stressed.`,
          ),
          points: [
            'communication and electricity marked correctly (syllable before -tion / -ity)',
            'develop and technology marked correctly (second syllable)',
            'photographer marked correctly (second syllable)',
            'employee marked correctly (stress on -ee)',
            'Rules stated where they apply',
          ],
        },
        {
          prompt: `In your college, many students say they "hear" lectures but do not remember them. Write a paragraph (80-100 words) explaining two barriers to listening in a classroom and how a student can overcome them.`,
          model: `Many students hear a lecture but do not really listen to it. One common barrier is physical: noise from traffic or a generator, or sitting at the back of a large hall, makes it hard to follow the teacher. Choosing a seat near the front and closing windows when possible can help. A second barrier is psychological: a tired or worried student, or one who has decided the subject is boring, stops paying attention. Active listening helps here: reading the topic beforehand, noting key points and asking questions keep the mind engaged.`,
          points: [
            'Distinguishes hearing from listening',
            'Names and explains a first barrier (e.g. physical)',
            'Names and explains a second barrier (e.g. psychological, physiological or linguistic)',
            'Gives a practical remedy for each',
            'Paragraph structure: topic sentence and closing idea',
          ],
        },
      ],
      solution: [`Compare with the model answers and tick the points you covered.`],
    },
    // ---------- Added: harder practice ----------
    {
      type: 'mcq', level: 'hard',
      id: 'speaking-career-m15',
      prompt: String.raw`In which pair is the stress marked WRONGLY?`,
      choices: [
        'an OB-ject (noun) / to ob-JECT (verb)',
        'e-CON-o-my / e-co-NOM-ic',
        'PHO-to-graph / pho-TOG-ra-pher',
        'a pre-SENT (noun) / to PRE-sent (verb)',
      ],
      answer: 3,
      solution: [
        String.raw`Two-syllable noun–verb pairs: the noun stresses the first syllable, the verb the second.`,
        String.raw`So it should be a PRE-sent (noun, a gift) and to pre-SENT (verb). Choice 4 has them the wrong way round.`,
        String.raw`Choices 2 and 3 are correct: the stress moves with the suffix (-ic stresses the syllable before it; PHO-to-graph → pho-TOG-ra-pher).`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'speaking-career-m16',
      prompt: String.raw`In which group do ALL three words end in the sound /t/?`,
      choices: ['stopped, laughed, washed', 'played, called, opened', 'wanted, needed, tested', 'fixed, cleaned, added'],
      answer: 0,
      solution: [
        String.raw`-ed sounds /t/ after a voiceless sound (p, k, f, s, sh, ch).`,
        String.raw`stop (p), laugh (f sound), wash (sh) are all voiceless, so all three end in /t/.`,
        String.raw`Group 2 ends in /d/ (voiced sounds); group 3 in /id/ (after t or d); group 4 is mixed: fixed /t/, cleaned /d/, added /id/.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'speaking-career-m17',
      prompt: String.raw`GD topic: "Mobile phones should be allowed in classrooms." Ravi has just said that phones are costly for some students. Which contribution would impress the evaluators most?`,
      choices: [
        '"I totally disagree with Ravi. His point is useless."',
        '"As everyone has already said, phones are useful."',
        '"Building on Ravi\'s point about cost, the college could keep a few shared tablets in each class, so that students without phones are not left out of class activities."',
        '"Let me first explain the whole history of mobile phones since the 1970s."',
      ],
      answer: 2,
      solution: [
        String.raw`Evaluators reward listening, new relevant content and teamwork.`,
        String.raw`Choice 3 links to the previous speaker by name (listening), adds a new practical idea (content) and keeps the group's concern in mind (teamwork).`,
        String.raw`Choice 1 attacks a person; choice 2 only repeats; choice 4 goes off the topic.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l06',
      prompt: String.raw`HR interview for a Graduate Engineer Trainee post in an electronics manufacturing company.`,
      parts: [
        {
          prompt: String.raw`Answer "Why should we hire you?" in 60 to 80 words, giving evidence for each claim.`,
          model: String.raw`You need trainees who understand electronics and can learn quickly on the shop floor. In my B.Tech I have scored above 8.5 SGPA in every semester, and I have hands-on skills: I assembled and tested a 5 V regulated power supply and repaired lab equipment as a volunteer. During my internship at a PCB assembly unit I learnt soldering and visual inspection standards. I also work well in teams, having led our college robotics club for a year.`,
          points: [
            'links own strengths to the job\'s needs',
            'each claim supported by evidence (marks, project, internship, role)',
            'confident but not boastful; no comparison with other candidates',
            'within 60–80 words',
          ],
        },
        {
          prompt: String.raw`Answer "Where do you see yourself in five years?" in about 50 words.`,
          model: String.raw`In five years I see myself as a skilled design or production engineer in this company, trusted to handle a product line on my own. I would like to have learnt the company's quality systems thoroughly and to be guiding new trainees, while continuing to build my technical skills through certifications.`,
          points: [
            'realistic, job-related goal',
            'shows commitment to the company and to learning',
            'does not mention leaving soon or an unrelated career',
          ],
        },
        {
          prompt: String.raw`Answer "What is your greatest weakness?" in about 40 words.`,
          model: String.raw`I used to put off writing documentation until the end of a project. I realised this caused errors, so I now write my lab notes the same day and use a checklist. My last two project reports were submitted on time without a rush.`,
          points: [
            'names a real but small weakness (not a fake one like "I work too hard")',
            'shows the step taken to improve',
            'gives a sign of progress',
          ],
        },
      ],
      solution: [
        String.raw`HR answers are judged on honesty, evidence and fit with the job. Each claim should be backed by something the interviewer can check on your CV.`,
        String.raw`Avoid fake weaknesses, salary talk and negative remarks about others.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'speaking-career-l07',
      prompt: L(
        String.raw`Here is part of a first-year student's CV:`,
        String.raw`Name: Rohit Kumar | E-mail: rockstar_rohit99@example.com | Religion: Hindu | Father's name: S. Kumar`,
        String.raw`EDUCATION: Class X (2024) 88% | Class XII (2026) 84% | B.Tech ECE (2026-2030), SGPA 8.1`,
        String.raw`PROJECTS: Was responsible for a temperature sensor project. Did some work on a website.`,
      ),
      parts: [
        {
          prompt: String.raw`Point out four mistakes in this CV and say how to correct each.`,
          model: String.raw`1. Unprofessional e-mail address: use one like rohit.kumar@example.com.
2. Personal details (religion, father's name) belong in a biodata, not a CV for a company: remove them.
3. Education is in chronological order: list it in reverse chronological order, B.Tech first, then Class XII, then Class X.
4. Project lines are vague and passive ("was responsible for", "did some work"): start with action verbs and state what was built and the result.`,
          points: [
            'unprofessional e-mail address',
            'unnecessary personal details (biodata style)',
            'education not in reverse chronological order',
            'weak project descriptions without action verbs or results',
          ],
        },
        {
          prompt: String.raw`Rewrite the two project lines using action verbs and results, and write a two-line career objective for an internship in embedded systems.`,
          model: String.raw`PROJECTS
• Built a digital thermometer with an LM35 sensor and an Arduino Uno that displays temperature on an LCD to within 0.5 °C.
• Designed and hosted a three-page website for our college tech fest using HTML and CSS; it received over 2,000 visits.
CAREER OBJECTIVE
A first-year ECE student seeking an embedded systems internship where I can apply my skills in Arduino programming and circuit testing while learning industry practices.`,
          points: [
            'each project starts with an action verb (built, designed)',
            'each project states what was made and a result or number',
            'objective is short (two lines), specific to embedded systems',
            'objective shows what the student offers and wants to learn',
          ],
        },
      ],
      solution: [
        String.raw`(a) A CV for a company is judged in seconds: professional contact details, latest education first, and no personal details that are not asked for.`,
        String.raw`(b) Strong CV lines follow "action verb + what you did + result".`,
      ],
    },
    // ---------- Added: listening practice ----------
    {
      type: 'mcq', level: 'medium',
      id: 'speaking-career-m18',
      prompt: String.raw`You hear this announcement once: "Attention, second-year students. The industrial visit planned for Thursday has been postponed. It will now take place on Saturday. The bus leaves the main gate at 7:30 a.m., not 8 a.m. as announced earlier."
On which day, and at what time, does the bus leave?`,
      choices: ['Thursday, 7:30 a.m.', 'Saturday, 8 a.m.', 'Saturday, 7:30 a.m.', 'Thursday, 8 a.m.'],
      answer: 2,
      solution: [
        String.raw`Listen for the change words: "postponed … will now take place on Saturday" and "7:30 a.m., not 8 a.m.".`,
        String.raw`The new values count: Saturday, 7:30 a.m. The old values (Thursday, 8 a.m.) are traps.`,
      ],
    },
    {
      type: 'short', level: 'easy',
      id: 'speaking-career-s12',
      prompt: String.raw`You hear: "The Basic Electrical lab test for Group A has been moved from Monday to Wednesday, at 10 a.m., in Lab 2." On which day is the test now? (one word)`,
      answer: 'Wednesday',
      text: true,
      accept: ['wed'],
      solution: [String.raw`"moved from Monday to Wednesday": the day after "to" is the new day, so Wednesday.`],
    },
  ],
  revision: [
    { front: String.raw`Stress with -tion, -ity, -ical, -ic`, back: String.raw`-tion, -ity, -ical: stress the syllable just before the ending (com-mu-ni-CA-tion, e-lec-TRIC-i-ty, TECH-ni-cal). -ic: stress the second-to-last syllable (e-lec-TRON-ic, e-LEC-tric).` },
    { front: String.raw`Stress on -eer, -ee, -ese`, back: String.raw`The ending itself is stressed: en-gi-NEER, em-ploy-EE, Jap-a-NESE.` },
    { front: String.raw`Noun–verb stress pairs`, back: String.raw`Noun stresses the first syllable, verb the second: a RE-cord / to re-CORD; a PRE-sent / to pre-SENT.` },
    { front: String.raw`Three sounds of -ed`, back: String.raw`/t/ after voiceless sounds (walked), /d/ after voiced sounds (played), /id/ after t or d (needed).` },
    { front: String.raw`Intonation`, back: String.raw`Falling for statements, commands and wh-questions ("Where is the lab?"). Rising for yes/no questions ("Is the lab open?").` },
    { front: String.raw`Hearing vs listening`, back: String.raw`Hearing: sound reaching the ear (physical). Listening: active attention, understanding, interpretation and response.` },
    { front: String.raw`Barriers to listening`, back: String.raw`Physical (noise), physiological (tiredness, hunger), psychological (prejudice, worry), linguistic (jargon, accent).` },
    { front: String.raw`Active listening`, back: String.raw`Look at the speaker, nod, do not interrupt, paraphrase ("So you mean ...?"), ask questions, note key points.` },
    { front: String.raw`GD: what evaluators look for`, back: String.raw`Content, communication, listening, leadership, teamwork and body language. Address the group, not the evaluators.` },
    { front: String.raw`GD roles`, back: String.raw`Initiator opens and defines; contributor adds points; moderator brings back to topic; summariser closes with both sides.` },
    { front: String.raw`"Tell me about yourself"`, back: String.raw`60–90 seconds: Present (who you are) → Past (one or two proofs) → Future (why this role).` },
    { front: String.raw`STAR`, back: String.raw`Situation, Task, Action (what YOU did), Result (with a number if possible). For "Tell me about a time when ..." questions.` },
    { front: String.raw`Presentation opening`, back: String.raw`Greet and introduce yourself → hook (question or fact) → purpose → outline. Then signpost: "Moving on to ..."` },
    { front: String.raw`CV vs biodata; CV rules`, back: String.raw`CV: education, skills, projects, reverse chronological, one page, action verbs. Biodata adds personal details; not for company jobs.` },
  ],
  examSet: [
    {
      id: 'speaking-career-ex1',
      marks: 5,
      prompt: String.raw`Write a short note on barriers to effective listening and how to overcome them.`,
      model: String.raw`Listening is an active process of attending to, understanding and responding to a message; anything that disturbs this process is a barrier.
1. Physical barriers: noise from traffic or machines, poor acoustics, a bad phone or network line. Remedy: choose a quiet place, sit near the speaker, use a better line.
2. Physiological barriers: tiredness, hunger, illness or a hearing problem. Remedy: rest and eat properly; get hearing checked.
3. Psychological barriers: prejudice against the speaker, worry, a closed mind or daydreaming. Remedy: keep an open mind and focus on the message, not the messenger.
4. Linguistic (semantic) barriers: unfamiliar accent, jargon or words with two meanings. Remedy: ask for clarification and paraphrase to check understanding.
Practising active listening (eye contact, note-taking, questions) removes most of these barriers.`,
      points: [
        'listening defined as an active process',
        'physical barrier with example and remedy',
        'physiological barrier with example and remedy',
        'psychological barrier with example and remedy',
        'linguistic/semantic barrier with example and remedy',
        'active listening as the general remedy',
      ],
    },
    {
      id: 'speaking-career-ex2',
      marks: 5,
      prompt: String.raw`Divide each word into syllables and mark the stressed syllable in capitals: engineer, photographic, economy, electric, record (verb), object (noun), Japanese, technical, information, developer. (10 × ½)`,
      model: String.raw`en-gi-NEER; pho-to-GRAPH-ic; e-CON-o-my; e-LEC-tric; re-CORD; OB-ject; Jap-a-NESE; TECH-ni-cal; in-for-MA-tion; de-VEL-op-er`,
      points: [
        'en-gi-NEER and Jap-a-NESE (stressed endings)',
        'pho-to-GRAPH-ic and e-LEC-tric (-ic: second-to-last syllable); TECH-ni-cal (syllable before -ical)',
        'in-for-MA-tion (syllable before -tion)',
        're-CORD (verb) and OB-ject (noun)',
        'e-CON-o-my and de-VEL-op-er',
      ],
    },
    {
      id: 'speaking-career-ex3',
      marks: 5,
      prompt: String.raw`What qualities are assessed in a group discussion? Mention four do's and four don'ts for a candidate.`,
      model: String.raw`A group discussion tests how a candidate thinks and behaves in a team. Evaluators look at content (relevant points with facts and examples), communication (clear, simple English), listening (responding to others), leadership (starting, guiding or summing up the discussion), and teamwork and body language (calm, polite, eye contact with the group).
Do's: speak early and briefly; support points with an example or figure; listen and build on others' points; address the group, not the evaluators.
Don'ts: shout or interrupt rudely; attack a person instead of a point; repeat what has already been said; stay silent throughout.`,
      points: [
        'purpose of a GD',
        'at least four assessed qualities',
        'four sensible do\'s',
        'four sensible don\'ts',
      ],
    },
    {
      id: 'speaking-career-ex4',
      marks: 15,
      prompt: String.raw`InnoChip Semiconductors, Kolkata, invites applications for a summer internship in VLSI testing for B.Tech ECE students. Applications go to Ms Nandini Ghosh, HR Manager.
(a) Prepare a one-page CV for yourself suitable for this internship. You may invent suitable details. [10]
(b) Write a cover letter (as an e-mail body with a subject line) to go with your CV. [5]`,
      model: String.raw`(a) ANKITA DAS
Kolkata | 98XXX XXXXX | ankita.das@example.com | github.com/username
CAREER OBJECTIVE
ECE undergraduate seeking a VLSI testing internship to apply my knowledge of digital electronics and gain experience in industry test practices.
EDUCATION
B.Tech, Electronics and Communication Engineering, 2025-2029, ABC Institute of Technology (MAKAUT), Kolkata | CGPA 8.6 (up to Semester 2)
Class XII (WBCHSE), 2025 | 89%
Class X (WBBSE), 2023 | 92%
TECHNICAL SKILLS
C, basic Verilog, Arduino; digital multimeter, CRO, soldering; MS Excel
PROJECTS
• Designed and simulated a 4-bit binary counter in Verilog and verified it with a testbench.
• Built a logic probe with LEDs to test TTL circuits; used it in the college digital lab.
ACHIEVEMENTS AND CERTIFICATIONS
• NPTEL certificate: Digital Circuits (Elite)
• Second prize, college tech fest circuit-debugging contest, 2026
EXTRA-CURRICULAR
• Volunteer, college electronics club workshops
(b) Subject: Application for Summer Internship (VLSI Testing)
Dear Ms Ghosh,
I am writing to apply for the summer internship in VLSI testing advertised by InnoChip Semiconductors. I am a second-year B.Tech ECE student at ABC Institute of Technology, Kolkata.
I have designed and verified a 4-bit counter in Verilog using a testbench, and I hold an NPTEL certificate in Digital Circuits. In the college lab I regularly test digital circuits with a CRO and a logic probe that I built myself, which has taught me to work carefully and systematically.
My CV is attached. I would welcome an opportunity to discuss how I can contribute to your testing team.
Yours sincerely,
Ankita Das
Phone: 98XXX XXXXX`,
      points: [
        '(a) name and professional contact details at the top',
        '(a) short career objective matched to VLSI testing',
        '(a) education in reverse chronological order with marks',
        '(a) relevant skills and projects with action verbs and results',
        '(a) one page, consistent format, no biodata details',
        '(b) subject line naming the post',
        '(b) "Dear Ms Ghosh" with "Yours sincerely"',
        '(b) skills matched to the job with evidence; CV mentioned; interview requested',
      ],
    },
    {
      id: 'speaking-career-ex5',
      marks: 15,
      prompt: String.raw`(a) You have to make a five-minute presentation on "Managing e-waste on our campus". Write the opening, the signposting sentences you would use between sections, and the conclusion. [8]
(b) In an interview you are asked, "Why should we hire you?" Write your answer in about 70 words. [4]
(c) Distinguish between hearing and listening. [3]`,
      model: String.raw`(a) Opening: "Good morning, everyone. I am Sayan from ECE first year. Do you know how many old phones, chargers and keyboards are lying unused in our hostel rooms right now? Probably hundreds. Today I will talk about how we can manage this e-waste on our campus. I will cover what e-waste is, why it is harmful, and a simple collection plan for our college."
Signposts: "First, let us understand what e-waste means." "Moving on, why is e-waste dangerous if it is thrown away with ordinary garbage?" "This brings me to my last point: a practical plan for our campus."
Conclusion: "To sum up, e-waste contains toxic metals as well as valuable materials, and dumping it harms people and the soil. With collection bins in each hostel and a tie-up with an authorised recycler, our campus can handle it safely. Thank you. I will be happy to take your questions."
(b) You need engineers who can learn fast and work reliably in a team. I have a strong base in electronics, with an SGPA above 8.5, and practical experience from building and testing a power-supply project. During a four-week internship I followed safety and quality procedures on a production line. I also led our college robotics club, so I can coordinate with others and meet deadlines.
(c) Hearing is the physical process of sound waves reaching the ear; it needs no effort or attention. Listening is an active mental process: we pay attention to the sound, understand and interpret the message, and respond to it. We can hear a lecture without listening to it, but we cannot listen without hearing.`,
      points: [
        '(a) opening: greeting, self-introduction, hook, purpose and outline',
        '(a) clear signposting sentences between the sections',
        '(a) conclusion restates the main message, thanks and invites questions',
        '(b) strengths linked to the job, each with evidence',
        '(b) confident tone, about 70 words',
        '(c) hearing = physical, passive',
        '(c) listening = active: attention, understanding, response',
      ],
    },
  ],
};

export default chapter;
