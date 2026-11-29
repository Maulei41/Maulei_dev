import Ledger from './timeline/Ledger'
import Numbered from './timeline/Numbered'
import type { Experience } from '../../data/experience'

export { Highlights, PILL_CLASS, Technologies } from './timeline/shared'

/* Two presentations of the same timeline:
   - 'numbered' — the work timeline, led by a large display tenure
   - 'ledger'   — the education timeline, a plain hairline-separated ledger */
export type TimelineVariant = 'numbered' | 'ledger'

export interface TimelineProps {
  entries: Experience[]
  variant?: TimelineVariant
}

export default function Timeline({ entries, variant = 'numbered' }: TimelineProps) {
  if (variant === 'ledger') return <Ledger entries={entries} />

  return <Numbered entries={entries} />
}
