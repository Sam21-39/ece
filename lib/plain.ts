// Lesson and card text as plain words for search: formulas are kept as readable text
// (\frac{a}{b} -> a/b, x^{2} -> x², \Omega -> Ω, \ce{H2O} -> H₂O) instead of being dropped.

const SYM: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν',
  pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω', eta: 'η', zeta: 'ζ', xi: 'ξ', chi: 'χ', psi: 'ψ', kappa: 'κ',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Sigma: 'Σ', Phi: 'Φ', Omega: 'Ω', Psi: 'Ψ', Pi: 'Π',
  times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡',
  propto: '∝', infty: '∞', to: '→', rightarrow: '→', Rightarrow: '⇒', leftarrow: '←', leftrightarrow: '↔', rightleftharpoons: '⇌',
  sum: 'Σ', prod: 'Π', int: '∫', oint: '∮', partial: '∂', nabla: '∇', degree: '°', circ: '°', angle: '∠', parallel: '∥', perp: '⊥',
  in: '∈', subset: '⊂', cup: '∪', cap: '∩', forall: '∀', exists: '∃', therefore: '∴', ldots: '…', cdots: '…', dots: '…',
  sin: 'sin', cos: 'cos', tan: 'tan', sec: 'sec', csc: 'cosec', cot: 'cot', log: 'log', ln: 'ln', exp: 'exp', lim: 'lim', max: 'max', min: 'min',
  quad: ' ', qquad: ' ', ',': ' ', ';': ' ', '!': '', '%': '%', '{': '{', '}': '}', '_': '_', '&': '&', '#': '#', '\\': ' ',
};
const SUP: Record<string, string> = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '+': '⁺', n: 'ⁿ', '(': '⁽', ')': '⁾' };
const SUB: Record<string, string> = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '-': '₋', '+': '₊' };
const script = (s: string, map: Record<string, string>, mark: string) =>
  [...s].every((c) => map[c]) ? [...s].map((c) => map[c]).join('') : `${mark}${s.length > 1 ? `(${s})` : s}`;

// The group that starts at s[i] ('{...}' or one character), and where it ends.
function group(s: string, i: number): [string, number] {
  while (s[i] === ' ') i++;
  if (s[i] !== '{') return [s[i] ?? '', i + 1];
  let d = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '{') d++;
    else if (s[j] === '}' && --d === 0) return [s.slice(i + 1, j), j + 1];
  }
  return [s.slice(i + 1), s.length];
}

export function texText(s: string): string {
  let out = '';
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (c === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i));
      const name = m ? m[1] : '';
      i += 1 + name.length;
      if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
        const [a, j] = group(s, i); const [b, k] = group(s, j); i = k;
        const A = texText(a), B = texText(b);
        out += `${A.length > 1 ? `(${A})` : A}/${B.length > 1 ? `(${B})` : B}`;
      } else if (name === 'sqrt') {
        const [a, j] = group(s, i); i = j; const A = texText(a);
        out += `√${A.length > 1 ? `(${A})` : A}`;
      } else if (name === 'ce' || name === 'text' || name === 'mathrm' || name === 'mathbf' || name === 'mathit' || name === 'operatorname' || name === 'textbf' || name === 'boldsymbol' || name === 'vec' || name === 'hat' || name === 'bar' || name === 'overline') {
        const [a, j] = group(s, i); i = j;
        const t = texText(a);
        out += name === 'ce' ? t.replace(/<?->/g, '→').replace(/([A-Za-z)\]])(\d+)/g, (_, x: string, n: string) => x + script(n, SUB, '_')) : t;
      } else if (name === 'left' || name === 'right' || name === 'big' || name === 'Big' || name === 'displaystyle') {
        // sizing only
      } else out += (SYM[name] ?? '') + (/^(sin|cos|tan|sec|csc|cot|log|ln|exp|lim|max|min)$/.test(name) ? ' ' : '');
    } else if (c === '^' || c === '_') {
      const [a, j] = group(s, i + 1); i = j;
      const t = texText(a);
      out += script(t, c === '^' ? SUP : SUB, c);
    } else if (c === '{' || c === '}' || c === '$') i++;
    else { out += c; i++; }
  }
  return out;
}

// Markdown and TeX as one line of plain text.
export const plain = (s: string) =>
  s.replace(/\$\$?([^$]*)\$\$?/g, (_, m: string) => texText(m)) // the text around a formula already has its own spaces
    .replace(/[*#]/g, ' ').replace(/\s+/g, ' ')
    .replace(/ ([.,;:)\u00b2\u00b3\u00b9\u2070-\u209f])/g, '$1') // no space before punctuation or a raised/lowered digit
    .replace(/\( /g, '(').trim();
