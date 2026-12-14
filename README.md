# ECE Study

One study site for B.Tech ECE (MAKAUT), all semesters. Each chapter has short lessons with live graphs,
practice at three levels (beginner, medium, hard), revision flip cards, a timed chapter test and an
exam-style set. Each subject adds a daily test, mock tests and 70-mark papers.

## How it is built

- Next.js static export (`npm run build` writes `out/`), hosted on Vercel.
- Content is TypeScript in `content/sem-N/<subject>/chapters/`. `content/catalog.ts` lists semesters and subjects.
- Progress is saved in the browser. Signing in with Google (Firebase) copies it online, so it follows her across devices.
- The 70-mark papers are not in this repo. The admin uploads them from the Admin page; a student sees a paper only after the admin opens it. Answer keys are never stored in the repo, the site or Firestore.

## Checks

```
npm run check        # maths answers, KaTeX, MCQs, ids, minimum question counts
npm run check:final  # also needs 8 questions per level, 8 revision cards and 4 exam questions per chapter
npm run build
```

## Firebase setup (project ece-sems), once

1. Authentication > Sign-in method: enable Google.
2. Firestore Database: create it in production mode (region asia-south1).
3. Firestore > Rules: paste `firestore.rules` and Publish.
4. Copy the web app settings into Vercel environment variables (names in `.env.example`).
5. Authentication > Settings > Authorized domains: add the Vercel domain.
6. Sign in on the site once, then in Firestore add a document `roles/<your uid>` with field `role` = `admin`.
   Your uid is under Authentication > Users.
7. From the site's Admin page: give students access, upload the papers file and open papers when ready.

## Adding a semester

Add the subjects to `content/catalog.ts`, put chapters in `content/sem-N/<subject>/`, register them in
`content/load.ts`, then run `npm run check:final`.
