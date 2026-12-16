// Builds the content pack the admin uploads on the site's Admin page (Content card).
// Usage: npm run pack -- <outFile>   (write it outside the repo: the pack holds every answer)
// Pack: { format: 'ece-content-v1', v, outline: {subjectKey: ChapterSummary[]}, content: {chapterKey: ChapterBody}, keys: {chapterKey: ChapterKeys} }
// subjectKey = 'sem-1__maths', chapterKey = 'sem-1__maths__integrals' (Firestore doc ids).
import { registerHooks } from 'node:module';
import { deepStrictEqual } from 'node:assert';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// content/ imports without file extensions (Next resolves them); teach Node to do the same.
registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx); } catch (e) {
      for (const x of ['.ts', '/index.ts']) { try { return next(spec + x, ctx); } catch { /* try the next */ } }
      throw e;
    }
  },
});

const out = process.argv[2];
if (!out) {
  console.error('Usage: npm run pack -- <outFile>\nWrite the pack outside this repo: it holds every answer.');
  process.exit(1);
}
if (resolve(out).startsWith(resolve(import.meta.dirname, '..') + '/')) {
  console.error('Refusing to write the pack inside the repo. Pick a path outside it.');
  process.exit(1);
}

const { allSubjects, subjectId } = await import('../content/catalog.ts');
const { chaptersOf } = await import('../content/load.ts');
const { split, merge, summarize } = await import('../content/split.ts');

const MAX = 900_000;
const docId = (s: string) => s.replace('/', '__');
const v = Date.now();
const pack = { format: 'ece-content-v1', v, outline: {} as Record<string, unknown>, content: {} as Record<string, unknown>, keys: {} as Record<string, unknown> };
const sizeOk = (what: string, data: unknown) => {
  const n = Buffer.byteLength(JSON.stringify(data));
  if (n > MAX) throw new Error(`${what} is ${n} bytes, over the ${MAX}-byte limit for one Firestore doc. Split the chapter.`);
};

let chapters = 0;
for (const s of allSubjects) {
  const list = chaptersOf(s);
  if (!list.length) continue;
  const sk = docId(subjectId(s));
  pack.outline[sk] = list.map(summarize);
  sizeOk(`outline/${sk}`, pack.outline[sk]);
  for (const c of list) {
    const { body, keys } = split(c);
    // Self-check: the split loses nothing and the body holds no answers.
    deepStrictEqual(merge(JSON.parse(JSON.stringify(body)), JSON.parse(JSON.stringify(keys))), JSON.parse(JSON.stringify(c)), `merge(split(c)) differs for ${c.id}`);
    const leak = JSON.stringify([body.questions, body.examSet ?? []]).match(/"(answer|solution|accept|tol|upToConstant|model|points)":/);
    if (leak) throw new Error(`${c.id}: "${leak[1]}" left in the body`);
    const checkLeak = JSON.stringify(body.lessons).match(/"(answer|why)":/);
    if (checkLeak) throw new Error(`${c.id}: "${checkLeak[1]}" left in a lesson check`);
    const ck = `${sk}__${c.id}`;
    sizeOk(`content/${ck}`, body);
    sizeOk(`keys/${ck}`, keys);
    pack.content[ck] = body;
    pack.keys[ck] = keys;
    chapters++;
  }
}
writeFileSync(out, JSON.stringify(pack));
console.log(`pack ok: ${chapters} chapters, merge(split(c)) checked for each, ${Buffer.byteLength(JSON.stringify(pack))} bytes -> ${out}`);
