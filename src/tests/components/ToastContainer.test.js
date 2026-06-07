import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ToastContainer from '@/components/ToastContainer.vue'
import { useToast } from '@/composables/useToast'

describe('ToastContainer', () => {
  it('renders active toasts and removes one on click', async () => {
    const toast = useToast()
    // Clear any residue.
    ;[...toast.toasts].forEach((t) => toast.dismiss(t.id))

    toast.success('saved', 0) // 0 timeout so it persists
    const wrapper = mount(ToastContainer)
    await wrapper.vm.$nextTick()

    const alert = wrapper.find('[role="alert"]')
    expect(alert.exists()).toBe(true)
    expect(alert.text()).toContain('saved')

    await alert.trigger('click')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })
})
