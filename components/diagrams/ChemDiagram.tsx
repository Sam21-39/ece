'use client';
import type { Graph } from '@/content/types';
import { Bands, Bohr, Carnot, Cell, CFS, Cuvette, Edta, Hydrogen, MO, PH, Phase, Profile, TLC } from './Chem';

export default function ChemDiagram({ g }: { g: Extract<Graph, { kind: 'chem' }> }) {
  const v = g.values;
  switch (g.preset) {
    case 'hydrogen': return <Hydrogen v={v} />;
    case 'bohr': return <Bohr v={v} />;
    case 'bands': return <Bands v={v} />;
    case 'mo': return <MO v={v} />;
    case 'cfs': return <CFS v={v} />;
    case 'ph': return <PH v={v} />;
    case 'cell': return <Cell v={v} />;
    case 'cuvette': return <Cuvette v={v} />;
    case 'tlc': return <TLC v={v} />;
    case 'profile': return <Profile v={v} />;
    case 'carnot': return <Carnot v={v} />;
    case 'phase': return <Phase v={v} />;
    case 'edta': return <Edta v={v} />;
  }
}
