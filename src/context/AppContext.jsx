import { createContext, useContext, useMemo, useState } from 'react'
import { currentUser, neighbourhoods, foodListings } from '../mock/data'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

const initialOrders = [
  {
    id: 'ORD-2401',
    title: foodListings[0].dish,
    seller: foodListings[0].chef,
    image: foodListings[0].image,
    items: [{ id: foodListings[0].id, name: foodListings[0].dish, seller: foodListings[0].chef, price: foodListings[0].price, qty: 2, image: foodListings[0].image }],
    subtotal: foodListings[0].price * 2,
    fee: 10,
    discount: 0,
    total: foodListings[0].price * 2 + 10,
    mode: 'Pickup',
    payment: 'UPI',
    statusIndex: 2,
    otp: '4829',
    eta: 'Ready by 6:30 PM',
    placedAt: 'Today, 5:45 PM',
  },
]

export function AppProvider({ children }) {
  const [user, setUser] = useState(currentUser)
  const [neighbourhood, setNeighbourhood] = useState(neighbourhoods[0])
  const [saved, setSaved] = useState(() => new Set())
  const [radius, setRadius] = useState(3)
  const [businessMode, setBusinessMode] = useState(false)
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState(initialOrders)

  const toggleSaved = (id) =>
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const addToCart = (item, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === item.id)
      if (existing) {
        return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + qty } : x))
      }
      return [...prev, { ...item, qty }]
    })
  }

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0),
    )
  }

  const removeFromCart = (id) => setCart((prev) => prev.filter((x) => x.id !== id))
  const clearCart = () => setCart([])

  const placeOrder = ({ mode, payment, discount = 0, fee = 0 }) => {
    const subtotal = cart.reduce((s, x) => s + (x.price || 0) * x.qty, 0)
    const total = Math.max(0, subtotal + fee - discount)
    const newOrder = {
      id: `ORD-${Math.floor(2402 + Math.random() * 7500)}`,
      title: cart.length === 1 ? cart[0].name : `${cart[0].name} + ${cart.length - 1} more`,
      seller: cart[0]?.seller || 'Neighbourhood Seller',
      image: cart[0]?.image || '/images/banner-food.jpg',
      items: cart,
      subtotal,
      fee,
      discount,
      total,
      mode,
      payment,
      statusIndex: 1,
      otp: String(Math.floor(1000 + Math.random() * 9000)),
      eta: mode === 'Pickup' ? 'Ready in 25 mins' : 'Arriving in 30 mins',
      placedAt: 'Just now',
    }
    setOrders((prev) => [newOrder, ...prev])
    setCart([])
    return newOrder
  }

  const cartCount = cart.reduce((s, x) => s + x.qty, 0)
  const cartSubtotal = cart.reduce((s, x) => s + (x.price || 0) * x.qty, 0)

  const value = useMemo(
    () => ({
      user,
      setUser,
      neighbourhood,
      setNeighbourhood,
      saved,
      toggleSaved,
      isSaved: (id) => saved.has(id),
      radius,
      setRadius,
      businessMode,
      setBusinessMode,
      cart,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      cartCount,
      cartSubtotal,
      orders,
      placeOrder,
    }),
    [user, neighbourhood, saved, radius, businessMode, cart, orders],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
