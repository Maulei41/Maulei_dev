import { useEffect, useRef, useState } from 'react'
import ScrollReveal from '../ScrollReveal'
import type { Experience } from '../../../data/experience'
import Ledger from './Ledger'
import { EntryBody } from './shared'
import { useMediaQuery } from '../useMediaQuery'

/* Sticky needs room to breathe and it is a motion effect, so it only runs on
   wide viewports for users who did not ask for reduced motion. Everywhere
   else the static ledger is rendered instead. */
const STICKY_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'

function StickyJourney({ entries }: { entries: Experience[] }) {
  const [active, setActive] = useState(0)
  const columnRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const column = columnRef.current
    if (!column) return

    const observer = new IntersectionObserver(
      (observed) => {
        observed.forEach((entry) => {
          if (!entry.isIntersecting) return
          const raw = entry.target.getAttribute('data-chapter')
          const index = raw === null ? -1 : Number(raw)
          if (index >= 0) setActive(index)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    column.querySelectorAll<HTMLElement>('[data-chapter]').forEach((chapter) => {
      observer.observe(chapter)
    })

    return () => observer.disconnect()
    // The entry list is static site data, so the chapters never change after mount.
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="grid">
            {entries.map((exp, index) => {
              const year = exp.date.start.match(/\d{4}/)?.[0]

              return (
                <div
                  key={exp.id}
                  className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                    index === active ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {year ? (
                    <div className="font-display text-[2.5rem] lg:text-[3rem] font-semibold leading-[1] tracking-[-0.03em] text-[#86868b] mb-3">
                      {year}
                    </div>
                  ) : null}
                  <div className="font-display text-[1.35rem] lg:text-[1.5rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                    {exp.title}
                  </div>
                  <div className="text-[0.95rem] text-[#6e6e73] mt-1">{exp.organization}</div>
                  <div className="font-mono text-[0.7rem] tracking-[0.03em] text-[#6e6e73] mt-2">
                    {exp.date.start} — {exp.date.end}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8" ref={columnRef}>
        {entries.map((exp, index) => (
          <div
            key={exp.id}
            data-chapter={index}
            className="min-h-[60vh] py-12 first:pt-0 border-b border-[#d2d2d7] last:border-b-0"
          >
            <ScrollReveal delay={index}>
              <EntryBody exp={exp} />
            </ScrollReveal>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Sticky({ entries }: { entries: Experience[] }) {
  const canUseSticky = useMediaQuery(STICKY_QUERY)

  if (!canUseSticky) return <Ledger entries={entries} />

  return <StickyJourney entries={entries} />
}
