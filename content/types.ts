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
      slider?: { label: string; min: number; max: number; step: number; value: number };
      // Shade area under fns[0] between a and b. Either bound may be the string "k" to follow the slider.
      shade?: { a: number | 'k'; b: number | 'k' };
      // Draw tangent to fns[0] at x = at (or "k").
      tangentAt?: number | 'k';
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
    };

export type Step = {
  text: string; // one small step of the explanation, never skip algebra
  graph?: Graph; // right pane; if absent the previous step's graph stays
};

export type Lesson = { id: string; title: string; steps: Step[] };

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
