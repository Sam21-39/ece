import { create, all, type MathNode } from 'mathjs';
import type { Answer } from '../content/types';

const math = create(all, {});
math.import({ ln: (v: number) => Math.log(v) }, { override: false });

const CONSTS = new Set(['pi', 'e', 'i', 'E', 'PI', 'Infinity']);

// Make typed input friendlier: unicode signs become ascii, "sin 2x" becomes "sin(2x)",
// and a bracketed list "(1, 2, 3)" becomes a vector "[1, 2, 3]".
const FN = 'asinh|acosh|atanh|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sec|csc|cot|ln|log|exp|sqrt';
const BARE_FN = new RegExp(`(?<![a-zA-Z])(${FN})(\\^\\d+)?(?:\\s+|(?=[\\d.]))(\\d*\\.?\\d+[a-zA-Z]?(?![\\w(.])|[a-zA-Z](?![\\w(]))`, 'g');
export function clean(s: string): string {
  let t = s
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .trim();
  t = t.replace(BARE_FN, (_m, f: string, pow: string | undefined, arg: string) => `${f}(${arg})${pow ?? ''}`);
  if (/^\(.*\)$/.test(t) && wrapped(t) && splitTop(t.slice(1, -1)).length > 1) t = `[${t.slice(1, -1)}]`;
  return t;
}

// True when the first bracket closes at the very end, as in "(1, 2)" but not "(1)+(2)".
function wrapped(t: string): boolean {
  let depth = 0;
  for (let i = 0; i < t.length; i++) {
    if ('([{'.includes(t[i])) depth++;
    if (')]}'.includes(t[i])) depth--;
    if (depth === 0 && i < t.length - 1) return false;
  }
  return depth === 0;
}

// Split on commas that are not inside brackets, so "[[1,2],[3,4]]" stays one item.
export function splitTop(s: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = '';
  for (const ch of s) {
    if ('([{'.includes(ch)) depth++;
    if (')]}'.includes(ch)) depth--;
    if (ch === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

function symbols(node: MathNode): string[] {
  const names = new Set<string>();
  node.traverse((n: MathNode, _path: string, parent: MathNode | null) => {
    if (n.type === 'SymbolNode') {
      const name = (n as unknown as { name: string }).name;
      const isFn = parent?.type === 'FunctionNode' && (parent as unknown as { fn: MathNode }).fn === n;
      if (!isFn && !CONSTS.has(name)) names.add(name);
    }
  });
  return [...names];
}

function toNums(v: unknown): number[] | null {
  if (typeof v === 'number') return [v];
  if (v && typeof v === 'object' && 'toArray' in v) return (math.flatten((v as { toArray(): number[] }).toArray()) as number[]).map(Number);
  if (Array.isArray(v)) return (math.flatten(v as number[]) as number[]).map(Number);
  if (v && typeof v === 'object' && 're' in v) {
    const c = v as { re: number; im: number };
    return Math.abs(c.im) < 1e-9 ? [c.re] : null;
  }
  return null;
}

export function parses(s: string): boolean {
  try { splitTop(clean(s)).forEach((p) => math.parse(p)); return true; } catch { return false; }
}

// tol given by the question is relative (0.01 = within 1% of the answer). Without one, a tiny
// tolerance that is absolute for small values, so exact forms like 1/3 or 0.5 still match.
function same(user: string, ans: string, upToConstant = false, tol?: number): boolean {
  const rel = tol !== undefined;
  const eps = tol ?? 1e-6;
  const scale = (y: number) => (rel && y !== 0 ? Math.abs(y) : Math.max(1, Math.abs(y)));
  let u: MathNode, a: MathNode;
  try { u = math.parse(clean(user)); a = math.parse(clean(ans)); } catch { return false; }
  const vars = [...new Set([...symbols(u), ...symbols(a)])];
  const cu = u.compile(), ca = a.compile();
  let offset: number[] | null = null;
  let good = 0;
  for (let t = 0; t < 12 && good < 6; t++) {
    const scope: Record<string, number> = {};
    // positive values keep log/sqrt real; spread avoids lucky coincidences
    vars.forEach((v, i) => (scope[v] = 0.37 + ((t * 1.618 + i * 0.731) % 2.2)));
    let x: number[] | null, y: number[] | null;
    try { x = toNums(cu.evaluate({ ...scope })); y = toNums(ca.evaluate({ ...scope })); } catch { return false; }
    if (!x || !y || x.length !== y.length) return false;
    if (x.some((n) => !Number.isFinite(n)) || y.some((n) => !Number.isFinite(n))) continue;
    const diff = x.map((n, i) => n - y![i]);
    if (upToConstant) {
      if (!offset) offset = diff;
      else if (diff.some((d, i) => Math.abs(d - offset![i]) > eps * scale(y![i]))) return false;
    } else if (diff.some((d, i) => Math.abs(d) > eps * scale(y![i]))) return false;
    good++;
  }
  return good >= 2;
}

// True when the typed answer matches. Comma lists are compared ignoring order.
export function equivalent(user: string, ans: string, upToConstant = false, tol?: number): boolean {
  let us = splitTop(clean(user));
  const as = splitTop(ans);
  // "[1, 2]" typed for an answer written as the list "1, 2"
  if (us.length === 1 && as.length > 1 && /^\[[^[\]]*\]$/.test(us[0])) us = splitTop(us[0].slice(1, -1));
  if (us.length !== as.length || us.length === 0) return false;
  if (us.length === 1) return same(us[0], as[0], upToConstant, tol);
  const used = new Set<number>();
  return us.every((x) => {
    const j = as.findIndex((y, k) => !used.has(k) && same(x, y, upToConstant, tol));
    if (j < 0) return false;
    used.add(j);
    return true;
  });
}

// Word answers: ignore case, punctuation and extra spaces.
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
export function textMatch(user: string, answers: string[]): boolean {
  const u = norm(user);
  return u !== '' && answers.some((a) => norm(a) === u);
}

// Drop a trailing unit ("5 V" -> "5") so mathjs doesn't read it as 5*V. Spaces ignored.
export function stripUnit(user: string, unit?: string): string {
  if (!unit) return user;
  const u = user.replace(/\s+/g, ''), n = unit.replace(/\s+/g, '');
  return n && u.endsWith(n) ? u.slice(0, -n.length) : user;
}

// Metric prefixes, so "1.5 kΩ" is read as 1500 when the answer is in Ω, and "0.02 A" as 20 when it is in mA.
const PREFIX: Record<string, number> = { p: 1e-12, n: 1e-9, u: 1e-6, 'µ': 1e-6, 'μ': 1e-6, m: 1e-3, c: 1e-2, k: 1e3, K: 1e3, M: 1e6, G: 1e9 };
const BASES = ['VAR', 'VA', 'var', 'Wb', 'Wh', 'Hz', 'eV', 'Ω', 'ohm', 'A', 'V', 'W', 'F', 'H', 'J', 'C', 'T', 's', 'g', 'L', 'm'];
function splitUnit(u: string): [number, string] {
  const p = u[0], rest = u.slice(1);
  if (p in PREFIX && rest && BASES.some((b) => rest === b || rest.startsWith(b + '/'))) return [PREFIX[p], rest];
  return [1, u];
}
function convertUnit(user: string, unit: string): string | null {
  const u = user.replace(/\s+/g, '').replace(/ohms?$/i, 'Ω');
  const m = u.match(/^(.*?\d\.?)([a-zA-ZµμΩ][a-zA-ZµμΩ/]*)$/);
  if (!m) return null;
  const [fu, bu] = splitUnit(m[2]), [fa, ba] = splitUnit(unit.replace(/\s+/g, ''));
  if (bu !== ba) return null;
  return `(${m[1]})*${fu / fa}`;
}

const WORDS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100,
};

// The ways to read a typed answer, best first: as typed, with its unit read, then (for plain-number
// answers) with number words as digits and trailing words like "CE" or "tastes" dropped.
export function readings(user: string, a: Answer): string[] {
  let t = user.trim().replace(/^[a-zA-Z]\w*\s*=\s*(?=\S)/, ''); // "x = 3" -> "3"
  const out = [stripUnit(t, a.unit)];
  if (a.unit) { const c = convertUnit(t, a.unit); if (c) out.push(c); }
  if (isConstant(a.answer)) {
    t = t.replace(/\b[a-z]+\b/gi, (w) => (w.toLowerCase() in WORDS ? String(WORDS[w.toLowerCase()]) : w));
    t = t.replace(/^(.*?[\d)\]])(\s*[A-Za-z°.]{2,})+$/, '$1');
    out.push(t, stripUnit(t, a.unit));
  }
  return [...new Set(out)];
}

// Grades one answer (short question or long part).
export function checkAnswer(user: string, a: Answer): boolean {
  if (a.text) return textMatch(user, [a.answer, ...(a.accept ?? [])]);
  return readings(user, a).some((r) => equivalent(r, a.answer, a.upToConstant, a.tol));
}

// Why a typed answer can't be marked yet, or null when it can. Shown instead of marking it wrong.
export function unreadable(user: string, a: Answer): string | null {
  if (!user.trim()) return 'Type an answer first.';
  if (a.text) return null;
  if (!readings(user, a).some(parses)) return 'I can’t read this answer. Check the brackets and signs, then try again.';
  return null;
}

// True when s is plain numbers only: no free variables, every value finite.
export function isConstant(s: string): boolean {
  try {
    return splitTop(clean(s)).every((p) => {
      const n = math.parse(p);
      const v = symbols(n).length ? null : toNums(n.evaluate());
      return !!v && v.every(Number.isFinite);
    });
  } catch { return false; }
}

// LaTeX preview of typed input; null when it doesn't parse yet.
export function preview(s: string): string | null {
  try {
    return splitTop(clean(s)).map((p) => math.parse(p).toTex({ parenthesis: 'auto', implicit: 'hide' })).join(',\\; ');
  } catch { return null; }
}

// Compile a plot expression in x (and slider k).
export function compileFn(expr: string): (x: number, k: number) => number {
  const c = math.parse(clean(expr)).compile();
  return (x, k) => {
    try { const v = c.evaluate({ x, k }); return typeof v === 'number' ? v : NaN; } catch { return NaN; }
  };
}

// ponytail: self-check, run with `node --experimental-strip-types lib/check.ts`
if (typeof process !== 'undefined' && process.argv?.[1]?.endsWith('check.ts')) {
  const ok = (c: boolean, m: string) => { if (!c) throw new Error(m); };
  ok(equivalent('x^2/2+sin(x)', 'sin(x) + 0.5*x^2'), 'basic');
  ok(equivalent('x^2/2 + 7', 'x^2/2', true), 'constant');
  ok(!equivalent('x^2', 'x^3'), 'wrong');
  ok(equivalent('3, 1', '1, 3'), 'set');
  ok(equivalent('[[1,2],[3,4]]', '[[1,2],[3,4]]'), 'matrix');
  ok(!equivalent('[[1,2],[3,5]]', '[[1,2],[3,4]]'), 'matrix wrong');
  ok(equivalent('ln(2)', 'log(2)'), 'ln');
  ok(equivalent('2x y', '2*x*y'), 'implicit');
  ok(equivalent('π/4', 'pi/4'), 'pi');
  ok(equivalent('3.3', '3.31', false, 0.01) && !equivalent('3.3', '3.31'), 'tol');
  ok(stripUnit('5 V', 'V') === '5' && stripUnit('8.31 J/mol K', 'J/mol K') === '8.31' && stripUnit('5', 'V') === '5', 'stripUnit');
  ok(checkAnswer('4.7 kJ/mol', { answer: '4.71', unit: 'kJ/mol', tol: 0.01 }), 'unit+tol');
  ok(!checkAnswer('5 kJ/mol', { answer: '4.71', unit: 'kJ/mol', tol: 0.01 }), 'unit wrong');
  ok(checkAnswer('  Passive  Voice. ', { answer: 'passive voice', text: true, accept: ['passive'] }), 'text');
  ok(checkAnswer("don't", { answer: 'dont', text: true }) && !checkAnswer('', { answer: 'x', text: true }), 'text punct/empty');
  ok(!checkAnswer('active', { answer: 'passive voice', text: true, accept: ['passive'] }), 'text wrong');
  ok(isConstant('2*pi*50') && !isConstant('2*x') && !isConstant('1/0'), 'isConstant');
  ok(checkAnswer('ln 4', { answer: 'log(4)' }) && checkAnswer('16 sin 2x', { answer: '16*sin(2*x)' }) && checkAnswer('sin y', { answer: 'sin(y)' }), 'bare fn');
  ok(checkAnswer('sin^2 x', { answer: 'sin(x)^2' }) && checkAnswer('sinh(x)', { answer: 'sinh(x)' }) && checkAnswer('log10(100)', { answer: '2' }), 'fn names intact');
  ok(checkAnswer('(1, 2, 3)', { answer: '[1, 2, 3]' }) && checkAnswer('[1, 3]', { answer: '1, 3' }) && checkAnswer('(1+2)*(3)', { answer: '9' }), 'paren vector');
  ok(checkAnswer('1.5 kΩ', { answer: '1500', unit: 'Ω', tol: 0.01 }) && checkAnswer('0.02 A', { answer: '20', unit: 'mA', tol: 0.01 }), 'prefix');
  ok(checkAnswer('20mA', { answer: '20', unit: 'mA', tol: 0.01 }) && checkAnswer('2 min', { answer: '2', unit: 'min', tol: 0.01 }) && !checkAnswer('20 A', { answer: '20', unit: 'mA', tol: 0.01 }), 'prefix exact');
  ok(checkAnswer('628 CE', { answer: '628' }) && checkAnswer('six', { answer: '6' }) && checkAnswer('Six tastes', { answer: '6' }) && !checkAnswer('seven', { answer: '6' }), 'words');
  ok(checkAnswer('x = 3', { answer: '3' }) && !checkAnswer('0.99', { answer: '0.9901', tol: 0.0001 }), 'assign, tight tol');
  ok(unreadable('(1, 2', { answer: '[1, 2]' }) !== null && unreadable('(1, 2, 3)', { answer: '[1, 2, 3]' }) === null && unreadable('', { answer: '1' }) !== null, 'unreadable');
  console.log('check.ts ok');
}
