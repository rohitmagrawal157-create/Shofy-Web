import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product, Address, Order, Coupon, WishlistItem, CompareItem } from '@/types'
import { COUPONS } from '@/data'

interface ShofyStore {
  // ── Cart ─────────────────────────────────────────────────────────────────
  cart: CartItem[]
  addToCart: (product: Product, qty?: number, color?: string, size?: string) => void
  removeFromCart: (productId: number) => void
  updateQty: (productId: number, qty: number) => void
  clearCart: () => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void

  // ── Wishlist ──────────────────────────────────────────────────────────────
  wishlist: WishlistItem[]
  toggleWishlist: (product: Product) => void
  isWishlisted: (id: number) => boolean

  // ── Compare ───────────────────────────────────────────────────────────────
  compareList: CompareItem[]
  toggleCompare: (product: Product) => void
  isCompared: (id: number) => boolean

  // ── Coupon ────────────────────────────────────────────────────────────────
  appliedCoupon: Coupon | null
  applyCoupon: (code: string) => boolean
  removeCoupon: () => void

  // ── Orders ────────────────────────────────────────────────────────────────
  orders: Order[]
  placeOrder: (data: { address: Address; paymentMethod: string }) => Order

  // ── Search ────────────────────────────────────────────────────────────────
  searchQuery: string
  setSearchQuery: (q: string) => void
  recentSearches: string[]
  addRecentSearch: (q: string) => void

  // ── Computed ──────────────────────────────────────────────────────────────
  cartCount: () => number
  cartSubtotal: () => number
  cartDiscount: () => number
  cartTotal: () => number
  cartShipping: () => number
}

export const useStore = create<ShofyStore>()(
  persist(
    (set, get) => ({
      // ── Cart ───────────────────────────────────────────────────────────────
      cart: [],
      cartOpen: false,

      addToCart: (product, qty = 1, color, size) =>
        set((s) => {
          const idx = s.cart.findIndex(
            (i) => i.product.id === product.id && i.color === color && i.size === size
          )
          if (idx >= 0) {
            const updated = [...s.cart]
            updated[idx] = { ...updated[idx], qty: updated[idx].qty + qty }
            return { cart: updated }
          }
          return { cart: [...s.cart, { product, qty, color, size }] }
        }),

      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((i) => i.product.id !== id) })),

      updateQty: (id, qty) => {
        if (qty < 1) { get().removeFromCart(id); return }
        set((s) => ({
          cart: s.cart.map((i) => i.product.id === id ? { ...i, qty } : i),
        }))
      },

      clearCart: () => set({ cart: [], appliedCoupon: null }),
      setCartOpen: (open) => set({ cartOpen: open }),

      // ── Wishlist ────────────────────────────────────────────────────────────
      wishlist: [],

      toggleWishlist: (product) =>
        set((s) => ({
          wishlist: s.wishlist.some((p) => p.id === product.id)
            ? s.wishlist.filter((p) => p.id !== product.id)
            : [...s.wishlist, product],
        })),

      isWishlisted: (id) => get().wishlist.some((p) => p.id === id),

      // ── Compare ─────────────────────────────────────────────────────────────
      compareList: [],

      toggleCompare: (product) =>
        set((s) => {
          if (s.compareList.some((p) => p.id === product.id))
            return { compareList: s.compareList.filter((p) => p.id !== product.id) }
          if (s.compareList.length >= 4) return s
          return { compareList: [...s.compareList, product] }
        }),

      isCompared: (id) => get().compareList.some((p) => p.id === id),

      // ── Coupon ──────────────────────────────────────────────────────────────
      appliedCoupon: null,

      applyCoupon: (code) => {
        const coupon = COUPONS.find((c) => c.code.toLowerCase() === code.toLowerCase())
        if (!coupon) return false
        const subtotal = get().cartSubtotal()
        if (subtotal < coupon.minOrder) return false
        set({ appliedCoupon: coupon })
        return true
      },

      removeCoupon: () => set({ appliedCoupon: null }),

      // ── Orders ──────────────────────────────────────────────────────────────
      orders: [],

      placeOrder: (data) => {
        const state = get()
        const subtotal = state.cartSubtotal()
        const discount = state.cartDiscount()
        const shipping = state.cartShipping()
        const tax = +(subtotal * 0.08).toFixed(2)
        const total = +(subtotal - discount + shipping + tax).toFixed(2)
        const order: Order = {
          ...data,
          id: 'ORD-' + Date.now().toString(36).toUpperCase(),
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          status: 'pending',
          items: state.cart,
          subtotal,
          discount,
          shipping,
          tax,
          total,
        }
        set((s) => ({ orders: [order, ...s.orders] }))
        state.clearCart()
        return order
      },

      // ── Search ──────────────────────────────────────────────────────────────
      searchQuery: '',
      setSearchQuery: (q) => set({ searchQuery: q }),
      recentSearches: [],
      addRecentSearch: (q) =>
        set((s) => ({
          recentSearches: [q, ...s.recentSearches.filter((x) => x !== q)].slice(0, 6),
        })),

      // ── Computed ────────────────────────────────────────────────────────────
      cartCount: () => get().cart.reduce((s, i) => s + i.qty, 0),
      cartSubtotal: () => get().cart.reduce((s, i) => s + i.product.price * i.qty, 0),

      cartDiscount: () => {
        const state = get()
        const subtotal = state.cartSubtotal()
        const coupon = state.appliedCoupon
        if (!coupon) return 0
        if (coupon.type === 'fixed') return coupon.value
        return +(subtotal * (coupon.value / 100)).toFixed(2)
      },

      cartShipping: () => {
        const subtotal = get().cartSubtotal()
        return subtotal >= 150 ? 0 : subtotal > 0 ? 10 : 0
      },

      cartTotal: () => {
        const s = get()
        return +(s.cartSubtotal() - s.cartDiscount() + s.cartShipping()).toFixed(2)
      },
    }),
    {
      name: 'shofy-store',
      partialize: (s) => ({
        cart: s.cart,
        wishlist: s.wishlist,
        compareList: s.compareList,
        orders: s.orders,
        recentSearches: s.recentSearches,
      }),
    }
  )
)
