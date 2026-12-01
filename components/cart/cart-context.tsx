'use client'
import { createContext, useContext, useMemo, useState } from 'react'
import { CartItem, Product } from '@/types/product'

type CartContextValue = { items: CartItem[]; count: number; subtotal: number; addItem: (product: Product) => void; removeItem: (id: string) => void; updateQuantity: (id: string, quantity: number) => void }
const CartContext = createContext<CartContextValue | null>(null)
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const addItem = (product: Product) => setItems((current) => { const existing = current.find((item) => item.id === product.id); return existing ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }] })
  const removeItem = (id: string) => setItems((current) => current.filter((item) => item.id !== id))
  const updateQuantity = (id: string, quantity: number) => setItems((current) => quantity < 1 ? current.filter((item) => item.id !== id) : current.map((item) => item.id === id ? { ...item, quantity } : item))
  const value = useMemo(() => ({ items, count: items.reduce((sum, item) => sum + item.quantity, 0), subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0), addItem, removeItem, updateQuantity }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error('useCart must be used within CartProvider'); return context }
