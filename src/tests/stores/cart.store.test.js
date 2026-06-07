import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '@/stores/cart'

const product = { id: 1, name: 'Mouse', price: 100, stock: 10, image_url: '' }

describe('cart store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts empty', () => {
    const cart = useCartStore()
    expect(cart.isEmpty).toBe(true)
    expect(cart.count).toBe(0)
    expect(cart.total).toBe(0)
  })

  it('adds a new product', () => {
    const cart = useCartStore()
    cart.add(product)
    expect(cart.count).toBe(1)
    expect(cart.total).toBe(100)
  })

  it('increments quantity for existing product', () => {
    const cart = useCartStore()
    cart.add(product, 2)
    cart.add(product, 3)
    expect(cart.items).toHaveLength(1)
    expect(cart.count).toBe(5)
    expect(cart.total).toBe(500)
  })

  it('updates quantity with a floor of 1', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.updateQuantity(1, 4)
    expect(cart.count).toBe(4)
    cart.updateQuantity(1, -5)
    expect(cart.count).toBe(1)
  })

  it('removes a product', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.remove(1)
    expect(cart.isEmpty).toBe(true)
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.clear()
    expect(cart.isEmpty).toBe(true)
  })

  it('maps to order items shape', () => {
    const cart = useCartStore()
    cart.add(product, 2)
    expect(cart.toOrderItems()).toEqual([{ product_id: 1, quantity: 2 }])
  })

  it('persists to localStorage', () => {
    const cart = useCartStore()
    cart.add(product)
    expect(JSON.parse(localStorage.getItem('mp_cart'))).toHaveLength(1)
  })
})
