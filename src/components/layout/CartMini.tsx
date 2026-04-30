import { Link } from 'react-router-dom'
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { useStore } from '@/store'
import { fmt, cn } from '@/utils'
import { useScrollLock } from '@/hooks'

export default function CartMini() {
  const cartOpen = useStore(s => s.cartOpen)
  const setCartOpen = useStore(s => s.setCartOpen)
  const cart = useStore(s => s.cart)
  const removeFromCart = useStore(s => s.removeFromCart)
  const subtotal = useStore(s => s.cartSubtotal())
  const cartCount = useStore(s => s.cartCount())

  useScrollLock(cartOpen)

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'tp-cart-mini-overlay',
          cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setCartOpen(false)}
      />

      {/* Sidebar */}
      <div className={cn(
        'tp-cart-mini',
        cartOpen ? 'translate-x-0' : 'translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-tp-border flex-shrink-0">
          <h3 className="font-bold text-tp-dark" style={{ fontFamily: 'Hind, sans-serif' }}>
            Shopping Cart
            {cartCount > 0 && (
              <span className="ml-2 text-xs font-normal text-tp-grey-2">({cartCount} items)</span>
            )}
          </h3>
          <button
            onClick={() => setCartOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-tp-grey-2 hover:text-tp-red transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <ShoppingBag size={48} className="text-tp-grey-3 mb-4" />
              <p className="text-tp-dark font-semibold mb-1">Your cart is empty</p>
              <p className="text-tp-grey-2 text-sm mb-6">Add some products to get started</p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="tp-btn-sm"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map(item => (
                <li key={`${item.product.id}-${item.color}`} className="flex gap-3">
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="w-16 h-16 flex-shrink-0 rounded-sm overflow-hidden bg-tp-grey-6"
                  >
                    <img
                      src={item.product.images[0]?.url}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="text-sm font-medium text-tp-dark hover:text-tp-red transition-colors line-clamp-2 leading-snug"
                    >
                      {item.product.name}
                    </Link>
                    {item.color && (
                      <p className="text-xs text-tp-grey-2 mt-0.5">Color: {item.color}</p>
                    )}
                    <div className="flex items-center justify-between mt-1.5">
                      <p className="text-sm text-tp-red font-semibold">
                        {item.qty} × {fmt(item.product.price)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-tp-grey-2 hover:text-tp-red transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-tp-border px-5 py-4 flex-shrink-0 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-tp-grey font-medium">Subtotal:</span>
              <span className="text-tp-dark font-bold text-base">{fmt(subtotal)}</span>
            </div>
            <p className="text-xs text-tp-grey-2">Taxes and shipping calculated at checkout</p>
            <div className="flex flex-col gap-2">
              <Link
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="tp-btn-border w-full text-center"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="tp-btn w-full text-center flex items-center justify-center gap-2"
              >
                Checkout <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
