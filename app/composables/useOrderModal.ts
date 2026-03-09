export interface OrderRow {
  image: string
  name: string
  sku: string
  quantity: number
  total: number
}

export interface OrderData {
  orderNumber: string
  date: string
  total: number
  paymentMethod: string
  rows: OrderRow[]
  shipping: number
}

const PAYMENT_LABELS: Record<string, string> = {
  card: 'Credit Card',
  bank: 'Direct Bank Transfer',
  cod: 'Cash on delivery'
}

export const useOrderModal = () => {
  const isOpen = useState<boolean>('order-modal-open', () => false)
  const order = useState<OrderData | null>('order-modal-data', () => null)

  const open = (data: OrderData) => {
    order.value = data
    isOpen.value = true
  }

  const close = () => {
    isOpen.value = false
  }

  const formatPayment = (key: string) => PAYMENT_LABELS[key] ?? key

  return { isOpen, order, open, close, formatPayment }
}
