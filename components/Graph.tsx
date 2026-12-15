'use client';
import { useMemo, useState } from 'react';
import type { Graph as G } from '@/content/types';
import { compileFn, preview } from '@/lib/check';
import Tex from './Tex';
import Circuit from './diagrams/Circuit';
import Phasor from './diagrams/Phasor';
import Device from './diagrams/Device';
import Chem from './diagrams/ChemDiagram';
import './diagrams/diagrams.css';

const W = 560, H = 420, PAD = 28;
const COLORS = ['#2563eb', '#dc2626', '#059669', '#9333ea'];

function niceStep(span: number) {
  const raw = span / 8, p = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw)!;
}

function Axes({ xr, yr, sx, sy }: { xr: [number, number]; yr: [number, number]; sx: (x: number) => number; sy: (y: number) => number }) {
  const xs = niceStep(xr[1] - xr[0]), ys = niceStep(yr[1] - yr[0]);
  const ticks = (r: [number, number], s: number) => {
    const out: number[] = [];
    for (let v = Math.ceil(r[0] / s) * s; v <= r[1] + 1e-9; v += s) out.push(+v.toFixed(6));
    return out;
  };
  const x0 = Math.min(Math.max(0, xr[0]), xr[1]), y0 = Math.min(Math.max(0, yr[0]), yr[1]);
  return (
    <g fontSize="11" style={{ fill: 'var(--muted)' }}>
      {ticks(xr, xs).map((v) => <line key={'gx' + v} x1={sx(v)} x2={sx(v)} y1={sy(yr[0])} y2={sy(yr[1])} style={{ stroke: 'var(--g-grid)' }} />)}
      {ticks(yr, ys).map((v) => <line key={'gy' + v} y1={sy(v)} y2={sy(v)} x1={sx(xr[0])} x2={sx(xr[1])} style={{ stroke: 'var(--g-grid)' }} />)}
      <line x1={sx(xr[0])} x2={sx(xr[1])} y1={sy(y0)} y2={sy(y0)} style={{ stroke: 'var(--g-axis)' }} />
      <line y1={sy(yr[0])} y2={sy(yr[1])} x1={sx(x0)} x2={sx(x0)} style={{ stroke: 'var(--g-axis)' }} />
      {ticks(xr, xs).filter((v) => v !== 0).map((v) => <text key={'tx' + v} x={sx(v)} y={sy(y0) + 14} textAnchor="middle">{v}</text>)}
      {ticks(yr, ys).filter((v) => v !== 0).map((v) => <text key={'ty' + v} x={sx(x0) - 5} y={sy(v) + 4} textAnchor="end">{v}</text>)}
    </g>
  );
}

function Plot({ g }: { g: Extract<G, { kind: 'plot' }> }) {
  const [k, setK] = useState(g.slider?.value ?? 1);
  const fns = useMemo(() => g.fns.map(compileFn), [g.fns]);
  const [xa, xb] = g.xRange, [ya, yb] = g.yRange;
  const sx = (x: number) => PAD + ((x - xa) / (xb - xa)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - ya) / (yb - ya)) * (H - 2 * PAD);
  const clampY = (y: number) => Math.max(ya - (yb - ya), Math.min(yb + (yb - ya), y));
  const N = 500;
  const path = (f: (x: number, k: number) => number) => {
    let d = '', pen = false, prev = NaN;
    for (let i = 0; i <= N; i++) {
      const x = xa + ((xb - xa) * i) / N, y = f(x, k);
      const jump = Math.abs(y - prev) > (yb - ya) * 2; // asymptote: lift the pen
      if (!Number.isFinite(y) || jump) { pen = false; prev = y; if (!Number.isFinite(y)) continue; }
      d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(clampY(y)).toFixed(1)}`;
      pen = true; prev = y;
    }
    return d;
  };
  const bound = (v: number | 'k') => (v === 'k' ? k : v);
  let shade = '';
  if (g.shade) {
    const a = Math.min(bound(g.shade.a), bound(g.shade.b)), b = Math.max(bound(g.shade.a), bound(g.shade.b));
    const pts: string[] = [`${sx(a)},${sy(0)}`];
    for (let i = 0; i <= 200; i++) { const x = a + ((b - a) * i) / 200, y = fns[0](x, k); if (Number.isFinite(y)) pts.push(`${sx(x)},${sy(clampY(y))}`); }
    pts.push(`${sx(b)},${sy(0)}`);
    shade = pts.join(' ');
  }
  let tangent: { x: number; y: number; m: number } | null = null;
  if (g.tangentAt !== undefined) {
    const x = bound(g.tangentAt), h = 1e-4, y = fns[0](x, k);
    tangent = { x, y, m: (fns[0](x + h, k) - fns[0](x - h, k)) / (2 * h) };
  }
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="graph">
        <Axes xr={g.xRange} yr={g.yRange} sx={sx} sy={sy} />
        {shade && <polygon points={shade} fill="#2563eb" opacity={0.18} />}
        {fns.map((f, i) => <path key={i} d={path(f)} fill="none" stroke={COLORS[i % 4]} strokeWidth={2.2} />)}
        {tangent && Number.isFinite(tangent.m) && (
          <>
            <line x1={sx(xa)} y1={sy(clampY(tangent.y + tangent.m * (xa - tangent.x)))} x2={sx(xb)} y2={sy(clampY(tangent.y + tangent.m * (xb - tangent.x)))} stroke="#f59e0b" strokeWidth={1.6} strokeDasharray="6 4" />
            <circle cx={sx(tangent.x)} cy={sy(tangent.y)} r={4} fill="#f59e0b" />
          </>
        )}
        {g.points?.map((p, i) => (
          <g key={i}>
            <circle cx={sx(p.x)} cy={sy(p.y)} r={4} style={{ fill: 'var(--ink)' }} />
            {p.label && <text x={sx(p.x) + 6} y={sy(p.y) - 6} fontSize="12">{p.label}</text>}
          </g>
        ))}
      </svg>
      <div className="graph-legend">
        {g.fns.map((f, i) => <span key={i} style={{ color: COLORS[i % 4] }}><Tex className="inline" text={`$${legendTex(g, i, f)}$`} /></span>)}
        {tangent && Number.isFinite(tangent.m) && <span style={{ color: '#b45309' }}>slope at x = {tangent.x.toFixed(2)}: {tangent.m.toFixed(3)}</span>}
        {g.shade && <span>shaded area ≈ {area(fns[0], bound(g.shade.a), bound(g.shade.b), k).toFixed(4)}</span>}
      </div>
      {g.slider && (
        <label className="slider">
          {g.slider.label} = <b>{stepText(k, g.slider.step)}</b>
          <input type="range" min={g.slider.min} max={g.slider.max} step={g.slider.step} value={k} onChange={(e) => setK(+e.target.value)} />
        </label>
      )}
    </>
  );
}

// A slider value with as many decimals as its step has (2, 0.5, 0.05).
function stepText(v: number, step: number) {
  const d = (String(step).split('.')[1] ?? '').length;
  return v.toFixed(d);
}

// The curve's legend as maths: "y = x^2", with k written as the slider's own letter (n, t, ...).
function legendTex(g: Extract<G, { kind: 'plot' }>, i: number, f: string) {
  if (g.legend?.[i]) return g.legend[i];
  const sym = g.slider?.sym ?? (g.slider && /^[A-Za-z]$/.test(g.slider.label) ? g.slider.label : 'k');
  const p = preview(f.replace(/\bk\b/g, 'kSLIDER'));
  return `y = ${p ? p.replace(/kSLIDER/g, `{${sym}}`) : f}`;
}

// Simpson's rule, signed (counts area below the axis as negative, like the integral does).
function area(f: (x: number, k: number) => number, a: number, b: number, k: number) {
  const n = 400, h = (b - a) / n;
  let s = f(a, k) + f(b, k);
  for (let i = 1; i < n; i++) s += f(a + i * h, k) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}

function Matrix({ g }: { g: Extract<G, { kind: 'matrix' }> }) {
  const [t, setT] = useState(1);
  const [[a, b], [c, d]] = g.m;
  const M = [[1 - t + t * a, t * b], [t * c, 1 - t + t * d]];
  const ap = (x: number, y: number) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  const R = Math.max(3, Math.ceil(Math.max(...[a, b, c, d].map(Math.abs)) * 1.6));
  const sx = (x: number) => W / 2 + (x / R) * (H / 2 - PAD), sy = (y: number) => H / 2 - (y / R) * (H / 2 - PAD);
  const P = (x: number, y: number) => { const [u, v] = ap(x, y); return `${sx(u)},${sy(v)}`; };
  const lines = [];
  for (let i = -R; i <= R; i++) {
    lines.push(<polyline key={'v' + i} points={`${P(i, -R)} ${P(i, R)}`} style={{ stroke: 'var(--g-grid)' }} fill="none" />);
    lines.push(<polyline key={'h' + i} points={`${P(-R, i)} ${P(R, i)}`} style={{ stroke: 'var(--g-grid)' }} fill="none" />);
  }
  const det = a * d - b * c, tr = a + d, disc = tr * tr - 4 * det;
  const eig = disc >= 0 ? [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2] : [];
  const vec = (l: number) => (Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : l === a ? [1, 0] : [0, 1]);
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="graph">
        <line x1={0} x2={W} y1={H / 2} y2={H / 2} style={{ stroke: 'var(--g-axis)' }} />
        <line y1={0} y2={H} x1={W / 2} x2={W / 2} style={{ stroke: 'var(--g-axis)' }} />
        {lines}
        <polygon points={`${P(0, 0)} ${P(1, 0)} ${P(1, 1)} ${P(0, 1)}`} fill="#2563eb" opacity={0.25} stroke="#2563eb" />
        <line x1={sx(0)} y1={sy(0)} x2={P(1, 0).split(',')[0]} y2={P(1, 0).split(',')[1]} stroke="#dc2626" strokeWidth={3} />
        <line x1={sx(0)} y1={sy(0)} x2={P(0, 1).split(',')[0]} y2={P(0, 1).split(',')[1]} stroke="#059669" strokeWidth={3} />
        {g.showEigen && t === 1 && eig.map((l, i) => {
          const [vx, vy] = vec(l), n = Math.hypot(vx, vy) || 1;
          return <line key={i} x1={sx((-R * vx) / n)} y1={sy((-R * vy) / n)} x2={sx((R * vx) / n)} y2={sy((R * vy) / n)} stroke="#f59e0b" strokeDasharray="6 4" strokeWidth={1.6} />;
        })}
      </svg>
      <div className="graph-legend">
        <span style={{ color: '#dc2626' }}>first column</span>
        <span style={{ color: '#059669' }}>second column</span>
        <span>blue square area = |det| = {Math.abs(M[0][0] * M[1][1] - M[0][1] * M[1][0]).toFixed(2)}</span>
        {g.showEigen && eig.length > 0 && <span style={{ color: '#b45309' }}>eigen-directions (λ = {eig.map((l) => +l.toFixed(3)).join(', ')})</span>}
      </div>
      <label className="slider">
        identity → matrix: <b>{t.toFixed(2)}</b>
        <input type="range" min={0} max={1} step={0.01} value={t} onChange={(e) => setT(+e.target.value)} />
      </label>
    </>
  );
}

export default function Graph({ g }: { g: G }) {
  return (
    <div className="graph-wrap">
      {g.kind === 'plot' ? <Plot g={g} />
        : g.kind === 'matrix' ? <Matrix g={g} />
        : g.kind === 'circuit' ? <Circuit g={g} />
        : g.kind === 'phasor' ? <Phasor g={g} />
        : g.kind === 'device' ? <Device g={g} />
        : <Chem g={g} />}
      {g.caption && <Tex text={g.caption} className="caption" />}
    </div>
  );
}
