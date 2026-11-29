import ScrollReveal from './ScrollReveal'
import type { Experience } from '../../data/experience'

export type TimelineVariant = 'ledger' | 'timeline'

export interface TimelineProps {
  entries: Experience[]
  variant?: TimelineVariant
}

const DEFAULT_VARIANT: TimelineVariant = 'ledger'

/* Read the variant straight from the URL so the correct layout renders on the
   first paint — no state, no effect, no flash of the wrong variant.
   Contract: ?exp=timeline → timeline, ?exp=ledger (or absent) → ledger. */
function readVariantFromUrl(): TimelineVariant {
  if (typeof window === 'undefined') return DEFAULT_VARIANT
  const param = new URLSearchParams(window.location.search).get('exp')
  return param === 'timeline' ? 'timeline' : DEFAULT_VARIANT
}

const PILL_CLASS =
  'inline-block px-3 py-[4px] rounded-full text-[0.7rem] font-[500] tracking-[0.02em] leading-[1.3] border border-[#d2d2d7] text-[#6e6e73]'

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1 prose-width">
      {items.map((h, j) => (
        <li key={j} className="text-[0.85rem] leading-[1.5] text-[#424245] flex gap-2">
          <span className="text-[#0071e3] mt-0.5 shrink-0">→</span>
          <span>{h}</span>
        </li>
      ))}
    </ul>
  )
}

function Technologies({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {items.map((tech) => (
        <span key={tech} className={PILL_CLASS}>
          {tech}
        </span>
      ))}
    </div>
  )
}

/* Variant A — "ledger": 12-column editorial row, hairline separated */
function LedgerRow({ exp, index }: { exp: Experience; index: number }) {
  return (
    <ScrollReveal
      delay={index}
      className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4 py-10 border-b border-[#d2d2d7] first:pt-0 last:border-b-0 last:pb-0"
    >
      <div className="lg:col-span-4">
        <div className="font-display text-[1.35rem] lg:text-[1.5rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
          {exp.title}
        </div>
        <div className="text-[0.95rem] text-[#6e6e73] mt-1">{exp.organization}</div>
        <div className="lg:hidden font-mono text-[0.7rem] tracking-[0.03em] text-[#6e6e73] mt-2">
          {exp.date.start} — {exp.date.end}
        </div>
      </div>

      <div className="lg:col-span-6">
        <p className="text-[0.9rem] leading-[1.6] text-[#1d1d1f] prose-width">
          {exp.description}
        </p>
        {exp.highlights && exp.highlights.length > 0 ? (
          <Highlights items={exp.highlights} />
        ) : null}
        {exp.technologies && exp.technologies.length > 0 ? (
          <Technologies items={exp.technologies} />
        ) : null}
      </div>

      <div className="hidden lg:block lg:col-span-2 text-right font-mono text-[0.7rem] tracking-[0.03em] text-[#6e6e73]">
        {exp.date.start} — {exp.date.end}
      </div>
    </ScrollReveal>
  )
}

/* Variant C — "timeline": refined single-column list, hairline separated */
function TimelineRow({ exp, index }: { exp: Experience; index: number }) {
  return (
    <ScrollReveal
      delay={index}
      className="py-8 border-b border-[#d2d2d7] last:border-b-0 last:pb-0"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="flex flex-wrap items-baseline">
          <span className="font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
            {exp.title}
          </span>
          <span className="text-[0.9rem] text-[#6e6e73] ml-4">{exp.organization}</span>
        </div>
        <span className="font-mono text-[0.7rem] tracking-[0.03em] text-[#6e6e73]">
          {exp.date.start} — {exp.date.end}
        </span>
      </div>

      <p className="text-[0.9rem] leading-[1.6] text-[#1d1d1f] prose-width mt-3">
        {exp.description}
      </p>
      {exp.highlights && exp.highlights.length > 0 ? (
        <Highlights items={exp.highlights} />
      ) : null}
      {exp.technologies && exp.technologies.length > 0 ? (
        <Technologies items={exp.technologies} />
      ) : null}
    </ScrollReveal>
  )
}

export default function Timeline({ entries, variant: variantProp }: TimelineProps) {
  const variant = variantProp ?? readVariantFromUrl()

  return (
    <>
      {entries.map((exp, i) =>
        variant === 'ledger' ? (
          <LedgerRow key={exp.id} exp={exp} index={i} />
        ) : (
          <TimelineRow key={exp.id} exp={exp} index={i} />
        ),
      )}
    </>
  )
}
