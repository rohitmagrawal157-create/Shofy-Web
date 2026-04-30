// ── Product ───────────────────────────────────────────────────────────────

export type ProductBadge = 'hot' | 'new' | 'trending' | 'offer' | 'sale'

export interface ProductImage {
  url: string
  alt: string
}

export interface ProductColor {
  id: string
  name: string
  hex: string
}

export interface Product {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  subcategory: string
  sku: string
  price: number
  oldPrice?: number
  discount?: number
  badge?: ProductBadge
  rating: number
  reviewCount: number
  images: ProductImage[]
  description: string
  shortDescription: string
  highlights: string[]
  specifications: Record<string, string>
  colors?: ProductColor[]
  inStock: boolean
  stockCount: number
  tags: string[]
  isFeatured: boolean
  isNew: boolean
  isTrending: boolean
  isBestSeller: boolean
}

// ── Cart ──────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product
  qty: number
  color?: string
  size?: string
}

// ── Wishlist/Compare ──────────────────────────────────────────────────────

export type WishlistItem = Product
export type CompareItem = Product

// ── Address ───────────────────────────────────────────────────────────────

export type AddressType = 'home' | 'work' | 'other'

export interface Address {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  zip: string
  country: string
  type: AddressType
  isDefault: boolean
}

// ── Order ─────────────────────────────────────────────────────────────────

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  date: string
  status: OrderStatus
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  discount: number
  total: number
  address: Address
  paymentMethod: string
  trackingNumber?: string
}

// ── Coupon ────────────────────────────────────────────────────────────────

export interface Coupon {
  code: string
  type: 'fixed' | 'percent'
  value: number
  minOrder: number
  description: string
}

// ── Category ──────────────────────────────────────────────────────────────

export interface Category {
  id: string
  name: string
  slug: string
  icon?: string
  image?: string
  count: number
}

// ── UI ────────────────────────────────────────────────────────────────────

export type SortBy =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'newest'
  | 'best-selling'

export type ViewMode = 'grid' | 'list'

// ── Slider/Banner ─────────────────────────────────────────────────────────

export interface SliderItem {
  id: string
  badge: string
  title: string
  pricePrefix: string
  price: string
  ctaText: string
  ctaLink: string
  image: string
  bgColor: string
  textLight: boolean
}

// ── Blog ──────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  image: string
  author: string
  date: string
  category: string
  tags: string[]
  readTime: number
}
