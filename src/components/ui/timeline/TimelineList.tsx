import ScrollReveal from '../ScrollReveal'
import type { Experience } from '../../../data/experience'
import { Highlights, Technologies } from './shared'

/* Variant C — "timeline": refined single-column list, hairline separated */
export default function TimelineList({ entries }: { entries: Experience[] }) {
  return (
    <>
      {entries.map((exp, index) => (
        <ScrollReveal
          key={exp.id}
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
      ))}
    </>
  )
}
