import type { DrawingSpec } from '@/content/types';
import { c4, cluster } from '@/engine/diagram';
import { Bars } from '@/ui/Bars';
import { Diagram } from '@/ui/Diagram';
import { SequenceDiagram } from '@/ui/SequenceDiagram';

export function Drawing({ spec, description }: { spec: DrawingSpec; description: string }) {
  if (!('kind' in spec)) return <Diagram diagram={cluster(spec)} description={description} />;
  if (spec.kind === 'c4') return <Diagram diagram={c4(spec)} description={description} />;
  if (spec.kind === 'bars') return <Bars bars={spec.bars} description={description} />;
  return <SequenceDiagram actors={spec.actors} messages={spec.messages} description={description} />;
}
