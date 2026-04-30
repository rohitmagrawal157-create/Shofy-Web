import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Heart, ShoppingCart, ArrowLeftRight, Share2, Check,
  ChevronRight, Truck, RefreshCw, Shield, Star
} from 'lucide-react'
import { PRODUCTS } from '@/data'
import { useStore } from '@/store'
import { StarRating, Quantity, ProductBadge, PageTitleArea, Breadcrumb } from '@/components/ui'
import ProductCard from '@/components/product/ProductCard'
import QuickViewModal from '@/components/product/QuickViewModal'
import { fmt, pct, cn } from '@/utils'
import type { Product } from '@/types'
import toast from 'react-hot-toast'

type Tab = 'description' | 'specifications' | 'reviews'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const product = PRODUCTS.find(p => p.slug === slug)

  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.id ?? '')
  const [activeImg, setActiveImg] = useState(0)
  const [activeTab, setActiveTab] = useState<Tab>('description')
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const addToCart = useStore(s => s.addToCart)
  const setCartOpen = useStore(s => s.setCartOpen)
  const toggleWishlist = useStore(s => s.toggleWishlist)
  const isWishlisted = useStore(s => product ? s.isWishlisted(product.id) : false)
  const toggleCompare = useStore(s => s.toggleCompare)
  const isCompared = useStore(s => product ? s.isCompared(product.id) : false)

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h2 className="text-2xl font-bold text-tp-dark mb-4">Product Not Found</h2>
        <p className="text-tp-grey mb-6">The product you're looking for doesn't exist.</p>
        <Link to="/shop" className="tp-btn">Back to Shop</Link>
      </div>
    )
  }

  const discount = product.oldPrice ? pct(product.price, product.oldPrice) : product.discount
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, qty, selectedColor || undefined)
    setCartOpen(true)
    toast.success('Added to cart!', {
      style: { borderRadius: '4px', background: '#010F1C', color: '#fff' },
    })
  }

  const handleBuyNow = () => {
    addToCart(product, qty, selectedColor || undefined)
    navigate('/checkout')
  }

  const handleWishlist = () => {
    toggleWishlist(product)
    toast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', {
      icon: isWishlisted ? '💔' : '❤️',
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied!', { style: { borderRadius: '4px' } })
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-tp-grey-6 py-4">
        <div className="container">
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'Shop', href: '/shop' },
            { label: product.subcategory, href: `/shop?category=${product.category}` },
            { label: product.name },
          ]} />
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-10">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10">

            {/* Gallery */}
            <div>
              <div className="aspect-square bg-tp-grey-6 rounded-sm overflow-hidden mb-3 border border-tp-border flex items-center justify-center">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <ProductBadge type={product.badge} />
                  </div>
                )}
                <img
                  src={product.images[activeImg]?.url}
                  alt={product.images[activeImg]?.alt || product.name}
                  className="max-h-full max-w-full object-contain p-6"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={cn(
                        'w-20 h-20 rounded-sm border-2 overflow-hidden bg-tp-grey-6 flex items-center justify-center transition-colors',
                        activeImg === i ? 'border-tp-red' : 'border-tp-border hover:border-tp-grey-2'
                      )}
                    >
                      <img src={img.url} alt={img.alt} className="max-h-full max-w-full object-contain p-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              {/* Brand & Title */}
              <Link
                to={`/shop?category=${product.category}`}
                className="text-xs text-tp-grey-2 hover:text-tp-red transition-colors uppercase tracking-wider"
              >
                {product.brand}
              </Link>
              <h1 className="text-2xl lg:text-3xl font-bold text-tp-dark mt-1 mb-4 leading-snug" style={{ fontFamily: 'Hind, sans-serif' }}>
                {product.name}
              </h1>

              {/* Rating & Stock */}
              <div className="flex flex-wrap items-center gap-4 mb-5 pb-5 border-b border-tp-border">
                <StarRating rating={product.rating} count={product.reviewCount} size={16} />
                <span className="text-xs text-tp-grey-2">|</span>
                <span className={cn(
                  'text-sm font-semibold',
                  product.inStock ? 'text-tp-green' : 'text-tp-red-2'
                )}>
                  {product.inStock ? `✓ In Stock (${product.stockCount} available)` : '✗ Out of Stock'}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl font-bold text-tp-dark">{fmt(product.price)}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-lg text-tp-grey-2 line-through">{fmt(product.oldPrice)}</span>
                    <span className="bg-tp-red text-white text-sm font-semibold px-2 py-0.5 rounded-sm">
                      -{discount}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-tp-grey leading-relaxed mb-6">
                {product.description}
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
                          'w-8 h-8 rounded-full border-2 transition-all duration-200 flex items-center justify-center',
                          selectedColor === color.id ? 'border-tp-dark scale-110' : 'border-transparent hover:border-tp-grey-2'
                        )}
                        style={{ backgroundColor: color.hex }}
                      >
                        {selectedColor === color.id && (
                          <Check size={13} className={color.hex === '#FFFFFF' ? 'text-tp-dark' : 'text-white'} strokeWidth={3} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Qty + Actions */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Quantity value={qty} min={1} max={product.stockCount} onChange={setQty} />
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="tp-btn flex-1 min-w-[140px]"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="w-full tp-btn-border mb-5"
              >
                Buy Now
              </button>

              {/* Wishlist, Compare, Share */}
              <div className="flex items-center gap-5 mb-6 pb-6 border-b border-tp-border">
                <button
                  onClick={handleWishlist}
                  className={cn(
                    'flex items-center gap-1.5 text-sm transition-colors',
                    isWishlisted ? 'text-tp-red' : 'text-tp-grey hover:text-tp-red'
                  )}
                >
                  <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
                  {isWishlisted ? 'Wishlisted' : 'Wishlist'}
                </button>
                <button
                  onClick={() => toggleCompare(product)}
                  className={cn(
                    'flex items-center gap-1.5 text-sm transition-colors',
                    isCompared ? 'text-tp-blue' : 'text-tp-grey hover:text-tp-blue'
                  )}
                >
                  <ArrowLeftRight size={16} />
                  Compare
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-sm text-tp-grey hover:text-tp-dark transition-colors"
                >
                  <Share2 size={16} />
                  Share
                </button>
              </div>

              {/* Meta */}
              <div className="space-y-2 text-sm mb-6">
                <p><span className="font-medium text-tp-dark">SKU:</span> <span className="text-tp-grey">{product.sku}</span></p>
                <p><span className="font-medium text-tp-dark">Category:</span> <span className="text-tp-grey">{product.subcategory}</span></p>
                <p><span className="font-medium text-tp-dark">Tags:</span> {product.tags.map((tag, i) => (
                  <Link key={tag} to={`/shop?q=${tag}`} className="text-tp-grey hover:text-tp-red transition-colors">
                    {tag}{i < product.tags.length - 1 ? ', ' : ''}
                  </Link>
                ))}</p>
              </div>

              {/* Shipping badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: <Truck size={18} />, text: 'Free Shipping over $150' },
                  { icon: <RefreshCw size={18} />, text: '30-Day Returns' },
                  { icon: <Shield size={18} />, text: 'Secure Checkout' },
                ].map(b => (
                  <div key={b.text} className="flex flex-col items-center text-center gap-1.5 bg-tp-grey-6 rounded-sm p-3">
                    <span className="text-tp-red">{b.icon}</span>
                    <span className="text-[11px] text-tp-grey leading-tight">{b.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-10 border-t border-tp-border">
        <div className="container">
          <div className="flex border-b border-tp-border mb-8">
            {(['description', 'specifications', 'reviews'] as Tab[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-6 py-3 text-sm font-medium border-b-2 -mb-px transition-all capitalize',
                  activeTab === tab
                    ? 'border-tp-red text-tp-red'
                    : 'border-transparent text-tp-grey-2 hover:text-tp-dark'
                )}
              >
                {tab === 'reviews' ? `Reviews (${product.reviewCount})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="max-w-3xl">
              <p className="text-sm text-tp-grey leading-relaxed mb-5">{product.description}</p>
              {product.highlights.length > 0 && (
                <ul className="space-y-2">
                  {product.highlights.map(h => (
                    <li key={h} className="flex items-start gap-2 text-sm text-tp-grey">
                      <Check size={15} className="text-tp-green mt-0.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="max-w-2xl">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val], i) => (
                    <tr key={key} className={i % 2 === 0 ? 'bg-tp-grey-6' : 'bg-white'}>
                      <td className="py-3 px-4 font-medium text-tp-dark w-1/3">{key}</td>
                      <td className="py-3 px-4 text-tp-grey">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-2xl">
              <div className="flex items-center gap-6 mb-8 p-6 bg-tp-grey-6 rounded-sm">
                <div className="text-center">
                  <div className="text-5xl font-bold text-tp-dark mb-1">{product.rating}</div>
                  <div className="flex justify-center mb-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-300'} fill={i < Math.floor(product.rating) ? '#FBBF24' : 'none'} />
                    ))}
                  </div>
                  <p className="text-xs text-tp-grey-2">{product.reviewCount} reviews</p>
                </div>
              </div>
              <p className="text-sm text-tp-grey-2 italic">Be the first to leave a detailed review for this product.</p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-14 border-t border-tp-border">
          <div className="container">
            <h2 className="tp-section-title mb-8">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
              {related.map(p => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  )
}
