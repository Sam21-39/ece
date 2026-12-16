'use client';
// One page of a book-style lesson: paragraphs, boxes, lists, graphs inline, worked examples shown
// one step at a time, and quick checks. Check answers come from the keys ("Show answers" on) or the
// marking data ("Right or wrong" on); with neither, a pick is kept but not marked.
import dynamic from 'next/dynamic';
import { useState } from 'react';
import type { Block, ChapterKeys, Section } from '@/content/types';
import Tex from './Tex';
import Icon from './Icon';

const Graph = dynamic(() => import('./Graph'), { ssr: false, loading: () => <div className="graph-loading" /> });

const BOX: Record<string, { icon: string; label: string }> = {
  hook: { icon: 'sparkle', label: 'Picture this' },
  statement: { icon: 'pen', label: 'Exam statement' },
  definition: { icon: 'book', label: 'Definition' },
  tip: { icon: 'target', label: 'Exam tip' },
  note: { icon: 'bulb', label: 'Note' },
};

export default function BookPage({ page, n, total, checks }: { page: Section; n: number; total: number; checks: ChapterKeys | null }) {
  return (
    <article className="book-page">
      <p className="book-kicker muted small">Page {n} of {total}</p>
      <h2 className="book-title"><Tex text={page.title} /></h2>
      {page.blocks.map((b, i) => <BlockView key={i} b={b} checks={checks} />)}
    </article>
  );
}

function BlockView({ b, checks }: { b: Block; checks: ChapterKeys | null }) {
  switch (b.kind) {
    case 'p': return <Tex className="book-p" text={b.text} />;
    case 'h': return <h3 className="book-h"><Tex text={b.text} /></h3>;
    case 'box': {
      const m = BOX[b.style] ?? BOX.note;
      return (
        <aside className={`book-box ${b.style}`}>
          <div className="book-box-head"><Icon name={m.icon} size={15} />{b.title ? <Tex text={b.title} /> : m.label}</div>
          <Tex text={b.text} />
        </aside>
      );
    }
    case 'list':
      return (
        <div className={`book-list ${b.style ?? 'plain'}`}>
          {b.title && <div className="book-box-head">{b.style === 'mistakes' && <Icon name="x" size={15} />}<Tex text={b.title} /></div>}
          <ul>{b.items.map((x, i) => <li key={i}><Tex text={x} /></li>)}</ul>
        </div>
      );
    case 'graph': return <figure className="book-graph"><Graph g={b.graph} /></figure>;
    case 'example': return <Example b={b} />;
    case 'check': return <Check b={b} checks={checks} />;
  }
}

function Example({ b }: { b: Extract<Block, { kind: 'example' }> }) {
  const [shown, setShown] = useState(0);
  const done = shown >= b.steps.length;
  return (
    <section className="book-example">
      <div className="book-box-head"><Icon name="pen" size={15} /><Tex text={b.title} /></div>
      <Tex text={b.prompt} />
      <ol className="book-steps">
        {b.steps.slice(0, shown).map((s, i) => <li key={i} className={i === shown - 1 ? 'new' : ''}><Tex text={s} /></li>)}
      </ol>
      <div className="row">
        {!done && <button className="small" onClick={() => setShown(shown + 1)}>{shown ? 'Next step' : 'Show the first step'} <Icon name="chevron-down" size={15} /></button>}
        {!done && shown > 0 && <button className="small ghost" onClick={() => setShown(b.steps.length)}>Show all</button>}
        {done && <span className="muted small"><Icon name="check" size={13} /> Worked out in {b.steps.length} steps.</span>}
      </div>
    </section>
  );
}

function Check({ b, checks }: { b: Extract<Block, { kind: 'check' }>; checks: ChapterKeys | null }) {
  const [pick, setPick] = useState<number | null>(null);
  // With answers on the merged chapter holds answer and why; with "Right or wrong" only, the marking data.
  const right = b.answer ?? (checks?.[b.id]?.answer as number | undefined);
  const marked = right !== undefined;
  return (
    <section className="book-check">
      <div className="book-box-head"><Icon name="target" size={15} />Quick check</div>
      <Tex text={b.prompt} />
      <div className="book-choices" role="radiogroup">
        {b.choices.map((c, i) => {
          const state = pick === null || !marked ? (pick === i ? 'picked' : '') : i === right ? 'right' : pick === i ? 'wrong' : '';
          return (
            <button key={i} role="radio" aria-checked={pick === i} className={'choice ' + state} onClick={() => setPick(i)}>
              <span className="key">{String.fromCharCode(65 + i)}</span><Tex text={c} />
            </button>
          );
        })}
      </div>
      {pick !== null && (
        marked ? (
          <div className={'book-feedback ' + (pick === right ? 'ok' : 'bad')}>
            <strong>{pick === right ? 'Right.' : 'Not quite.'}</strong>
            {b.why ? <Tex text={b.why} /> : pick !== right && <span> The right choice is {String.fromCharCode(65 + right!)}.</span>}
          </div>
        ) : <p className="muted small"><Icon name="lock" size={13} /> Your pick is noted. The admin can turn on right or wrong.</p>
      )}
    </section>
  );
}
