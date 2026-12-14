'use client';
// Machines and house wiring: transformer, DC machine parts, rotating field, staircase switching, RCCB, earthing.
import { useState } from 'react';
import { AcSource, Arrow, clamp, fmt, Flow, Frame, Resistor, si, Slider, Toggle, useClock, Wire, type P, type Row } from './ui';

type V = Record<string, number> | undefined;
const val = (v: V, k: string, d: number) => v?.[k] ?? d;
const volt = (x: number) => si(x, 'V'), amp = (x: number) => si(x, 'A');

// ---------- single-phase transformer ----------
export function Transformer({ v }: { v: V }) {
  const [V1, setV1] = useState(val(v, 'V1', 230)), [N1, setN1] = useState(val(v, 'N1', 460)), [N2, setN2] = useState(val(v, 'N2', 24));
  const clock = useClock();
  const K = N2 / N1, V2 = V1 * K, phim = V1 / (4.44 * 50 * N1);
  const top = Math.max(N1, N2), loops = (n: number) => clamp(Math.round((12 * n) / top), 2, 12);
  const coil = (x: number, n: number, side: 1 | -1) => {
    const h = 120 / n;
    return <path d={Array.from({ length: n }, (_, i) => `M${x},${60 + i * h} a${8 * side},${h / 2} 0 0 ${side > 0 ? 1 : 0} 0,${h}`).join(' ')} className="dg-part hot" />;
  };
  const core: P[] = [[163, 53], [357, 53], [357, 187], [163, 187], [163, 53]];
  return (
    <Frame view="0 0 520 240" label="Transformer with adjustable turns" clock={clock}
      read={[['K = N2/N1', fmt(K, 3)], [<>V<sub>2</sub> = V<sub>1</sub> × N<sub>2</sub>/N<sub>1</sub></>, volt(V2), 'ok'], ['type', K > 1.0001 ? 'step-up' : K < 0.9999 ? 'step-down' : 'isolation (1 : 1)'], [<>I<sub>2</sub>/I<sub>1</sub> = N<sub>1</sub>/N<sub>2</sub></>, fmt(1 / K, 3)], [<>Φ<sub>m</sub> = V<sub>1</sub>/(4.44 f N<sub>1</sub>)</>, si(phim, 'Wb')]]}
      controls={<>
        <Slider label={<>Primary V<sub>1</sub></>} value={V1} min={1} max={11000} log onChange={setV1} show={volt} />
        <Slider label={<>Primary turns N<sub>1</sub></>} value={N1} min={10} max={5000} log onChange={(x) => setN1(Math.round(x))} show={(x) => fmt(Math.round(x), 4)} />
        <Slider label={<>Secondary turns N<sub>2</sub></>} value={N2} min={10} max={5000} log onChange={(x) => setN2(Math.round(x))} show={(x) => fmt(Math.round(x), 4)} />
      </>}
      note="Ideal transformer at 50 Hz. The moving dots show the alternating flux in the core; the drawn turns are only in proportion.">
      <path d="M150,40 H370 V200 H150 Z M176,66 V174 H344 V66 Z" fillRule="evenodd" className="dg-box" />
      <Flow p={core} t={Math.sin(clock.t * Math.PI)} speed={40} gap={26} r={2.6} cls="dg-dot" />
      {coil(150, loops(N1), -1)}
      {coil(370, loops(N2), 1)}
      <Wire p={[[150, 60], [70, 60], [70, 106]]} /><Wire p={[[70, 134], [70, 180], [150, 180]]} />
      <AcSource x={70} y={120} />
      <Wire p={[[370, 60], [460, 60], [460, 95]]} /><Wire p={[[460, 145], [460, 180], [370, 180]]} />
      <Resistor x={460} y={120} v label="load" />
      <text x={60} y={124} textAnchor="end" className="dg-label b">V1</text>
      <text x={260} y={30} textAnchor="middle" className="dg-label">laminated iron core</text>
      <text x={120} y={215} textAnchor="middle" className="dg-label">N1 = {Math.round(N1)}</text>
      <text x={400} y={215} textAnchor="middle" className="dg-label">N2 = {Math.round(N2)}</text>
      <text x={120} y={232} textAnchor="middle" className="dg-label b">{volt(V1)}</text>
      <text x={400} y={232} textAnchor="middle" className="dg-text-3" fontWeight={700}>{volt(V2)}</text>
    </Frame>
  );
}

// ---------- DC machine: parts, back EMF ----------
export function DcMotor({ v }: { v: V }) {
  const [Vs, setVs] = useState(val(v, 'V', 230)), [Ia, setIa] = useState(val(v, 'Ia', 20)), [Ra, setRa] = useState(val(v, 'Ra', 0.5));
  const clock = useClock();
  const Eb = Math.max(0, Vs - Ia * Ra), [Eb0] = useState(Eb || 1);
  const ang = clock.t * 1.5 * (Eb / Eb0); // radians, slowed down
  const cx = 170, cy = 125;
  const cond = Array.from({ length: 8 }, (_, i) => ang + (i * Math.PI) / 4);
  const leader = (x: number, y: number, tx: number, ty: number, s: string) => <g><line x1={x} y1={y} x2={tx - 4} y2={ty - 4} className="dg-axis" /><text x={tx} y={ty} className="dg-label">{s}</text></g>;
  return (
    <Frame view="0 0 520 260" label="Parts of a DC machine" clock={clock}
      read={[[<>back EMF E<sub>b</sub> = V − I<sub>a</sub>R<sub>a</sub></>, volt(Eb), 'ok'], [<>power converted E<sub>b</sub>I<sub>a</sub></>, si(Eb * Ia, 'W')], [<>copper loss I<sub>a</sub>²R<sub>a</sub></>, si(Ia * Ia * Ra, 'W'), 'warn'], [<>starting current V/R<sub>a</sub></>, amp(Vs / Ra), 'bad']]}
      controls={<>
        <Slider label="Supply V" value={Vs} min={10} max={250} step={1} onChange={setVs} show={volt} />
        <Slider label={<>Armature current I<sub>a</sub></>} value={Ia} min={0} max={100} step={1} onChange={setIa} show={amp} />
        <Slider label={<>Armature resistance R<sub>a</sub></>} value={Ra} min={0.1} max={2} step={0.05} onChange={setRa} show={(x) => si(x, 'Ω')} />
      </>}
      note="Speed is roughly proportional to the back EMF, so the armature turns faster when Eb is larger. ⊙ current out of the page, ⊗ into it: the commutator keeps the pattern fixed as the armature turns.">
      <circle cx={cx} cy={cy} r={108} className="dg-box" /><circle cx={cx} cy={cy} r={92} className="dg-mask" />
      <path d={`M${cx - 92},${cy - 34} h30 a62,62 0 0 1 0,68 h-30 Z`} className="dg-fill-2" style={{ stroke: 'var(--bad)' }} />
      <path d={`M${cx + 92},${cy - 34} h-30 a62,62 0 0 0 0,68 h30 Z`} className="dg-fill-1" style={{ stroke: 'var(--accent)' }} />
      {[-24, -12, 0, 12, 24].map((d) => <g key={d}><line x1={cx - 88} x2={cx - 66} y1={cy + d} y2={cy + d + 4} className="dg-c4" strokeWidth={1.5} /><line x1={cx + 66} x2={cx + 88} y1={cy + d} y2={cy + d + 4} className="dg-c4" strokeWidth={1.5} /></g>)}
      <text x={cx - 76} y={cy + 52} textAnchor="middle" className="dg-text-2" fontWeight={700}>N</text>
      <text x={cx + 76} y={cy + 52} textAnchor="middle" className="dg-text-1" fontWeight={700}>S</text>
      {[-20, 0, 20].map((d) => <Arrow key={d} from={[cx - 55, cy + d]} to={[cx + 55, cy + d]} cls="dg-arrow" />)}
      <circle cx={cx} cy={cy} r={52} className="dg-box" />
      {cond.map((a, i) => {
        const x = cx + 42 * Math.cos(a), y = cy - 42 * Math.sin(a), out = Math.cos(a) < 0;
        return <g key={i}><circle cx={x} cy={y} r={6} className="dg-mask" style={{ stroke: 'var(--ink)' }} />{out ? <circle cx={x} cy={y} r={1.8} style={{ fill: 'var(--ink)' }} /> : <path d={`M${x - 3.5},${y - 3.5} l7,7 m0,-7 l-7,7`} className="dg-part" strokeWidth={1.3} />}</g>;
      })}
      <g transform={`rotate(${(-ang * 180) / Math.PI} ${cx} ${cy})`}>
        <path d={`M${cx},${cy - 16} a16,16 0 0 1 0,32`} className="dg-c4" strokeWidth={5} />
        <path d={`M${cx},${cy + 16} a16,16 0 0 1 0,-32`} className="dg-c4" strokeWidth={5} style={{ opacity: 0.55 }} />
      </g>
      <rect x={cx - 30} y={cy - 6} width={10} height={12} style={{ fill: 'var(--ink-2)' }} />
      <rect x={cx + 20} y={cy - 6} width={10} height={12} style={{ fill: 'var(--ink-2)' }} />
      {leader(cx + 80, cy - 70, 300, 30, 'Yoke (frame, carries flux)')}
      {leader(cx - 72, cy - 30, 300, 58, 'Field pole + field winding (flux Φ)')}
      {leader(cx + 30, cy - 40, 300, 86, 'Armature (rotating, Z conductors)')}
      {leader(cx + 12, cy - 12, 300, 114, 'Commutator (split ring)')}
      {leader(cx + 30, cy, 300, 142, 'Brushes (fixed carbon blocks)')}
      <text x={300} y={190} className="dg-label">V = Eb + IaRa</text>
      <text x={300} y={210} className="dg-label b">{fmt(Vs)} = {fmt(Eb)} + {fmt(Ia)} × {fmt(Ra)}</text>
    </Frame>
  );
}

// ---------- rotating magnetic field from three phases ----------
export function Rotating({ v }: { v: V }) {
  const [f, setF] = useState(val(v, 'f', 50)), [Pp, setP] = useState(val(v, 'P', 4));
  const clock = useClock();
  const Ns = (120 * f) / Pp, th = clock.t * 2 * Math.PI * 0.2 * (Ns / 1500);
  const cx = 125, cy = 125, s = 55;
  const comps = [0, 1, 2].map((k) => { const ax = (k * 2 * Math.PI) / 3, m = Math.cos(th - ax); return { ax, m, to: [cx + s * m * Math.cos(ax), cy - s * m * Math.sin(ax)] as P }; });
  const R: P = [cx + 1.5 * s * Math.cos(th), cy - 1.5 * s * Math.sin(th)];
  const W0 = 270, W1 = 520, wy = 125, ax = (a: number) => W0 + (a / (4 * Math.PI)) * (W1 - W0);
  const cur = (th % (2 * Math.PI)) + 2 * Math.PI;
  return (
    <Frame view="0 0 530 250" label="Rotating magnetic field from three-phase currents" clock={clock}
      read={[[<>N<sub>s</sub> = 120f / P</>, `${fmt(Ns, 4)} rpm`, 'ok'], ['resultant field', '1.5 × Bm (constant size)'], ['phase shift', '120° between phases']]}
      controls={<>
        <Slider label="Supply frequency f" value={f} min={25} max={60} step={1} onChange={setF} show={(x) => si(x, 'Hz')} />
        <Slider label="Number of poles P" value={Pp} min={2} max={12} step={2} onChange={setP} />
      </>}
      note="Each coloured arrow is one phase's field along its own coil axis; it only grows and shrinks. Their sum (black) keeps the same length and turns. Turning is shown slowed down.">
      <circle cx={cx} cy={cy} r={105} className="dg-box" /><circle cx={cx} cy={cy} r={88} className="dg-mask" />
      {comps.map((c, k) => <line key={k} x1={cx - 100 * Math.cos(c.ax)} y1={cy + 100 * Math.sin(c.ax)} x2={cx + 100 * Math.cos(c.ax)} y2={cy - 100 * Math.sin(c.ax)} className="dg-grid dg-dash" />)}
      {comps.map((c, k) => <text key={k} x={cx + 112 * Math.cos(c.ax)} y={cy - 112 * Math.sin(c.ax) + 4} textAnchor="middle" className={`dg-text-${[2, 4, 1][k]}`} fontWeight={700}>{'ABC'[k]}</text>)}
      {comps.map((c, k) => Math.abs(c.m) > 0.02 && <Arrow key={k} from={[cx, cy]} to={c.to} cls={'dg-arrow ' + ['bad', 'warn', ''][k]} />)}
      <Arrow from={[cx, cy]} to={R} cls="dg-arrow ink" />
      <line x1={W0} x2={W1} y1={wy} y2={wy} className="dg-axis" />
      {[0, 1, 2].map((k) => <polyline key={k} points={Array.from({ length: 121 }, (_, n) => { const a = (n / 120) * 4 * Math.PI; return `${ax(a)},${wy - 70 * Math.cos(a - (k * 2 * Math.PI) / 3)}`; }).join(' ')} className={'dg-c' + [2, 4, 1][k]} />)}
      <line x1={ax(cur)} x2={ax(cur)} y1={wy - 85} y2={wy + 85} className="dg-axis" />
      <text x={W0} y={30} className="dg-label">phase currents iA, iB, iC</text>
      <text x={8} y={244} className="dg-label small muted">stator with three windings 120° apart</text>
    </Frame>
  );
}

// ---------- staircase wiring (two two-way switches) ----------
export function Staircase() {
  const [s1, setS1] = useState(0), [s2, setS2] = useState(1);
  const clock = useClock();
  const on = s1 === s2, y = (s: number) => (s === 0 ? 70 : 130);
  const live: P[] = [[20, 100], [80, 100], [130, y(s1)], [390, y(s1)], [440, 100], [480, 100], [480, 30], [20, 30]];
  const sw = (x: number, s: number, flip: () => void, name: string, dir: 1 | -1) => (
    <g className="dg-hit" role="button" tabIndex={0} aria-label={`Flip ${name} (now ${s === 0 ? 'up' : 'down'})`} onClick={flip} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } }}>
      <rect x={Math.min(x, x + 50 * dir) - 8} y={55} width={66} height={90} rx={8} fill="transparent" stroke="var(--line)" />
      <line x1={x} y1={100} x2={x + 50 * dir} y2={y(s)} className="dg-part" strokeWidth={3} />
      <circle cx={x} cy={100} r={4} className="dg-node" /><circle cx={x + 50 * dir} cy={70} r={4} className="dg-node" /><circle cx={x + 50 * dir} cy={130} r={4} className="dg-node" />
      <text x={x + 25 * dir} y={162} textAnchor="middle" className="dg-label b">{name}</text>
    </g>
  );
  return (
    <Frame view="0 0 500 180" label="Staircase wiring with two two-way switches" clock={clock}
      read={[['S1', s1 === 0 ? 'up' : 'down'], ['S2', s2 === 0 ? 'up' : 'down'], ['lamp', on ? 'ON' : 'OFF', on ? 'ok' : undefined]]}
      controls={<div className="dg-bar">
        <button type="button" className="small" onClick={() => setS1(1 - s1)}>Flip S1 (bottom of stairs)</button>
        <button type="button" className="small" onClick={() => setS2(1 - s2)}>Flip S2 (top of stairs)</button>
      </div>}
      note="Tap a switch. The lamp is on when both switches point to the same traveller wire; flipping either one changes the lamp.">
      <Wire p={[[20, 100], [80, 100]]} /><Wire p={[[130, 70], [390, 70]]} /><Wire p={[[130, 130], [390, 130]]} />
      <Wire p={[[440, 100], [480, 100], [480, 30], [20, 30]]} />
      {on && <Flow p={live} t={clock.t} speed={60} />}
      {sw(80, s1, () => setS1(1 - s1), 'S1', 1)}
      {sw(440, s2, () => setS2(1 - s2), 'S2', -1)}
      <circle cx={260} cy={30} r={22} style={{ fill: on ? 'var(--warn)' : 'transparent', opacity: 0.25 }} />
      <circle cx={260} cy={30} r={13} className="dg-mask" style={{ stroke: 'var(--ink)', strokeWidth: 2, fill: on ? 'var(--warn)' : 'var(--surface)' }} />
      <path d="M251,21 l18,18 m0,-18 l-18,18" className="dg-part" strokeWidth={1.5} />
      <text x={14} y={104} textAnchor="end" className="dg-label b">L</text><text x={14} y={34} textAnchor="end" className="dg-label b">N</text>
      <text x={260} y={64} textAnchor="middle" className="dg-label small muted">traveller 1</text>
      <text x={260} y={124} textAnchor="middle" className="dg-label small muted">traveller 2</text>
    </Frame>
  );
}

// ---------- RCCB ----------
export function Rccb({ v }: { v: V }) {
  const rating = val(v, 'rating', 30), load = 5;
  const [leak, setLeak] = useState(val(v, 'leak', 30));
  const clock = useClock();
  const trip = leak >= rating, Ip = load + leak / 1000, In = load;
  return (
    <Frame view="0 0 520 230" label="RCCB comparing phase and neutral currents" clock={clock}
      read={[['phase current', `${Ip.toFixed(3)} A${trip ? ', then 0' : ''}`], ['neutral current', `${In.toFixed(3)} A${trip ? ', then 0' : ''}`], [<>I<sub>leak</sub> = I<sub>phase</sub> − I<sub>neutral</sub></>, `${fmt(leak, 3)} mA`, trip ? 'bad' : leak > 0 ? 'warn' : 'ok'], ['RCCB', trip ? `TRIPPED (≥ ${rating} mA)` : 'closed', trip ? 'bad' : 'ok']]}
      controls={<Slider label="Leakage current to earth" value={leak} min={0} max={60} step={1} onChange={setLeak} show={(x) => `${fmt(x)} mA`} />}
      note={`A ${rating} mA RCCB. The load takes ${load} A; any leak to earth makes the phase current larger than the neutral current, and the small transformer around both wires senses the difference.`}>
      <Wire p={[[20, 90], [100, 90]]} /><Wire p={[[20, 150], [100, 150]]} />
      <Wire p={[[130, 90], [400, 90]]} /><Wire p={[[130, 150], [400, 150]]} />
      {[90, 150].map((y) => <line key={y} x1={100} y1={y} x2={128} y2={trip ? y - 14 : y} className="dg-part" strokeWidth={3} />)}
      <line x1={114} x2={114} y1={75} y2={165} className="dg-axis dg-dash" />
      {!trip && <><Flow p={[[20, 90], [400, 90]]} t={clock.t} speed={60} /><Flow p={[[400, 150], [20, 150]]} t={clock.t} speed={60} /></>}
      <ellipse cx={220} cy={120} rx={16} ry={50} fill="none" className="dg-c4" strokeWidth={7} />
      <path d="M220,170 v20 h-106 v-15" fill="none" className="dg-c4" strokeWidth={1.5} />
      <text x={220} y={208} textAnchor="middle" className="dg-label small">sensing core and trip coil</text>
      <rect x={400} y={70} width={80} height={100} rx={8} className="dg-box" />
      <text x={440} y={124} textAnchor="middle" className="dg-label b">appliance</text>
      {leak > 0 && <><Wire p={[[440, 170], [440, 205]]} /><text x={448} y={196} className="dg-text-2" fontWeight={700}>leak {fmt(leak)} mA</text>
        {!trip && <Flow p={[[440, 170], [440, 205]]} t={clock.t} speed={30} cls="dg-dot" />}
        <line x1={428} x2={452} y1={205} y2={205} className="dg-part" /><line x1={433} x2={447} y1={210} y2={210} className="dg-part" /></>}
      <text x={20} y={82} className="dg-label b">phase</text><text x={20} y={142} className="dg-label b">neutral</text>
      <text x={114} y={60} textAnchor="middle" className={trip ? 'dg-text-2' : 'dg-label'} fontWeight={700}>{trip ? 'OPEN' : 'contacts'}</text>
    </Frame>
  );
}

// ---------- earthing ----------
export function Earthing({ v }: { v: V }) {
  const [earthed, setEarthed] = useState<'yes' | 'no'>('no');
  const [Rb, setRb] = useState(val(v, 'Rbody', 1000));
  const clock = useClock();
  const loop = 4, If = 230 / loop, Ip = 230 / Rb, e = earthed === 'yes';
  const effect = (mA: number) => mA < 1 ? 'hardly felt' : mA < 10 ? 'felt, painful' : mA < 30 ? 'may not be able to let go' : mA < 50 ? 'breathing difficult' : 'fibrillation: often fatal';
  const read: Row[] = e
    ? [['fault current 230/4 Ω', amp(If), 'warn'], ['16 A MCB', 'trips at once (supply cut)', 'ok'], ['current through the person', '≈ 0 once the MCB trips', 'ok']]
    : [['body touches', '230 V'], ['I = 230 / R(body)', si(Ip, 'A'), Ip * 1000 >= 30 ? 'bad' : 'warn'], ['effect', effect(Ip * 1000), Ip * 1000 >= 30 ? 'bad' : 'warn']];
  return (
    <Frame view="0 0 520 230" label="Shock with and without earthing" clock={clock} read={read}
      controls={<>
        <Toggle label="Earth wire" value={earthed} onChange={setEarthed} options={[['no', 'Not earthed'], ['yes', 'Earthed']]} />
        {!e && <Slider label="Body resistance" value={Rb} min={500} max={100000} log onChange={setRb} show={(x) => si(x, 'Ω')} />}
      </>}
      note="A fault inside the iron joins the phase wire to its metal body (red). Earthed: the fault current takes the 4 Ω earth path and trips the MCB. Not earthed: the person is the only path.">
      <Wire p={[[20, 60], [120, 60]]} />
      <text x={20} y={52} className="dg-label b">phase 230 V</text>
      <rect x={120} y={40} width={150} height={90} rx={10} className="dg-box" />
      <text x={195} y={120} textAnchor="middle" className="dg-label">metal body</text>
      <path d="M120,60 l20,0 l6,-8 l6,16 l6,-16 l6,16 l6,-8 l8,0 l0,20" fill="none" className="dg-c2" strokeWidth={2.5} />
      <text x={178} y={70} className="dg-text-2" fontWeight={700}>fault</text>
      <Wire p={[[0, 205], [520, 205]]} />
      <text x={6} y={222} className="dg-label small muted">ground</text>
      {/* person */}
      <g className="dg-part" strokeWidth={2.5}>
        <circle cx={330} cy={92} r={10} /><line x1={330} y1={102} x2={330} y2={150} /><line x1={330} y1={115} x2={272} y2={100} />
        <line x1={330} y1={150} x2={318} y2={205} /><line x1={330} y1={150} x2={342} y2={205} />
      </g>
      {!e && <Flow p={[[140, 80], [272, 100], [330, 115], [330, 150], [342, 205]]} t={clock.t} speed={clamp(60 * Math.sqrt(Ip / 0.23), 8, 90)} cls="dg-dot" />}
      {e && (
        <>
          <Wire p={[[195, 130], [195, 205]]} />
          <path d="M183,205 v14 M189,205 v18 M195,205 v22 M201,205 v18 M207,205 v14" className="dg-c3" strokeWidth={2} />
          {clock.t % 3 < 0.6 && <Flow p={[[150, 70], [195, 100], [195, 205]]} t={clock.t} speed={140} />}
          <text x={203} y={170} className="dg-text-3" fontWeight={700}>earth wire</text>
          <text x={380} y={60} className="dg-text-3" fontWeight={700}>MCB trips:</text>
          <text x={380} y={76} className="dg-text-3" fontWeight={700}>body back to 0 V</text>
        </>
      )}
      {!e && <text x={380} y={130} className="dg-text-2" fontWeight={700}>{si(Ip, 'A')} through the body</text>}
    </Frame>
  );
}
