/** Digits only, groups of 3 from the right separated by spaces (e.g. 1442 → "1 442"). */
export function formatGroupedDigits(digitChars: string): string {
  const d = digitChars.replace(/\D/g, '')
  if (!d) return ''
  const parts: string[] = []
  for (let i = d.length; i > 0; i -= 3) {
    parts.unshift(d.slice(Math.max(0, i - 3), i))
  }
  return parts.join(' ')
}
