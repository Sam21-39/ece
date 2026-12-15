// Small hand-drawn icon set: 24px grid, 2px rounded strokes in currentColor, so icons follow the text colour
// and both themes for free. No 'use client': works in server and client components.
const P: Record<string, string[]> = {
  book: ['M5 18.5V5.5A2.5 2.5 0 0 1 7.5 3H19v13H7.5A2.5 2.5 0 0 0 5 18.5a2.5 2.5 0 0 0 2.5 2.5H19', 'M9 7.5h6'],
  flask: ['M9 3h6', 'M10 3v6l-5.2 9.1A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 9V3', 'M7.2 14h9.6'],
  zap: ['M13 2 4 14h7l-1 8 9-12h-7z'],
  sigma: ['M18 7V4H6l6.5 8L6 20h12v-3'],
  pen: ['M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z', 'M14.5 5.5l3 3'],
  camera: ['M3 8.5A2.5 2.5 0 0 1 5.5 6h2l1.5-2h6l1.5 2h2A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z', 'M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z'],
  lotus: ['M12 4c-2.1 2.4-3.2 5-3.2 7.4 0 2.5 1.1 4.3 3.2 5.6 2.1-1.3 3.2-3.1 3.2-5.6C15.2 9 14.1 6.4 12 4z', 'M12 17c-3.3 0-6.7-1.6-8.5-5.2 2.4-.6 4.6-.2 6.5 1', 'M12 17c3.3 0 6.7-1.6 8.5-5.2-2.4-.6-4.6-.2-6.5 1', 'M5 20.5h14'],
  scroll: ['M8 21h10a2 2 0 0 0 2-2V5', 'M6 3h11a2 2 0 0 1 2 2', 'M6 3a2 2 0 0 0-2 2v2h4', 'M8 5v14a2 2 0 0 1-4 0v-1', 'M11 8h5', 'M11 12h5'],
  bulb: ['M9 18h6', 'M10 21h4', 'M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1V16h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z'],
  target: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z', 'M12 11.5v1'],
  timer: ['M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16z', 'M12 9v4l2.5 2', 'M9.5 2h5'],
  calendar: ['M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3 10h18', 'M8 3v4', 'M16 3v4'],
  sun: ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2v2', 'M12 20v2', 'M4.9 4.9l1.4 1.4', 'M17.7 17.7l1.4 1.4', 'M2 12h2', 'M20 12h2', 'M4.9 19.1l1.4-1.4', 'M17.7 6.3l1.4-1.4'],
  moon: ['M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z'],
  file: ['M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z', 'M14 3v5h5', 'M9 13h6', 'M9 17h4'],
  chart: ['M4 4v16h16', 'M8 16v-4', 'M12 16V8', 'M16 16v-6'],
  trend: ['M3 17l6-6 4 4 8-8', 'M15 7h6v6'],
  layers: ['M12 3 2 8l10 5 10-5z', 'M2 12.5l10 5 10-5', 'M2 17l10 5 10-5'],
  cards: ['M5 7h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M7 3h12a2 2 0 0 1 2 2v12'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  x: ['M6 6l12 12', 'M18 6 6 18'],
  flame: ['M12 22c3.9 0 7-2.7 7-6.8 0-3.4-2.1-6-4.4-8.2.1 2.3-.8 3.8-2.2 4.3C12.6 8 11.4 5 9 2c0 3.6-4 6.3-4 11.3C5 18.6 8.1 22 12 22z'],
  trophy: ['M7 4h10v4a5 5 0 0 1-10 0z', 'M7 6H4.5a3 3 0 0 0 3 4', 'M17 6h2.5a3 3 0 0 1-3 4', 'M12 13v4', 'M8 21h8', 'M9.5 17h5l.5 4H9z'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M20 20l-3.8-3.8'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  list: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
  'chevron-up': ['M6 15l6-6 6 6'],
  'chevron-down': ['M6 9l6 6 6-6'],
  'chevron-right': ['M9 6l6 6-6 6'],
  'chevron-left': ['M15 6l-6 6 6 6'],
  user: ['M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M4 21a8 8 0 0 1 16 0'],
  lock: ['M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  unlock: ['M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z', 'M8 11V7a4 4 0 0 1 7.7-1.5'],
  sparkle: ['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z', 'M19 16v4', 'M17 18h4'],
  home: ['M3 11l9-7 9 7', 'M5 9.5V20h5v-6h4v6h5V9.5'],
  play: ['M7 4.5v15l12-7.5z'],
  pause: ['M8 5v14', 'M16 5v14'],
  refresh: ['M20 11a8 8 0 0 0-14.9-3', 'M4 4v4h4', 'M4 13a8 8 0 0 0 14.9 3', 'M20 20v-4h-4'],
  shuffle: ['M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 3.8C14.3 15 15.5 16 17.5 16H21', 'M3 16h3.5c1.4 0 2.4-.5 3.2-1.4', 'M14.3 8.4C15 7.5 16 7 17.5 7H21', 'M18 4l3 3-3 3', 'M18 13l3 3-3 3'],
  'arrow-right': ['M5 12h14', 'M13 6l6 6-6 6'],
  'arrow-left': ['M19 12H5', 'M11 6l-6 6 6 6'],
  grid: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  copy: ['M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z', 'M5 15H4.5A1.5 1.5 0 0 1 3 13.5V5a2 2 0 0 1 2-2h8.5A1.5 1.5 0 0 1 15 4.5V5'],
  printer: ['M7 9V3h10v6', 'M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2', 'M7 14h10v7H7z'],
};

export type IconName = keyof typeof P;

// name may also be a plain string from content (e.g. an emoji); unknown names render as text.
export default function Icon({ name, size = 20, className, label, stroke = 2 }: { name: string; size?: number; className?: string; label?: string; stroke?: number }) {
  const paths = P[name];
  if (!paths) return <span className={className} aria-hidden={label ? undefined : true} aria-label={label}>{name}</span>;
  return (
    <svg className={'icon' + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

// Circular progress: value 0..1. Children sit in the middle (a number, a tick, a percentage).
export function Ring({ value, size = 44, stroke = 4, tone = 'accent', children, label }: { value: number; size?: number; stroke?: number; tone?: 'accent' | 'ok' | 'medium'; children?: React.ReactNode; label?: string }) {
  const r = (size - stroke) / 2;
  const v = Math.max(0, Math.min(1, value || 0));
  return (
    <span className={'ring tone-' + tone} style={{ width: size, height: size }} role={label ? 'img' : undefined} aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" />
        <circle className="ring-fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" pathLength={100}
          strokeDasharray={`${v * 100} 100`} strokeLinecap={v > 0 && v < 1 ? 'round' : 'butt'} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      {children !== undefined && <span className="ring-in">{children}</span>}
    </span>
  );
}

// A short confetti-like burst for a passed test. Pure CSS; hidden when motion is reduced.
export function Burst() {
  return (
    <span className="burst" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--a': `${i * (360 / 14)}deg`, '--d': `${(i % 3) * 60}ms` } as React.CSSProperties} className={'b' + (i % 4)} />)}
    </span>
  );
}
