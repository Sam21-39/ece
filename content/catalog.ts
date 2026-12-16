// Semesters and subjects: light metadata only, safe to use in the browser.
// Chapter content lives in content/sem-N/<subject>/ and is loaded per page on the server (content/load.ts).

export type SubjectMeta = {
  sem: number;
  key: string; // url segment, e.g. 'maths'
  name: string; // full paper name, as on the question paper
  short: string; // menu label
  code: string; // MAKAUT paper code
  blurb: string;
  papers: string[]; // ids of the 70-mark papers kept in Firestore (questions only)
  icon: string; // icon name from components/Icon.tsx (e.g. 'sigma', 'flask', 'zap', 'pen', 'lotus')
};

export type Semester = { n: number; subjects: SubjectMeta[]; upcoming?: string[]; note?: string };

// Five 70-mark papers per subject with an end-semester exam (IKS has none).
const FIVE = ['paper-1', 'paper-2', 'paper-3', 'paper-4', 'paper-5'];

const sem1: SubjectMeta[] = [
  { sem: 1, key: 'maths', name: 'Mathematics-I', short: 'Maths-I', code: '26-BS-M101', icon: 'sigma', blurb: 'Calculus refresher, one-variable calculus, integrals, matrices and partial derivatives, with live graphs.', papers: FIVE },
  { sem: 1, key: 'chemistry', name: 'Chemistry', short: 'Chemistry', code: '26-BS-CH101', icon: 'flask', blurb: 'Atomic structure, thermodynamics, kinetics, electrochemistry, water and instrumental methods.', papers: FIVE },
  { sem: 1, key: 'electrical', name: 'Basic Electrical and Electronics Engineering', short: 'Electrical', code: '26-ES-EE101', icon: 'zap', blurb: 'Safety and wiring, DC and AC circuits, machines, diodes, transistors and op-amps.', papers: FIVE },
  { sem: 1, key: 'iks', name: 'Indian Knowledge System', short: 'IKS', code: '26-MC-182', icon: 'lotus', blurb: 'Vedic texts, Indian maths and astronomy, science and engineering, health and yoga, language and governance. Notes and quizzes; no 70-mark papers.', papers: [] },
  { sem: 1, key: 'english', name: 'English for Communication Skills', short: 'English', code: '26-AEC-101', icon: 'pen', blurb: 'Grammar, vocabulary, reading, technical writing, speaking and careers.', papers: FIVE },
];

export const semesters: Semester[] = [
  { n: 1, subjects: sem1 },
  { n: 2, subjects: [], upcoming: ['Mathematics-II', 'Physics', 'Programming in C with Intro to AI', 'Biology for Engineers', 'Environmental Science', 'Indian Constitution'], note: 'Being written now. Each subject appears here as soon as it is checked.' },
  ...[3, 4, 5, 6, 7, 8].map((n) => ({ n, subjects: [], note: 'Built shortly before the semester starts, from the scheme MAKAUT publishes then.' })),
];

export const allSubjects = semesters.flatMap((s) => s.subjects);
export const subjectId = (s: { sem: number; key: string }) => `sem-${s.sem}/${s.key}`;
export const findSubject = (sem: string, key: string) => allSubjects.find((s) => `sem-${s.sem}` === sem && s.key === key);
export const subjectHref = (s: SubjectMeta) => `/sem-${s.sem}/${s.key}`;
