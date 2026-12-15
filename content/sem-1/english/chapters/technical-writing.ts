import type { Chapter } from '../../../types';

// Join lines of a model format (letter, memo, report) into one text block.
const L = (...lines: string[]) => lines.join('\n');

const chapter: Chapter = {
  id: 'technical-writing',
  title: 'Technical Writing',
  blurb: 'Paragraphs, formal letters, e-mail and memos, reports, process descriptions and abstracts.',
  lessons: [
    {
      id: 'paragraphs',
      title: 'Writing a paragraph',
      steps: [
        { text: `A paragraph is a group of sentences about ONE idea. If you change the idea, start a new paragraph.` },
        {
          text: L(
            `A good paragraph has three parts:`,
            `1. Topic sentence: states the main idea. Usually the first sentence.`,
            `2. Supporting sentences: facts, examples, reasons or numbers that explain the topic sentence.`,
            `3. Concluding sentence: closes the idea, often by restating it in new words.`,
          ),
        },
        {
          text: L(
            `Example (topic sentence in capitals for this lesson only):`,
            ``,
            `SOLAR ROOFTOP PANELS ARE BECOMING POPULAR IN INDIAN CITIES. They cut monthly electricity bills, because the house uses its own power during the day. Many state electricity boards also buy back the extra units through net metering. Government subsidies have reduced the starting cost for homes. For these reasons, more families now see a rooftop panel as an investment rather than an expense.`,
          ),
        },
        {
          text: L(
            `Two qualities examiners look for:`,
            `Unity: every sentence supports the topic sentence. A sentence about cricket does not belong in the solar paragraph.`,
            `Coherence: sentences follow a clear order and are joined by linking words.`,
          ),
        },
        {
          text: L(
            `Linking words (transitions) that give coherence:`,
            `Adding: also, moreover, in addition, furthermore`,
            `Contrast: however, on the other hand, whereas`,
            `Cause and effect: because, therefore, as a result, hence`,
            `Example: for example, for instance, such as`,
            `Order: first, then, finally`,
          ),
        },
        {
          text: L(
            `Kinds of paragraph you will be asked to write:`,
            `Descriptive: describes a thing or place (a laboratory, a device).`,
            `Narrative: tells events in time order (an industrial visit).`,
            `Expository: explains or informs (how a fuse protects a circuit).`,
            `Argumentative: takes a side and gives reasons (should exams be online?).`,
          ),
        },
        {
          text: L(
            `Paragraph from data: when a question gives figures, do not list every number.`,
            `1. Topic sentence: the overall trend.`,
            `2. Two or three key figures that prove it (highest, lowest, biggest change).`,
            `3. Concluding sentence: what the data suggests.`,
            ``,
            `Example: "Most students in the survey study on their phones. Of 200 students, 140 (70%) use a phone daily for study, while only 30 (15%) use a laptop. The remaining 30 rely mainly on printed books and notes. Study material that works well on a phone would therefore reach most students."`,
          ),
        },
      ],
    },
    {
      id: 'formal-letters',
      title: 'Formal letters',
      steps: [
        { text: `A formal letter is written to an office, a company or an official. It follows a fixed layout. Most offices now use the full block format: every line starts at the left margin, with a blank line between parts and no indentation.` },
        {
          text: L(
            `Parts of a formal letter, in order:`,
            `1. Sender's address (no name here)`,
            `2. Date`,
            `3. Receiver's (inside) address, with designation`,
            `4. Subject line`,
            `5. Salutation`,
            `6. Body (opening, details, request/closing)`,
            `7. Complimentary close`,
            `8. Signature and name`,
            `9. Enclosures (if any)`,
          ),
        },
        {
          text: L(
            `Model (full block format):`,
            ``,
            `Room 214, Boys' Hostel`,
            `ABC Institute of Technology`,
            `Kolkata 700 091`,
            ``,
            `14 December 2026`,
            ``,
            `The Assistant Engineer`,
            `Customer Care Centre, Electricity Supply Office`,
            `Salt Lake, Kolkata 700 091`,
            ``,
            `Subject: Frequent power cuts in Sector V hostel area`,
            ``,
            `Dear Sir/Madam,`,
            ``,
            `I am writing on behalf of the residents of the Boys' Hostel to report frequent power cuts in our area since 1 December 2026.`,
            ``,
            `The supply fails three to four times every evening, each time for about an hour. Our semester examinations begin on 5 January, and students are unable to study. Our consumer number is 1234567.`,
            ``,
            `I request you to look into the matter and restore a steady supply at the earliest.`,
            ``,
            `Yours faithfully,`,
            ``,
            `(Signature)`,
            `Rahul Das`,
            `Hostel Secretary`,
            ``,
            `Encl.: Copy of the latest electricity bill`,
          ),
        },
        {
          text: L(
            `Salutation and complimentary close must match:`,
            `"Dear Sir/Madam" (name not known)  →  "Yours faithfully"`,
            `"Dear Mr Sen" / "Dear Dr Iyer" (name known)  →  "Yours sincerely"`,
            `Write a comma after both. Never write "Yours faithfully" after a named salutation.`,
            `In Indian colleges you may see "Respected Sir/Madam" in applications to the Principal. "Dear Sir/Madam" is the standard business form and is always correct. Close either with "Yours faithfully" (avoid the old "Yours obediently").`,
          ),
        },
        {
          text: L(
            `The body in three short paragraphs:`,
            `Opening: why you are writing ("I am writing to enquire about ...").`,
            `Middle: the facts: dates, numbers, order numbers, what went wrong.`,
            `Closing: what you want the reader to do ("I request you to replace the unit.").`,
          ),
        },
        {
          text: L(
            `Common types of formal letter:`,
            `Enquiry: asking for information (price list, admission details).`,
            `Order: placing an order with quantities and prices.`,
            `Complaint: reporting a fault and asking for a remedy.`,
            `Adjustment: the reply to a complaint (refund, replacement).`,
            `Application/request: to the Principal or HoD for leave, a certificate, permission.`,
          ),
        },
        {
          text: L(
            `Tone: polite, firm, short. Avoid:`,
            `• slang and contractions ("can't" → "cannot")`,
            `• emotional words ("you people are useless")`,
            `• old phrases like "I beg to state" or "Kindly do the needful"; say exactly what you need.`,
          ),
        },
      ],
    },
    {
      id: 'email-memo',
      title: 'E-mail and memo',
      steps: [
        {
          text: L(
            `A formal e-mail has these parts:`,
            `To: main receivers`,
            `Cc (carbon copy): people who should know; every receiver can see them`,
            `Bcc (blind carbon copy): hidden receivers; others cannot see them`,
            `Subject: short and specific`,
            `Salutation, body, closing ("Regards"), signature block`,
          ),
        },
        {
          text: L(
            `Model e-mail:`,
            ``,
            `To: hod.ece@abcit.ac.in`,
            `Cc: classrep.ece1@abcit.ac.in`,
            `Subject: Request to reschedule Basic Electrical lab, Group B`,
            ``,
            `Dear Dr Banerjee,`,
            ``,
            `The Basic Electrical lab for Group B is on Friday, 18 December, the same day as the inter-college quiz in which 12 of our students are taking part.`,
            ``,
            `Could the lab be moved to Saturday, 19 December, at the same time? The lab assistant has confirmed that the room is free.`,
            ``,
            `Thank you for considering this request.`,
            ``,
            `Regards,`,
            `Priya Ghosh`,
            `Class Representative, ECE First Year (Section B)`,
            `Phone: 98XXX XXXXX`,
          ),
        },
        {
          text: L(
            `E-mail etiquette (netiquette):`,
            `• A subject line that says what the mail is about ("Lab report submission: Group B" not "Hi").`,
            `• One topic per mail; short paragraphs.`,
            `• Do not type in ALL CAPITALS: it reads as shouting.`,
            `• Mention attachments in the body ("Please find the report attached.") and check that they are attached.`,
            `• Use "Reply all" only when everyone needs the answer.`,
            `• Read it once before you press Send.`,
          ),
        },
        { text: `A memo (memorandum) is a short note sent INSIDE one organisation: from a department head to staff, from one section to another. It is used for instructions, announcements and reminders.` },
        {
          text: L(
            `Model memo:`,
            ``,
            `ABC INSTITUTE OF TECHNOLOGY`,
            `MEMORANDUM`,
            ``,
            `TO: All Laboratory Assistants, ECE Department`,
            `FROM: Dr S. Banerjee, Head of Department  (SB)`,
            `DATE: 14 December 2026`,
            `SUBJECT: New safety rule for electrical labs`,
            ``,
            `From 1 January 2027, no experiment on the 230 V supply may start until the lab assistant has checked the circuit and switched on the MCB.`,
            ``,
            `Please explain this rule to every batch in its first class and note the check in the lab register.`,
          ),
        },
        {
          text: L(
            `How a memo differs from a letter:`,
            `• Header lines TO, FROM, DATE, SUBJECT instead of addresses.`,
            `• No salutation ("Dear ...") and no complimentary close ("Yours ...").`,
            `• The writer initials beside the FROM line instead of signing at the end.`,
            `• Short, direct, usually one to three paragraphs.`,
          ),
        },
      ],
    },
    {
      id: 'reports',
      title: 'Report writing',
      steps: [
        { text: `A report presents facts collected for a purpose (a visit, a test, a survey, a project) and usually ends with conclusions and recommendations. It is written for a reader who must understand or act on it.` },
        {
          text: L(
            `Kinds of report:`,
            `Informal (short) report: a few pages, often in letter or memo form.`,
            `Formal (long) report: has a title page, contents and full sections.`,
            `Periodic report: at fixed intervals (monthly sales, annual report).`,
            `Progress report: how far a project has gone.`,
            `Investigative report: finds the cause of a problem.`,
            `Feasibility report: whether a plan is practical and worth the cost.`,
          ),
        },
        {
          text: L(
            `Headings of a formal report, in order:`,
            `1. Title page (title, prepared for, prepared by, date)`,
            `2. Acknowledgement`,
            `3. Table of contents`,
            `4. Abstract / Executive summary`,
            `5. Introduction (purpose, scope, background)`,
            `6. Methodology (how the facts were collected)`,
            `7. Findings / Results`,
            `8. Discussion`,
            `9. Conclusions`,
            `10. Recommendations`,
            `11. References`,
            `12. Appendices (raw data, long tables, questionnaires)`,
          ),
        },
        {
          text: L(
            `Short report on an industrial visit (model):`,
            ``,
            `REPORT ON A VISIT TO A 132/33 kV SUBSTATION`,
            `Prepared by: Ananya Roy, ECE First Year`,
            `Date: 14 December 2026`,
            ``,
            `1. Introduction`,
            `On 10 December 2026, 40 students visited a 132/33 kV substation to see how power is stepped down for distribution.`,
            ``,
            `2. Observations`,
            `Incoming 132 kV lines first pass through lightning arresters and isolators. Two power transformers step the voltage down to 33 kV. Circuit breakers disconnect any line that develops a fault. Operators watch the readings from a control room.`,
            ``,
            `3. Conclusion`,
            `The visit showed how transformers and protective devices work together to keep the supply safe and steady.`,
            ``,
            `4. Recommendation`,
            `Such a visit could be held before the transformer chapter so that students relate theory to real equipment.`,
          ),
        },
        {
          text: L(
            `Language of reports:`,
            `• Objective: facts and figures, not feelings ("the meter read 228 V", not "the voltage was very bad").`,
            `• Past tense for what was done and found; present tense for facts that stay true.`,
            `• Passive voice is common in methods ("Readings were taken every 10 minutes").`,
            `• Numbered headings so the reader can jump to a section.`,
          ),
        },
        {
          text: L(
            `Conclusions vs recommendations (examiners check this):`,
            `Conclusions: what the facts MEAN ("The canteen queue is longest from 1 to 1:30 pm.").`,
            `Recommendations: what SHOULD BE DONE ("A second billing counter should be opened from 12:45 to 1:45 pm.").`,
          ),
        },
      ],
    },
    {
      id: 'process',
      title: 'Describing a process',
      steps: [
        {
          text: L(
            `There are two ways to write about a process:`,
            `Instructions: tell the reader to do it. Imperative verbs. "Heat the board for 5 minutes."`,
            `Process description: explain how it is done or how it happens. Usually passive voice. "The board is heated for 5 minutes."`,
            `Exam questions saying "describe the process" expect the second.`,
          ),
        },
        {
          text: L(
            `Structure of a process description:`,
            `1. Introduction: what the process is and why it is done; materials or equipment needed.`,
            `2. Steps in correct order, one main action per sentence.`,
            `3. Conclusion: the final result.`,
          ),
        },
        {
          text: L(
            `Sequence markers show the order:`,
            `first, to begin with, next, then, after that, after + -ing ("after drying, ..."), meanwhile, once, when, finally.`,
            `Do not start every sentence with "then"; vary them.`,
          ),
        },
        {
          text: L(
            `Turning instructions into a description (active → passive):`,
            `"Clean the copper board."  →  "The copper board is cleaned."`,
            `"Dip the board in ferric chloride."  →  "The board is dipped in ferric chloride solution."`,
            `"Drill the holes."  →  "The holes are drilled."`,
            `Rule: object comes first + is/are + past participle (third form of the verb).`,
          ),
        },
        {
          text: L(
            `Model: how a simple printed circuit board (PCB) is made by etching`,
            ``,
            `A PCB is a board of insulating material with copper tracks that connect electronic components. A simple PCB can be made by chemical etching.`,
            ``,
            `First, the circuit layout is designed and printed. The copper-clad board is cleaned so that the copper surface is free of grease. Next, the layout is transferred onto the copper with an etch-resistant ink or toner, which covers the tracks. The board is then dipped in ferric chloride solution. The uncovered copper dissolves, while the copper under the ink remains. After etching, the board is washed in water and the ink is removed. Finally, holes are drilled for the component leads.`,
            ``,
            `The finished board is ready for components to be soldered.`,
          ),
        },
        {
          text: L(
            `Checklist before you finish:`,
            `• Steps in the right order, none missing.`,
            `• Passive voice used consistently.`,
            `• Sequence markers used, but not in every sentence.`,
            `• Numbers with units (60 °C, 5 minutes, 230 V).`,
            `• A closing sentence giving the result.`,
          ),
        },
      ],
    },
    {
      id: 'abstracts',
      title: 'Abstracts',
      steps: [
        { text: `An abstract is a short paragraph at the start of a research paper, project report or thesis. It lets a reader decide in one minute whether to read the whole document. It usually runs to about 150 to 250 words; a conference or journal states its own limit.` },
        {
          text: L(
            `Two kinds:`,
            `Descriptive abstract: says WHAT the document covers (topic, purpose, scope). No results. Short.`,
            `Informative abstract: also gives the METHOD, the main RESULTS and the CONCLUSION. Most technical papers use this kind.`,
          ),
        },
        {
          text: L(
            `An informative abstract answers five questions, in order:`,
            `1. Background: why does the problem matter?`,
            `2. Purpose: what did this work set out to do?`,
            `3. Method: how was it done?`,
            `4. Results: what was found (with key numbers)?`,
            `5. Conclusion: what does it mean or what can be done with it?`,
          ),
        },
        {
          text: L(
            `Model informative abstract (about 100 words):`,
            ``,
            `Many rural homes in West Bengal still use kerosene lamps after dark. This project aimed to design a low-cost solar lamp for such homes. A 10 W solar panel, a 12 V lithium-ion battery and a 5 W LED module were combined with a simple charge controller. The lamp was tested for seven days in a village near Bankura. It gave an average of 6.5 hours of light per night, and the total cost of parts was ₹1,450. The results show that a small solar lamp can replace a kerosene lamp at a low one-time cost.`,
            ``,
            `Keywords: solar lamp, LED, rural lighting, charge controller`,
          ),
        },
        {
          text: L(
            `Rules for abstracts:`,
            `• One paragraph, complete in itself.`,
            `• Past tense for what was done and found; present tense for conclusions.`,
            `• No references, figures, tables or undefined abbreviations.`,
            `• No information that is not in the main document.`,
            `• Write it LAST, after the report is finished.`,
          ),
        },
        {
          text: L(
            `Abstract vs summary vs executive summary:`,
            `Abstract: at the start of a research paper or thesis, for researchers.`,
            `Summary: a shortened version of any text (a passage, a chapter), in your own words.`,
            `Executive summary: at the start of a business or project report, for busy managers; focuses on conclusions and recommendations, can be a page long.`,
          ),
        },
      ],
    },
  ],
  questions: [
    // ---------- MCQ ----------
    {
      type: 'mcq', level: 'easy',
      id: 'technical-writing-m01',
      prompt: `A formal letter begins "Dear Sir/Madam,". Which complimentary close is correct?`,
      choices: ['Yours sincerely,', 'Yours faithfully,', 'Yours lovingly,', 'With best wishes,'],
      answer: 1,
      solution: [`When the reader's name is not used in the salutation, close with "Yours faithfully".`, `"Yours sincerely" goes with a named salutation such as "Dear Mr Sen".`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'technical-writing-m02',
      prompt: `In the full block format of a formal letter,`,
      choices: ['every line starts at the left margin', 'the address is centred', 'each paragraph is indented', 'the date is written on the right'],
      answer: 0,
      solution: [`Full block: everything is aligned to the left margin, with a blank line between parts and no indentation.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'technical-writing-m03',
      prompt: `Which of these does a memo NOT have?`,
      choices: ['A subject line', 'A date', 'A salutation and complimentary close', 'The name of the sender'],
      answer: 2,
      solution: [`A memo uses header lines TO, FROM, DATE, SUBJECT.`, `It has no "Dear ..." and no "Yours ...". The writer initials beside the FROM line.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m04',
      prompt: `You want to send an e-mail to 60 parents without showing their addresses to each other. Put the addresses in`,
      choices: ['To', 'Cc', 'Bcc', 'Subject'],
      answer: 2,
      solution: [`Bcc (blind carbon copy) receivers are hidden from all other receivers.`, `Addresses in To and Cc are visible to everyone.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'technical-writing-m05',
      prompt: `The sentence that states the main idea of a paragraph is the`,
      choices: ['concluding sentence', 'supporting sentence', 'topic sentence', 'transition'],
      answer: 2,
      solution: [`The topic sentence states the main idea, usually at the start.`, `Supporting sentences explain it; the concluding sentence closes it.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m06',
      prompt: `Which sentence suits a process description (not instructions)?`,
      choices: ['Clean the board with alcohol.', 'The board is cleaned with alcohol.', 'You should clean the board.', 'Please clean the board.'],
      answer: 1,
      solution: [`A process description explains how something is done, usually in the passive voice: object + is/are + past participle.`, `The other three tell the reader to act, so they are instructions.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m07',
      prompt: `An informative abstract, unlike a descriptive one, includes`,
      choices: ['the list of references', 'the main results and conclusion', 'tables and figures', 'the acknowledgement'],
      answer: 1,
      solution: [`A descriptive abstract only says what the document covers.`, `An informative abstract adds method, main results and conclusion.`, `No abstract carries references, tables or figures.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m08',
      prompt: `"A second billing counter should be opened from 12:45 to 1:45 pm." In a report this sentence belongs under`,
      choices: ['Introduction', 'Methodology', 'Findings', 'Recommendations'],
      answer: 3,
      solution: [`It says what SHOULD BE DONE, so it is a recommendation.`, `Findings and conclusions say what the facts are and what they mean.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'technical-writing-m09',
      prompt: `Typing an e-mail entirely in CAPITAL LETTERS is generally read as`,
      choices: ['extra polite', 'shouting', 'more formal', 'urgent but friendly'],
      answer: 1,
      solution: [`In e-mail etiquette, all capitals are read as shouting. Use normal sentence case.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m10',
      prompt: `Where is the subject line placed in a formal letter?`,
      choices: ['Above the sender\'s address', 'Between the date and the sender\'s address', 'After the receiver\'s address, before the salutation', 'After the complimentary close'],
      answer: 2,
      solution: [`Order: sender's address, date, receiver's address, subject, salutation, body, close, signature.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m11',
      prompt: `Long tables of raw readings in a lab project report should go in the`,
      choices: ['abstract', 'introduction', 'appendix', 'title page'],
      answer: 2,
      solution: [`The appendix holds supporting material (raw data, questionnaires, long tables) so the main text stays readable.`],
    },
    {
      type: 'mcq', level: 'easy',
      id: 'technical-writing-m12',
      prompt: `Which word gives coherence by showing CONTRAST?`,
      choices: ['moreover', 'however', 'therefore', 'finally'],
      answer: 1,
      solution: [`"However" shows contrast.`, `"Moreover" adds, "therefore" shows result, "finally" shows order.`],
    },
    {
      type: 'mcq', level: 'medium',
      id: 'technical-writing-m13',
      prompt: `Which is the best subject line for an e-mail asking your HoD for a bonafide certificate?`,
      choices: ['Hi', 'Urgent!!!', 'Request for bonafide certificate: Riya Sen, ECE 1st year', 'Certificate'],
      answer: 2,
      solution: [`A good subject line is short and specific: it says what the mail is about and who it concerns.`],
    },
    // ---------- Short (text) ----------
    {
      type: 'short', level: 'medium',
      id: 'technical-writing-s01',
      prompt: `A letter begins "Dear Dr Iyer,". Write the complimentary close.`,
      answer: 'Yours sincerely',
      text: true,
      accept: ['sincerely', 'sincerely yours', 'yours sincerely,'],
      solution: [`The reader's name is used in the salutation, so close with "Yours sincerely".`],
    },
    {
      type: 'short', level: 'medium',
      id: 'technical-writing-s02',
      prompt: `A letter begins "Dear Sir/Madam,". Write the complimentary close.`,
      answer: 'Yours faithfully',
      text: true,
      accept: ['faithfully', 'faithfully yours'],
      solution: [`Name not known → "Yours faithfully".`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s03',
      prompt: `What is the sentence called that states the main idea of a paragraph? (two words)`,
      answer: 'topic sentence',
      text: true,
      accept: ['the topic sentence', 'topic'],
      solution: [`The topic sentence states the main idea; it usually comes first.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s04',
      prompt: `A memo has four header lines: TO, FROM, DATE and ______.`,
      answer: 'subject',
      text: true,
      accept: ['subject line', 'sub', 're'],
      solution: [`TO, FROM, DATE, SUBJECT.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s05',
      prompt: `Which e-mail field sends a copy that the other receivers cannot see? (abbreviation)`,
      answer: 'Bcc',
      text: true,
      accept: ['blind carbon copy', 'blind copy'],
      solution: [`Bcc = blind carbon copy: hidden from all other receivers.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s06',
      prompt: `What is the section at the end of a report that holds raw data, questionnaires and long tables called? (one word)`,
      answer: 'appendix',
      text: true,
      accept: ['appendices', 'annexure', 'annex'],
      solution: [`Supporting material goes in the appendix (plural appendices), so the main text stays readable.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'technical-writing-s07',
      prompt: `Change to passive for a process description. "Heat the solution to 60 °C." → "The solution ______ to 60 °C." (fill the two words)`,
      answer: 'is heated',
      text: true,
      solution: [`Passive = object first + is/are + past participle.`, `"The solution" is singular, so: "The solution is heated to 60 °C."`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s08',
      prompt: `What is the short paragraph at the start of a research paper that states its purpose, method, results and conclusion called? (one word)`,
      answer: 'abstract',
      text: true,
      accept: ['an abstract', 'informative abstract'],
      solution: [`This is an (informative) abstract.`],
    },
    {
      type: 'short', level: 'medium',
      id: 'technical-writing-s09',
      prompt: `What do we call the summary at the start of a business report, written for busy managers? (two words)`,
      answer: 'executive summary',
      text: true,
      accept: ['an executive summary', 'the executive summary'],
      solution: [`The executive summary gives managers the key conclusions and recommendations quickly.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s10',
      prompt: `At the bottom of a letter, "Encl." shows that documents are attached. What word is "Encl." short for?`,
      answer: 'enclosure',
      text: true,
      accept: ['enclosures', 'enclosed'],
      solution: [`"Encl." = Enclosure(s): documents sent with the letter.`],
    },
    {
      type: 'short', level: 'easy',
      id: 'technical-writing-s11',
      prompt: `In which voice (active or passive) is a process description usually written?`,
      answer: 'passive',
      text: true,
      accept: ['passive voice', 'the passive voice'],
      solution: [`Process descriptions focus on the action, not the doer, so they use the passive voice: "The board is dipped in ferric chloride."`],
    },
    // ---------- Long (written) ----------
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l01',
      prompt: L(
        `You are Sneha Paul, a resident of Flat 3B, Green View Apartments, Durgapur 713 205. You bought an electric kettle (model EK-150, invoice no. 4521, ₹1,299) from Shree Electricals, City Centre, Durgapur, on 2 December 2026. It stopped heating within three days. You returned it to the shop on 4 December; the shop said it would be repaired, but nothing has happened in ten days.`,
      ),
      parts: [
        {
          prompt: `Write a letter of complaint to the Manager, Shree Electricals, asking for a replacement. Use full block format.`,
          model: L(
            `Flat 3B, Green View Apartments`,
            `Durgapur 713 205`,
            ``,
            `14 December 2026`,
            ``,
            `The Manager`,
            `Shree Electricals`,
            `City Centre, Durgapur 713 216`,
            ``,
            `Subject: Request for replacement of faulty electric kettle (Invoice no. 4521)`,
            ``,
            `Dear Sir/Madam,`,
            ``,
            `I am writing to complain about an electric kettle, model EK-150, which I bought from your shop on 2 December 2026 for ₹1,299 (invoice no. 4521).`,
            ``,
            `The kettle stopped heating within three days of normal use. I returned it to your shop on 4 December, and I was told it would be repaired within a week. Ten days have passed and I have received no update.`,
            ``,
            `As the product failed within days of purchase, I request you to replace it with a new kettle by 21 December 2026.`,
            ``,
            `Yours faithfully,`,
            ``,
            `(Signature)`,
            `Sneha Paul`,
            ``,
            `Encl.: Copy of invoice no. 4521`,
          ),
          points: [
            'Full block layout: sender address, date, receiver address in order, all left-aligned',
            'Clear subject line with invoice number',
            '"Dear Sir/Madam" matched with "Yours faithfully"',
            'Facts given: model, date, price, invoice, what failed, earlier return',
            'Specific request (replacement) with a date',
            'Polite, firm tone; no slang or emotional words',
          ],
        },
        {
          prompt: `The shop has an e-mail address, care@shreeelectricals.in. Write a short follow-up e-mail (with subject line) sent one week later because there is still no reply.`,
          model: L(
            `To: care@shreeelectricals.in`,
            `Subject: Follow-up: replacement of kettle EK-150, invoice no. 4521`,
            ``,
            `Dear Sir/Madam,`,
            ``,
            `I wrote to you on 14 December 2026 asking for a replacement for a faulty electric kettle (model EK-150, invoice no. 4521). I have not yet received a reply.`,
            ``,
            `Please let me know by 24 December when the replacement will be ready. A copy of my letter and the invoice is attached.`,
            ``,
            `Regards,`,
            `Sneha Paul`,
            `Phone: 98XXX XXXXX`,
          ),
          points: [
            'Specific subject line referring to the earlier complaint',
            'Refers to the date of the earlier letter',
            'States the request and a deadline briefly',
            'Mentions the attachment',
            'Closing and signature block with contact detail',
          ],
        },
      ],
      solution: [`(a) and (b): compare with the model answers and tick the points you covered.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l02',
      prompt: `The ECE department will hold a one-day workshop on "Basics of PCB Design" on Saturday, 9 January 2027, from 10 am to 4 pm in Lab 3. First-year students must register with the lab assistant by 5 January. The workshop is free; 40 seats are available.`,
      parts: [
        {
          prompt: `As Dr S. Banerjee, Head of the ECE Department, write a memo to all first-year ECE faculty members about the workshop.`,
          model: L(
            `ABC INSTITUTE OF TECHNOLOGY`,
            `MEMORANDUM`,
            ``,
            `TO: All First-Year ECE Faculty Members`,
            `FROM: Dr S. Banerjee, Head, ECE Department  (SB)`,
            `DATE: 14 December 2026`,
            `SUBJECT: Workshop on Basics of PCB Design, 9 January 2027`,
            ``,
            `The department will hold a free one-day workshop on Basics of PCB Design on Saturday, 9 January 2027, from 10 am to 4 pm in Lab 3. Forty seats are available.`,
            ``,
            `Please announce the workshop in your classes and ask interested students to register with the lab assistant by 5 January.`,
          ),
          points: [
            'Header lines TO, FROM, DATE, SUBJECT',
            'No salutation or complimentary close; initials beside FROM',
            'All facts: date, time, place, seats, free, registration deadline',
            'Clear action asked of the faculty',
            'Short and direct',
          ],
        },
        {
          prompt: `As the class representative, write an e-mail to your classmates announcing the workshop.`,
          model: L(
            `To: ece1-sectionb@abcit.ac.in`,
            `Subject: Free PCB design workshop on 9 January: register by 5 January`,
            ``,
            `Dear all,`,
            ``,
            `The ECE department is holding a free one-day workshop on Basics of PCB Design on Saturday, 9 January 2027, from 10 am to 4 pm in Lab 3.`,
            ``,
            `Only 40 seats are available, so please register with the lab assistant by 5 January if you wish to attend.`,
            ``,
            `Regards,`,
            `Priya Ghosh`,
            `Class Representative, ECE First Year (Section B)`,
          ),
          points: [
            'Specific subject line including the deadline',
            'Suitable salutation for a group',
            'All key facts given briefly',
            'Clear call to action (register by 5 January)',
            'Closing with name and designation',
          ],
        },
      ],
      solution: [`Compare with the model answers. Note the memo has no "Dear ..." or "Yours ...", while the e-mail has a salutation and a closing.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l03',
      prompt: L(
        `Your class visited a municipal water treatment plant on 8 December 2026. You noted:`,
        `• Raw water is drawn from the river and passed through screens that remove floating matter.`,
        `• Alum is added as a coagulant; small particles clump together and settle in sedimentation tanks.`,
        `• The clear water passes through sand filters.`,
        `• Chlorine is added to kill germs before the water is pumped to an overhead reservoir.`,
        `• The plant supplies about 20 million litres a day. Students found the laboratory testing section most useful.`,
      ),
      parts: [
        {
          prompt: `Write a short report on the visit with numbered headings: Introduction, Observations, Conclusion, Recommendation.`,
          model: L(
            `REPORT ON A VISIT TO THE MUNICIPAL WATER TREATMENT PLANT`,
            `Prepared by: (Name), ECE First Year`,
            `Date: 14 December 2026`,
            ``,
            `1. Introduction`,
            `On 8 December 2026, the first-year ECE class visited the municipal water treatment plant to learn how river water is made safe to drink.`,
            ``,
            `2. Observations`,
            `Raw water is drawn from the river and passed through screens, which remove floating matter. Alum is then added as a coagulant, so that small particles clump together and settle in sedimentation tanks. The clear water is passed through sand filters. Finally, chlorine is added to kill germs, and the water is pumped to an overhead reservoir. The plant supplies about 20 million litres of water a day.`,
            ``,
            `3. Conclusion`,
            `The visit showed that drinking water passes through screening, coagulation and sedimentation, filtration and disinfection before it reaches homes.`,
            ``,
            `4. Recommendation`,
            `Since students found the laboratory testing section most useful, future visits could include a longer session there.`,
          ),
          points: [
            'Title, writer and date given',
            'Numbered headings in the required order',
            'Observations in correct sequence of treatment stages',
            'Objective language, past tense / passive for what was seen',
            'Conclusion states what the facts mean',
            'Recommendation states what should be done',
          ],
        },
        {
          prompt: `Write a descriptive abstract (40-60 words) for this report.`,
          model: `This report describes a visit by first-year ECE students to a municipal water treatment plant on 8 December 2026. It outlines the main stages of treatment, namely screening, coagulation and sedimentation, sand filtration and chlorination, and suggests a longer session in the plant's testing laboratory on future visits.`,
          points: [
            'Single paragraph within the word limit',
            'States what the report covers (purpose and scope)',
            'No new information beyond the report',
            'Descriptive: no detailed results or figures needed',
          ],
        },
      ],
      solution: [`Compare with the model answers. A descriptive abstract says what the report covers; it does not need results.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l04',
      prompt: L(
        `Here are instructions for measuring a resistor with a digital multimeter:`,
        `Switch off the circuit. Remove the resistor from the circuit. Turn the selector to the resistance (Ω) range. Insert the black lead in COM and the red lead in the Ω socket. Touch the probes to the two ends of the resistor. Read the value on the display.`,
      ),
      parts: [
        {
          prompt: `Rewrite this as a process description (passive voice, sequence markers, a one-line introduction and a closing sentence).`,
          model: `A digital multimeter can be used to measure the resistance of a resistor. First, the circuit is switched off and the resistor is removed from it, because a resistor cannot be measured correctly while it is connected. Next, the selector is turned to the resistance (Ω) range. The black lead is then inserted in the COM socket and the red lead in the Ω socket. After that, the probes are touched to the two ends of the resistor. Finally, the value is read on the display. In this way, the resistance is obtained directly in ohms.`,
          points: [
            'Introductory sentence stating the process',
            'All six steps present and in the correct order',
            'Passive voice used consistently (is switched off, is turned, are touched)',
            'Varied sequence markers (first, next, then, after that, finally)',
            'Closing sentence giving the result',
          ],
        },
        {
          prompt: `Explain in 3-4 sentences how a process description differs from a set of instructions.`,
          model: `Instructions tell the reader to do something, so they use imperative verbs such as "switch off" and "turn". A process description explains how something is done or happens, so it usually uses the passive voice, such as "the circuit is switched off". Instructions are often numbered steps, while a process description is written as a connected paragraph with sequence markers. A process description also has an introduction and a closing sentence.`,
          points: [
            'Instructions use imperative verbs / address the reader',
            'Process description uses passive voice / explains',
            'Numbered steps vs connected paragraph with sequence markers',
            'Process description has introduction and conclusion',
          ],
        },
      ],
      solution: [`Compare with the model answers and tick the points you covered.`],
    },
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l05',
      prompt: L(
        `A survey of 200 first-year students at your college asked how they travel to college. Results: 90 come by bus, 50 by local train, 30 walk (they live in the hostel or nearby), 20 come by bicycle and 10 by private car or bike. 120 of the 200 said their journey takes more than 45 minutes.`,
        `A student project on this topic made a mobile app that shows live bus timings for three college routes; 50 students tested it for two weeks and 41 said it cut their waiting time.`,
      ),
      parts: [
        {
          prompt: `Write a paragraph (100-120 words) on how students travel to college, using the survey data. Include a topic sentence, key figures and a concluding sentence.`,
          model: `Most first-year students at our college depend on public transport to reach the campus. Of the 200 students surveyed, 90 (45%) travel by bus and another 50 (25%) by local train. Only 30 students walk, as they live in the hostel or close by, while 20 cycle and just 10 use a private car or bike. Travel also takes a long time for most of them: 120 students, or 60%, say the journey takes more than 45 minutes. These figures suggest that better bus and train connections, or more hostel seats, would save many students a large part of their day.`,
          points: [
            'Topic sentence states the overall trend',
            'Key figures selected (largest groups, percentages), not every number listed mechanically',
            'Linking words used (while, also, only)',
            'Concluding sentence drawing a suggestion from the data',
            'Within the word limit, one paragraph',
          ],
        },
        {
          prompt: `Write an informative abstract (60-80 words) for the student project on the bus-timing app.`,
          model: `Most students at our college travel by bus, and many lose time waiting at stops. This project aimed to reduce that waiting time. A mobile app was developed that shows live bus timings for three college routes. Fifty students tested the app for two weeks, and 41 of them (82%) reported shorter waiting times. The results suggest that live timing information can make daily travel easier for students.`,
          points: [
            'Background and purpose stated',
            'Method stated (app built, tested by 50 students for two weeks)',
            'Main result with numbers',
            'Conclusion in present tense',
            'One paragraph, no references or abbreviations',
          ],
        },
      ],
      solution: [`Compare with the model answers. Check: 90/200 = 45%, 50/200 = 25%, 120/200 = 60%, 41/50 = 82%.`],
    },
    // ---------- Added: harder practice ----------
    {
      type: 'mcq', level: 'hard',
      id: 'technical-writing-m14',
      prompt: String.raw`A report on hostel Wi-Fi has these four sentences. Which one belongs under "Conclusions" rather than "Recommendations"?`,
      choices: [
        'The router should be moved to the first-floor corridor.',
        'Wi-Fi speed on the second floor is too low for online classes.',
        'Two more access points should be installed on each floor.',
        'The warden should ask the provider for a faster plan.',
      ],
      answer: 1,
      solution: [
        String.raw`Conclusions say what the facts MEAN; recommendations say what SHOULD BE DONE.`,
        String.raw`Choices 1, 3 and 4 all contain "should" and propose an action, so they are recommendations.`,
        String.raw`Choice 2 interprets the findings (the speed is too low for classes) without proposing an action, so it is a conclusion.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'technical-writing-m15',
      prompt: String.raw`Which sentence is suitable for an informative abstract?`,
      choices: [
        'Figure 3 shows the circuit, which is based on [2].',
        'The prototype reduced the standby power of the charger by 38%.',
        'In this exciting project I had a lot of fun and learnt many things.',
        'The SNR of the ADC (see Table 2) was found to be good.',
      ],
      answer: 1,
      solution: [
        String.raw`An abstract has no figures, tables or references, so choices 1 and 4 are out. Choice 4 also uses undefined abbreviations and a vague word ("good").`,
        String.raw`Choice 3 is personal and emotional, not objective.`,
        String.raw`Choice 2 reports a main result with a number, in the past tense: exactly what an informative abstract needs.`,
      ],
    },
    {
      type: 'mcq', level: 'hard',
      id: 'technical-writing-m16',
      prompt: String.raw`Read the paragraph: "(1) An MCB protects a circuit from overload and short circuit. (2) When the current exceeds its rating, a bimetallic strip or a magnetic coil trips the switch. (3) Thomas Edison demonstrated a practical electric bulb in 1879. (4) Unlike a fuse, an MCB can be reset simply by switching it on again. (5) This makes MCBs safer and more convenient for homes."
Which sentence breaks the UNITY of the paragraph?`,
      choices: ['Sentence 2', 'Sentence 3', 'Sentence 4', 'Sentence 5'],
      answer: 1,
      solution: [
        String.raw`The topic sentence (1) is about how an MCB protects a circuit.`,
        String.raw`Sentences 2, 4 and 5 explain how it works and why it is useful, so they support the topic.`,
        String.raw`Sentence 3 is about the history of the bulb. It may be true, but it does not support the main idea, so it breaks unity and should be removed.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l06',
      prompt: L(
        String.raw`You are Arijit Mondal, Secretary of the Robotics Club, ABC Institute of Technology, Kolkata 700 091. The club wants to buy 10 Arduino Uno boards (₹650 each), 20 ultrasonic sensors HC-SR04 (₹90 each) and 5 packs of jumper wires (₹120 each) from Mr R. Agarwal, Sales Manager, Agarwal Electronics, Chandni Chowk, Kolkata 700 072. You need them by 10 January 2027 and will pay on delivery.`,
      ),
      parts: [
        { prompt: String.raw`The letter begins "Dear Mr Agarwal,". Write the complimentary close.`, answer: 'Yours sincerely', text: true, accept: ['sincerely', 'sincerely yours'] },
        { prompt: String.raw`What is the total value of the order? (in rupees)`, answer: '8900', tol: 0.001 },
        {
          prompt: String.raw`Write the order letter in full block format, listing the items clearly.`,
          model: L(
            String.raw`Robotics Club`,
            String.raw`ABC Institute of Technology`,
            String.raw`Kolkata 700 091`,
            ``,
            String.raw`14 December 2026`,
            ``,
            String.raw`Mr R. Agarwal`,
            String.raw`Sales Manager, Agarwal Electronics`,
            String.raw`Chandni Chowk, Kolkata 700 072`,
            ``,
            String.raw`Subject: Order for Arduino boards, sensors and jumper wires`,
            ``,
            String.raw`Dear Mr Agarwal,`,
            ``,
            String.raw`With reference to your price list, I am pleased to place the following order on behalf of the Robotics Club:`,
            ``,
            String.raw`1. Arduino Uno board: 10 × ₹650 = ₹6,500`,
            String.raw`2. Ultrasonic sensor HC-SR04: 20 × ₹90 = ₹1,800`,
            String.raw`3. Jumper wires (pack): 5 × ₹120 = ₹600`,
            String.raw`Total: ₹8,900`,
            ``,
            String.raw`Please deliver the items to the club room by 10 January 2027. Payment will be made on delivery. Kindly ensure that the boards are genuine and that each sensor is tested before dispatch.`,
            ``,
            String.raw`Yours sincerely,`,
            ``,
            String.raw`(Signature)`,
            String.raw`Arijit Mondal`,
            String.raw`Secretary, Robotics Club`,
          ),
          points: [
            'full block layout with addresses, date and subject line',
            '"Dear Mr Agarwal" matched with "Yours sincerely"',
            'items listed with quantity, unit price and amount',
            'correct total (₹8,900)',
            'delivery date and payment terms stated',
            'formal, polite and concise tone',
          ],
        },
      ],
      solution: [
        String.raw`(a) A named salutation takes "Yours sincerely".`,
        String.raw`(b) 10 × 650 = 6500; 20 × 90 = 1800; 5 × 120 = 600; total = 6500 + 1800 + 600 = 8900 rupees.`,
        String.raw`(c) An order letter must be exact: item, quantity, price, total, delivery date and payment terms. A numbered list or table is clearer than a paragraph.`,
      ],
    },
    {
      type: 'long', level: 'hard',
      id: 'technical-writing-l07',
      prompt: L(
        String.raw`A student's rough notes on soldering a resistor onto a PCB are in the WRONG order:`,
        String.raw`• trim the extra lead with a cutter`,
        String.raw`• heat the soldering iron to about 350 °C and clean its tip on a wet sponge`,
        String.raw`• bend the resistor leads and push them through the holes`,
        String.raw`• touch the solder wire to the joint until it flows round the lead, then remove the solder and the iron`,
        String.raw`• hold the iron tip against both the pad and the lead for about two seconds`,
        String.raw`• let the joint cool without moving it, then check that it is shiny and cone-shaped`,
      ),
      parts: [
        {
          prompt: String.raw`Write a process description of soldering the resistor: put the steps in the correct order, use the passive voice and sequence markers, and add an introduction and a closing sentence.`,
          model: String.raw`A through-hole resistor is fixed to a printed circuit board by soldering, which makes both an electrical and a mechanical joint. First, the soldering iron is heated to about 350 °C and its tip is cleaned on a wet sponge. Next, the resistor leads are bent and pushed through the holes in the board. The iron tip is then held against both the copper pad and the lead for about two seconds, so that both are heated. After that, the solder wire is touched to the joint until it flows round the lead, and the solder and the iron are removed. The joint is allowed to cool without being moved, and it is checked to see that it is shiny and cone-shaped. Finally, the extra lead is trimmed with a cutter. In this way, a strong and reliable joint is obtained.`,
          points: [
            'introduction stating what the process is and why it is done',
            'steps in the correct order: heat/clean → insert → heat joint → apply solder → cool and check → trim',
            'passive voice used consistently',
            'varied sequence markers (first, next, then, after that, finally)',
            'numbers with units kept (350 °C, two seconds)',
            'closing sentence giving the result',
          ],
        },
        {
          prompt: String.raw`Explain why the steps "heat the joint" and "apply solder" must be in that order.`,
          model: String.raw`The pad and the lead must be hot before the solder is applied, so that the molten solder flows over them and bonds to both. If the solder is melted on a cold joint, it does not wet the metal properly and forms a dull, weak "dry joint" that may give a poor or broken connection.`,
          points: ['solder must flow onto heated metal to bond', 'reverse order gives a dry / cold joint (weak, unreliable)'],
        },
      ],
      solution: [
        String.raw`(a) Look for the logical order: prepare the tool, place the part, heat, solder, cool and inspect, then tidy up. Turn each imperative into the passive: "trim the lead" → "the lead is trimmed".`,
        String.raw`(b) In a process description every step should make sense in its place; asking "why this order?" checks that you have understood the process, not just copied it.`,
      ],
    },
  ],
  revision: [
    { front: String.raw`Parts of a paragraph`, back: String.raw`Topic sentence (main idea) → supporting sentences (facts, examples, reasons) → concluding sentence.` },
    { front: String.raw`Unity and coherence`, back: String.raw`Unity: every sentence supports the topic sentence. Coherence: a clear order joined by linking words (however, therefore, moreover).` },
    { front: String.raw`Format of a formal letter`, back: String.raw`Sender's address → date → receiver's address → subject → salutation → body → complimentary close → signature and name → Encl.` },
    { front: String.raw`Salutation and close`, back: String.raw`"Dear Sir/Madam" → "Yours faithfully". "Dear Mr Sen" (named) → "Yours sincerely".` },
    { front: String.raw`Body of a letter`, back: String.raw`Opening: why you write. Middle: facts (dates, numbers, invoice). Closing: what you want the reader to do.` },
    { front: String.raw`To, Cc, Bcc`, back: String.raw`To: main readers. Cc: copy, visible to all. Bcc: hidden copy, other readers cannot see it.` },
    { front: String.raw`E-mail etiquette`, back: String.raw`Specific subject line, one topic, short paragraphs, no ALL CAPS, mention and check attachments, Reply all only if needed.` },
    { front: String.raw`Format of a memo`, back: String.raw`Organisation name, MEMORANDUM; TO, FROM (with initials), DATE, SUBJECT; short body. No salutation, no complimentary close.` },
    { front: String.raw`Headings of a formal report`, back: String.raw`Title page, acknowledgement, contents, abstract, introduction, methodology, findings, discussion, conclusions, recommendations, references, appendices.` },
    { front: String.raw`Conclusions vs recommendations`, back: String.raw`Conclusions: what the facts mean. Recommendations: what should be done ("... should be opened").` },
    { front: String.raw`Instructions vs process description`, back: String.raw`Instructions: imperative ("Heat the board"). Process description: passive ("The board is heated"), with sequence markers.` },
    { front: String.raw`Informative abstract: five moves`, back: String.raw`Background → purpose → method → results (with numbers) → conclusion. One paragraph, no references, figures or undefined abbreviations.` },
    { front: String.raw`Descriptive vs informative abstract`, back: String.raw`Descriptive: what the document covers, no results. Informative: adds method, main results and conclusion.` },
    { front: String.raw`Abstract vs executive summary`, back: String.raw`Abstract: start of a research paper, for researchers. Executive summary: start of a business report, for managers, focuses on conclusions and recommendations.` },
  ],
  examSet: [
    {
      id: 'technical-writing-ex1',
      marks: 5,
      prompt: String.raw`Write a paragraph of about 100 words on "The mobile phone as a learning tool for engineering students". Mark the topic sentence.`,
      model: String.raw`Used wisely, the mobile phone has become a powerful learning tool for engineering students. Video lectures and online courses let students revise a difficult topic, such as Fourier series, as many times as they need. Simulation apps allow them to build and test simple circuits before entering the lab, and calculator and graphing apps save time in tutorials. Moreover, class groups make it easy to share notes and notices quickly. However, the same phone can waste hours on games and social media. Therefore, students who set clear limits on its use can turn the phone from a distraction into a valuable study aid.
(Topic sentence: the first sentence.)`,
      points: [
        'clear topic sentence, marked',
        'two or three relevant supporting points with examples',
        'linking words (moreover, however, therefore)',
        'unity: no sentence off the topic',
        'concluding sentence; about 100 words',
      ],
    },
    {
      id: 'technical-writing-ex2',
      marks: 5,
      prompt: String.raw`You are Riya Sen, a first-year ECE student. Write an e-mail to the Training and Placement Officer (tpo@abcit.ac.in) requesting a change in the date of your mock interview, which clashes with your Basic Electrical laboratory examination on 20 January.`,
      model: String.raw`To: tpo@abcit.ac.in
Subject: Request to reschedule mock interview: Riya Sen, ECE 1st year
Dear Sir/Madam,
My mock interview is scheduled for 20 January at 11 am. On the same day, from 10 am to 1 pm, I have my Basic Electrical laboratory examination, which cannot be moved.
I request you to allot me another slot, preferably on 21 or 22 January. I will be available at any time on those days.
Thank you for your help.
Regards,
Riya Sen
ECE First Year, Section B, Roll No. 24
Phone: 98XXX XXXXX`,
      points: [
        'specific subject line with name',
        'suitable salutation',
        'clash explained with dates and times',
        'clear, polite request with alternative dates',
        'closing and signature block with identifying details',
      ],
    },
    {
      id: 'technical-writing-ex3',
      marks: 5,
      prompt: String.raw`Write a short note on the differences between a formal letter, a memo and an e-mail.`,
      model: String.raw`A formal letter is sent outside the organisation, to an office, company or official. It follows a fixed layout with the sender's and receiver's addresses, date, subject, a salutation and a matching complimentary close, and is signed at the end.
A memo is a short internal document sent within one organisation. It has header lines TO, FROM, DATE and SUBJECT, no salutation or complimentary close, and the writer initials beside the FROM line. It is used for instructions, announcements and reminders.
An e-mail can go inside or outside the organisation and is the fastest of the three. It has To, Cc, Bcc and Subject fields, a salutation, a short body, a closing such as "Regards" and a signature block. Attachments replace enclosures.`,
      points: [
        'letter: external, full layout with addresses, salutation and close',
        'memo: internal, TO/FROM/DATE/SUBJECT, no salutation or close, initials',
        'e-mail: fast, To/Cc/Bcc/Subject fields, salutation and "Regards"',
        'purpose or use of each mentioned',
      ],
    },
    {
      id: 'technical-writing-ex4',
      marks: 15,
      prompt: String.raw`(a) You are Sourav Pal of 12 Lake Road, Howrah 711 101, a second-year B.Tech ECE student. Write a letter to the HR Manager, Eastern Electronics Pvt. Ltd., Sector V, Salt Lake, Kolkata 700 091, enquiring about a four-week summer internship in their PCB design division. [10]
(b) Three weeks later you have had no reply. Write a short follow-up e-mail to hr@easternelectronics.in. [5]`,
      model: String.raw`(a) 12 Lake Road
Howrah 711 101

14 December 2026

The HR Manager
Eastern Electronics Pvt. Ltd.
Sector V, Salt Lake
Kolkata 700 091

Subject: Enquiry about a summer internship in the PCB design division

Dear Sir/Madam,

I am a second-year B.Tech student of Electronics and Communication Engineering at ABC Institute of Technology, Kolkata. I am writing to enquire whether your PCB design division offers a four-week summer internship for undergraduate students.

I have completed courses in basic electronics and circuit theory, and I have designed simple PCBs using KiCad in our college lab. I would be grateful if you could let me know the eligibility, the duration and dates, the selection process and any stipend or fee involved.

I have enclosed my résumé for your reference and would be happy to provide any further details.

Yours faithfully,

(Signature)
Sourav Pal

Encl.: Résumé

(b) To: hr@easternelectronics.in
Subject: Follow-up: enquiry about summer internship, PCB design division
Dear Sir/Madam,
On 14 December 2026 I wrote to you enquiring about a four-week summer internship in your PCB design division. As I have not yet received a reply, I am writing to ask whether you have had a chance to consider my enquiry. My résumé is attached again for your convenience.
I look forward to hearing from you.
Regards,
Sourav Pal
B.Tech ECE (2nd year), ABC Institute of Technology
Phone: 98XXX XXXXX`,
      points: [
        '(a) full block layout with both addresses, date and subject line',
        '(a) "Dear Sir/Madam" with "Yours faithfully"; signature and Encl.',
        '(a) opening states who you are and why you write',
        '(a) relevant background and specific questions (eligibility, dates, selection, stipend)',
        '(a) polite, formal, concise; no slang or contractions',
        '(b) specific subject line referring to the earlier letter',
        '(b) date of earlier letter, brief request, attachment mentioned',
        '(b) closing and signature block',
      ],
    },
    {
      id: 'technical-writing-ex5',
      marks: 15,
      prompt: String.raw`(a) Describe the process of testing a diode with a digital multimeter, using the passive voice and suitable sequence markers. [7]
(b) A student project built a smart irrigation system for a college garden: a soil-moisture sensor and a microcontroller switch a 12 V pump on only when the soil is dry. In a four-week trial, it used 35% less water than manual watering. Write an informative abstract of 60 to 80 words. [5]
(c) Distinguish between conclusions and recommendations in a report with one example each. [3]`,
      model: String.raw`(a) A diode can be checked with a digital multimeter to find out whether it conducts in one direction only. First, the circuit is switched off and the diode is removed from it. Next, the selector of the meter is turned to the diode-test range. The red probe is then placed on the anode and the black probe on the cathode, and the reading is noted; a healthy silicon diode shows about 0.6 to 0.7 V. After that, the probes are reversed, and the display should show "OL" (open). Finally, the two readings are compared. If the diode conducts in one direction only, it is declared good; if it reads zero both ways or "OL" both ways, it is shorted or open and must be replaced.
(b) Watering college gardens by hand often wastes water. This project aimed to supply water only when the plants need it. A soil-moisture sensor and a microcontroller were used to switch a 12 V pump on when the soil was dry and off when it was moist. In a four-week trial in the college garden, the system used 35% less water than manual watering. The results show that low-cost automatic irrigation can save a large amount of water.
(c) Conclusions state what the facts mean, without proposing action: "Manual watering wastes water: the sensor-controlled system, which waters only when the soil is dry, used 35% less." Recommendations state what should be done: "The smart irrigation system should be installed in all college gardens."`,
      points: [
        '(a) introduction stating the purpose of the test',
        '(a) steps in correct order with forward and reverse readings',
        '(a) passive voice and varied sequence markers',
        '(a) closing sentence on how to judge the result',
        '(b) background, purpose and method',
        '(b) main result with the number (35%) and a present-tense conclusion',
        '(c) correct distinction with one example of each',
      ],
    },
  ],
};

export default chapter;
