import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Trash2, ShoppingBag, Tag, X, ArrowRight, Check,
  Heart, ArrowLeftRight, Eye, Package, LogIn, UserPlus
} from 'lucide-react'
import { useStore } from '@/store'
import { fmt, cn } from '@/utils'
import { PageTitleArea, Quantity, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'

// ── Cart Page ─────────────────────────────────────────────────────────────
export function CartPage() {
  const navigate = useNavigate()
  const cart = useStore(s => s.cart)
  const removeFromCart = useStore(s => s.removeFromCart)
  const updateQty = useStore(s => s.updateQty)
  const subtotal = useStore(s => s.cartSubtotal())
  const discount = useStore(s => s.cartDiscount())
  const shipping = useStore(s => s.cartShipping())
  const total = useStore(s => s.cartTotal())
  const appliedCoupon = useStore(s => s.appliedCoupon)
  const applyCoupon = useStore(s => s.applyCoupon)
  const removeCoupon = useStore(s => s.removeCoupon)
  const [couponCode, setCouponCode] = useState('')

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return
    const ok = applyCoupon(couponCode.trim())
    if (ok) toast.success('Coupon applied!', { style: { borderRadius: '4px', background: '#010F1C', color: '#fff' } })
    else toast.error('Invalid coupon code or minimum not met')
    setCouponCode('')
  }

  if (cart.length === 0) return (
    <>
      <PageTitleArea title="Shopping Cart" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
      <div className="container pb-16">
        <EmptyState
          icon={<ShoppingBag size={64} className="text-tp-grey-3" />}
          title="Your cart is empty"
          desc="Looks like you haven't added any products yet."
          action={<Link to="/shop" className="tp-btn">Continue Shopping</Link>}
        />
      </div>
    </>
  )

  return (
    <>
      <PageTitleArea title="Shopping Cart" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
      <div className="container pb-16">
        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          {/* Cart Table */}
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-tp-border">
                    <th className="text-left pb-4 font-semibold text-tp-dark" style={{ fontFamily: 'Hind' }}>Product</th>
                    <th className="text-center pb-4 font-semibold text-tp-dark hidden sm:table-cell">Price</th>
                    <th className="text-center pb-4 font-semibold text-tp-dark">Quantity</th>
                    <th className="text-right pb-4 font-semibold text-tp-dark">Subtotal</th>
                    <th className="pb-4 w-8" />
                  </tr>
                </thead>
                <tbody>
                  {cart.map(item => (
                    <tr key={`${item.product.id}-${item.color}`} className="border-b border-tp-border">
                      <td className="py-5 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 flex-shrink-0 bg-tp-grey-6 rounded-sm overflow-hidden">
                            <img src={item.product.images[0]?.url} alt={item.product.name} className="w-full h-full object-contain p-1" />
                          </div>
                          <div>
                            <Link to={`/product/${item.product.slug}`} className="font-medium text-tp-dark hover:text-tp-red transition-colors line-clamp-2 text-sm leading-snug">
                              {item.product.name}
                            </Link>
                            {item.color && <p className="text-xs text-tp-grey-2 mt-0.5">Color: {item.color}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="py-5 text-center text-tp-grey hidden sm:table-cell">{fmt(item.product.price)}</td>
                      <td className="py-5 text-center">
                        <Quantity
                          value={item.qty}
                          min={1}
                          max={item.product.stockCount}
                          onChange={(n) => updateQty(item.product.id, n)}
                        />
                      </td>
                      <td className="py-5 text-right font-semibold text-tp-dark">
                        {fmt(item.product.price * item.qty)}
                      </td>
                      <td className="py-5 pl-3">
                        <button onClick={() => removeFromCart(item.product.id)} className="text-tp-grey-2 hover:text-tp-red transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Coupon */}
            <div className="flex gap-3 mt-6">
              <input
                type="text"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                placeholder="Coupon code (try: SHOFY10)"
                className="tp-input max-w-xs"
              />
              <button onClick={handleApplyCoupon} className="tp-btn">Apply</button>
            </div>
            <p className="text-xs text-tp-grey-2 mt-2">Try: SHOFY10, TECH20, SAVE15, WELCOME</p>
          </div>

          {/* Summary */}
          <div className="bg-tp-grey-6 rounded-sm p-6">
            <h3 className="font-bold text-tp-dark mb-5 text-base" style={{ fontFamily: 'Hind' }}>Order Summary</h3>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-tp-grey">Subtotal</span>
                <span className="font-medium">{fmt(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-tp-green flex items-center gap-1">
                    <Tag size={13} /> Coupon ({appliedCoupon?.code})
                    <button onClick={removeCoupon} className="text-tp-red hover:underline ml-1 text-xs">Remove</button>
                  </span>
                  <span className="text-tp-green font-medium">-{fmt(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-tp-grey">Shipping</span>
                <span className="font-medium">{shipping === 0 ? <span className="text-tp-green">Free</span> : fmt(shipping)}</span>
              </div>
              {shipping === 0 && subtotal > 0 && (
                <p className="text-xs text-tp-green">✓ You qualify for free shipping!</p>
              )}
              {shipping > 0 && (
                <p className="text-xs text-tp-grey-2">Add {fmt(150 - subtotal)} more for free shipping</p>
              )}
              <div className="border-t border-tp-border pt-3 flex justify-between font-bold text-base">
                <span className="text-tp-dark">Total</span>
                <span className="text-tp-red">{fmt(total)}</span>
              </div>
            </div>
            <button onClick={() => navigate('/checkout')} className="tp-btn w-full flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight size={16} />
            </button>
            <Link to="/shop" className="text-center block mt-3 text-sm text-tp-grey hover:text-tp-red transition-colors">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

// ── Checkout Page ─────────────────────────────────────────────────────────
type CheckoutStep = 1 | 2 | 3

export function CheckoutPage() {
  const navigate = useNavigate()
  const cart = useStore(s => s.cart)
  const subtotal = useStore(s => s.cartSubtotal())
  const discount = useStore(s => s.cartDiscount())
  const shipping = useStore(s => s.cartShipping())
  const total = useStore(s => s.cartTotal())
  const placeOrder = useStore(s => s.placeOrder)
  const [step, setStep] = useState<CheckoutStep>(1)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: '', zip: '', country: 'US',
  })

  if (cart.length === 0) {
    return (
      <>
        <PageTitleArea title="Checkout" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Checkout' }]} />
        <div className="container pb-16">
          <EmptyState title="Nothing to checkout" desc="Your cart is empty." action={<Link to="/shop" className="tp-btn">Shop Now</Link>} />
        </div>
      </>
    )
  }

  const handlePlaceOrder = () => {
    const order = placeOrder({
      address: { ...form, id: Date.now().toString(), type: 'home', isDefault: true, company: '' },
      paymentMethod,
    })
    navigate('/order-success', { state: { order } })
  }

  const steps = ['Billing Info', 'Payment', 'Review']

  return (
    <>
      <PageTitleArea title="Checkout" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Checkout' }]} />
      <div className="container pb-16">
        {/* Step indicator */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((label, i) => {
            const n = (i + 1) as CheckoutStep
            return (
              <div key={label} className="flex items-center">
                <div className={cn(
                  'flex items-center gap-2.5 cursor-pointer',
                  step > n ? 'text-tp-green' : step === n ? 'text-tp-red' : 'text-tp-grey-2'
                )} onClick={() => n < step && setStep(n)}>
                  <div className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors',
                    step > n ? 'bg-tp-green text-white' : step === n ? 'bg-tp-red text-white' : 'bg-tp-grey-4 text-tp-grey-2'
                  )}>
                    {step > n ? <Check size={14} /> : n}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-12 sm:w-20 h-px bg-tp-border mx-3" />
                )}
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          {/* Steps */}
          <div className="bg-white border border-tp-border rounded-sm p-6">
            {step === 1 && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base" style={{ fontFamily: 'Hind' }}>Billing Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { id: 'firstName', label: 'First Name *' },
                    { id: 'lastName', label: 'Last Name *' },
                    { id: 'email', label: 'Email Address *', type: 'email' },
                    { id: 'phone', label: 'Phone Number *', type: 'tel' },
                    { id: 'address1', label: 'Street Address *', className: 'sm:col-span-2' },
                    { id: 'address2', label: 'Apartment, suite (optional)', className: 'sm:col-span-2' },
                    { id: 'city', label: 'City *' },
                    { id: 'state', label: 'State *' },
                    { id: 'zip', label: 'ZIP Code *' },
                    { id: 'country', label: 'Country *' },
                  ].map(f => (
                    <div key={f.id} className={f.className}>
                      <label className="tp-label">{f.label}</label>
                      <input
                        type={f.type ?? 'text'}
                        value={form[f.id as keyof typeof form]}
                        onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))}
                        className="tp-input"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setStep(2)}
                  disabled={!form.firstName || !form.email || !form.address1}
                  className="tp-btn mt-6 flex items-center gap-2"
                >
                  Continue to Payment <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base" style={{ fontFamily: 'Hind' }}>Payment Method</h3>
                <div className="space-y-3">
                  {[
                    { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, Amex' },
                    { id: 'paypal', label: 'PayPal', desc: 'Fast and secure' },
                    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive' },
                  ].map(m => (
                    <label key={m.id} className={cn(
                      'flex items-center gap-3 p-4 border-2 rounded-sm cursor-pointer transition-colors',
                      paymentMethod === m.id ? 'border-tp-red bg-tp-red/5' : 'border-tp-border hover:border-tp-grey-2'
                    )}>
                      <input
                        type="radio"
                        name="payment"
                        value={m.id}
                        checked={paymentMethod === m.id}
                        onChange={() => setPaymentMethod(m.id)}
                        className="accent-tp-red"
                      />
                      <div>
                        <p className="font-medium text-sm text-tp-dark">{m.label}</p>
                        <p className="text-xs text-tp-grey-2">{m.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
                {paymentMethod === 'card' && (
                  <div className="mt-4 space-y-3 p-4 bg-tp-grey-6 rounded-sm">
                    <div>
                      <label className="tp-label">Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" className="tp-input" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="tp-label">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="tp-input" />
                      </div>
                      <div>
                        <label className="tp-label">CVV</label>
                        <input type="text" placeholder="123" className="tp-input" />
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="tp-btn-outline">← Back</button>
                  <button onClick={() => setStep(3)} className="tp-btn flex items-center gap-2">
                    Review Order <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base" style={{ fontFamily: 'Hind' }}>Review Your Order</h3>
                <div className="space-y-3 mb-5">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3 text-sm">
                      <img src={item.product.images[0]?.url} alt={item.product.name} className="w-12 h-12 object-contain bg-tp-grey-6 rounded-sm" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-tp-dark line-clamp-1">{item.product.name}</p>
                        <p className="text-tp-grey-2">Qty: {item.qty}</p>
                      </div>
                      <p className="font-semibold">{fmt(item.product.price * item.qty)}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-tp-grey-6 rounded-sm p-4 text-sm space-y-2 mb-5">
                  <p className="font-semibold text-tp-dark mb-2">Shipping to:</p>
                  <p className="text-tp-grey">{form.firstName} {form.lastName}</p>
                  <p className="text-tp-grey">{form.address1}, {form.city}, {form.state} {form.zip}</p>
                  <p className="text-tp-grey">{form.email} · {form.phone}</p>
                  <p className="text-tp-grey mt-2"><span className="font-medium text-tp-dark">Payment:</span> {paymentMethod}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="tp-btn-outline">← Back</button>
                  <button onClick={handlePlaceOrder} className="tp-btn flex-1 flex items-center justify-center gap-2">
                    <Check size={16} /> Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-tp-grey-6 rounded-sm p-6 h-fit">
            <h3 className="font-bold text-tp-dark mb-4 text-base" style={{ fontFamily: 'Hind' }}>Order Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-tp-grey">Subtotal</span><span>{fmt(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-tp-green"><span>Discount</span><span>-{fmt(discount)}</span></div>}
              <div className="flex justify-between"><span className="text-tp-grey">Shipping</span><span>{shipping === 0 ? 'Free' : fmt(shipping)}</span></div>
              <div className="border-t border-tp-border pt-2 flex justify-between font-bold"><span>Total</span><span className="text-tp-red">{fmt(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ── Order Success ─────────────────────────────────────────────────────────
export function OrderSuccessPage() {
  return (
    <>
      <PageTitleArea title="Order Confirmed" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Order Success' }]} />
      <div className="container pb-16">
        <div className="max-w-lg mx-auto text-center py-16">
          <div className="w-20 h-20 rounded-full bg-tp-green/10 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-tp-green" />
          </div>
          <h2 className="text-3xl font-bold text-tp-dark mb-3" style={{ fontFamily: 'Hind' }}>
            Thank You!
          </h2>
          <p className="text-tp-grey mb-2">Your order has been placed successfully.</p>
          <p className="text-tp-grey mb-8 text-sm">A confirmation email will be sent shortly.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/shop" className="tp-btn"><ShoppingBag size={16} /> Continue Shopping</Link>
            <Link to="/profile" className="tp-btn-border flex items-center justify-center gap-2">
              <Package size={16} /> View My Orders
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

// ── Wishlist Page ─────────────────────────────────────────────────────────
export function WishlistPage() {
  const wishlist = useStore(s => s.wishlist)
  const toggleWishlist = useStore(s => s.toggleWishlist)
  const addToCart = useStore(s => s.addToCart)
  const setCartOpen = useStore(s => s.setCartOpen)

  if (wishlist.length === 0) return (
    <>
      <PageTitleArea title="My Wishlist" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />
      <div className="container pb-16">
        <EmptyState
          icon={<Heart size={64} className="text-tp-grey-3" />}
          title="Your wishlist is empty"
          desc="Save products you love to your wishlist."
          action={<Link to="/shop" className="tp-btn">Start Shopping</Link>}
        />
      </div>
    </>
  )

  return (
    <>
      <PageTitleArea title="My Wishlist" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />
      <div className="container pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {wishlist.map(product => (
            <div key={product.id} className="tp-product-card group relative">
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-sm shadow flex items-center justify-center text-tp-red hover:bg-tp-red hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
              <Link to={`/product/${product.slug}`} className="tp-product-card-img block">
                <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-contain" />
              </Link>
              <div className="p-3">
                <Link to={`/product/${product.slug}`} className="text-xs font-medium text-tp-dark hover:text-tp-red transition-colors line-clamp-2 block mb-1">
                  {product.name}
                </Link>
                <p className="font-bold text-sm text-tp-dark mb-2">{fmt(product.price)}</p>
                <button
                  onClick={() => {
                    addToCart(product, 1)
                    setCartOpen(true)
                    toast.success('Added to cart!', { style: { borderRadius: '4px', background: '#010F1C', color: '#fff' } })
                  }}
                  className="tp-btn-sm w-full text-center"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ── Compare Page ──────────────────────────────────────────────────────────
export function ComparePage() {
  const compareList = useStore(s => s.compareList)
  const toggleCompare = useStore(s => s.toggleCompare)
  const addToCart = useStore(s => s.addToCart)
  const setCartOpen = useStore(s => s.setCartOpen)

  if (compareList.length === 0) return (
    <>
      <PageTitleArea title="Compare Products" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Compare' }]} />
      <div className="container pb-16">
        <EmptyState
          icon={<ArrowLeftRight size={64} className="text-tp-grey-3" />}
          title="No products to compare"
          desc="Add up to 4 products to compare side-by-side."
          action={<Link to="/shop" className="tp-btn">Browse Products</Link>}
        />
      </div>
    </>
  )

  const rows = [
    { label: 'Price', key: (p: typeof compareList[0]) => fmt(p.price) },
    { label: 'Brand', key: (p: typeof compareList[0]) => p.brand },
    { label: 'Rating', key: (p: typeof compareList[0]) => `${p.rating} / 5` },
    { label: 'Reviews', key: (p: typeof compareList[0]) => `${p.reviewCount}` },
    { label: 'In Stock', key: (p: typeof compareList[0]) => p.inStock ? '✓ Yes' : '✗ No' },
    { label: 'Category', key: (p: typeof compareList[0]) => p.subcategory },
  ]

  return (
    <>
      <PageTitleArea title="Compare Products" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Compare' }]} />
      <div className="container pb-16 overflow-x-auto">
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr>
              <th className="w-36 text-left pb-4 text-tp-grey font-medium">Feature</th>
              {compareList.map(p => (
                <th key={p.id} className="pb-4 px-3">
                  <div className="relative">
                    <button
                      onClick={() => toggleCompare(p)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-tp-red text-white rounded-full flex items-center justify-center text-xs"
                    >
                      <X size={12} />
                    </button>
                    <img src={p.images[0]?.url} alt={p.name} className="w-28 h-28 object-contain mx-auto mb-2 bg-tp-grey-6 rounded-sm p-2" />
                    <Link to={`/product/${p.slug}`} className="text-xs font-semibold text-tp-dark hover:text-tp-red line-clamp-2 transition-colors block">
                      {p.name}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.label} className="border-t border-tp-border">
                <td className="py-4 font-semibold text-tp-dark">{row.label}</td>
                {compareList.map(p => (
                  <td key={p.id} className="py-4 px-3 text-center text-tp-grey">{row.key(p)}</td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-tp-border">
              <td className="py-4 font-semibold text-tp-dark">Action</td>
              {compareList.map(p => (
                <td key={p.id} className="py-4 px-3 text-center">
                  <button
                    onClick={() => { addToCart(p, 1); setCartOpen(true); toast.success('Added!', { style: { borderRadius: '4px', background: '#010F1C', color: '#fff' } }) }}
                    className="tp-btn-sm w-full"
                  >
                    Add to Cart
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Login Page ────────────────────────────────────────────────────────────
export function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Logged in successfully!', { style: { borderRadius: '4px' } })
    navigate('/')
  }

  return (
    <>
      <PageTitleArea title="Sign In" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Login' }]} />
      <div className="container pb-16">
        <div className="max-w-md mx-auto bg-white border border-tp-border rounded-sm p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-tp-red/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <LogIn size={24} className="text-tp-red" />
            </div>
            <h2 className="text-2xl font-bold text-tp-dark" style={{ fontFamily: 'Hind' }}>Welcome Back</h2>
            <p className="text-sm text-tp-grey-2 mt-1">Sign in to your Shofy account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="tp-label">Email Address</label>
              <input type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="tp-input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="tp-label">Password</label>
              <input type="password" required value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} className="tp-input" placeholder="••••••••" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded accent-tp-red" />
                <span className="text-tp-grey">Remember me</span>
              </label>
              <button type="button" className="text-tp-red hover:underline">Forgot password?</button>
            </div>
            <button type="submit" className="tp-btn w-full flex items-center justify-center gap-2">
              <LogIn size={16} /> Sign In
            </button>
          </form>
          <p className="text-center text-sm text-tp-grey mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-tp-red font-medium hover:underline">Register here</Link>
          </p>
        </div>
      </div>
    </>
  )
}

// ── Register Page ─────────────────────────────────────────────────────────
export function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return }
    toast.success('Account created!', { style: { borderRadius: '4px' } })
    navigate('/login')
  }

  return (
    <>
      <PageTitleArea title="Create Account" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Register' }]} />
      <div className="container pb-16">
        <div className="max-w-md mx-auto bg-white border border-tp-border rounded-sm p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-tp-red/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <UserPlus size={24} className="text-tp-red" />
            </div>
            <h2 className="text-2xl font-bold text-tp-dark" style={{ fontFamily: 'Hind' }}>Create Account</h2>
            <p className="text-sm text-tp-grey-2 mt-1">Join Shofy for exclusive deals</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="tp-label">First Name</label>
                <input type="text" required value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} className="tp-input" placeholder="John" />
              </div>
              <div>
                <label className="tp-label">Last Name</label>
                <input type="text" required value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} className="tp-input" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="tp-label">Email Address</label>
              <input type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="tp-input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="tp-label">Password</label>
              <input type="password" required value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} className="tp-input" placeholder="Min. 8 characters" />
            </div>
            <div>
              <label className="tp-label">Confirm Password</label>
              <input type="password" required value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} className="tp-input" placeholder="Re-enter password" />
            </div>
            <label className="flex items-start gap-2 text-sm text-tp-grey cursor-pointer">
              <input type="checkbox" required className="rounded accent-tp-red mt-0.5" />
              <span>I agree to the <Link to="/contact" className="text-tp-red hover:underline">Terms & Conditions</Link> and <Link to="/contact" className="text-tp-red hover:underline">Privacy Policy</Link></span>
            </label>
            <button type="submit" className="tp-btn w-full flex items-center justify-center gap-2">
              <UserPlus size={16} /> Create Account
            </button>
          </form>
          <p className="text-center text-sm text-tp-grey mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-tp-red font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </>
  )
}
