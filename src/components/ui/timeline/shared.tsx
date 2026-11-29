import type { Experience } from '../../../data/experience'

export const PILL_CLASS =
  'inline-block px-3 py-[4px] rounded-full text-[0.7rem] font-[500] tracking-[0.02em] leading-[1.3] border border-[#d2d2d7] text-[#6e6e73]'

export function Highlights({ items }: { items: string[] }) {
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

export function Technologies({ items }: { items: string[] }) {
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

/* Description + highlights + technology pills — the shared entry body.
   Every variant renders this exact markup so the reading order and the
   65ch measure stay identical across presentations. */
export function EntryBody({ exp }: { exp: Experience }) {
  return (
    <>
      <p className="text-[0.9rem] leading-[1.6] text-[#1d1d1f] prose-width">
        {exp.description}
      </p>
      {exp.highlights && exp.highlights.length > 0 ? (
        <Highlights items={exp.highlights} />
      ) : null}
      {exp.technologies && exp.technologies.length > 0 ? (
        <Technologies items={exp.technologies} />
      ) : null}
    </>
  )
}
