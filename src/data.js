/**
 * Local-first IndexedDB data model.
 * id, company, role, url, resume, dateApplied, salary, notes, status,
 * createdAt, updatedAt
 */
export const COLUMNS = [
  { id: 'wishlist', title: 'Wishlist', accent: 'bg-slate-400' },
  { id: 'applied', title: 'Applied', accent: 'bg-blue-500' },
  { id: 'follow-up', title: 'Follow-up', accent: 'bg-violet-500' },
  { id: 'interview', title: 'Interview', accent: 'bg-amber-500' },
  { id: 'offer', title: 'Offer', accent: 'bg-emerald-500' },
  { id: 'rejected', title: 'Rejected', accent: 'bg-rose-500' },
]

export const STATUS_ACCENTS = Object.fromEntries(
  COLUMNS.map((column) => [column.id, column.accent]),
)

export const today = () => new Date().toISOString().slice(0, 10)

export function daysSince(date) {
  if (!date) return null
  const applied = new Date(`${date}T00:00:00`)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return Math.max(0, Math.floor((now - applied) / 86400000))
}
