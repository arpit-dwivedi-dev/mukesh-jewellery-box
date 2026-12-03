import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { getProduct } from '../data/products'
import { BUSINESS, formatINR, waLink } from '../data/business'

const CartContext = createContext(null)
const KEY = 'mjb-cart-v1'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  // Start empty so prerendered HTML and the first browser render match; load the saved cart after mount.
  const [items, setItems] = useState([]) // [{ id, qty }]
  const [open, setOpen] = useState(false)
  const loaded = useRef(false)

  useEffect(() => {
    const saved = load()
    if (saved.length) setItems(saved)
    loaded.current = true
  }, [])

  useEffect(() => {
    if (!loaded.current) return
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable – cart still works for this visit */
    }
  }, [items])

  const api = useMemo(() => {
    const lines = items
      .map((i) => ({ ...i, product: getProduct(i.id) }))
      .filter((l) => l.product)
    const count = lines.reduce((s, l) => s + l.qty, 0)
    const total = lines.reduce((s, l) => s + l.qty * l.product.price, 0)

    const add = (id, qty = 1) => {
      setItems((prev) => {
        const found = prev.find((p) => p.id === id)
        return found
          ? prev.map((p) => (p.id === id ? { ...p, qty: p.qty + qty } : p))
          : [...prev, { id, qty }]
      })
      setOpen(true)
    }
    const setQty = (id, qty) =>
      setItems((prev) =>
        qty <= 0 ? prev.filter((p) => p.id !== id) : prev.map((p) => (p.id === id ? { ...p, qty } : p)),
      )
    const remove = (id) => setItems((prev) => prev.filter((p) => p.id !== id))
    const clear = () => setItems([])

    const whatsappOrderLink = () => {
      const body = lines
        .map((l, n) => `${n + 1}. ${l.product.name} × ${l.qty} — ${formatINR(l.qty * l.product.price)}`)
        .join('\n')
      return waLink(
        `Hello ${BUSINESS.name}, I would like to order:\n\n${body}\n\nTotal: ${formatINR(total)}\n\nPlease confirm availability and delivery.`,
      )
    }

    return { lines, count, total, add, setQty, remove, clear, open, setOpen, whatsappOrderLink }
  }, [items, open])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
