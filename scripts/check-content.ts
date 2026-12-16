// Validates content: LaTeX (incl. \ce) renders, answers parse and self-match, MCQ choices, ids unique,
// levels, revision cards and exam-style sets.
// Usage: npm run check                       (every subject)
//        npm run check -- content/sem-1/maths  (one subject folder)
//        npm run check -- content/sem-1/maths/chapters/integrals.ts  (one chapter)
// CONTENT_FINAL=1 also requires >= 8 questions per level, >= 8 revision cards and >= 4 exam-style questions.
import katex from 'katex';
import 'katex/contrib/mhchem';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkAnswer, isConstant, parses, textMatch } from '../lib/check.ts';

const FINAL = process.env.CONTENT_FINAL === '1';
const errs: string[] = [];
function tex(where: string, s: string) {
  if (typeof s !== 'string') return void errs.push(`${where}: missing text`);
  const parts = s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  for (const p of parts) {
    if (p.startsWith('$$')) { try { katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: true }); } catch (e) { errs.push(`${where}: ${(e as Error).message}`); } }
    else if (p.startsWith('$') && p.length > 1) { try { katex.renderToString(p.slice(1, -1), { throwOnError: true }); } catch (e) { errs.push(`${where}: ${(e as Error).message}`); } }
    else if (p.includes('$')) errs.push(`${where}: unbalanced $ in "${p.slice(0, 60)}"`);
  }
}
// Auto-checked answer (short question or long part): parses, self-matches, unit/tol/text rules.
function ans(w: string, a: any) {
  if (a.text) {
    if (!a.answer?.trim()) errs.push(`${w}: empty text answer`);
    for (const x of [a.answer, ...(a.accept ?? [])]) if (!textMatch(x, [a.answer, ...(a.accept ?? [])])) errs.push(`${w}: text answer does not self-match: ${x}`);
    return;
  }
  if (!parses(a.answer)) return void errs.push(`${w}: answer does not parse: ${a.answer}`);
  if (a.tol !== undefined && !(a.tol > 0 && a.tol < 1)) errs.push(`${w}: tol must be a relative value in (0, 1)`);
  if (a.unit !== undefined) {
    if (!a.unit.trim()) errs.push(`${w}: empty unit`);
    if (a.tol === undefined) errs.push(`${w}: answer with unit needs tol`);
    if (!isConstant(a.answer)) errs.push(`${w}: answer with unit must be a finite number with no variables: ${a.answer}`);
    if (!checkAnswer(`${a.answer} ${a.unit}`, a)) errs.push(`${w}: answer with unit does not self-match`);
  }
  if (!checkAnswer(a.answer, a)) errs.push(`${w}: answer does not self-match`);
  // A blind guess must not pass (small answers once matched 0 because tol was read as absolute).
  for (const g of ['0', '1', '-1', '12345']) if (checkAnswer(g, a) && !checkAnswer(a.answer, { ...a, answer: g })) errs.push(`${w}: the guess ${g} is marked right`);
}
function written(w: string, p: any, min = 2, max = 6) {
  if (!p.model?.trim()) errs.push(`${w}: empty model answer`);
  tex(w + ' model', p.model);
  if (!(p.points?.length >= min && p.points.length <= max)) errs.push(`${w}: needs ${min}-${max} points`);
  p.points?.forEach((x: string) => { if (!x?.trim()) errs.push(`${w}: empty point`); tex(w + ' point', x); });
}

// Collect chapter files from args (files or folders) or every content/sem-*/*/chapters.
function chapterFiles(p: string): string[] {
  if (!existsSync(p)) { errs.push(`${p}: not found`); return []; }
  if (statSync(p).isFile()) return [p];
  const dir = existsSync(join(p, 'chapters')) ? join(p, 'chapters') : p;
  return readdirSync(dir).filter((f) => f.endsWith('.ts')).map((f) => join(dir, f));
}
const args = process.argv.slice(2);
const roots = args.length ? args : readdirSync('content').filter((d) => d.startsWith('sem-')).flatMap((s) => readdirSync(join('content', s)).map((x) => join('content', s, x)));
const files = roots.flatMap(chapterFiles);

const LV = ['easy', 'medium', 'hard'];
const idsBySubject = new Map<string, Set<string>>();
for (const f of files) {
  const subject = f.split('/').slice(0, 3).join('/');
  const ids = idsBySubject.get(subject) ?? new Set<string>(); idsBySubject.set(subject, ids);
  const ch = (await import(pathToFileURL(f).href)).default;
  const at = `${subject}/${ch.id}`;
  if (!f.endsWith(`/${ch.id}.ts`)) errs.push(`${at}: file name must be the chapter id`);
  if (ids.has('ch:' + ch.id)) errs.push(`${at}: duplicate chapter id`); ids.add('ch:' + ch.id);
  const c = { mcq: 0, short: 0, long: 0 }, lv = { easy: 0, medium: 0, hard: 0 } as Record<string, number>;
  const plotCheck = (w: string, g: any) => {
    if (g?.caption) tex(`${w} caption`, g.caption);
    if (g?.kind !== 'plot') return;
    const sl = g.slider;
    if (g.fns.some((f: string) => /\bk\b/.test(f)) && !(sl && (sl.sym || /^[A-Za-z]$/.test(sl.label))) && !g.legend)
      errs.push(`${w}: uses k but the slider has no one-letter label, sym or legend, so the legend would show a bare k`);
    if (sl && Math.abs((sl.value - sl.min) / sl.step - Math.round((sl.value - sl.min) / sl.step)) > 1e-6)
      errs.push(`${w}: slider value ${sl.value} is not on its step of ${sl.step}`);
    (g.legend ?? []).forEach((x: string, j: number) => tex(`${w} legend ${j}`, `$${x}$`));
  };
  const BOX = ['statement', 'definition', 'tip', 'note', 'hook'];
  ch.lessons.forEach((l: any) => {
    if (!!l.steps === !!l.sections) errs.push(`${at}/${l.id}: a lesson needs steps or sections, not both`);
    (l.sections ?? []).forEach((s: any, si: number) => {
      const sw = `${at}/${l.id} page ${si + 1}`;
      tex(sw, s.title);
      if (!s.blocks?.length) errs.push(`${sw}: empty page`);
      s.blocks.forEach((b: any, bi: number) => {
        const w = `${sw} block ${bi + 1} (${b.kind})`;
        if (b.kind === 'p' || b.kind === 'h') tex(w, b.text);
        else if (b.kind === 'box') { if (!BOX.includes(b.style)) errs.push(`${w}: bad box style`); if (b.title) tex(w, b.title); tex(w, b.text); }
        else if (b.kind === 'list') { if (b.title) tex(w, b.title); if (!b.items?.length) errs.push(`${w}: empty list`); b.items.forEach((x: string) => tex(w, x)); }
        else if (b.kind === 'graph') plotCheck(w, b.graph);
        else if (b.kind === 'example') { tex(w, b.title); tex(w, b.prompt); if (!b.steps?.length) errs.push(`${w}: no steps`); b.steps.forEach((x: string) => tex(w, x)); }
        else if (b.kind === 'check') {
          if (ids.has(b.id)) errs.push(`${w}: duplicate id ${b.id}`); ids.add(b.id);
          tex(w, b.prompt); b.choices.forEach((x: string) => tex(w, x));
          if (b.choices.length !== 4 || new Set(b.choices.map((x: string) => x.trim())).size !== 4) errs.push(`${w}: check needs 4 distinct choices`);
          if (!(Number.isInteger(b.answer) && b.answer >= 0 && b.answer < 4)) errs.push(`${w}: bad check answer`);
          if (!b.why?.trim()) errs.push(`${w}: check needs a why`); else tex(w, b.why);
        } else errs.push(`${w}: unknown block`);
      });
    });
  });
  ch.lessons.forEach((l: any) => (l.steps ?? []).forEach((s: any, i: number) => {
    tex(`${at}/${l.id}#${i}`, s.text);
    if (s.graph) plotCheck(`${at}/${l.id}#${i} graph`, s.graph);
  }));
  for (const q of ch.questions) {
    const w = `${at}/${q.id}`;
    if (ids.has(q.id)) errs.push(`${w}: duplicate id`); ids.add(q.id);
    c[q.type as 'mcq']++;
    if (!LV.includes(q.level)) errs.push(`${w}: level must be easy, medium or hard`); else lv[q.level]++;
    tex(w, q.prompt); q.solution.forEach((s: string) => tex(w + ' sol', s));
    if (!q.solution.length) errs.push(`${w}: empty solution`);
    if (q.type === 'mcq') {
      q.choices.forEach((x: string) => tex(w, x));
      if (q.choices.length !== 4 || new Set(q.choices.map((x: string) => x.trim())).size !== 4) errs.push(`${w}: mcq needs 4 distinct choices`);
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) errs.push(`${w}: bad mcq answer`);
    }
    if (q.type === 'short') ans(w, q);
    if (q.type === 'long') q.parts.forEach((p: any, i: number) => {
      const pw = `${w}(${String.fromCharCode(97 + i)})`;
      tex(pw, p.prompt);
      if ('model' in p) written(pw, p); else ans(pw, p);
    });
  }
  (ch.revision ?? []).forEach((r: any, i: number) => {
    tex(`${at} card ${i + 1} front`, r.front); tex(`${at} card ${i + 1} back`, r.back);
    if (!r.front?.trim() || !r.back?.trim()) errs.push(`${at} card ${i + 1}: empty side`);
  });
  (ch.examSet ?? []).forEach((e: any) => {
    const w = `${at}/${e.id}`;
    if (ids.has(e.id)) errs.push(`${w}: duplicate id`); ids.add(e.id);
    if (e.marks !== 5 && e.marks !== 15) errs.push(`${w}: marks must be 5 or 15`);
    tex(w, e.prompt);
    if (e.marks === 15) {
      const sum = [...e.prompt.matchAll(/\[(\d+)\]/g)].reduce((n: number, m: any) => n + +m[1], 0);
      if (sum !== 15) errs.push(`${w}: part marks [n] sum to ${sum}, not 15`);
    }
    written(w, e, 3, 8);
  });
  const nCards = ch.revision?.length ?? 0, nExam = ch.examSet?.length ?? 0;
  console.log(`${at}: ${ch.lessons.length} lessons, ${ch.lessons.reduce((n: number, l: any) => n + (l.steps?.length ?? 0), 0)} steps, ${ch.lessons.reduce((n: number, l: any) => n + (l.sections?.length ?? 0), 0)} pages, mcq ${c.mcq}, short ${c.short}, long ${c.long} | easy ${lv.easy}, medium ${lv.medium}, hard ${lv.hard} | cards ${nCards}, exam set ${nExam}`);
  if (c.mcq < 8 || c.short < 8 || c.long < 4) errs.push(`${at}: bank too small (need 8 mcq, 8 short, 4 long)`);
  if (FINAL) {
    for (const l of LV) if (lv[l] < 8) errs.push(`${at}: only ${lv[l]} ${l} questions (need 8)`);
    if (nCards < 8) errs.push(`${at}: only ${nCards} revision cards (need 8)`);
    if (nExam < 4) errs.push(`${at}: only ${nExam} exam-style questions (need 4)`);
  }
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`content ok (${files.length} chapters)${FINAL ? ' [final]' : ''}`);
