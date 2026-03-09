export const useCart = () => {
  const items = useState<Record<number, number>>('cart-items', () => ({}))

  const cartCount = computed(() =>
    Object.values(items.value).reduce((sum, quantity) => sum + quantity, 0)
  )

  const addItem = (productId: number, quantity = 1) => {
    if (quantity <= 0) {
      return
    }
    const current = items.value[productId] || 0
    items.value = {
      ...items.value,
      [productId]: current + quantity
    }
  }

  const setQuantity = (productId: number, quantity: number) => {
    const next = Math.max(0, Math.floor(quantity))
    if (next === 0) {
      const { [productId]: _removed, ...rest } = items.value
      items.value = rest
      return
    }
    items.value = {
      ...items.value,
      [productId]: next
    }
  }

  const getQuantity = (productId: number) => items.value[productId] || 0

  const clearCart = () => {
    items.value = {}
  }

  return {
    items,
    cartCount,
    addItem,
    setQuantity,
    getQuantity,
    clearCart
  }
}
