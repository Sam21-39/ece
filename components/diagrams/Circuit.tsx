'use client';
// Live DC circuits: Ohm's law, series, parallel, practical source / Thevenin equivalent, RC charging.
import { useState } from 'react';
import type { Graph } from '@/content/types';
import { Arrow, Battery, Capacitor, clamp, Flow, fmt, Node, PlayButton, Readout, Resistor, si, Slider, useClock, Wire, type P } from './ui';

type G = Extract<Graph, { kind: 'circuit' }>;
const DEF: Record<G['preset'], { V: number; R1: number; R2: number; R3: number; C: number; V2?: number }> = {
  ohm: { V: 12, R1: 4, R2: 0, R3: 0, C: 0 },
  series: { V: 20, R1: 2, R2: 3, R3: 5, C: 0 },
  parallel: { V: 18, R1: 6, R2: 3, R3: 0, C: 0 },
  source: { V: 12, R1: 0.5, R2: 5.5, R3: 0, C: 0 },
  thevenin: { V: 8, R1: 1, R2: 4, R3: 0, C: 0 },
  rc: { V: 10, R1: 10000, R2: 0, R3: 0, C: 100 },
  twoloop: { V: 10, R1: 2, R2: 4, R3: 2, C: 0, V2: 6 },
};
const ohm = (v: number) => si(v, 'Ω'), amp = (v: number) => si(v, 'A'), volt = (v: number) => si(v, 'V'), watt = (v: number) => si(v, 'W');
// Dot speed in px/s for a current I, scaled so the starting current moves at about 50 px/s.
const speedOf = (I: number, ref: number) => clamp((50 * I) / (ref || 1), -160, 160);
const loop: P[] = [[60, 115], [60, 40], [300, 40], [300, 190], [60, 190], [60, 115]];

export default function Circuit({ g }: { g: G }) {
  const d = { ...DEF[g.preset], ...g.values };
  const [V, setV] = useState(d.V), [R1, setR1] = useState(d.R1), [R2, setR2] = useState(d.R2), [R3, setR3] = useState(d.R3), [C, setC] = useState(d.C), [V2, setV2] = useState(d.V2 ?? 6);
  const { t, playing, setPlaying } = useClock();
  const [ts, setTs] = useState(d.R1 * d.C * 1e-6);
  const [ref] = useState(() => {
    const p = d;
    if (g.preset === 'twoloop') return p.V / p.R1;
    return g.preset === 'parallel' ? p.V / ((p.R1 * p.R2) / (p.R1 + p.R2)) : g.preset === 'series' ? p.V / (p.R1 + p.R2 + p.R3) : g.preset === 'rc' ? p.V / p.R1 : p.V / (p.R1 + (g.preset === 'ohm' ? 0 : p.R2));
  });
  const vSlider = <Slider label={g.preset === 'thevenin' ? <>V<sub>th</sub></> : g.preset === 'source' ? 'EMF E' : 'Supply V'} value={V} min={1} max={g.preset === 'series' || g.preset === 'parallel' ? 30 : 24} step={0.5} onChange={setV} show={volt} />;
  const rS = (label: React.ReactNode, v: number, set: (x: number) => void, min = 0.5, max = 20, step = 0.5) => <Slider label={label} value={v} min={min} max={max} step={step} onChange={set} show={ohm} />;

  let svg: React.ReactNode, controls: React.ReactNode, read: [React.ReactNode, React.ReactNode, ('ok' | 'bad' | 'warn')?][] = [];
  let view = '0 0 360 230', note = 'Moving dots show the conventional current (from + round to −); faster dots mean more current.';

  if (g.preset === 'ohm') {
    const I = V / R1;
    svg = (
      <>
        <Wire p={loop} />
        <Flow p={loop} t={t} speed={speedOf(I, ref)} />
        <Battery x={60} y={115} label={volt(V)} />
        <Resistor x={300} y={115} v label={`R = ${ohm(R1)}`} />
        <Arrow from={[150, 28]} to={[210, 28]} />
        <text x={180} y={20} textAnchor="middle" className="dg-label b">I = {amp(I)}</text>
      </>
    );
    controls = <>{vSlider}{rS('R', R1, setR1)}</>;
    read = [['I = V / R', amp(I)], ['Power P = VI', watt(V * I)]];
  } else if (g.preset === 'series') {
    const Req = R1 + R2 + R3, I = V / Req, rs = [R1, R2, R3];
    svg = (
      <>
        <Wire p={loop} />
        <Flow p={loop} t={t} speed={speedOf(I, ref)} />
        <Battery x={60} y={115} label={volt(V)} />
        {rs.map((r, i) => (
          <g key={i}>
            <Resistor x={110 + 70 * i} y={40} label={`R${i + 1} = ${ohm(r)}`} />
            <text x={110 + 70 * i} y={66} textAnchor="middle" className="dg-text-4" fontWeight={700}>{volt(I * r)}</text>
          </g>
        ))}
        <Arrow from={[300, 95]} to={[300, 145]} />
        <text x={292} y={124} textAnchor="end" className="dg-label b">I = {amp(I)}</text>
        <text x={180} y={215} textAnchor="middle" className="dg-label muted">drops add up: {volt(I * R1)} + {volt(I * R2)} + {volt(I * R3)} = {volt(V)}</text>
      </>
    );
    controls = <>{vSlider}{rS(<>R<sub>1</sub></>, R1, setR1)}{rS(<>R<sub>2</sub></>, R2, setR2)}{rS(<>R<sub>3</sub></>, R3, setR3)}</>;
    read = [[<>R<sub>eq</sub> = R<sub>1</sub>+R<sub>2</sub>+R<sub>3</sub></>, ohm(Req)], ['I = V / Req', amp(I)], ...rs.map((r, i) => [<>V<sub>{i + 1}</sub> = IR<sub>{i + 1}</sub></>, volt(I * r)] as [React.ReactNode, string]), ['Power', watt(V * I)]];
  } else if (g.preset === 'parallel') {
    const Req = (R1 * R2) / (R1 + R2), I1 = V / R1, I2 = V / R2, I = I1 + I2;
    svg = (
      <>
        <Wire p={loop} />
        <Wire p={[[200, 40], [200, 190]]} />
        <Flow p={[[60, 115], [60, 40], [200, 40]]} t={t} speed={speedOf(I, ref)} />
        <Flow p={[[200, 40], [200, 190]]} t={t} speed={speedOf(I1, ref)} />
        <Flow p={[[200, 40], [300, 40], [300, 190], [200, 190]]} t={t} speed={speedOf(I2, ref)} />
        <Flow p={[[200, 190], [60, 190], [60, 115]]} t={t} speed={speedOf(I, ref)} />
        <Battery x={60} y={115} label={volt(V)} />
        <Resistor x={200} y={115} v label={<tspan>R1 = {ohm(R1)}</tspan>} />
        <Resistor x={300} y={115} v label={<tspan>R2 = {ohm(R2)}</tspan>} />
        <Node x={200} y={40} /><Node x={200} y={190} />
        <text x={130} y={30} textAnchor="middle" className="dg-label b">I = {amp(I)}</text>
        <text x={206} y={160} className="dg-text-1" fontWeight={700}>I1 = {amp(I1)}</text>
        <text x={306} y={160} className="dg-text-1" fontWeight={700}>I2 = {amp(I2)}</text>
      </>
    );
    controls = <>{vSlider}{rS(<>R<sub>1</sub></>, R1, setR1)}{rS(<>R<sub>2</sub></>, R2, setR2)}</>;
    read = [[<>R<sub>eq</sub> = R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>)</>, ohm(Req)], ['Total I = V / Req', amp(I)], [<>I<sub>1</sub> = V/R<sub>1</sub></>, amp(I1)], [<>I<sub>2</sub> = V/R<sub>2</sub></>, amp(I2)], ['Check I1 + I2', amp(I1 + I2), 'ok']];
  } else if (g.preset === 'twoloop') {
    // Nodal: only V_B is unknown. Mesh currents are the outer branch currents: i1 = I(R1), i2 = I(R3).
    const VB = (V / R1 + V2 / R3) / (1 / R1 + 1 / R2 + 1 / R3);
    const I1 = (V - VB) / R1, I2 = VB / R2, I3 = (VB - V2) / R3;
    const left: P[] = [[50, 200], [50, 40], [220, 40]], mid: P[] = [[220, 40], [220, 200]], right: P[] = [[220, 40], [390, 40], [390, 200]];
    view = '0 0 440 240';
    svg = (
      <>
        <Wire p={[[50, 200], [50, 40], [390, 40], [390, 200], [50, 200]]} />
        <Wire p={mid} />
        <Flow p={left} t={t} speed={speedOf(I1, ref)} />
        <Flow p={[[220, 200], [50, 200]]} t={t} speed={speedOf(I1, ref)} />
        <Flow p={mid} t={t} speed={speedOf(I2, ref)} />
        <Flow p={right} t={t} speed={speedOf(I3, ref)} />
        <Flow p={[[390, 200], [220, 200]]} t={t} speed={speedOf(I3, ref)} />
        <Battery x={50} y={120} label={volt(V)} />
        <Battery x={390} y={120} label={volt(V2)} />
        <Resistor x={135} y={40} label={`R1 = ${ohm(R1)}`} />
        <Resistor x={220} y={120} v label={`R2 = ${ohm(R2)}`} />
        <Resistor x={305} y={40} label={`R3 = ${ohm(R3)}`} />
        <Node x={50} y={40} label="A" dx={-14} /><Node x={220} y={40} label="B" /><Node x={390} y={40} label="C" />
        <Node x={220} y={200} label="G" dy={18} />
        <text x={135} y={135} textAnchor="middle" className="dg-label b">i₁ ↻</text>
        <text x={305} y={135} textAnchor="middle" className="dg-label b">i₂ ↻</text>
        <text x={228} y={232} className="dg-text-4" fontWeight={700}>VB = {volt(VB)}</text>
      </>
    );
    controls = <>
      <Slider label="Left source" value={V} min={0} max={24} step={0.5} onChange={setV} show={volt} />
      <Slider label="Right source" value={V2} min={0} max={24} step={0.5} onChange={setV2} show={volt} />
      {rS(<>R<sub>1</sub></>, R1, setR1)}{rS(<>R<sub>2</sub></>, R2, setR2)}{rS(<>R<sub>3</sub></>, R3, setR3)}
    </>;
    read = [
      [<>V<sub>B</sub> (nodal)</>, volt(VB)],
      [<>i<sub>1</sub> = current in R<sub>1</sub></>, amp(I1)],
      [<>i<sub>2</sub> = current in R<sub>3</sub></>, amp(I3)],
      [<>R<sub>2</sub> carries i<sub>1</sub> − i<sub>2</sub></>, amp(I2)],
      ['KCL at B', `${fmt(I1)} = ${fmt(I2)} + ${fmt(I3)}`, 'ok'],
    ];
    note = 'Both methods give the same answer. A negative current flows the other way round its mesh.';
  } else if (g.preset === 'source' || g.preset === 'thevenin') {
    const th = g.preset === 'thevenin';
    const I = V / (R1 + R2), Vt = I * R2, P = I * I * R2;
    svg = (
      <>
        <rect x={22} y={16} width={130} height={198} rx={8} fill="none" className="dg-axis dg-dash" />
        <text x={87} y={210} textAnchor="middle" className="dg-label muted small">{th ? 'Thevenin equivalent' : 'the battery'}</text>
        <Wire p={loop} />
        <Flow p={loop} t={t} speed={speedOf(I, ref)} />
        <Battery x={60} y={115} label={th ? `Vth = ${volt(V)}` : `E = ${volt(V)}`} />
        <Resistor x={112} y={40} label={th ? `Rth = ${ohm(R1)}` : `r = ${ohm(R1)}`} />
        <Resistor x={300} y={115} v label={th ? `RL = ${ohm(R2)}` : `R = ${ohm(R2)}`} hot={th && Math.abs(R2 - R1) < 0.05} />
        <Node x={175} y={40} label="a" /><Node x={175} y={190} label="b" dy={16} />
        <Arrow from={[175, 172]} to={[175, 58]} cls="dg-arrow warn" />
        <text x={182} y={120} className="dg-text-4" fontWeight={700}>{th ? 'VL' : 'V'} = {volt(Vt)}</text>
        <text x={240} y={30} textAnchor="middle" className="dg-label b">I = {amp(I)}</text>
      </>
    );
    controls = th
      ? <>{vSlider}{rS(<>R<sub>th</sub></>, R1, setR1, 0.5, 10)}{rS(<>Load R<sub>L</sub></>, R2, setR2, 0.1, 20, 0.1)}</>
      : <>{vSlider}{rS('Internal r', R1, setR1, 0, 3, 0.1)}{rS('Load R', R2, setR2, 0.5, 20)}</>;
    read = th
      ? [[<>I<sub>L</sub> = V<sub>th</sub>/(R<sub>th</sub>+R<sub>L</sub>)</>, amp(I)], [<>V<sub>L</sub> = I<sub>L</sub>R<sub>L</sub></>, volt(Vt)], [<>P<sub>L</sub> = I<sub>L</sub>²R<sub>L</sub></>, watt(P)], [<>P<sub>max</sub> at R<sub>L</sub> = R<sub>th</sub></>, watt((V * V) / (4 * R1)), Math.abs(R2 - R1) < 0.05 ? 'ok' : undefined]]
      : [['I = E / (R + r)', amp(I)], ['Terminal V = E − Ir', volt(Vt)], ['Lost volts Ir', volt(I * R1), 'warn'], ['Power to load', watt(P)]];
  } else {
    // RC charging. Time runs 0 → 5τ in about 6 s when playing; the slider sets it when paused.
    const tau = R1 * C * 1e-6;
    const tt = playing ? Math.min(((t % 7) / 6) * 5 * tau, 5 * tau) : Math.min(ts, 5 * tau);
    const vc = V * (1 - Math.exp(-tt / tau)), i = (V / R1) * Math.exp(-tt / tau);
    const X0 = 280, X1 = 520, Y0 = 190, Y1 = 40;
    const px = (x: number) => X0 + (x / 5) * (X1 - X0), py = (y: number) => Y0 - y * (Y0 - Y1);
    const curve = (f: (x: number) => number) => Array.from({ length: 101 }, (_, k) => `${px((k / 100) * 5)},${py(f((k / 100) * 5))}`).join(' ');
    const rl: P[] = [[40, 115], [40, 40], [220, 40], [220, 190], [40, 190], [40, 115]];
    view = '0 0 540 230';
    svg = (
      <>
        <Wire p={rl} />
        <Flow p={rl} t={t} speed={speedOf(i, ref)} />
        <Battery x={40} y={115} label={volt(V)} />
        <Resistor x={130} y={40} label={`R = ${ohm(R1)}`} />
        <Capacitor x={220} y={115} v label={si(C * 1e-6, 'F')} />
        <rect x={214} y={190 - 140 * (vc / V)} width={4} height={140 * (vc / V)} className="dg-fill-4" />
        <text x={130} y={215} textAnchor="middle" className="dg-text-4" fontWeight={700}>vC = {volt(vc)}</text>
        {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={px(k)} x2={px(k)} y1={Y0} y2={Y1} className="dg-grid" />)}
        {[0, 0.5, 1].map((k) => <line key={k} x1={X0} x2={X1} y1={py(k)} y2={py(k)} className="dg-grid" />)}
        <line x1={X0} x2={X1} y1={Y0} y2={Y0} className="dg-axis" /><line x1={X0} x2={X0} y1={Y0} y2={Y1} className="dg-axis" />
        {[1, 2, 3, 4, 5].map((k) => <text key={k} x={px(k)} y={Y0 + 14} textAnchor="middle" className="dg-label muted small">{k}τ</text>)}
        <line x1={X0} x2={X1} y1={py(0.632)} y2={py(0.632)} className="dg-c4 dg-dash" strokeWidth={1} />
        <text x={X1} y={py(0.632) - 4} textAnchor="end" className="dg-label muted small">63.2%</text>
        <polyline points={curve((x) => 1 - Math.exp(-x))} className="dg-c4" />
        <polyline points={curve((x) => Math.exp(-x))} className="dg-c1 dg-dash" />
        <line x1={px(tt / tau)} x2={px(tt / tau)} y1={Y0} y2={Y1} className="dg-axis" />
        <circle cx={px(tt / tau)} cy={py(vc / V)} r={5} style={{ fill: 'var(--warn)' }} />
        <circle cx={px(tt / tau)} cy={py(i / (V / R1))} r={5} style={{ fill: 'var(--accent)' }} />
        <text x={X0 + 6} y={Y1 - 8} className="dg-text-4" fontWeight={600}>vC / V</text>
        <text x={X0 + 70} y={Y1 - 8} className="dg-text-1" fontWeight={600}>i / (V/R) (dashed)</text>
      </>
    );
    controls = (
      <>
        {vSlider}
        <Slider label="R" value={R1} min={1000} max={100000} log onChange={setR1} show={ohm} />
        <Slider label="C" value={C} min={1} max={1000} log onChange={setC} show={(c) => si(c * 1e-6, 'F')} />
        <Slider label="time t" value={tt} min={0} max={5 * tau} step={tau / 50} onChange={(x) => { setPlaying(false); setTs(x); }} show={(x) => si(x, 's')} />
      </>
    );
    read = [['τ = RC', si(tau, 's')], ['t', `${si(tt, 's')} = ${fmt(tt / tau, 2)}τ`], ['vC = V(1 − e^(−t/τ))', volt(vc)], ['i = (V/R)e^(−t/τ)', amp(i)], ['charged', `${fmt((100 * vc) / V, 3)} %`, tt >= 4.99 * tau ? 'ok' : undefined]];
    note = 'Press Pause, then drag the time slider. Dots show the charging current: fast at first, almost stopped after 5τ.';
  }

  return (
    <div className="dg">
      <svg viewBox={view} role="img" aria-label={`${g.preset} circuit diagram`}>{svg}</svg>
      <Readout items={read} />
      <div className="dg-controls">{controls}</div>
      <div className="dg-bar"><p className="dg-note">{note}</p><PlayButton playing={playing} setPlaying={setPlaying} /></div>
    </div>
  );
}
