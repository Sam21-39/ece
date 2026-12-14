'use client';
// Chemistry diagrams: hydrogen spectrum, Bohr shells, bands, MO filling, crystal field, pH, Daniell cell,
// Beer–Lambert, TLC, reaction energy profile, Carnot engine, water phase diagram, EDTA titration.
import { useState } from 'react';
import { waveColor, colourName, Spectrum } from './Electronics';
import { Arrow, clamp, fmt, Flow, Frame, si, Slider, Toggle, useClock, Wire, type P, type Row } from './ui';

type V = Record<string, number> | undefined;
const val = (v: V, k: string, d: number) => v?.[k] ?? d;
const SUB: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '⁺', '-': '⁻' };
const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };
const sup = (s: string | number) => String(s).split('').map((c) => SUP[c] ?? c).join('');
const sub = (s: string | number) => String(s).split('').map((c) => SUB[c] ?? c).join('');
const R = 8.314;

// ---------- hydrogen energy levels and emission lines ----------
const SERIES = ['Lyman', 'Balmer', 'Paschen', 'Brackett', 'Pfund', 'Humphreys'];
export function Hydrogen({ v }: { v: V }) {
  const [n2, setN2] = useState(val(v, 'n2', 3)), [n1, setN1] = useState(val(v, 'n1', 2));
  const lo = Math.min(n1, n2 - 1), E = (n: number) => -13.6 / (n * n);
  const dE = 13.6 * (1 / (lo * lo) - 1 / (n2 * n2)), nm = 1240 / dE;
  const y = (e: number) => 225 - ((e + 13.6) / 13.6) * 195, vis = nm >= 380 && nm <= 780;
  const col = vis ? waveColor(nm) : 'var(--muted)';
  return (
    <Frame view="0 0 520 300" label="Hydrogen energy levels and an emission line"
      read={[['ΔE = 13.6(1/n₁² − 1/n₂²)', `${fmt(dE, 4)} eV`], ['λ = 1240 / ΔE', `${fmt(nm, 4)} nm`, vis ? 'ok' : undefined], ['series', `${SERIES[lo - 1]} (ends on n = ${lo})`], ['region', colourName(nm)]]}
      controls={<>
        <Slider label="Upper level n₂" value={n2} min={2} max={7} step={1} onChange={(x) => { setN2(x); if (n1 >= x) setN1(x - 1); }} />
        <Slider label="Lower level n₁" value={lo} min={1} max={6} step={1} onChange={(x) => { setN1(x); if (n2 <= x) setN2(x + 1); }} />
      </>}
      note="An electron falling from n₂ to n₁ gives out one photon of energy ΔE. Only the Balmer lines (ending on n = 2) from n₂ = 3 to 6 are visible light.">
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <g key={n}>
          <line x1={60} x2={300} y1={y(E(n))} y2={y(E(n))} className={n === n2 || n === lo ? 'dg-c1' : 'dg-axis'} strokeWidth={n === n2 || n === lo ? 2.5 : 1} />
          {n <= 4 && <text x={52} y={y(E(n)) + 4} textAnchor="end" className="dg-label">n = {n}</text>}
          {n <= 4 && <text x={306} y={y(E(n)) + 4} className="dg-label small muted">{fmt(E(n), 3)} eV</text>}
        </g>
      ))}
      <line x1={60} x2={300} y1={y(0)} y2={y(0)} className="dg-axis dg-dash" />
      <text x={52} y={y(0) + 4} textAnchor="end" className="dg-label">n = ∞</text>
      <Arrow from={[180, y(E(n2))]} to={[180, y(E(lo))]} cls="dg-arrow ink" />
      <path d={Array.from({ length: 30 }, (_, i) => `${i ? 'L' : 'M'}${190 + i * 3},${(y(E(n2)) + y(E(lo))) / 2 + 6 * Math.sin(i * 1.2)}`).join(' ')} fill="none" style={{ stroke: col, strokeWidth: 2.5 }} />
      <text x={286} y={(y(E(n2)) + y(E(lo))) / 2 - 10} textAnchor="end" className="dg-label b">photon</text>
      <Spectrum x={60} y={262} w={400} nm={nm} />
    </Frame>
  );
}

// ---------- Bohr shells and configuration (Z = 1 to 20) ----------
const EL = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium'.split(',').map((s) => s.split(' '));
const SUBSHELLS: [string, number][] = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2]];
function fill(Z: number) {
  let left = Z;
  return SUBSHELLS.map(([name, cap]) => { const n = Math.min(cap, left); left -= n; return { name, cap, n }; });
}
const BOX_AT: [number, number][] = [[270, 0], [300, 0], [330, 0], [270, 1], [300, 1], [370, 1]];
export function Bohr({ v }: { v: V }) {
  const [Z, setZ] = useState(val(v, 'Z', 7));
  const clock = useClock();
  const subs = fill(Z), shells = [2, 8, 8, 2], cnt: number[] = [];
  let left = Z; for (const c of shells) { cnt.push(Math.min(c, left)); left -= Math.min(c, left); }
  const cx = 130, cy = 125;
  const unpaired = subs.reduce((u, s) => { const orb = s.cap / 2; return u + (s.n <= orb ? s.n : s.cap - s.n); }, 0);
  const valence = cnt.filter((c) => c > 0).at(-1) ?? 0;
  return (
    <Frame view="0 0 520 260" label={`Bohr model of ${EL[Z - 1][1]}`} clock={clock}
      read={[['element', `${EL[Z - 1][1]} (${EL[Z - 1][0]}), Z = ${Z}`], ['configuration', subs.filter((s) => s.n).map((s) => s.name + sup(s.n)).join(' ')], ['shells K L M N', cnt.filter((c, i) => c || i === 0).join(', ')], ['valence electrons', String(valence)], ['unpaired electrons', String(unpaired), unpaired ? 'warn' : 'ok']]}
      controls={<Slider label="Atomic number Z" value={Z} min={1} max={20} step={1} onChange={setZ} show={(z) => `${z} (${EL[z - 1][0]})`} />}
      note="Shells fill 2, 8, 8, 2 up to calcium. The boxes show Hund's rule: in 2p and 3p the electrons go in singly before they pair.">
      {cnt.map((c, k) => (
        <g key={k}>
          <circle cx={cx} cy={cy} r={30 + 25 * k} fill="none" className={c ? 'dg-axis' : 'dg-grid'} />
          {Array.from({ length: c }, (_, i) => { const a = (2 * Math.PI * i) / c + clock.t * (0.6 / (k + 1)); return <circle key={i} cx={cx + (30 + 25 * k) * Math.cos(a)} cy={cy + (30 + 25 * k) * Math.sin(a)} r={4} className="dg-e" />; })}
        </g>
      ))}
      <circle cx={cx} cy={cy} r={16} className="dg-fill-2" style={{ stroke: 'var(--bad)' }} />
      <text x={cx} y={cy + 4} textAnchor="middle" className="dg-label b">{Z}+</text>
      {['K', 'L', 'M', 'N'].map((s, k) => <text key={s} x={cx + 30 + 25 * k - 3} y={cy - 4} textAnchor="end" className="dg-label small muted">{s}</text>)}
      <text x={270} y={40} className="dg-label b" fontSize={22}>{EL[Z - 1][0]}</text>
      <text x={310} y={40} className="dg-label">{EL[Z - 1][1]}</text>
      {subs.map((s, i) => {
        const orb = s.cap / 2, [xs, row] = BOX_AT[i];
        return (
          <g key={s.name} transform={`translate(0 ${row * 56})`}>
            <text x={xs} y={110} className="dg-label small">{s.name}</text>
            {Array.from({ length: orb }, (_, j) => {
              const up = s.n > j, dn = s.n > orb + j, x = xs + j * 20;
              return <g key={j}><rect x={x} y={116} width={20} height={24} fill="none" className="dg-axis" />{up && <text x={x + 4} y={134} className="dg-text-1" fontWeight={700}>↑</text>}{dn && <text x={x + 11} y={134} className="dg-text-2" fontWeight={700}>↓</text>}</g>;
            })}
          </g>
        );
      })}
    </Frame>
  );
}

// ---------- band gap: conductor, semiconductor, insulator ----------
export function Bands({ v }: { v: V }) {
  const [Eg, setEg] = useState(val(v, 'Eg', 1.1)), [T, setT] = useState(val(v, 'T', 300));
  const kT = 8.617e-5 * T, f = Math.exp(-Eg / (2 * kT));
  const n = Eg <= 0 ? 14 : clamp(Math.round(14 + 0.7 * Math.log10(f)), 0, 14); // dots: a log picture of e^(−Eg/2kT)
  const gap = Eg * 24, vbTop = 160, cbBot = vbTop - Math.max(gap, 0) - (Eg <= 0 ? -16 : 0);
  const kind = Eg <= 0 ? 'conductor' : Eg < 3 ? 'semiconductor' : 'insulator';
  const xs = Array.from({ length: n }, (_, i) => 80 + ((i * 47) % 280));
  return (
    <Frame view="0 0 440 230" label="Valence and conduction bands"
      read={[['type', kind, kind === 'insulator' ? 'warn' : 'ok'], ['band gap Eg', `${fmt(Eg, 3)} eV`], ['kT', `${fmt(kT, 3)} eV`], ['e^(−Eg/2kT)', Eg <= 0 ? '1 (no gap)' : fmt(f, 3)]]}
      controls={<>
        <Slider label={<>Band gap E<sub>g</sub></>} value={Eg} min={0} max={6} step={0.01} onChange={setEg} show={(x) => `${fmt(x, 3)} eV`} />
        <Slider label="Temperature T" value={T} min={100} max={600} step={5} onChange={setT} show={(x) => `${x} K`} />
        <div className="dg-bar">{([['Cu', 0], ['Ge', 0.67], ['Si', 1.1], ['GaAs', 1.43], ['diamond', 5.5]] as [string, number][]).map(([s, e]) => <button key={s} type="button" className="small" onClick={() => setEg(e)}>{s}</button>)}</div>
      </>}
      note="Electrons (dots) excited into the conduction band leave holes (circles) behind. The number of carriers goes as e^(−Eg/2kT); the dots show it on a log scale, so even a few dots means very many carriers.">
      <rect x={60} y={vbTop} width={320} height={50} className="dg-fill-1" style={{ stroke: 'var(--accent)' }} />
      <rect x={60} y={cbBot - 50} width={320} height={50} className="dg-fill-4" style={{ stroke: 'var(--warn)', fillOpacity: 0.7 }} />
      <text x={390} y={vbTop + 30} className="dg-label">valence band</text>
      <text x={390} y={cbBot - 22} className="dg-label">conduction band</text>
      {Eg > 0 && <><Arrow from={[40, vbTop]} to={[40, cbBot]} cls="dg-arrow ink" /><text x={34} y={(vbTop + cbBot) / 2 + 4} textAnchor="end" className="dg-label b">Eg</text></>}
      {Eg <= 0 && <text x={220} y={vbTop + 8} textAnchor="middle" className="dg-label b">bands overlap</text>}
      {xs.map((x, i) => <g key={i}><circle cx={x} cy={cbBot - 14} r={4} className="dg-e" /><circle cx={x} cy={vbTop + 12} r={4} className="dg-h" style={{ fill: 'var(--surface)' }} /></g>)}
    </Frame>
  );
}

// ---------- MO diagram for second-period homonuclear diatomics ----------
const SYM = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
export function MO({ v }: { v: V }) {
  const [e, setE] = useState(val(v, 'e', 16));
  const mixed = e <= 14; // 2s–2p mixing for B2, C2, N2 puts σ2p above π2p
  const lv = [
    { name: 'σ1s', deg: 1, b: true }, { name: 'σ*1s', deg: 1, b: false }, { name: 'σ2s', deg: 1, b: true }, { name: 'σ*2s', deg: 1, b: false },
    ...(mixed ? [{ name: 'π2p', deg: 2, b: true }, { name: 'σ2p', deg: 1, b: true }] : [{ name: 'σ2p', deg: 1, b: true }, { name: 'π2p', deg: 2, b: true }]),
    { name: 'π*2p', deg: 2, b: false }, { name: 'σ*2p', deg: 1, b: false },
  ];
  let left = e;
  const filled = lv.map((l) => { const n = Math.min(2 * l.deg, left); left -= n; return { ...l, n }; });
  const Nb = filled.filter((l) => l.b).reduce((a, l) => a + l.n, 0), Na = e - Nb, bo = (Nb - Na) / 2;
  const unp = filled.reduce((u, l) => u + (l.n <= l.deg ? l.n : 2 * l.deg - l.n), 0);
  const name = e % 2 === 0 ? `${SYM[e / 2 - 1]}${sub(2)}` : `${SYM[(e + 1) / 2 - 1]}${sub(2)}${sup('+')} or ${SYM[(e - 1) / 2 - 1]}${sub(2)}${sup('-')}`;
  return (
    <Frame view="0 0 440 300" label="Molecular orbital energy diagram"
      read={[['species', `${name} (${e} electrons)`], [<>N<sub>b</sub>, N<sub>a</sub></>, `${Nb}, ${Na}`], ['bond order (Nb − Na)/2', fmt(bo, 3), bo > 0 ? 'ok' : 'bad'], ['magnetism', unp ? `paramagnetic (${unp} unpaired)` : 'diamagnetic', unp ? 'warn' : undefined]]}
      controls={<Slider label="Number of electrons" value={e} min={2} max={20} step={1} onChange={setE} />}
      note={mixed ? '14 electrons or fewer (B₂, C₂, N₂): 2s–2p mixing puts σ2p above π2p.' : 'More than 14 electrons (O₂, F₂): σ2p lies below π2p.'}>
      <text x={20} y={18} className="dg-label small muted">energy ↑</text>
      {filled.map((l, i) => {
        const y = 280 - i * 30, w = 26, x0 = l.deg === 1 ? 200 : 172;
        return (
          <g key={l.name}>
            {Array.from({ length: l.deg }, (_, j) => {
              const x = x0 + j * (w + 4), up = l.n > j, dn = l.n > l.deg + j;
              return <g key={j}><line x1={x} x2={x + w} y1={y} y2={y} className={l.b ? 'dg-c1' : 'dg-c2'} strokeWidth={2.5} />{up && <text x={x + 6} y={y - 4} className="dg-text-1" fontWeight={700}>↑</text>}{dn && <text x={x + 14} y={y - 4} className="dg-text-2" fontWeight={700}>↓</text>}</g>;
            })}
            <text x={150} y={y + 4} textAnchor="end" className={l.b ? 'dg-text-1' : 'dg-text-2'}>{l.name}</text>
            <text x={270} y={y + 4} className="dg-label small muted">{l.b ? 'bonding' : 'antibonding'}</text>
          </g>
        );
      })}
    </Frame>
  );
}

// ---------- octahedral crystal-field splitting ----------
export function CFS({ v }: { v: V }) {
  const [d, setD] = useState(val(v, 'd', 6)), [spin, setSpin] = useState<'high' | 'low'>(val(v, 'strong', 0) ? 'low' : 'high');
  // Order in which electrons enter the five orbitals (0-2 t2g, 3-4 eg); a second visit means pairing.
  const order = spin === 'high' ? [0, 1, 2, 3, 4, 0, 1, 2, 3, 4] : [0, 1, 2, 0, 1, 2, 3, 4, 3, 4];
  const occ = [0, 0, 0, 0, 0]; order.slice(0, d).forEach((o) => occ[o]++);
  const t = occ[0] + occ[1] + occ[2], eg = occ[3] + occ[4], unp = occ.filter((o) => o === 1).length;
  const cfse = -0.4 * t + 0.6 * eg, pairsExtra = spin === 'low' && d >= 4 && d <= 7; // low spin pays extra pairing energy
  const box = (x: number, y: number, n: number, k: number) => <g key={k}><line x1={x} x2={x + 40} y1={y} y2={y} className="dg-part" />{n > 0 && <text x={x + 10} y={y - 5} className="dg-text-1" fontWeight={700}>↑</text>}{n > 1 && <text x={x + 22} y={y - 5} className="dg-text-2" fontWeight={700}>↓</text>}</g>;
  return (
    <Frame view="0 0 440 230" label="Octahedral crystal-field splitting"
      read={[['configuration', `t₂g${sup(t)} eg${sup(eg)}`], ['CFSE', `${fmt(cfse, 2)} Δo${pairsExtra ? ' + pairing' : ''}`], ['unpaired', String(unp), unp ? 'warn' : 'ok'], ['μ = √(n(n+2))', `${fmt(Math.sqrt(unp * (unp + 2)), 3)} BM`]]}
      controls={<>
        <Slider label="d electrons" value={d} min={1} max={10} step={1} onChange={setD} show={(x) => `d${sup(x)}`} />
        <Toggle label="Ligand field" value={spin} onChange={setSpin} options={[['high', 'Weak field (high spin)'], ['low', 'Strong field (low spin)']]} />
      </>}
      note="Weak field (Δo < P): one electron in each of the five orbitals before pairing. Strong field (Δo > P): fill t₂g first. The choice only matters for d⁴ to d⁷.">
      <line x1={30} x2={110} y1={120} y2={120} className="dg-part" />
      <text x={70} y={142} textAnchor="middle" className="dg-label small">free ion (5 d)</text>
      <line x1={110} x2={170} y1={120} y2={60} className="dg-grid dg-dash" /><line x1={110} x2={170} y1={120} y2={168} className="dg-grid dg-dash" />
      <line x1={170} x2={330} y1={120} y2={120} className="dg-axis dg-dash" />
      {[3, 4].map((k, i) => box(200 + i * 50, 60, occ[k], k))}
      {[0, 1, 2].map((k, i) => box(175 + i * 50, 168, occ[k], k))}
      <text x={340} y={64} className="dg-label b">eg  +0.6 Δo</text>
      <text x={340} y={172} className="dg-label b">t₂g  −0.4 Δo</text>
      <Arrow from={[390, 120]} to={[390, 62]} cls="dg-arrow ink" /><Arrow from={[390, 120]} to={[390, 166]} cls="dg-arrow ink" />
      <text x={398} y={124} className="dg-label">Δo</text>
    </Frame>
  );
}

// ---------- pH scale ----------
const PH_COL = ['#e11d48', '#f43f5e', '#f97316', '#fb923c', '#facc15', '#fde047', '#a3e635', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1', '#7c3aed', '#6d28d9', '#581c87'];
export function PH({ v }: { v: V }) {
  const [H, setH] = useState(val(v, 'H', 1e-7));
  const pH = -Math.log10(H), OH = 1e-14 / H, x = (p: number) => 30 + (p / 14) * 380;
  const kind = pH < 6.995 ? 'acidic' : pH > 7.005 ? 'basic' : 'neutral';
  return (
    <Frame view="0 0 440 130" label="pH scale"
      read={[['[H⁺]', `${fmt(H, 3)} mol/L`], ['pH = −log[H⁺]', fmt(pH, 4), 'ok'], ['[OH⁻] = 10⁻¹⁴/[H⁺]', `${fmt(OH, 3)} mol/L`], ['pOH = 14 − pH', fmt(14 - pH, 4)], ['solution', kind]]}
      controls={<Slider label="[H⁺]" value={H} min={1e-14} max={1} log onChange={setH} show={(h) => `${fmt(h, 3)} M`} />}
      note="Each step of 1 on the pH scale is a factor of 10 in [H⁺]. At 25 °C, pH + pOH = 14.">
      <defs><linearGradient id="dg-ph">{PH_COL.map((c, i) => <stop key={i} offset={i / 14} stopColor={c} />)}</linearGradient></defs>
      <rect x={30} y={50} width={380} height={24} rx={4} fill="url(#dg-ph)" />
      {Array.from({ length: 15 }, (_, i) => <text key={i} x={x(i)} y={92} textAnchor="middle" className="dg-label small">{i}</text>)}
      <polygon points={`${x(clamp(pH, 0, 14))},48 ${x(clamp(pH, 0, 14)) - 7},34 ${x(clamp(pH, 0, 14)) + 7},34`} style={{ fill: 'var(--ink)' }} />
      <text x={x(clamp(pH, 0, 14))} y={28} textAnchor="middle" className="dg-label b">pH {fmt(pH, 4)}</text>
      <text x={30} y={112} className="dg-label small muted">acidic</text><text x={220} y={112} textAnchor="middle" className="dg-label small muted">neutral</text><text x={410} y={112} textAnchor="end" className="dg-label small muted">basic</text>
    </Frame>
  );
}

// ---------- Daniell cell with Nernst equation ----------
export function Cell({ v }: { v: V }) {
  const [zn, setZn] = useState(val(v, 'zn', 1)), [cu, setCu] = useState(val(v, 'cu', 1));
  const clock = useClock();
  const Q = zn / cu, E = 1.1 - (0.0591 / 2) * Math.log10(Q), dG = (-2 * 96485 * E) / 1000;
  const beaker = (x: number, cls: string, rod: string, ion: string, conc: number) => (
    <g>
      <path d={`M${x},90 v110 a10,10 0 0 0 10,10 h100 a10,10 0 0 0 10,-10 v-110`} fill="none" className="dg-axis" strokeWidth={2} />
      <rect x={x + 2} y={120} width={116} height={88} className={cls} style={{ fillOpacity: clamp(0.2 + 0.25 * Math.log10(conc * 10), 0.08, 0.6) * 2 }} />
      <rect x={x + 40} y={60} width={16} height={120} style={{ fill: rod }} />
      <text x={x + 60} y={196} textAnchor="middle" className="dg-label small">{ion} {fmt(conc, 3)} M</text>
    </g>
  );
  return (
    <Frame view="0 0 520 240" label="Daniell cell" clock={clock}
      read={[['E°cell = 0.34 − (−0.76)', '1.10 V'], ['Q = [Zn²⁺]/[Cu²⁺]', fmt(Q, 3)], ['E = E° − (0.0591/2) log Q', `${fmt(E, 4)} V`, 'ok'], ['ΔG = −nFE', `${fmt(dG, 4)} kJ/mol`]]}
      controls={<>
        <Slider label="[Zn²⁺]" value={zn} min={1e-4} max={10} log onChange={setZn} show={(x) => `${fmt(x, 3)} M`} />
        <Slider label="[Cu²⁺]" value={cu} min={1e-4} max={10} log onChange={setCu} show={(x) => `${fmt(x, 3)} M`} />
      </>}
      note="Electrons (dots) leave the zinc anode through the wire to the copper cathode; the salt bridge lets ions move to keep both solutions neutral. At 298 K, n = 2.">
      {beaker(40, 'dg-fill-3', '#94a3b8', 'Zn²⁺', zn)}
      {beaker(360, 'dg-fill-1', '#c2703d', 'Cu²⁺', cu)}
      <path d="M140,150 V50 H380 V150" fill="none" className="dg-box" strokeWidth={14} style={{ stroke: 'var(--surface-2)' }} />
      <path d="M140,150 V50 H380 V150" fill="none" className="dg-axis" strokeWidth={1} />
      <text x={260} y={70} textAnchor="middle" className="dg-label small">salt bridge (KCl)</text>
      <Wire p={[[88, 60], [88, 20], [432, 20], [432, 60]]} />
      <Flow p={[[88, 60], [88, 20], [432, 20], [432, 60]]} t={clock.t} speed={45 * E} />
      <circle cx={260} cy={20} r={16} className="dg-mask" style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={260} y={24} textAnchor="middle" className="dg-label b" fontSize={10}>{fmt(E, 3)} V</text>
      <text x={60} y={232} className="dg-label b">Zn anode (−)</text>
      <text x={460} y={232} textAnchor="end" className="dg-label b">Cu cathode (+)</text>
    </Frame>
  );
}

// ---------- Beer–Lambert: light through a cell ----------
export function Cuvette({ v }: { v: V }) {
  const eps = val(v, 'eps', 3000);
  const [c, setC] = useState(val(v, 'c', 1.5e-4)), [l, setL] = useState(val(v, 'l', 1));
  const A = eps * c * l, T = 10 ** -A, w = 30 + l * 30;
  return (
    <Frame view="0 0 520 170" label="Light passing through a sample cell"
      read={[['A = εcl', fmt(A, 3), 'ok'], ['T = 10^(−A)', fmt(T, 3)], ['%T', `${fmt(100 * T, 3)} %`], ['ε', `${fmt(eps)} L mol⁻¹ cm⁻¹`]]}
      controls={<>
        <Slider label="Concentration c" value={c} min={1e-6} max={1e-3} log onChange={setC} show={(x) => `${fmt(x, 3)} mol/L`} />
        <Slider label="Path length l" value={l} min={0.5} max={5} step={0.1} onChange={setL} show={(x) => `${fmt(x)} cm`} />
      </>}
      note="Absorbance grows in a straight line with c and l; the light that gets through falls exponentially. Double c and A doubles, but T is squared.">
      <rect x={20} y={55} width={40} height={50} rx={6} className="dg-box" /><text x={40} y={124} textAnchor="middle" className="dg-label small">lamp</text>
      <rect x={60} y={70} width={200 - w / 2} height={20} className="dg-fill-4" style={{ fillOpacity: 1 }} />
      <rect x={260 - w / 2} y={40} width={w} height={80} rx={4} className="dg-fill-1" style={{ fillOpacity: clamp(0.15 + A / 1.5, 0.15, 0.95), stroke: 'var(--accent)' }} />
      <rect x={260 + w / 2} y={70} width={200 - w / 2} height={20} className="dg-fill-4" style={{ fillOpacity: clamp(T, 0.02, 1) }} />
      <rect x={460} y={55} width={40} height={50} rx={6} className="dg-box" /><text x={480} y={124} textAnchor="middle" className="dg-label small">detector</text>
      <text x={120} y={62} textAnchor="middle" className="dg-label">I₀</text>
      <text x={400} y={62} textAnchor="middle" className="dg-label">I = {fmt(100 * T, 3)}% of I₀</text>
      <line x1={260 - w / 2} x2={260 + w / 2} y1={140} y2={140} className="dg-axis" />
      <text x={260} y={156} textAnchor="middle" className="dg-label small">l = {fmt(l)} cm</text>
    </Frame>
  );
}

// ---------- TLC plate ----------
export function TLC({ v }: { v: V }) {
  const front = val(v, 'front', 6);
  const clock = useClock();
  const [f, setF] = useState(1);
  const frac = clock.playing ? Math.min(1, (clock.t % 7) / 6) : f;
  const cm = 30, base = 220, now = front * frac;
  const spots: [number, string, string][] = [[0.25, 'var(--accent)', 'A'], [0.6, 'var(--bad)', 'B'], [0.85, 'var(--ok)', 'C']];
  return (
    <Frame view="0 0 440 250" label="Thin-layer chromatography plate" clock={clock}
      read={[['solvent front', `${fmt(now, 3)} cm`], ...spots.map(([rf, , n]) => [`spot ${n}: distance`, `${fmt(rf * now, 2)} cm`] as Row), ...spots.map(([rf, , n]) => [`Rf of ${n}`, fmt(rf, 2), n === 'B' ? 'ok' : undefined] as Row)]}
      controls={<Slider label="How far the run has gone" value={frac} min={0} max={1} step={0.01} onChange={(x) => { clock.setPlaying(false); setF(x); }} show={(x) => `${Math.round(x * 100)} %`} />}
      note="Spot B moves 0.60 as far as the solvent at every moment, so its Rf is the same whenever you measure it.">
      <rect x={140} y={20} width={160} height={225} rx={4} className="dg-box" />
      <rect x={141} y={base - now * cm} width={158} height={now * cm + 24} className="dg-fill-1" style={{ fillOpacity: 0.35 }} />
      <line x1={140} x2={300} y1={base} y2={base} className="dg-axis dg-dash" />
      <line x1={140} x2={300} y1={base - now * cm} y2={base - now * cm} className="dg-c1" />
      <text x={306} y={base - now * cm + 4} className="dg-text-1">solvent front</text>
      <text x={306} y={base + 4} className="dg-label small">start line</text>
      {spots.map(([rf, col, n], i) => <g key={n}><ellipse cx={175 + i * 45} cy={base - rf * now * cm} rx={9} ry={6} style={{ fill: col, opacity: 0.85 }} /><text x={175 + i * 45} y={base + 18} textAnchor="middle" className="dg-label small">{n}</text></g>)}
      <line x1={110} x2={110} y1={base} y2={base - front * cm} className="dg-axis" />
      {Array.from({ length: Math.floor(front) + 1 }, (_, k) => <g key={k}><line x1={104} x2={110} y1={base - k * cm} y2={base - k * cm} className="dg-axis" /><text x={100} y={base - k * cm + 4} textAnchor="end" className="dg-label small muted">{k}</text></g>)}
      <text x={100} y={base - front * cm - 10} textAnchor="end" className="dg-label small muted">cm</text>
    </Frame>
  );
}

// ---------- reaction energy profile with a catalyst ----------
export function Profile({ v }: { v: V }) {
  const [Ea, setEa] = useState(val(v, 'Ea', 75)), [dH, setDH] = useState(val(v, 'dH', -40)), [drop, setDrop] = useState(val(v, 'drop', 20)), [T, setT] = useState(val(v, 'T', 298));
  const [cat, setCat] = useState<'on' | 'off'>('on');
  const top = Math.max(Ea, dH + 5), Ec = Math.max(top - drop, Math.max(0, dH) + 2);
  const emax = 160, emin = -110, Y = (e: number) => 30 + ((emax - e) / (emax - emin)) * 190;
  const curve = (peak: number) => Array.from({ length: 101 }, (_, i) => {
    const x = i / 100; let e: number;
    if (x < 0.15) e = 0; else if (x < 0.5) e = (peak * (1 - Math.cos((Math.PI * (x - 0.15)) / 0.35))) / 2;
    else if (x < 0.85) e = dH + ((peak - dH) * (1 + Math.cos((Math.PI * (x - 0.5)) / 0.35))) / 2; else e = dH;
    return `${50 + x * 380},${Y(e)}`;
  }).join(' ');
  const ratio = Math.exp(((top - Ec) * 1000) / (R * T));
  return (
    <Frame view="0 0 480 240" label="Reaction energy profile"
      read={[[<>E<sub>a</sub> (no catalyst)</>, `${fmt(top)} kJ/mol`], ...(cat === 'on' ? [[<>E<sub>a</sub> with catalyst</>, `${fmt(Ec)} kJ/mol`, 'ok'] as Row, ['k(cat) / k = e^(ΔEa/RT)', fmt(ratio, 3), 'ok'] as Row] : []), ['ΔH (same either way)', `${fmt(dH)} kJ/mol`, dH < 0 ? undefined : 'warn'], [<>E<sub>a</sub> of the reverse reaction</>, `${fmt(top - dH)} kJ/mol`]]}
      controls={<>
        <Toggle label="Catalyst" value={cat} onChange={setCat} options={[['off', 'No catalyst'], ['on', 'With catalyst']]} />
        <Slider label={<>Activation energy E<sub>a</sub></>} value={Ea} min={10} max={150} step={1} onChange={setEa} show={(x) => `${x} kJ/mol`} />
        <Slider label="ΔH" value={dH} min={-100} max={60} step={1} onChange={setDH} show={(x) => `${x} kJ/mol`} />
        {cat === 'on' && <Slider label={<>Catalyst lowers E<sub>a</sub> by</>} value={drop} min={0} max={60} step={1} onChange={setDrop} show={(x) => `${x} kJ/mol`} />}
        {cat === 'on' && <Slider label="Temperature T" value={T} min={250} max={600} step={1} onChange={setT} show={(x) => `${x} K`} />}
      </>}
      note="The catalyst gives a lower hill but the same start and end levels, so ΔH and the equilibrium are unchanged.">
      <line x1={40} x2={40} y1={20} y2={225} className="dg-axis" /><line x1={40} x2={440} y1={225} y2={225} className="dg-axis" />
      <text x={34} y={20} textAnchor="end" className="dg-label small muted">E</text>
      <text x={440} y={238} textAnchor="end" className="dg-label small muted">reaction progress →</text>
      <polyline points={curve(top)} className="dg-part" />
      {cat === 'on' && <polyline points={curve(Ec)} className="dg-c3 dg-dash" />}
      <line x1={50} x2={240} y1={Y(0)} y2={Y(0)} className="dg-grid" />
      <Arrow from={[200, Y(0)]} to={[200, Y(top)]} cls="dg-arrow bad" />
      <text x={194} y={Y(top / 2)} textAnchor="end" className="dg-text-2" fontWeight={700}>Ea</text>
      {cat === 'on' && <><Arrow from={[226, Y(0)]} to={[226, Y(Ec)]} cls="dg-arrow ok" /><text x={232} y={Y(Ec / 2) + 14} className="dg-text-3" fontWeight={700}>Ea(cat)</text></>}
      <line x1={330} x2={440} y1={Y(0)} y2={Y(0)} className="dg-grid dg-dash" />
      <Arrow from={[400, Y(0)]} to={[400, Y(dH)]} cls="dg-arrow warn" />
      <text x={406} y={(Y(0) + Y(dH)) / 2 + 4} className="dg-text-4" fontWeight={700}>ΔH</text>
      <text x={60} y={Y(0) - 6} className="dg-label small">reactants</text>
      <text x={430} y={Y(dH) + 14} textAnchor="end" className="dg-label small">products</text>
    </Frame>
  );
}

// ---------- Carnot engine ----------
export function Carnot({ v }: { v: V }) {
  const [Th, setTh] = useState(val(v, 'Th', 500)), [Tc, setTc] = useState(val(v, 'Tc', 300));
  const clock = useClock();
  const tc = Math.min(Tc, Th - 1), eta = 1 - tc / Th, Qh = 1000, W = eta * Qh, Qc = Qh - W;
  const w = (q: number) => 4 + (q / Qh) * 30;
  return (
    <Frame view="0 0 440 250" label="Carnot heat engine" clock={clock}
      read={[['η = 1 − Tc/Th', `${fmt(eta * 100, 3)} %`, 'ok'], ['heat in Qh', `${Qh} J`], ['work out W = ηQh', `${fmt(W, 3)} J`], ['heat to sink Qc', `${fmt(Qc, 3)} J`]]}
      controls={<>
        <Slider label={<>Hot source T<sub>h</sub></>} value={Th} min={300} max={1500} step={10} onChange={setTh} show={(x) => `${x} K`} />
        <Slider label={<>Cold sink T<sub>c</sub></>} value={tc} min={200} max={Th - 10} step={10} onChange={setTc} show={(x) => `${x} K`} />
      </>}
      note="Arrow widths are to scale for every 1000 J taken from the hot source. Only Tc = 0 K would give 100 %, which the third law rules out.">
      <rect x={110} y={10} width={220} height={40} rx={8} className="dg-fill-2" style={{ stroke: 'var(--bad)' }} />
      <text x={220} y={35} textAnchor="middle" className="dg-label b">hot source Th = {Th} K</text>
      <rect x={110} y={200} width={220} height={40} rx={8} className="dg-fill-1" style={{ stroke: 'var(--accent)' }} />
      <text x={220} y={225} textAnchor="middle" className="dg-label b">cold sink Tc = {tc} K</text>
      <line x1={220} x2={220} y1={50} y2={100} className="dg-c2" strokeWidth={w(Qh)} style={{ strokeOpacity: 0.6 }} />
      <line x1={220} x2={220} y1={150} y2={200} className="dg-c1" strokeWidth={w(Qc)} style={{ strokeOpacity: 0.6 }} />
      <line x1={250} x2={380} y1={125} y2={125} className="dg-c3" strokeWidth={w(W)} style={{ strokeOpacity: 0.6 }} />
      <Flow p={[[220, 50], [220, 100]]} t={clock.t} speed={30} r={2.5} cls="dg-e" />
      <Flow p={[[220, 150], [220, 200]]} t={clock.t} speed={30} r={2.5} cls="dg-e" />
      <Flow p={[[250, 125], [380, 125]]} t={clock.t} speed={30} r={2.5} cls="dg-e" />
      <circle cx={220} cy={125} r={28} className="dg-box" style={{ stroke: 'var(--ink)' }} />
      <text x={220} y={129} textAnchor="middle" className="dg-label b">engine</text>
      <text x={232} y={80} className="dg-label">Qh</text><text x={232} y={180} className="dg-label">Qc</text>
      <text x={390} y={129} className="dg-text-3" fontWeight={700}>W</text>
    </Frame>
  );
}

// ---------- phase diagram of water ----------
const Tt = 273.16, pt = 0.006037;
const lnpv = (T: number) => { // through the triple point, the normal boiling point and the critical point (ln p linear in 1/T)
  const [a, b] = T < 373.15 ? [[Tt, pt], [373.15, 1]] : [[373.15, 1], [647.1, 218]];
  const k = Math.log(b[1] / a[1]) / (1 / a[0] - 1 / b[0]);
  return Math.log(a[1]) - k * (1 / T - 1 / a[0]);
};
const lnps = (T: number) => Math.log(pt) - 6140 * (1 / T - 1 / Tt);
const Tfus = (p: number) => 0.01 - 0.0074 * (p - pt); // °C
export function Phase({ v }: { v: V }) {
  const [T, setT] = useState(val(v, 'T', 25)), [p, setP] = useState(val(v, 'p', 1));
  const K = T + 273.15, lp = Math.log10(p);
  const X = (t: number) => 60 + ((t + 50) / 450) * 430, Yp = (l: number) => 230 - ((l + 4) / 7) * 210;
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) < tol;
  let phases: string[];
  if (near(T, 0.01, 1.5) && near(lp, Math.log10(pt), 0.1)) phases = ['ice', 'water', 'vapour'];
  else if (T > 374 && p > 218) phases = ['supercritical fluid'];
  else if (p > pt && near(T, Tfus(p), 1)) phases = ['ice', 'water'];
  else if (T >= 0.01 && T <= 374 && near(lp, lnpv(K) / Math.LN10, 0.06)) phases = ['water', 'vapour'];
  else if (T < 0.01 && near(lp, lnps(K) / Math.LN10, 0.06)) phases = ['ice', 'vapour'];
  else {
    const boundary = T < 0.01 ? lnps(K) : T <= 374 ? lnpv(K) : Math.log(218);
    phases = Math.log(p) < boundary ? ['vapour'] : T < Tfus(p) ? ['ice'] : ['water'];
  }
  const P = phases.length, F = phases[0] === 'supercritical fluid' ? 2 : 3 - P;
  const line = (ts: number[], f: (t: number) => number) => ts.map((t) => `${X(t)},${Yp(f(t))}`).join(' ');
  const range = (a: number, b: number, n = 60) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  const go = (t: number, q: number) => { setT(t); setP(q); };
  return (
    <Frame view="0 0 520 260" label="Phase diagram of water"
      read={[['phases present', phases.join(' + '), P === 3 ? 'bad' : P === 2 ? 'warn' : 'ok'], ['P', String(P)], ['F = C − P + 2 = 3 − P', `${F} (${['invariant', 'univariant', 'bivariant'][F]})`]]}
      controls={<>
        <Slider label="Temperature" value={T} min={-50} max={400} step={0.5} onChange={setT} show={(x) => `${fmt(x, 4)} °C`} />
        <Slider label="Pressure" value={p} min={1e-4} max={1000} log onChange={setP} show={(x) => `${fmt(x, 3)} atm`} />
        <div className="dg-bar">
          <button type="button" className="small" onClick={() => go(0.01, pt)}>Triple point O</button>
          <button type="button" className="small" onClick={() => go(100, 1)}>Boiling at 1 atm</button>
          <button type="button" className="small" onClick={() => go(0, 1)}>Melting at 1 atm</button>
          <button type="button" className="small" onClick={() => go(374, 218)}>Critical point</button>
        </div>
      </>}
      note="Schematic, with pressure on a log scale. The fusion curve OC leans slightly to the left: more pressure, lower melting point.">
      <line x1={60} x2={490} y1={230} y2={230} className="dg-axis" /><line x1={60} x2={60} y1={20} y2={230} className="dg-axis" />
      {[-4, -2, 0, 2].map((l) => <text key={l} x={54} y={Yp(l) + 4} textAnchor="end" className="dg-label small muted">10{sup(l)}</text>)}
      {[0, 100, 200, 300, 400].map((t) => <text key={t} x={X(t)} y={244} textAnchor="middle" className="dg-label small muted">{t} °C</text>)}
      <text x={20} y={16} className="dg-label small muted">p (atm)</text>
      <polyline points={line(range(0.01, 374), (t) => lnpv(t + 273.15) / Math.LN10)} className="dg-c1" />
      <polyline points={line(range(-50, 0.01), (t) => lnps(t + 273.15) / Math.LN10)} className="dg-c3" />
      <polyline points={`${X(0.01)},${Yp(Math.log10(pt))} ${X(Tfus(1000))},${Yp(3)}`} className="dg-c2" />
      <circle cx={X(374)} cy={Yp(Math.log10(218))} r={4} style={{ fill: 'var(--accent)' }} />
      <text x={X(0.01) + 6} y={Yp(Math.log10(pt)) + 14} className="dg-label b">O</text>
      <text x={X(374) - 6} y={Yp(Math.log10(218)) - 8} textAnchor="end" className="dg-text-1" fontWeight={700}>A (critical)</text>
      <text x={X(-48)} y={Yp(lnps(225) / Math.LN10) + 16} className="dg-text-3" fontWeight={700}>B</text>
      <text x={X(Tfus(1000)) - 6} y={Yp(3) + 12} textAnchor="end" className="dg-text-2" fontWeight={700}>C</text>
      <text x={X(-30)} y={Yp(1)} className="dg-label b">ice</text>
      <text x={X(150)} y={Yp(2)} className="dg-label b">water</text>
      <text x={X(220)} y={Yp(-2.5)} className="dg-label b">vapour</text>
      <circle cx={X(T)} cy={Yp(lp)} r={6} style={{ fill: 'var(--warn)', stroke: 'var(--ink)' }} />
    </Frame>
  );
}

// ---------- EDTA titration for hardness ----------
export function Edta({ v }: { v: V }) {
  const ppm = val(v, 'ppm', 300), Vs = val(v, 'Vs', 50), M = val(v, 'M', 0.01);
  const Ve = (ppm * Vs) / (100 * M * 1000); // mL of EDTA at the end point
  const [Vadd, setV] = useState(0);
  const done = Vadd >= Ve - 1e-9, left = Math.max(0, 1 - Vadd / Ve);
  const mix = clamp((Vadd - (Ve - 0.6)) / 0.6, 0, 1); // colour turns over the last 0.6 mL
  const col = `color-mix(in srgb, #2563eb ${Math.round(mix * 100)}%, #9f1239)`;
  return (
    <Frame view="0 0 440 250" label="EDTA titration of hard water"
      read={[['EDTA added', `${fmt(Vadd, 3)} mL`], ['moles EDTA', fmt((Vadd / 1000) * M, 3)], ['Ca²⁺/Mg²⁺ still free', `${fmt(left * 100, 3)} %`], ['colour', done ? 'blue: end point' : mix > 0 ? 'turning purple' : 'wine red', done ? 'ok' : undefined], ...(done ? [['hardness', `${fmt(Ve, 3)} mL × ${M} M × 100 × 1000 / ${Vs} = ${fmt(ppm, 3)} ppm`, 'ok'] as Row] : [])]}
      controls={<Slider label="EDTA added from the burette" value={Vadd} min={0} max={Math.ceil(Ve * 1.6)} step={0.1} onChange={setV} show={(x) => `${fmt(x, 3)} mL`} />}
      note={`${Vs} mL of hard water, buffered at pH 10 with EBT indicator, titrated with ${M} M EDTA. Watch for the sharp change from wine red to blue.`}>
      <rect x={200} y={10} width={20} height={130} rx={3} className="dg-box" />
      <rect x={202} y={12 + (Vadd / Math.ceil(Ve * 1.6)) * 120} width={16} height={128 - (Vadd / Math.ceil(Ve * 1.6)) * 120} className="dg-fill-1" />
      <line x1={210} x2={210} y1={140} y2={160} className="dg-part" />
      <text x={228} y={30} className="dg-label small">burette: EDTA</text>
      <path d="M190,165 h40 v20 l45,55 h-130 l45,-55 Z" className="dg-box" style={{ stroke: 'var(--ink)' }} />
      <path d={`M160,210 h100 l15,30 h-130 Z`} style={{ fill: col }} />
      <text x={290} y={230} className="dg-label small">{Vs} mL sample + EBT</text>
    </Frame>
  );
}
