import { useState } from 'react'
import { X, Heart, ShoppingCart, ArrowLeftRight, ChevronRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '@/store'
import { StarRating, Quantity, ProductBadge } from '@/components/ui'
import { fmt, pct, cn } from '@/utils'
import type { Product } from '@/types'
import toast from 'react-hot-toast'

interface QuickViewProps {
  product: Product | null
  onClose: () => void
}

export default function QuickViewModal({ product, onClose }: QuickViewProps) {
  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.id ?? '')
  const [activeImg, setActiveImg] = useState(0)

  const addToCart = useStore(s => s.addToCart)
  const toggleWishlist = useStore(s => s.toggleWishlist)
  const isWishlisted = useStore(s => product ? s.isWishlisted(product.id) : false)
  const setCartOpen = useStore(s => s.setCartOpen)

  if (!product) return null

  const discount = product.oldPrice ? pct(product.price, product.oldPrice) : product.discount

  const handleAdd = () => {
    addToCart(product, qty, selectedColor || undefined)
    setCartOpen(true)
    toast.success(`Added to cart!`, {
      style: { borderRadius: '4px', background: '#010F1C', color: '#fff' },
    })
    onClose()
  }

  const handleWishlist = () => {
    toggleWishlist(product)
    toast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', {
      icon: isWishlisted ? '💔' : '❤️',
    })
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 animate-fade-in" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-sm w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-bounce-in shadow-card-2">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center text-tp-grey-2 hover:text-tp-red transition-colors"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Images */}
          <div className="p-6 bg-tp-grey-6">
            <div className="aspect-square mb-3 rounded-sm overflow-hidden bg-white flex items-center justify-center">
              <img
                src={product.images[activeImg]?.url}
                alt={product.images[activeImg]?.alt || product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={cn(
                      'w-14 h-14 rounded-sm overflow-hidden border-2 transition-colors bg-white',
                      activeImg === i ? 'border-tp-red' : 'border-tp-border'
                    )}
                  >
                    <img src={img.url} alt={img.alt} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6">
            {product.badge && (
              <div className="mb-3 relative inline-block">
                <ProductBadge type={product.badge} />
              </div>
            )}

            <h2 className="text-lg font-bold text-tp-dark leading-snug mb-3" style={{ fontFamily: 'Hind, sans-serif' }}>
              {product.name}
            </h2>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} count={product.reviewCount} />
              <span className={cn(
                'text-xs font-semibold',
                product.inStock ? 'text-tp-green' : 'text-tp-red-2'
              )}>
                {product.inStock ? `In Stock (${product.stockCount})` : 'Out of Stock'}
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-bold text-tp-dark">{fmt(product.price)}</span>
              {product.oldPrice && (
                <>
                  <span className="text-sm text-tp-grey-2 line-through">{fmt(product.oldPrice)}</span>
                  <span className="text-xs bg-tp-red text-white px-1.5 py-0.5 rounded-sm font-semibold">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-tp-grey leading-relaxed mb-5">
              {product.shortDescription}
            </p>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <p className="text-sm font-semibold text-tp-dark mb-2">
                  Color: <span className="font-normal text-tp-grey">
                    {product.colors.find(c => c.id === selectedColor)?.name}
                  </span>
                </p>
                <div className="flex gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color.id)}
                      title={color.name}
                      className={cn(
                        'w-7 h-7 rounded-full border-2 transition-all duration-200 flex items-center justify-center',
                        selectedColor === color.id ? 'border-tp-dark scale-110' : 'border-transparent hover:border-tp-grey-2'
                      )}
                      style={{ backgroundColor: color.hex }}
                    >
                      {selectedColor === color.id && (
                        <Check size={12} className={color.hex === '#FFFFFF' ? 'text-tp-dark' : 'text-white'} strokeWidth={3} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 mb-5">
              <Quantity
                value={qty}
                min={1}
                max={product.stockCount}
                onChange={setQty}
              />
              <button
                onClick={handleAdd}
                disabled={!product.inStock}
                className="tp-btn flex-1"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>
            </div>

            {/* Wishlist + Compare */}
            <div className="flex gap-3 mb-5">
              <button
                onClick={handleWishlist}
                className={cn(
                  'flex items-center gap-1.5 text-sm transition-colors',
                  isWishlisted ? 'text-tp-red' : 'text-tp-grey hover:text-tp-red'
                )}
              >
                <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Meta */}
            <div className="border-t border-tp-border pt-4 space-y-1.5 text-xs text-tp-grey-2">
              <p><span className="text-tp-dark font-medium">SKU:</span> {product.sku}</p>
              <p><span className="text-tp-dark font-medium">Brand:</span> {product.brand}</p>
              <p><span className="text-tp-dark font-medium">Tags:</span> {product.tags.join(', ')}</p>
            </div>

            {/* View detail link */}
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="mt-4 inline-flex items-center gap-1 text-sm text-tp-red hover:underline"
            >
              View Full Details <ChevronRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
