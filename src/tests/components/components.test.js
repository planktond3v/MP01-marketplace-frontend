import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductCard from '@/components/ProductCard.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import QuantitySelector from '@/components/QuantitySelector.vue'
import SearchBar from '@/components/SearchBar.vue'
import EmptyState from '@/components/EmptyState.vue'

describe('ProductCard', () => {
  const product = { id: 1, name: 'Wireless Mouse', price: 150000, stock: 5, image_url: '' }

  it('renders name and formatted price', () => {
    const wrapper = mount(ProductCard, { props: { product } })
    expect(wrapper.text()).toContain('Wireless Mouse')
    expect(wrapper.text()).toContain('150')
  })

  it('emits add when button clicked', async () => {
    const wrapper = mount(ProductCard, { props: { product } })
    await wrapper.find('[data-test="add-btn"]').trigger('click')
    expect(wrapper.emitted('add')).toBeTruthy()
    expect(wrapper.emitted('add')[0][0]).toEqual(product)
  })

  it('disables button and shows label when out of stock', () => {
    const wrapper = mount(ProductCard, { props: { product: { ...product, stock: 0 } } })
    const btn = wrapper.find('[data-test="add-btn"]')
    expect(btn.attributes('disabled')).toBeDefined()
    expect(btn.text()).toBe('Out of Stock')
  })
})

describe('StatusBadge', () => {
  it('applies the style for a known status', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'paid' } })
    expect(wrapper.text()).toBe('paid')
    expect(wrapper.classes().join(' ')).toContain('blue')
  })

  it('falls back for unknown status', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'weird' } })
    expect(wrapper.classes().join(' ')).toContain('gray')
  })
})

describe('QuantitySelector', () => {
  it('increments and emits', async () => {
    const wrapper = mount(QuantitySelector, { props: { modelValue: 1, max: 5 } })
    await wrapper.find('[data-test="increment"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([2])
  })

  it('does not go below 1', async () => {
    const wrapper = mount(QuantitySelector, { props: { modelValue: 1 } })
    await wrapper.find('[data-test="decrement"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([1])
  })

  it('clamps to max', async () => {
    const wrapper = mount(QuantitySelector, { props: { modelValue: 5, max: 5 } })
    await wrapper.find('[data-test="increment"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([5])
  })
})

describe('SearchBar', () => {
  it('emits search and update on submit', async () => {
    const wrapper = mount(SearchBar, { props: { modelValue: '' } })
    await wrapper.find('[data-test="search-input"]').setValue('phone')
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.emitted('search')[0]).toEqual(['phone'])
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['phone'])
  })
})

describe('EmptyState', () => {
  it('renders title and message', () => {
    const wrapper = mount(EmptyState, { props: { title: 'Nothing', message: 'Try again' } })
    expect(wrapper.text()).toContain('Nothing')
    expect(wrapper.text()).toContain('Try again')
  })
})
