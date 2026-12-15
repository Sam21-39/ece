'use client';
// Semiconductor devices: p-n junction, bridge rectifier, Zener regulator, LED colour, BJT (CE), op-amp amplifiers.
import { useState } from 'react';
import { AcSource, Arrow, Battery, clamp, Diode, fmt, Flow, Frame, Ground, Node, Resistor, si, Slider, useClock, Wire, type P, type Row } from './ui';

type V = Record<string, number> | undefined;
const val = (v: V, k: string, d: number) => v?.[k] ?? d;
const volt = (x: number) => si(x, 'V'), amp = (x: number) => si(x, 'A'), ohm = (x: number) => si(x, 'Ω');

// ---------- p-n junction ----------
export function PN({ v }: { v: V }) {
  const [Vb, setVb] = useState(val(v, 'V', 0));
  const clock = useClock();
  const V0 = 0.7, Is = 1e-14, VT = 0.026;
  const w = clamp(44 * Math.sqrt(Math.max(V0 - Vb, 0.03) / V0), 8, 170); // depletion width, px
  const I = Is * (Math.exp(Vb / VT) - 1);
  const x0 = 60, x1 = 460, xm = 260, y0 = 40, y1 = 140, dl = xm - w / 2, dr = xm + w / 2;
  const grid: P[] = [];
  for (let x = x0 + 12; x < x1; x += 22) for (let y = y0 + 16; y < y1; y += 24) grid.push([x, y]);
  const fwd = Vb > 0.45, sp = fwd ? clamp(12 * Math.log10(I / 1e-6), 4, 60) : 0;
  const shift = (clock.t * sp) % 22;
  const mode = Vb > 0.001 ? 'forward' : Vb < -0.001 ? 'reverse' : 'no bias';
  const read: Row[] = [
    ['bias', mode, Vb > 0 ? 'ok' : Vb < 0 ? 'warn' : undefined],
    ['barrier height', Vb >= V0 ? '≈ 0 (fully on)' : volt(V0 - Vb)],
    ['depletion width', `${fmt(w / 44, 2)} × zero-bias`],
    ['current I', Math.abs(I) < 1e-12 ? `${si(I, 'A')} (tiny)` : amp(I), Vb > 0.6 ? 'ok' : undefined],
  ];
  return (
    <Frame view="0 0 520 230" label="p-n junction with adjustable bias" read={read} clock={clock}
      note="Holes (open circles) in p, free electrons (dots) in n; ± are the fixed ions of the depletion region. Not to scale."
      controls={<Slider label="Bias voltage (p side relative to n)" value={Vb} min={-10} max={0.75} step={0.05} onChange={setVb} show={volt} />}>
      <rect x={x0} y={y0} width={xm - x0} height={y1 - y0} className="dg-fill-2" />
      <rect x={xm} y={y0} width={x1 - xm} height={y1 - y0} className="dg-fill-1" />
      <rect x={dl} y={y0} width={w} height={y1 - y0} className="dg-box" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" className="dg-axis" />
      {grid.map(([x, y], i) => {
        if (x > dl - 6 && x < dr + 6) return <text key={i} x={x} y={y + 4} textAnchor="middle" className={x < xm ? 'dg-text-2' : 'dg-text-1'} fontWeight={700}>{x < xm ? '−' : '+'}</text>;
        if (x < xm) { const xs = x + shift; return xs < dl - 6 ? <circle key={i} cx={xs} cy={y} r={4} className="dg-h" /> : null; }
        const xs = x - shift; return xs > dr + 6 ? <circle key={i} cx={xs} cy={y} r={3.2} className="dg-e" /> : null;
      })}
      <text x={x0 + 8} y={y0 - 8} className="dg-label b">p-type</text>
      <text x={x1 - 8} y={y0 - 8} textAnchor="end" className="dg-label b">n-type</text>
      <text x={xm} y={y0 - 8} textAnchor="middle" className="dg-label muted">depletion region</text>
      <line x1={dl} x2={dl} y1={y1} y2={y1 + 14} className="dg-axis" /><line x1={dr} x2={dr} y1={y1} y2={y1 + 14} className="dg-axis" />
      <Arrow from={[xm, y1 + 10]} to={[dr, y1 + 10]} cls="dg-arrow ink" /><Arrow from={[xm, y1 + 10]} to={[dl, y1 + 10]} cls="dg-arrow ink" />
      <Wire p={[[x0, 90], [30, 90], [30, 200], [245, 200]]} />
      <Wire p={[[x1, 90], [490, 90], [490, 200], [275, 200]]} />
      {Vb !== 0 && (
        <g>
          <line x1={Vb > 0 ? 252 : 268} x2={Vb > 0 ? 252 : 268} y1={186} y2={214} className="dg-part" />
          <line x1={Vb > 0 ? 268 : 252} x2={Vb > 0 ? 268 : 252} y1={193} y2={207} className="dg-part" strokeWidth={4} />
          <text x={Vb > 0 ? 240 : 280} y={190} textAnchor="middle" className="dg-sign">+</text>
          <text x={260} y={226} textAnchor="middle" className="dg-label">{volt(Math.abs(Vb))}</text>
        </g>
      )}
      {Vb === 0 && <line x1={245} x2={275} y1={200} y2={200} className="dg-wire" />}
      {fwd && <Flow p={[[30, 200], [30, 90], [x0, 90]]} t={clock.t} speed={sp} />}
    </Frame>
  );
}

// ---------- bridge rectifier ----------
export function Bridge({ v }: { v: V }) {
  const [Vrms, setVrms] = useState(val(v, 'Vrms', 12));
  const clock = useClock();
  const th = clock.t * Math.PI; // half a visual cycle per second
  const s = Math.sin(th), pos = s >= 0, Vm = Math.SQRT2 * Vrms;
  const T: P = [250, 40], B: P = [250, 180], Lf: P = [180, 110], Rt: P = [320, 110];
  // The load sits inside the diamond from + (top) to − (bottom); the source feeds the left and right corners.
  const path: P[] = pos ? [[130, 110], Lf, T, B, Rt, [370, 110]] : [[370, 110], Rt, T, B, Lf, [130, 110]];
  const plot = (x0: number, f: (a: number) => number, cls: string, lab: string) => {
    const pt = (a: number) => `${x0 + (a / (4 * Math.PI)) * 220},${262 - 28 * f(a)}`;
    const cur = (th % (2 * Math.PI)) + 2 * Math.PI;
    return (
      <g>
        <line x1={x0} x2={x0 + 220} y1={262} y2={262} className="dg-axis" />
        <polyline points={Array.from({ length: 121 }, (_, n) => pt((n / 120) * 4 * Math.PI)).join(' ')} className={cls} />
        <line x1={x0 + (cur / (4 * Math.PI)) * 220} x2={x0 + (cur / (4 * Math.PI)) * 220} y1={232} y2={296} className="dg-grid" />
        <text x={x0} y={228} className="dg-label small muted">{lab}</text>
      </g>
    );
  };
  return (
    <Frame view="0 0 520 300" label="Bridge rectifier with input and output waveforms" clock={clock}
      read={[['conducting', pos ? 'D1 and D4' : 'D2 and D3', 'warn'], [<>V<sub>m</sub> = √2 V<sub>rms</sub></>, si(Vm, 'V', 4)], [<>V<sub>dc</sub> = 2V<sub>m</sub>/π</>, si((2 * Vm) / Math.PI, 'V', 4)], ['PIV per diode', si(Vm, 'V', 4)], ['ripple frequency', '100 Hz (2 × 50)']]}
      controls={<Slider label="Secondary voltage (RMS)" value={Vrms} min={1} max={30} step={0.5} onChange={setVrms} show={volt} />}
      note="Ideal diodes. Whichever end of the secondary is positive, current goes down through the load, so the output never reverses.">
      <Wire p={[Lf, T, Rt, B, Lf]} />
      <Wire p={[T, B]} />
      <Wire p={[[130, 110], Lf]} /><Wire p={[Rt, [370, 110]]} />
      <Wire p={[[84, 110], [130, 110]]} />
      <Wire p={[[70, 124], [70, 205], [370, 205], [370, 110]]} />
      <Flow p={path} t={clock.t} speed={50 * Math.abs(s)} />
      <Diode a={Lf} c={T} on={pos} /><Diode a={Rt} c={T} on={!pos} />
      <Diode a={B} c={Lf} on={!pos} /><Diode a={B} c={Rt} on={pos} />
      <Resistor x={250} y={110} v />
      <text x={206} y={64} className="dg-label b" textAnchor="end">D1</text><text x={294} y={64} className="dg-label b">D2</text>
      <text x={206} y={164} className="dg-label b" textAnchor="end">D3</text><text x={294} y={164} className="dg-label b">D4</text>
      <Node x={250} y={40} label="+" dy={-4} /><Node x={250} y={180} label="−" dy={16} />
      <Node x={130} y={110} label={pos ? '+' : '−'} dx={-4} dy={-10} /><Node x={370} y={110} label={pos ? '−' : '+'} dx={-4} dy={-10} />
      <AcSource x={70} y={110} label="~" />
      <text x={400} y={60} className="dg-label b">load R<tspan dy={3} fontSize={9}>L</tspan><tspan dy={-3}> (middle)</tspan></text>
      <text x={400} y={80} className="dg-text-3" fontWeight={700}>current in RL:</text>
      <text x={400} y={96} className="dg-text-3" fontWeight={700}>always + to −</text>
      <Arrow from={[268, 85]} to={[268, 135]} cls="dg-arrow ok" />
      {plot(20, Math.sin, 'dg-c1', `input ±${fmt(Vm, 3)} V`)}
      {plot(280, (a) => Math.abs(Math.sin(a)), 'dg-c4', `output across RL (peak ${fmt(Vm, 3)} V)`)}
    </Frame>
  );
}

// ---------- Zener regulator ----------
export function Zener({ v }: { v: V }) {
  const Vz = val(v, 'Vz', 10);
  const [Vin, setVin] = useState(val(v, 'Vin', 20)), [Rs, setRs] = useState(val(v, 'Rs', 200)), [RL, setRL] = useState(val(v, 'RL', 1000));
  const clock = useClock();
  const div = (Vin * RL) / (Rs + RL), on = div >= Vz;
  const Vo = on ? Vz : div, Is = (Vin - Vo) / Rs, IL = Vo / RL, Iz = on ? Is - IL : 0;
  const ref = 0.05, sp = (I: number) => clamp((40 * I) / ref, 0, 150);
  return (
    <Frame view="0 0 440 230" label="Zener voltage regulator" clock={clock}
      read={[[<>I<sub>S</sub> = (V<sub>in</sub> − V<sub>o</sub>)/R<sub>S</sub></>, amp(Is)], [<>I<sub>L</sub> = V<sub>o</sub>/R<sub>L</sub></>, amp(IL)], [<>I<sub>Z</sub> = I<sub>S</sub> − I<sub>L</sub></>, amp(Iz), on ? 'ok' : 'warn'], ['output Vo', volt(Vo), on ? 'ok' : 'warn'], [<>P<sub>Z</sub> = V<sub>Z</sub>I<sub>Z</sub></>, si(Vz * Iz, 'W')], ['state', on ? 'regulating' : 'Zener off (just a divider)', on ? 'ok' : 'bad']]}
      controls={<>
        <Slider label={<>Input V<sub>in</sub></>} value={Vin} min={0} max={30} step={0.5} onChange={setVin} show={volt} />
        <Slider label={<>Series R<sub>S</sub></>} value={Rs} min={50} max={1000} step={10} onChange={setRs} show={ohm} />
        <Slider label={<>Load R<sub>L</sub></>} value={RL} min={100} max={10000} log onChange={setRL} show={ohm} />
      </>}
      note={`Zener voltage ${fmt(Vz)} V. Change Vin or RL: while the Zener is on, Vo stays at ${fmt(Vz)} V and the Zener current takes up the change.`}>
      <Wire p={[[50, 115], [50, 40], [330, 40], [330, 190], [50, 190], [50, 115]]} />
      <Wire p={[[220, 40], [220, 190]]} />
      <Flow p={[[50, 115], [50, 40], [220, 40]]} t={clock.t} speed={sp(Is)} />
      <Flow p={[[220, 40], [220, 190]]} t={clock.t} speed={sp(Iz)} />
      <Flow p={[[220, 40], [330, 40], [330, 190], [220, 190]]} t={clock.t} speed={sp(IL)} />
      <Flow p={[[220, 190], [50, 190], [50, 115]]} t={clock.t} speed={sp(Is)} />
      <Battery x={50} y={115} label={volt(Vin)} />
      <Resistor x={135} y={40} label={`RS = ${ohm(Rs)}`} />
      <Diode a={[220, 135]} c={[220, 95]} zener on={on} />
      <Resistor x={330} y={115} v label={`RL = ${ohm(RL)}`} />
      <Node x={220} y={40} /><Node x={220} y={190} />
      <text x={228} y={120} className="dg-text-4" fontWeight={700}>IZ = {amp(Iz)}</text>
      <text x={380} y={60} className="dg-label b">Vo = {volt(Vo)}</text>
    </Frame>
  );
}

// Approximate colour of light of wavelength nm (380 to 780).
export function waveColor(nm: number): string {
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
  const k = nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1;
  const c = (x: number) => Math.round(255 * Math.pow(clamp(x * k, 0, 1), 0.8));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
export const colourName = (nm: number) => nm < 380 ? 'ultraviolet' : nm < 450 ? 'violet' : nm < 495 ? 'blue' : nm < 570 ? 'green' : nm < 590 ? 'yellow' : nm < 620 ? 'orange' : nm <= 780 ? 'red' : 'infrared';

export function Spectrum({ x, y, w, nm }: { x: number; y: number; w: number; nm: number }) {
  const px = (l: number) => x + ((l - 380) / 400) * w;
  return (
    <g>
      <defs><linearGradient id="dg-spec">{[380, 420, 450, 480, 500, 530, 560, 580, 600, 630, 660, 700, 780].map((l) => <stop key={l} offset={(l - 380) / 400} stopColor={waveColor(l)} />)}</linearGradient></defs>
      <rect x={x} y={y} width={w} height={16} rx={3} fill="url(#dg-spec)" />
      {[400, 500, 600, 700].map((l) => <text key={l} x={px(l)} y={y + 30} textAnchor="middle" className="dg-label small muted">{l} nm</text>)}
      {nm >= 380 && nm <= 780
        ? <polygon points={`${px(nm)},${y - 2} ${px(nm) - 6},${y - 12} ${px(nm) + 6},${y - 12}`} style={{ fill: 'var(--ink)' }} />
        : <text x={nm < 380 ? x : x + w} y={y - 6} textAnchor={nm < 380 ? 'start' : 'end'} className="dg-label b">{nm < 380 ? '← UV' : 'IR →'}</text>}
    </g>
  );
}

// ---------- LED colour from band gap ----------
export function Led({ v }: { v: V }) {
  const [Eg, setEg] = useState(val(v, 'Eg', 1.9));
  const nm = 1240 / Eg, vis = nm >= 380 && nm <= 780, col = vis ? waveColor(nm) : 'var(--muted)';
  return (
    <Frame view="0 0 440 200" label="LED colour set by the band gap"
      read={[['λ = 1240 / Eg', `${fmt(nm, 3)} nm`], ['colour', colourName(nm), vis ? 'ok' : 'warn'], ['photon energy', `${fmt(Eg * 1.602e-19, 3)} J`]]}
      controls={<Slider label={<>Band gap E<sub>g</sub></>} value={Eg} min={1.2} max={3.6} step={0.01} onChange={setEg} show={(x) => `${fmt(x, 3)} eV`} />}
      note="GaAs (1.43 eV) gives infrared, GaAsP red to yellow, GaP green, GaN blue. A bigger gap means more energetic, bluer light.">
      <circle cx={220} cy={70} r={46} style={{ fill: col, opacity: vis ? 0.25 : 0.08 }} />
      <circle cx={220} cy={70} r={26} style={{ fill: col, opacity: vis ? 0.85 : 0.3 }} />
      <Diode a={[180, 70]} c={[260, 70]} on />
      <Wire p={[[120, 70], [209, 70]]} /><Wire p={[[231, 70], [320, 70]]} />
      <text x={120} y={62} className="dg-sign">+</text><text x={312} y={62} className="dg-sign">−</text>
      <Spectrum x={40} y={150} w={360} nm={nm} />
    </Frame>
  );
}

// ---------- BJT in common emitter ----------
export function Bjt({ v }: { v: V }) {
  const Vcc = val(v, 'Vcc', 12), Rc = val(v, 'Rc', 2000);
  const [IB, setIB] = useState(val(v, 'IB', 20)), [beta, setBeta] = useState(val(v, 'beta', 150));
  const clock = useClock();
  const ib = IB * 1e-6, Icsat = (Vcc - 0.2) / Rc, sat = beta * ib >= Icsat;
  const Ic = sat ? Icsat : beta * ib, Ie = Ic + ib, Vce = Vcc - Ic * Rc;
  const region = ib <= 0 ? 'cut-off' : sat ? 'saturation' : 'active';
  const sp = (I: number) => clamp(60 * Math.sqrt(I / 3e-3), 0, 120);
  return (
    <Frame view="0 0 460 240" label="BJT in common emitter" clock={clock}
      read={[[<>I<sub>C</sub> = βI<sub>B</sub></>, si(Ic, 'A', 4), sat ? 'warn' : undefined], [<>I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub></>, si(Ie, 'A', 4)], ['α = β/(1+β)', fmt(beta / (1 + beta), 4)], [<>V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub></>, si(Vce, 'V', 4)], ['region', region, region === 'active' ? 'ok' : 'warn'], [<>I<sub>C(sat)</sub></>, amp(Icsat)]]}
      controls={<>
        <Slider label={<>Base current I<sub>B</sub></>} value={IB} min={0} max={100} step={0.5} onChange={setIB} show={(x) => si(x * 1e-6, 'A')} />
        <Slider label="Current gain β" value={beta} min={20} max={300} step={1} onChange={setBeta} />
      </>}
      note={`VCC = ${fmt(Vcc)} V, RC = ${ohm(Rc)}. Raise IB: IC grows β times as much until the transistor saturates (VCE ≈ 0.2 V). Dots: faster = more current.`}>
      <Wire p={[[90, 30], [360, 30]]} />
      <text x={360} y={22} textAnchor="end" className="dg-label b">+VCC = {fmt(Vcc)} V</text>
      <Wire p={[[150, 30], [150, 150], [262, 150]]} />
      <Wire p={[[310, 30], [310, 118]]} />
      <Wire p={[[310, 182], [310, 215]]} />
      <Flow p={[[150, 30], [150, 150], [262, 150]]} t={clock.t} speed={sp(ib)} />
      <Flow p={[[310, 30], [310, 118], [282, 140], [282, 160], [310, 182], [310, 215]]} t={clock.t} speed={sp(Ic)} />
      <Resistor x={150} y={90} v label="RB" />
      <Resistor x={310} y={70} v label={`RC = ${ohm(Rc)}`} />
      <line x1={278} x2={278} y1={128} y2={172} className="dg-part" strokeWidth={3.5} />
      <line x1={278} x2={310} y1={140} y2={118} className="dg-part" />
      <line x1={278} x2={310} y1={160} y2={182} className="dg-part" />
      <Arrow from={[294, 171]} to={[308, 181]} cls="dg-arrow ink" />
      <Wire p={[[262, 150], [278, 150]]} />
      <Ground x={310} y={215} />
      <text x={286} y={118} className="dg-label small">C</text><text x={264} y={144} className="dg-label small">B</text><text x={286} y={194} className="dg-label small">E</text>
      <text x={160} y={170} className="dg-text-1" fontWeight={700}>IB = {si(ib, 'A')}</text>
      <text x={318} y={110} className="dg-text-1" fontWeight={700}>IC = {amp(Ic)}</text>
      <text x={318} y={205} className="dg-text-1" fontWeight={700}>IE = {amp(Ie)}</text>
      <line x1={400} x2={400} y1={118} y2={215} className="dg-axis" />
      <rect x={394} y={215 - 97 * (Vce / Vcc)} width={12} height={97 * (Vce / Vcc)} className="dg-fill-4" />
      <text x={412} y={170} className="dg-text-4" fontWeight={700}>VCE</text>
      <text x={412} y={185} className="dg-text-4">{volt(Vce)}</text>
    </Frame>
  );
}

// ---------- op-amp: inverting and non-inverting ----------
export function OpAmp({ v, inv }: { v: V; inv: boolean }) {
  const [Vin, setVin] = useState(val(v, 'Vin', inv ? 0.2 : 0.3)), [R1, setR1] = useState(val(v, 'R1', 10)), [Rf, setRf] = useState(val(v, 'Rf', inv ? 100 : 90));
  const clock = useClock();
  const gain = inv ? -Rf / R1 : 1 + Rf / R1, ideal = gain * Vin, Vo = clamp(ideal, -13, 13), clip = Vo !== ideal;
  // No current enters the inputs, so R1 and Rf carry the same current. While the output follows the
  // gain, V− equals V+; once it clips, V− is just the divider between Vin (or ground) and Vo.
  const Vminus = inv ? (clip ? (Vin * Rf + Vo * R1) / (R1 + Rf) : 0) : clip ? (Vo * R1) / (R1 + Rf) : Vin;
  const I = inv ? (Vin - Vminus) / (R1 * 1e3) : Vminus / (R1 * 1e3);
  const sp = clamp((40 * Math.abs(I)) / 2e-5, 0, 120) * Math.sign(I);
  const meter = (x: number, val: number, lab: string, cls: string) => (
    <g>
      <line x1={x} x2={x} y1={40} y2={200} className="dg-axis" />
      <line x1={x - 6} x2={x + 6} y1={120} y2={120} className="dg-axis" />
      <rect x={x - 5} y={Math.min(120, 120 - (val / 15) * 80)} width={10} height={Math.abs(val / 15) * 80} className={cls} />
      <text x={x} y={32} textAnchor="middle" className="dg-label small">{lab}</text>
      <text x={x} y={216} textAnchor="middle" className="dg-label small b">{volt(val)}</text>
    </g>
  );
  const rPath: P[] = inv ? [[60, 90], [250, 90], [250, 40], [380, 40], [380, 110]] : [[380, 110], [380, 40], [250, 40], [250, 90], [130, 90], [130, 105]];
  return (
    <Frame view="0 0 520 230" label={inv ? 'Inverting amplifier' : 'Non-inverting amplifier'} clock={clock}
      read={[[inv ? 'gain = −Rf/R1' : 'gain = 1 + Rf/R1', fmt(gain, 4)], ['Vo', volt(Vo), clip ? 'bad' : 'ok'], [clip ? 'V− (no longer equal to V+)' : inv ? 'V− (virtual ground)' : 'V− = V+ (virtual short)', volt(Vminus), clip ? 'bad' : undefined], ['current in R1 and Rf', amp(Math.abs(I))], ...(clip ? [['clipped', 'output saturates at ±13 V', 'bad'] as Row] : [])]}
      controls={<>
        <Slider label={<>Input V<sub>in</sub></>} value={Vin} min={-2} max={2} step={0.01} onChange={setVin} show={volt} />
        <Slider label={<>R<sub>1</sub></>} value={R1} min={1} max={100} step={1} onChange={setR1} show={(x) => ohm(x * 1e3)} />
        <Slider label={<>R<sub>f</sub></>} value={Rf} min={0} max={500} step={1} onChange={setRf} show={(x) => ohm(x * 1e3)} />
      </>}
      note="Ideal op-amp on ±15 V supplies: no current enters the inputs, and the output cannot go beyond about ±13 V.">
      <polygon points="270,60 270,160 350,110" className="dg-part dg-mask" style={{ stroke: 'var(--ink)' }} />
      <text x={276} y={94} className="dg-label b">−</text><text x={276} y={134} className="dg-label b">+</text>
      <Wire p={[[350, 110], [430, 110]]} />
      <Wire p={[[250, 90], [270, 90]]} />
      {inv ? (
        <>
          <Wire p={[[60, 90], [250, 90]]} />
          <Wire p={[[250, 90], [250, 40], [380, 40], [380, 110]]} />
          <Wire p={[[270, 130], [240, 130], [240, 160]]} /><Ground x={240} y={160} />
          <Resistor x={160} y={90} label={`R1 = ${ohm(R1 * 1e3)}`} />
          <Node x={250} y={90} label={clip ? `V− = ${volt(Vminus)}` : 'V− = 0'} dx={-50} dy={18} />
        </>
      ) : (
        <>
          <Wire p={[[60, 130], [270, 130]]} />
          <Wire p={[[250, 90], [130, 90], [130, 105]]} /><Ground x={130} y={105} />
          <Wire p={[[250, 90], [250, 40], [380, 40], [380, 110]]} />
          <Resistor x={190} y={90} label={`R1 = ${ohm(R1 * 1e3)}`} />
          <Node x={250} y={90} />
        </>
      )}
      <Flow p={rPath} t={clock.t} speed={sp} />
      <Resistor x={315} y={40} label={`Rf = ${ohm(Rf * 1e3)}`} />
      <Node x={60} y={inv ? 90 : 130} label="Vin" dx={-6} dy={-10} />
      <Node x={430} y={110} label="Vo" dx={-4} dy={-10} />
      {meter(470, Vin, 'Vin', 'dg-fill-1')}
      {meter(500, Vo, 'Vo', clip ? 'dg-fill-2' : 'dg-fill-4')}
    </Frame>
  );
}

