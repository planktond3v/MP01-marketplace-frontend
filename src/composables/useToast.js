import { reactive, readonly } from 'vue'

// Minimal global toast system shared across components.
const state = reactive({ toasts: [] })
let seq = 0

export function useToast() {
  function push(message, type = 'info', timeout = 3000) {
    const id = ++seq
    state.toasts.push({ id, message, type })
    if (timeout) {
      setTimeout(() => dismiss(id), timeout)
    }
    return id
  }

  function dismiss(id) {
    const idx = state.toasts.findIndex((t) => t.id === id)
    if (idx !== -1) state.toasts.splice(idx, 1)
  }

  return {
    toasts: readonly(state.toasts),
    success: (m) => push(m, 'success'),
    error: (m) => push(m, 'error'),
    info: (m) => push(m, 'info'),
    dismiss,
  }
}
