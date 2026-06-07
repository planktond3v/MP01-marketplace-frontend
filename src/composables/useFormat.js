import { formatCurrency, formatDate, truncate } from '@/utils/format'

// Expose formatting helpers to components via a composable.
export function useFormat() {
  return { formatCurrency, formatDate, truncate }
}
