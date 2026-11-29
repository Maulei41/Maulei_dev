import ScrollReveal from '../ScrollReveal'
import type { Experience } from '../../../data/experience'
import { EntryBody } from './shared'
import { getTenure } from './tenure'

/* Variant F — "numbered": the ledger grid with a large display tenure
   ("4 mo", "1 yr 9 mo") stacked above the role title in the left column. */
export default function Numbered({ entries }: { entries: Experience[] }) {
  return (
    <>
      {entries.map((exp, index) => {
        const tenure = getTenure(exp.date.start, exp.date.end)

        return (
          <ScrollReveal
            key={exp.id}
            delay={index}
            className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4 py-10 border-b border-[#d2d2d7] first:pt-0 last:border-b-0 last:pb-0"
          >
            <div className="lg:col-span-4">
              {tenure ? (
                <div className="font-display text-[2.5rem] lg:text-[3rem] font-semibold leading-[1] tracking-[-0.03em] text-[#86868b] mb-3">
                  {tenure}
                </div>
              ) : null}
              <div className="font-display text-[1.35rem] lg:text-[1.5rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                {exp.title}
              </div>
              <div className="text-[0.95rem] text-[#6e6e73] mt-1">{exp.organization}</div>
              <div className="lg:hidden font-mono text-[0.7rem] tracking-[0.03em] text-[#6e6e73] mt-2">
                {exp.date.start} — {exp.date.end}
              </div>
            </div>

            <div className="lg:col-span-6">
              <EntryBody exp={exp} />
            </div>

            <div className="hidden lg:block lg:col-span-2 text-right font-mono text-[0.7rem] tracking-[0.03em] text-[#6e6e73]">
              {exp.date.start} — {exp.date.end}
            </div>
          </ScrollReveal>
        )
      })}
    </>
  )
}
