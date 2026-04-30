import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Eye, ShoppingCart, ArrowLeftRight } from 'lucide-react'
import { useStore } from '@/store'
import { StarRating, ProductBadge } from '@/components/ui'
import { fmt, pct, cn } from '@/utils'
import type { Product } from '@/types'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [imgError, setImgError] = useState(false)

  const addToCart = useStore(s => s.addToCart)
  const toggleWishlist = useStore(s => s.toggleWishlist)
  const isWishlisted = useStore(s => s.isWishlisted(product.id))
  const toggleCompare = useStore(s => s.toggleCompare)
  const isCompared = useStore(s => s.isCompared(product.id))
  const setCartOpen = useStore(s => s.setCartOpen)

  const img = product.images[0]?.url ?? ''
  const discount = product.oldPrice ? pct(product.price, product.oldPrice) : product.discount

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart(product, 1)
    setCartOpen(true)
    toast.success('Added to cart!', {
      style: { borderRadius: '4px', background: '#010F1C', color: '#fff' },
      iconTheme: { primary: '#0BA42D', secondary: '#fff' },
    })
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleWishlist(product)
    toast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', {
      icon: isWishlisted ? '💔' : '❤️',
      style: { borderRadius: '4px' },
    })
  }

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleCompare(product)
    toast(isCompared ? 'Removed from compare' : 'Added to compare!', {
      style: { borderRadius: '4px' },
    })
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    onQuickView?.(product)
  }

  return (
    <div className="tp-product-card group">
      {/* Badge */}
      {product.badge && (
        <ProductBadge type={product.badge} label={
          product.badge === 'offer' && discount ? `-${discount}%` : undefined
        } />
      )}

      {/* Image */}
      <Link to={`/product/${product.slug}`} className="tp-product-card-img block">
        <img
          src={imgError ? 'https://via.placeholder.com/400x400?text=No+Image' : img}
          alt={product.images[0]?.alt || product.name}
          onError={() => setImgError(true)}
        />

        {/* Action buttons (right side) */}
        <div className="tp-product-card-actions">
          <button
            onClick={handleWishlist}
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={cn('tp-product-card-action-btn', isWishlisted && 'bg-tp-red text-white')}
          >
            <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          {onQuickView && (
            <button
              onClick={handleQuickView}
              title="Quick view"
              className="tp-product-card-action-btn"
            >
              <Eye size={15} />
            </button>
          )}
          <button
            onClick={handleCompare}
            title={isCompared ? 'Remove from compare' : 'Add to compare'}
            className={cn('tp-product-card-action-btn', isCompared && 'bg-tp-blue text-white')}
          >
            <ArrowLeftRight size={15} />
          </button>
        </div>

        {/* Add to cart (bottom) */}
        <button
          onClick={handleAddToCart}
          className="tp-product-card-add absolute bottom-0 left-0 right-0"
        >
          <ShoppingCart size={14} />
          Add to Cart
        </button>
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-tp-grey-2 mb-1">{product.brand}</p>
        <Link
          to={`/product/${product.slug}`}
          className="text-sm font-medium text-tp-dark hover:text-tp-red transition-colors line-clamp-2 leading-snug block mb-2"
        >
          {product.name}
        </Link>
        <StarRating rating={product.rating} count={product.reviewCount} size={12} />
        <div className="flex items-center gap-2 mt-2">
          <span className="font-bold text-tp-dark">{fmt(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs text-tp-grey-2 line-through">{fmt(product.oldPrice)}</span>
          )}
          {discount && (
            <span className="text-xs text-tp-green font-semibold">-{discount}%</span>
          )}
        </div>
        {product.stockCount < 10 && product.inStock && (
          <p className="text-xs text-tp-orange mt-1.5">
            Only {product.stockCount} left in stock!
          </p>
        )}
        {!product.inStock && (
          <p className="text-xs text-tp-red-2 mt-1.5">Out of stock</p>
        )}
      </div>
    </div>
  )
}
