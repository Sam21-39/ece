'use client';
import type { Graph } from '@/content/types';
import { Bjt, Bridge, Led, OpAmp, PN, Zener } from './Electronics';
import { DcMotor, Earthing, Rccb, Rotating, Staircase, Transformer } from './Power';

export default function Device({ g }: { g: Extract<Graph, { kind: 'device' }> }) {
  const v = g.values;
  switch (g.preset) {
    case 'pn': return <PN v={v} />;
    case 'bridge': return <Bridge v={v} />;
    case 'zener': return <Zener v={v} />;
    case 'led': return <Led v={v} />;
    case 'bjt': return <Bjt v={v} />;
    case 'inverting': return <OpAmp v={v} inv />;
    case 'noninverting': return <OpAmp v={v} inv={false} />;
    case 'transformer': return <Transformer v={v} />;
    case 'dcmotor': return <DcMotor v={v} />;
    case 'rotating': return <Rotating v={v} />;
    case 'staircase': return <Staircase />;
    case 'rccb': return <Rccb v={v} />;
    case 'earthing': return <Earthing v={v} />;
  }
}
