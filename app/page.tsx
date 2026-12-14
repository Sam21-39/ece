import { semesters, subjectId } from '@/content/catalog';
import { chaptersOf } from '@/content/load';
import SemesterTabs from '@/components/SemesterTabs';
import ContinueCard from '@/components/ContinueCard';

export default function Home() {
  const sems = semesters.map((s) => ({
    ...s,
    subjects: s.subjects.map((x) => {
      const ch = chaptersOf(x);
      return { ...x, id: subjectId(x), chapters: ch.map((c) => ({ id: c.id, title: c.title, questions: c.questions.length })), questions: ch.reduce((n, c) => n + c.questions.length, 0) };
    }),
  }));
  const totals = sems.flatMap((s) => s.subjects).reduce((t, x) => ({ chapters: t.chapters + x.chapters.length, questions: t.questions + x.questions }), { chapters: 0, questions: 0 });
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">B.Tech ECE · MAKAUT</p>
          <h1>Learn it step by step, then prove it.</h1>
          <p className="lead">Every chapter has short lessons with live graphs, practice at three levels, quick revision cards, a timed chapter test and exam-style questions. Each subject ends with mock tests and full 70-mark papers.</p>
          <div className="stats">
            <span><b>{totals.chapters}</b> chapters</span>
            <span><b>{totals.questions}</b> practice questions</span>
            <span><b>3</b> levels each</span>
          </div>
        </div>
        <ContinueCard subjects={sems.flatMap((s) => s.subjects).map((x) => ({ id: x.id, name: x.name, href: `/sem-${x.sem}/${x.key}`, chapters: x.chapters }))} />
      </section>
      <section id="semesters">
        <SemesterTabs semesters={sems} />
      </section>
      <section className="how">
        <h2>How each chapter works</h2>
        <ol className="how-steps">
          <li><b>Learn</b><span>Small steps, one idea at a time. Press Space to go on.</span></li>
          <li><b>Practise</b><span>Beginner, medium and hard questions with instant marking and worked solutions.</span></li>
          <li><b>Revise</b><span>Flip cards for formulas and key facts.</span></li>
          <li><b>Test</b><span>A timed chapter test, then exam-style questions you write on paper.</span></li>
        </ol>
      </section>
    </main>
  );
}
