// Formatting helpers shared across the app.

/** Format a number as Indonesian Rupiah currency. */
export function formatCurrency(value) {
  const amount = Number(value) || 0
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

/** Format an ISO date string into a readable local date-time. */
export function formatDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** Truncate text to a maximum length, appending an ellipsis. */
export function truncate(text, max = 60) {
  if (!text) return ''
  return text.length > max ? `${text.slice(0, max)}…` : text
}
