const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseMonthYear(value: string): { year: number; month: number } | null {
  const match = value.trim().match(/^([A-Za-z]{3})\s+(\d{4})$/)
  if (!match) return null
  const month = MONTHS.findIndex((m) => m.toLowerCase() === match[1].toLowerCase())
  if (month < 0) return null
  return { year: Number(match[2]), month }
}

/* How long the entry lasted, from two "Mon YYYY" dates. "Present" resolves
   to the current month, so an ongoing role keeps counting up. Returns null
   when either date cannot be parsed. */
export function getTenure(start: string, end: string): string | null {
  const from = parseMonthYear(start)
  if (!from) return null

  let to: { year: number; month: number }
  if (end.trim().toLowerCase() === 'present') {
    const now = new Date()
    to = { year: now.getFullYear(), month: now.getMonth() }
  } else {
    const parsed = parseMonthYear(end)
    if (!parsed) return null
    to = parsed
  }

  const months = (to.year - from.year) * 12 + (to.month - from.month)
  if (months <= 0) return null

  const years = Math.floor(months / 12)
  const rest = months % 12
  if (years === 0) return `${months} mo`
  if (rest === 0) return `${years} yr${years > 1 ? 's' : ''}`
  return `${years} yr${years > 1 ? 's' : ''} ${rest} mo`
}
