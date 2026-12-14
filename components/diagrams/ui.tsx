'use client';
// Shared bits for the interactive diagrams: number formatting, sliders, readouts, an animation clock and SVG parts.
import { useEffect, useState, type ReactNode } from 'react';

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };

// Significant figures; very large or small numbers as a × 10ⁿ. Trailing zeros are dropped (2 not 2.00).
export function fmt(x: number, sig = 3): string {
  if (!Number.isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-3) {
    const [m, e] = x.toExponential(sig - 1).split('e');
    return `${+m} × 10${String(+e).split('').map((c) => SUP[c]).join('')}`;
  }
  return String(+x.toPrecision(sig)).replace('-', '−');
}

const PREFIX: [string, number][] = [['G', 1e9], ['M', 1e6], ['k', 1e3], ['', 1], ['m', 1e-3], ['µ', 1e-6], ['n', 1e-9], ['p', 1e-12]];
// Engineering prefix: si(0.003, 'A') = "3 mA", si(10000, 'Ω') = "10 kΩ".
export function si(x: number, unit: string, sig = 3): string {
  if (!Number.isFinite(x)) return fmt(x) + ' ' + unit;
  if (x === 0) return '0 ' + unit;
  const a = Math.abs(x);
  const [p, f] = PREFIX.find(([, f]) => a >= f * 0.99995) ?? PREFIX[PREFIX.length - 1];
  return `${fmt(x / f, sig)} ${p}${unit}`;
}

type SliderProps = {
  label: ReactNode; value: number; min: number; max: number; step?: number;
  onChange: (v: number) => void; show?: (v: number) => string; log?: boolean;
};
// Native range input. log: the thumb moves on log10 of the value (for concentrations, resistances...).
export function Slider({ label, value, min, max, step, onChange, show = (v) => fmt(v), log }: SliderProps) {
  const text = show(value);
  const range = log
    ? { min: Math.log10(min), max: Math.log10(max), step: 0.01, value: Math.log10(value), on: (v: number) => onChange(+(10 ** v).toPrecision(3)) }
    : { min, max, step: step ?? (max - min) / 100, value, on: onChange };
  return (
    <label className="dg-slider">
      <span>{label} = <b>{text}</b></span>
      <input type="range" min={range.min} max={range.max} step={range.step} value={range.value} aria-valuetext={text} onChange={(e) => range.on(+e.target.value)} />
    </label>
  );
}

export function Readout({ items }: { items: [ReactNode, ReactNode, ('ok' | 'bad' | 'warn')?][] }) {
  return (
    <dl className="dg-readout">
      {items.map(([k, v, tone], i) => (
        <div key={i} className={tone ? 'tone-' + tone : undefined}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

export function Toggle<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="dg-toggle" role="group" aria-label={label}>
      {options.map(([v, l]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>{l}</button>)}
    </div>
  );
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Animation clock in seconds. Starts paused when the reader prefers reduced motion.
export function useClock() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(() => !reduced());
  useEffect(() => {
    if (!playing) return;
    let id = 0, last = performance.now();
    const tick = (now: number) => { setT((x) => x + Math.min(0.1, (now - last) / 1000)); last = now; id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  return { t, playing, setPlaying };
}

export function PlayButton({ playing, setPlaying }: { playing: boolean; setPlaying: (p: boolean) => void }) {
  return <button type="button" className="small dg-play" onClick={() => setPlaying(!playing)} aria-pressed={!playing}>{playing ? '❚❚ Pause' : '▶ Play'}</button>;
}

// ---------- SVG parts ----------
export type P = [number, number];
export const pts = (p: P[]) => p.map((q) => q.join(',')).join(' ');

export function Wire({ p }: { p: P[] }) {
  return <polyline points={pts(p)} fill="none" className="dg-wire" />;
}

// Dots that move along a polyline at `speed` px/s (negative = backwards). They show current (or carriers).
export function Flow({ p, t, speed, gap = 22, r = 3, cls = 'dg-dot' }: { p: P[]; t: number; speed: number; gap?: number; r?: number; cls?: string }) {
  const seg = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
  const L = seg.reduce((a, b) => a + b, 0);
  if (!L || !Number.isFinite(speed)) return null;
  const off = (((t * speed) % gap) + gap) % gap;
  const out: P[] = [];
  for (let s = off; s < L; s += gap) {
    let d = s, i = 0;
    while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
    const f = seg[i] ? d / seg[i] : 0;
    out.push([p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]);
  }
  return <g aria-hidden>{out.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} className={cls} />)}</g>;
}

// Two-terminal parts centred at (x, y), 50 px long, horizontal or vertical (v). A surface-coloured box hides the wire under them.
export function Resistor({ x, y, v, label, hot }: { x: number; y: number; v?: boolean; label?: ReactNode; hot?: boolean }) {
  const zig: P[] = [[-25, 0], [-18, 0], [-15, -7], [-9, 7], [-3, -7], [3, 7], [9, -7], [15, 7], [18, 0], [25, 0]];
  const q = zig.map(([a, b]) => (v ? [x + b, y + a] : [x + a, y + b]) as P);
  return (
    <g>
      <rect x={v ? x - 9 : x - 19} y={v ? y - 19 : y - 9} width={v ? 18 : 38} height={v ? 38 : 18} className="dg-mask" />
      <polyline points={pts(q)} fill="none" className={'dg-part' + (hot ? ' hot' : '')} />
      {label && <text x={v ? x + 14 : x} y={v ? y + 4 : y - 13} textAnchor={v ? 'start' : 'middle'} className="dg-label">{label}</text>}
    </g>
  );
}

// Cell: long plate (+) and short plate (−). Vertical by default with + on top.
export function Battery({ x, y, label, h }: { x: number; y: number; label?: ReactNode; h?: boolean }) {
  return (
    <g transform={`translate(${x},${y})${h ? ' rotate(90)' : ''}`}>
      <rect x={-16} y={-8} width={32} height={16} className="dg-mask" />
      <line x1={-14} x2={14} y1={-4} y2={-4} className="dg-part" />
      <line x1={-7} x2={7} y1={4} y2={4} className="dg-part" strokeWidth={4} />
      <text x={-18} y={-6} textAnchor="end" className="dg-sign">+</text>
      {label && <text x={h ? 0 : -20} y={h ? 24 : 14} textAnchor={h ? 'middle' : 'end'} className="dg-label" transform={h ? 'rotate(-90)' : undefined}>{label}</text>}
    </g>
  );
}

export function Capacitor({ x, y, v, label }: { x: number; y: number; v?: boolean; label?: ReactNode }) {
  return (
    <g>
      <g transform={`translate(${x},${y})${v ? ' rotate(90)' : ''}`}>
        <rect x={-6} y={-14} width={12} height={28} className="dg-mask" />
        <line x1={-4} x2={-4} y1={-13} y2={13} className="dg-part" />
        <line x1={4} x2={4} y1={-13} y2={13} className="dg-part" />
      </g>
      {label && <text x={v ? x + 18 : x} y={v ? y + 4 : y - 18} textAnchor={v ? 'start' : 'middle'} className="dg-label">{label}</text>}
    </g>
  );
}

export function Node({ x, y, label, dx = 6, dy = -6 }: { x: number; y: number; label?: string; dx?: number; dy?: number }) {
  return <g><circle cx={x} cy={y} r={3.5} className="dg-node" />{label && <text x={x + dx} y={y + dy} className="dg-label">{label}</text>}</g>;
}

export function Arrow({ from, to, cls = 'dg-arrow' }: { from: P; to: P; cls?: string }) {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]), h = 7;
  const head: P[] = [[to[0] - h * Math.cos(a - 0.45), to[1] - h * Math.sin(a - 0.45)], to, [to[0] - h * Math.cos(a + 0.45), to[1] - h * Math.sin(a + 0.45)]];
  return <g className={cls}><line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} /><polyline points={pts(head)} fill="none" /></g>;
}

export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export type Row = [ReactNode, ReactNode, ('ok' | 'bad' | 'warn')?];
// Standard layout: picture, readout chips, controls, then a note with the play/pause button when animated.
export function Frame({ view, label, children, read, controls, note, clock }: {
  view: string; label: string; children: ReactNode; read: Row[]; controls?: ReactNode; note?: ReactNode;
  clock?: { playing: boolean; setPlaying: (p: boolean) => void };
}) {
  return (
    <div className="dg">
      <svg viewBox={view} role="img" aria-label={label}>{children}</svg>
      <Readout items={read} />
      {controls && <div className="dg-controls">{controls}</div>}
      {(note || clock) && <div className="dg-bar">{note && <p className="dg-note">{note}</p>}{clock && <PlayButton {...clock} />}</div>}
    </div>
  );
}

// Diode symbol from anode a to cathode c (triangle points at the bar). zener bends the bar ends.
export function Diode({ a, c, on, zener }: { a: P; c: P; on?: boolean; zener?: boolean }) {
  const ang = Math.atan2(c[1] - a[1], c[0] - a[0]), mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2;
  return (
    <g transform={`translate(${mx},${my}) rotate(${(ang * 180) / Math.PI})`}>
      <rect x={-11} y={-11} width={22} height={22} className="dg-mask" />
      <polygon points="-8,-9 -8,9 8,0" className={'dg-part' + (on ? ' hot' : '')} style={on ? { fill: 'var(--warn)' } : undefined} />
      <polyline points={zener ? '4,-12 8,-9 8,9 12,12' : '8,-9 8,9'} className={'dg-part' + (on ? ' hot' : '')} />
    </g>
  );
}

// Sine source symbol (circle with a wave).
export function AcSource({ x, y, label }: { x: number; y: number; label?: ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} className="dg-part dg-mask" style={{ stroke: 'var(--ink)' }} />
      <path d={`M${x - 8},${y} q4,-9 8,0 t8,0`} className="dg-part" strokeWidth={1.6} />
      {label && <text x={x - 20} y={y + 4} textAnchor="end" className="dg-label">{label}</text>}
    </g>
  );
}

export function Ground({ x, y }: { x: number; y: number }) {
  return <g className="dg-part"><line x1={x - 10} x2={x + 10} y1={y} y2={y} /><line x1={x - 6} x2={x + 6} y1={y + 4} y2={y + 4} /><line x1={x - 2} x2={x + 2} y1={y + 8} y2={y + 8} /></g>;
}
