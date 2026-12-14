import { semesters, subjectId } from '@/content/catalog';
import { chaptersOf } from '@/content/load';
import SemesterTabs from '@/components/SemesterTabs';
import ContinueCard, { ProgressStrip } from '@/components/ContinueCard';
import Icon from '@/components/Icon';

// Decorative: a sine wave running through a small circuit, drawn once on load.
function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 600 220" aria-hidden focusable="false">
      <defs>
        <linearGradient id="hero-g" x1="0" x2="1">
          <stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
          <stop offset=".35" style={{ stopColor: 'var(--accent)' }} />
          <stop offset="1" style={{ stopColor: 'var(--accent-2)' }} />
        </linearGradient>
      </defs>
      <g className="hero-grid">
        {Array.from({ length: 13 }, (_, i) => <line key={'v' + i} x1={i * 50} y1="0" x2={i * 50} y2="220" />)}
        {Array.from({ length: 5 }, (_, i) => <line key={'h' + i} x1="0" y1={10 + i * 50} x2="600" y2={10 + i * 50} />)}
      </g>
      <path className="hero-trace" pathLength={1} d="M20 180H110V150H170 M430 40H500V70H580 M470 180H540V120" />
      <circle className="hero-node" cx="110" cy="180" r="4" /><circle className="hero-node" cx="170" cy="150" r="4" />
      <circle className="hero-node" cx="500" cy="40" r="4" /><circle className="hero-node" cx="540" cy="120" r="4" />
      <path className="hero-wave" pathLength={1} stroke="url(#hero-g)" d={wave()} />
      <path className="hero-wave faint" pathLength={1} d={wave(0.55, 0.9)} />
    </svg>
  );
}
function wave(amp = 1, phase = 0) {
  let d = '';
  for (let x = 0; x <= 600; x += 6) d += `${x ? 'L' : 'M'}${x} ${(110 - 60 * amp * Math.sin(x / 48 + phase) * Math.min(1, x / 160)).toFixed(1)}`;
  return d;
}

export default function Home() {
  const sems = semesters.map((s) => ({
    ...s,
    subjects: s.subjects.map((x) => {
      const ch = chaptersOf(x);
      return { ...x, id: subjectId(x), chapters: ch.map((c) => ({ id: c.id, title: c.title, questions: c.questions.length })), questions: ch.reduce((n, c) => n + c.questions.length, 0) };
    }),
  }));
  const flat = sems.flatMap((s) => s.subjects).map((x) => ({ id: x.id, name: x.name, icon: x.icon, href: `/sem-${x.sem}/${x.key}`, chapters: x.chapters }));
  const totals = sems.flatMap((s) => s.subjects).reduce((t, x) => ({ chapters: t.chapters + x.chapters.length, questions: t.questions + x.questions }), { chapters: 0, questions: 0 });
  return (
    <main className="home">
      <section className="hero">
        <HeroArt />
        <div className="hero-text">
          <p className="eyebrow">B.Tech ECE · MAKAUT</p>
          <h1>Learn it step by step, <span className="grad">then prove it.</span></h1>
          <p className="lead">Short lessons with live graphs, practice at three levels, flip cards, timed tests and exam-style questions for every chapter.</p>
          <ul className="stats">
            <li><Icon name="layers" size={18} /><b>{totals.chapters}</b> chapters</li>
            <li><Icon name="target" size={18} /><b>{totals.questions}</b> questions</li>
            <li><Icon name="chart" size={18} /><b>3</b> levels each</li>
          </ul>
        </div>
        <ContinueCard subjects={flat} />
      </section>
      <ProgressStrip subjects={flat} />
      <section id="semesters" className="home-section">
        <h2 className="section-title"><Icon name="grid" size={20} /> Semesters</h2>
        <SemesterTabs semesters={sems} />
      </section>
      <section className="how home-section">
        <h2 className="section-title"><Icon name="bulb" size={20} /> How each chapter works</h2>
        <ol className="how-steps">
          <li><span className="how-icon"><Icon name="book" size={22} /></span><b>Learn</b><span>Small steps, one idea at a time. Press Space or tap Next.</span></li>
          <li><span className="how-icon"><Icon name="target" size={22} /></span><b>Practise</b><span>Beginner, medium and hard questions with instant marking and worked solutions.</span></li>
          <li><span className="how-icon"><Icon name="cards" size={22} /></span><b>Revise</b><span>Flip cards for formulas and key facts.</span></li>
          <li><span className="how-icon"><Icon name="timer" size={22} /></span><b>Test</b><span>A timed chapter test, then exam-style questions you write on paper.</span></li>
        </ol>
      </section>
    </main>
  );
}
