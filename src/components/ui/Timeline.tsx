import Ledger from './timeline/Ledger'
import Numbered from './timeline/Numbered'
import Sticky from './timeline/Sticky'
import TimelineList from './timeline/TimelineList'
import type { Experience } from '../../data/experience'

export { Highlights, PILL_CLASS, Technologies } from './timeline/shared'

export type TimelineVariant = 'ledger' | 'timeline' | 'numbered' | 'sticky'

export interface TimelineProps {
  entries: Experience[]
  variant?: TimelineVariant
}

const DEFAULT_VARIANT: TimelineVariant = 'ledger'

function isTimelineVariant(value: string | null): value is TimelineVariant {
  return (
    value === 'ledger' ||
    value === 'timeline' ||
    value === 'numbered' ||
    value === 'sticky'
  )
}

/* Read the variant straight from the URL so the correct layout renders on the
   first paint — no state, no effect, no flash of the wrong variant.
   Contract: ?exp=ledger | timeline | numbered | sticky → that variant,
   anything else (or absent) → ledger. */
function readVariantFromUrl(): TimelineVariant {
  if (typeof window === 'undefined') return DEFAULT_VARIANT
  const param = new URLSearchParams(window.location.search).get('exp')
  return isTimelineVariant(param) ? param : DEFAULT_VARIANT
}

export default function Timeline({ entries, variant: variantProp }: TimelineProps) {
  const variant = variantProp ?? readVariantFromUrl()

  if (variant === 'timeline') return <TimelineList entries={entries} />
  if (variant === 'numbered') return <Numbered entries={entries} />
  if (variant === 'sticky') return <Sticky entries={entries} />

  return <Ledger entries={entries} />
}
