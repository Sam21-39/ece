// Content schema. All text fields are plain text with LaTeX in $...$ (inline) or $$...$$ (display).
// Write text with String.raw`...` so backslashes survive.

// Graph shown on the right pane for a step.
export type Graph =
  | {
      kind: 'plot';
      // mathjs expressions in x and optional slider variable k, e.g. "k*x^2", "sin(x)".
      fns: string[];
      xRange: [number, number];
      yRange: [number, number];
      // sym: the slider's value as TeX in the legend (e.g. \phi, R_{th}) when the label is not one letter.
      slider?: { label: string; sym?: string; min: number; max: number; step: number; value: number };
      // Shade area under fns[0] between a and b. Either bound may be the string "k" to follow the slider.
      shade?: { a: number | 'k'; b: number | 'k' };
      // Draw tangent to fns[0] at x = at (or "k").
      tangentAt?: number | 'k';
      // Legend text for each curve, as LaTeX (e.g. "z = x^2 k + k^3"). Default: "y = " + the curve,
      // with k shown as the slider's letter when the slider is named by one letter.
      legend?: string[];
      // Extra labelled points.
      points?: { x: number; y: number; label?: string }[];
      caption?: string;
    }
  | {
      kind: 'matrix';
      // 2x2 matrix [[a,b],[c,d]] applied to the unit square and grid. Slider t morphs identity -> matrix.
      m: [[number, number], [number, number]];
      showEigen?: boolean;
      caption?: string;
    }
  // Interactive diagrams (components/diagrams). Each takes a preset, optional starting values and a caption.
  | {
      kind: 'circuit';
      // ohm: V, R1. series: V, R1, R2, R3. parallel: V, R1, R2. source: E = V, internal r = R1, load = R2.
      // thevenin: Vth = V, Rth = R1, load RL = R2. rc: V, R1 (Ω), C (µF).
      // twoloop: left source V (+ at A), R1 A-B, R2 B-G (shared), R3 B-C, right source V2 (+ at C).
      preset: 'ohm' | 'series' | 'parallel' | 'source' | 'thevenin' | 'rc' | 'twoloop';
      values?: { V?: number; R1?: number; R2?: number; R3?: number; C?: number; V2?: number };
      caption?: string;
    }
  | {
      kind: 'phasor';
      // Series AC circuit with these elements. V (RMS volts), f (Hz), R (Ω), L (H), C (µF).
      preset: 'R' | 'L' | 'C' | 'RL' | 'RC' | 'RLC';
      values?: { V?: number; f?: number; R?: number; L?: number; C?: number };
      caption?: string;
    }
  | {
      kind: 'device';
      // Starting values by preset (all optional):
      // pn: V (bias, volts). bridge: Vrms. zener: Vin, Vz, Rs, RL. led: Eg (eV). transformer: V1, N1, N2.
      // dcmotor: V, Ia, Ra. rotating: f, P (poles). bjt: IB (µA), beta, Vcc, Rc (Ω).
      // inverting / noninverting: Vin, R1, Rf (kΩ). staircase: none. rccb: leak (mA), rating (mA). earthing: Rbody (Ω).
      preset: 'pn' | 'bridge' | 'zener' | 'led' | 'transformer' | 'dcmotor' | 'rotating' | 'bjt' | 'inverting' | 'noninverting' | 'staircase' | 'rccb' | 'earthing';
      values?: Record<string, number>;
      caption?: string;
    }
  | {
      kind: 'chem';
      // Starting values by preset (all optional):
      // hydrogen: n1 (lower), n2 (upper). bohr: Z. bands: Eg (eV), T (K). mo: e (electrons, 2 to 20). cfs: d (electrons), strong (1 = low spin).
      // ph: H (mol/L). cell: zn, cu (mol/L). cuvette: c (mol/L), l (cm), eps (L/mol/cm). tlc: front (cm).
      // profile: Ea, dH, drop (kJ/mol), T (K). carnot: Th, Tc (K). phase: T (°C), p (atm). edta: ppm, Vs (mL), M (mol/L).
      preset: 'hydrogen' | 'bohr' | 'bands' | 'mo' | 'cfs' | 'ph' | 'cell' | 'cuvette' | 'tlc' | 'profile' | 'carnot' | 'phase' | 'edta';
      values?: Record<string, number>;
      caption?: string;
    };

export type Step = {
  text: string; // one small step of the explanation, never skip algebra
  graph?: Graph; // right pane; if absent the previous step's graph stays
};

// Book-style lesson: pages (sections) read one at a time, each a run of blocks with graphs inline.
// A lesson has either steps (older short lessons) or sections.
export type Block =
  | { kind: 'p'; text: string } // paragraph
  | { kind: 'h'; text: string } // small heading inside a page
  // statement: the exact exam statement; definition; tip: exam tip; note: a side remark; hook: everyday picture.
  | { kind: 'box'; style: 'statement' | 'definition' | 'tip' | 'note' | 'hook'; title?: string; text: string }
  | { kind: 'list'; style?: 'mistakes' | 'plain'; title?: string; items: string[] }
  | { kind: 'graph'; graph: Graph }
  // Worked example: the prompt, then steps shown one at a time.
  | { kind: 'example'; title: string; prompt: string; steps: string[] }
  // Quick check: 4 choices. answer and why are answers: they live in the keys (content/split.ts).
  | { kind: 'check'; id: string; prompt: string; choices: string[]; answer?: number; why?: string };
export type CheckBlock = Extract<Block, { kind: 'check' }>;
export type Section = { title: string; blocks: Block[] };

export type Lesson = { id: string; title: string; steps?: Step[]; sections?: Section[] };
// Pages in a lesson: sections for a book lesson, steps otherwise.
export const lessonLength = (l: Lesson) => l.sections?.length ?? l.steps?.length ?? 0;
// All the readable text of a lesson, for search.
export const lessonText = (l: Lesson) =>
  l.sections
    ? l.sections.flatMap((s) => [s.title, ...s.blocks.flatMap((b) =>
        b.kind === 'list' ? [b.title ?? '', ...b.items] : b.kind === 'example' ? [b.title, b.prompt, ...b.steps] : b.kind === 'check' ? [b.prompt] : b.kind === 'graph' ? [b.graph.caption ?? ''] : [('title' in b && b.title) || '', b.text])]).join(' ')
    : (l.steps ?? []).map((s) => s.text).join(' ');

// Answer checking for 'short' and long parts:
// - answer is a mathjs expression ("x^2/2 + sin(x)", "3*pi/4", "e^2 - 1", "log(2)" = natural log).
// - several values: comma separated, order ignored ("1, 3"); matrices: "[[1,2],[3,4]]".
// - checked numerically at random values of any variables (x, y, z, t, a, b, ...).
// - upToConstant: true for indefinite integrals (any + C accepted).
// - tol: relative tolerance (default 1e-6). Give one (e.g. 0.01) for any rounded numeric answer.
// - unit: plain text ("V", "kJ/mol"), shown after the input and in "Expected". A unit the student types
//   after the number is ignored. An answer with a unit must be a plain number (no variables) and needs tol.
// - text: true for a word answer: answer is the canonical text, accept lists other forms.
//   Matching ignores case, extra spaces and punctuation.
export type Answer = {
  answer: string;
  upToConstant?: boolean;
  tol?: number;
  unit?: string;
  text?: true;
  accept?: string[];
};

// Difficulty: easy = beginner (one idea, recall or a single step), medium = a few steps or two ideas,
// hard = exam-length, multi-step or unfamiliar setting.
export type Level = 'easy' | 'medium' | 'hard';
export const LEVELS: { key: Level; label: string }[] = [
  { key: 'easy', label: 'Beginner' },
  { key: 'medium', label: 'Medium' },
  { key: 'hard', label: 'Hard' },
];

export type ShortQ = Answer & {
  type: 'short';
  level: Level;
  id: string;
  prompt: string;
  hint?: string;
  solution: string[]; // worked steps shown after checking
};

export type McqQ = {
  type: 'mcq';
  level: Level;
  id: string;
  prompt: string;
  choices: string[]; // 4 distinct choices
  answer: number; // index into choices
  solution: string[];
};

// Long-question parts: auto-checked (Answer) or written and self-marked.
export type AnswerPart = Answer & { prompt: string };
// Written part: student writes, then sees the model answer and ticks the points they covered.
// Part score = ticked / points.length. 2 to 6 points.
export type WrittenPart = { prompt: string; model: string; points: string[] };
export type LongPart = AnswerPart | WrittenPart;
export const isWritten = (p: LongPart): p is WrittenPart => 'model' in p;

export type LongQ = {
  type: 'long';
  level: Level;
  id: string;
  prompt: string;
  parts: LongPart[];
  solution: string[];
};

export type Question = ShortQ | McqQ | LongQ;

export type Chapter = {
  id: string;
  title: string;
  blurb: string; // one line
  lessons: Lesson[];
  // Question bank: practice (by level), chapter tests, daily tests and mock tests.
  // At least 8 mcq, 8 short, 4 long, and at least 8 questions at each level.
  questions: Question[];
  // Quick revision: flip cards of the chapter's key formulas, definitions and facts (at least 8).
  revision?: Card[];
  // Exam-style set: MAKAUT-pattern questions written on paper, then self-checked against model points (at least 4).
  examSet?: ExamQ[];
};

export type Card = { front: string; back: string };
// marks: 5 (Group B style) or 15 (Group C style, parts marked [n] in the prompt summing to 15).
export type ExamQ = { id: string; marks: 5 | 15; prompt: string; model: string; points: string[] };

// Final paper exams. Questions only: answer keys are never stored in this repo.
export type PaperSection = { title: string; instructions: string; questions: { text: string; marks: number }[] };
export type Paper = { id: string; title: string; minutes: number; fullMarks: number; sections: PaperSection[] };

// ---- Split for the site's access rules ----
// Lesson text, questions and answers are not in the built site. They live in Firestore:
// ChapterBody (everything a student with access may read) and ChapterKeys (answers, solutions,
// model answers and points, readable only with "Show answers" on). See content/split.ts.
export type McqBody = Omit<McqQ, 'answer' | 'solution'>;
export type ShortBody = Omit<ShortQ, 'answer' | 'accept' | 'tol' | 'upToConstant' | 'solution'>;
export type LongPartBody = { prompt: string; unit?: string; text?: true } | { prompt: string; written: true };
export type LongBody = Omit<LongQ, 'parts' | 'solution'> & { parts: LongPartBody[] };
export type QuestionBody = McqBody | ShortBody | LongBody;
export type ExamBody = Omit<ExamQ, 'model' | 'points'>;
export type ChapterBody = Omit<Chapter, 'questions' | 'examSet'> & { questions: QuestionBody[]; examSet?: ExamBody[] };
// Removed fields by question or exam id; long questions keep one entry per part.
export type KeyFields = { [field: string]: unknown; parts?: Record<string, unknown>[] };
export type ChapterKeys = Record<string, KeyFields>;
// What the browser holds: the full chapter with "Show answers" on, the body otherwise.
export type ChapterView = Chapter | ChapterBody;
export type AnyQuestion = Question | QuestionBody;
export const isWrittenPart = (p: object) => 'model' in p || 'written' in p;

// Small per-chapter summary for menus and dashboards (Firestore outline/{subject}).
export type ChapterSummary = {
  id: string;
  title: string;
  blurb: string;
  lessons: number;
  levels: Record<string, Level>;
  types: Record<string, 'mcq' | 'short' | 'long'>;
  cards: number;
  exam: number;
};
