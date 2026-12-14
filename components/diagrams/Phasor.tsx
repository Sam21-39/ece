'use client';
// Series AC circuit: rotating V and I phasors beside the matching sine waves, with impedance, phase and power.
import { useId, useState } from 'react';
import type { Graph } from '@/content/types';
import { Arrow, clamp, fmt, PlayButton, Readout, si, Slider, useClock, type P } from './ui';

type G = Extract<Graph, { kind: 'phasor' }>;
const DEF = { V: 230, f: 50, R: 10, L: 0.1, C: 100 };
const CX = 125, CY = 125, RV = 92; // phasor centre and length of the V phasor
const W0 = 270, W1 = 530; // wave panel
const deg = (r: number) => (r * 180) / Math.PI;

export default function Phasor({ g }: { g: G }) {
  const has = { R: g.preset.includes('R'), L: g.preset.includes('L'), C: g.preset.includes('C') };
  const d = { ...DEF, ...g.values };
  const [V, setV] = useState(d.V), [f, setF] = useState(d.f), [R, setR] = useState(d.R), [L, setL] = useState(d.L), [C, setC] = useState(d.C);
  const { t, playing, setPlaying } = useClock();
  const clip = 'ph' + useId().replace(/[^\w-]/g, '');
  const imp = (V: number, f: number, R: number, L: number, C: number) => {
    const w = 2 * Math.PI * f, XL = has.L ? w * L : 0, XC = has.C ? 1 / (w * C * 1e-6) : 0, Rr = has.R ? R : 0;
    const X = XL - XC, Z = Math.hypot(Rr, X);
    return { XL, XC, Rr, X, Z, I: V / Z, phi: Math.atan2(X, Rr) };
  };
  const [Y0] = useState(() => 1 / imp(d.V, d.f, d.R, d.L, d.C).Z);
  const { XL, XC, Rr, X, Z, I, phi } = imp(V, f, R, L, C);
  const k = clamp(1 / Z / Y0, 0, 1.3); // I drawn relative to V, scaled to the starting circuit
  const th = (t * Math.PI) / 2; // 0.25 turn per second: slowed right down so the eye can follow
  const tip = (len: number, a: number): P => [CX + len * Math.cos(a), CY - len * Math.sin(a)];
  const vTip = tip(RV, th), iTip = tip(RV * k, th - phi);
  // Element voltages head to tail: V_R along I, V_L 90° ahead of I, V_C 90° behind.
  const s = RV / V, chain: { v: number; a: number; cls: string; name: string }[] = [];
  if (has.R) chain.push({ v: I * Rr, a: th - phi, cls: 'ok', name: 'VR' });
  if (has.L) chain.push({ v: I * XL, a: th - phi + Math.PI / 2, cls: 'warn', name: 'VL' });
  if (has.C) chain.push({ v: I * XC, a: th - phi - Math.PI / 2, cls: 'bad', name: 'VC' });
  let at: P = [CX, CY];
  const links = chain.length > 1 ? chain.map((c) => { const to: P = [at[0] + c.v * s * Math.cos(c.a), at[1] - c.v * s * Math.sin(c.a)]; const r = { ...c, from: at, to }; at = to; return r; }) : [];
  // Waves: angle α from 0 to 4π across the panel; the cursor sits at the phasor's current angle.
  const ax = (a: number) => W0 + (a / (4 * Math.PI)) * (W1 - W0);
  const wave = (amp: number, sh: number) => Array.from({ length: 161 }, (_, n) => { const a = (n / 160) * 4 * Math.PI; return `${ax(a)},${CY - amp * Math.sin(a - sh)}`; }).join(' ');
  const cur = (th % (2 * Math.PI)) + 2 * Math.PI;
  const tidy = (x: number) => (Math.abs(x) < 1e-4 ? 0 : x); // hide rounding noise (cos 90° is 6e-17)
  const pf = tidy(Math.cos(phi)), S = V * I, P = S * pf, Q = S * tidy(Math.sin(phi));
  const f0 = has.L && has.C ? 1 / (2 * Math.PI * Math.sqrt(L * C * 1e-6)) : NaN;
  const ang = Math.abs(deg(phi)) < 0.05 ? 'in phase' : `${fmt(Math.abs(deg(phi)), 4)}° ${phi > 0 ? 'lagging' : 'leading'}`;
  const ohm = (x: number) => si(x, 'Ω');

  const read: [React.ReactNode, React.ReactNode, ('ok' | 'bad' | 'warn')?][] = [];
  if (has.L) read.push([<>X<sub>L</sub> = 2πfL</>, ohm(XL)]);
  if (has.C) read.push([<>X<sub>C</sub> = 1/(2πfC)</>, ohm(XC)]);
  read.push(['|Z|', ohm(Z)], ['I = V / |Z|', si(I, 'A')], ['I vs V', ang, Math.abs(phi) < 0.01 ? 'ok' : undefined]);
  if (chain.length > 1) chain.forEach((c) => read.push([<>V<sub>{c.name.slice(1)}</sub></>, si(c.v, 'V')]));
  read.push(['power factor cos φ', fmt(pf, 3)], ['P = VI cos φ', si(P, 'W')], ['Q = VI sin φ', si(Q, 'VAR')], ['S = VI', si(S, 'VA')]);
  if (has.L && has.C) read.push([<>f<sub>0</sub> = 1/(2π√LC)</>, si(f0, 'Hz'), Math.abs(X) < 0.01 * Z + 0.01 ? 'ok' : undefined]);

  return (
    <div className="dg">
      <svg viewBox="0 0 540 250" role="img" aria-label={`Phasor diagram for a series ${g.preset} circuit`}>
        <defs><clipPath id={clip}><rect x={0} y={0} width={255} height={250} /></clipPath></defs>
        <circle cx={CX} cy={CY} r={RV} fill="none" className="dg-grid" />
        <line x1={CX - 115} x2={CX + 115} y1={CY} y2={CY} className="dg-axis" />
        <line x1={CX} x2={CX} y1={CY - 115} y2={CY + 115} className="dg-axis" />
        <g clipPath={`url(#${clip})`}>
          {links.map((c, i) => <Arrow key={i} from={c.from} to={c.to} cls={'dg-arrow ' + c.cls} />)}
          <Arrow from={[CX, CY]} to={vTip} cls="dg-arrow ink" />
          {I > 0 && <Arrow from={[CX, CY]} to={iTip} />}
        </g>
        <text x={vTip[0] + 4} y={vTip[1] - 4} className="dg-label b">V</text>
        <text x={iTip[0] + 4} y={iTip[1] + 12} className="dg-text-1" fontWeight={700}>I</text>
        <line x1={vTip[0]} y1={vTip[1]} x2={ax(cur)} y2={vTip[1]} className="dg-axis dg-dash" />
        <line x1={iTip[0]} y1={iTip[1]} x2={ax(cur)} y2={iTip[1]} className="dg-c1 dg-dash" strokeWidth={1} />
        <line x1={W0} x2={W1} y1={CY} y2={CY} className="dg-axis" />
        <line x1={ax(cur)} x2={ax(cur)} y1={CY - 110} y2={CY + 110} className="dg-grid" />
        <polyline points={wave(RV, 0)} fill="none" style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
        <polyline points={wave(RV * k, phi)} className="dg-c1" />
        <text x={W1} y={CY - RV - 6} textAnchor="end" className="dg-label">v (black), i (blue)</text>
        {links.length > 0 && <text x={8} y={244} className="dg-label small muted"><tspan className="dg-text-3">V_R</tspan>{has.L && <tspan className="dg-text-4"> V_L</tspan>}{has.C && <tspan className="dg-text-2"> V_C</tspan>} head to tail add up to V</text>}
      </svg>
      <Readout items={read} />
      <div className="dg-controls">
        <Slider label="Supply V (RMS)" value={V} min={1} max={250} step={1} onChange={setV} show={(x) => si(x, 'V')} />
        <Slider label="Frequency f" value={f} min={5} max={5000} log onChange={setF} show={(x) => si(x, 'Hz')} />
        {has.R && <Slider label="R" value={R} min={0.5} max={100} step={0.5} onChange={setR} show={ohm} />}
        {has.L && <Slider label="L" value={L} min={0.001} max={1} log onChange={setL} show={(x) => si(x, 'H')} />}
        {has.C && <Slider label="C" value={C} min={1} max={2000} log onChange={setC} show={(x) => si(x * 1e-6, 'F')} />}
      </div>
      <div className="dg-bar"><p className="dg-note">The phasors turn slowly here (a real 50 Hz phasor turns 50 times a second). The height of each arrow tip is the value of its wave at that instant.</p><PlayButton playing={playing} setPlaying={setPlaying} /></div>
    </div>
  );
}
