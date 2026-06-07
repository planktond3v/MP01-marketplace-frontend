import { config } from '@vue/test-utils'
import { beforeEach, vi } from 'vitest'

// Stub RouterLink/RouterView globally so component mounts don't require a router.
config.global.stubs = {
  RouterLink: { template: '<a><slot /></a>' },
  RouterView: { template: '<div><slot /></div>' },
}

// Provide a clean localStorage between tests.
beforeEach(() => {
  localStorage.clear()
  vi.clearAllMocks()
})
