import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Truck, RefreshCw, Tag, Headphones, Zap, ArrowRight } from 'lucide-react'
import { PRODUCTS, CATEGORIES, SLIDERS, OFFER_BANNERS, BLOG_POSTS, fmt } from '@/data'
import ProductCard from '@/components/product/ProductCard'
import QuickViewModal from '@/components/product/QuickViewModal'
import { SectionTitle, Countdown } from '@/components/ui'
import { useCountdown } from '@/hooks'
import type { Product } from '@/types'

// ── Hero Slider ───────────────────────────────────────────────────────────
function HeroSlider() {
  const [idx, setIdx] = useState(0)
  const slide = SLIDERS[idx]

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: slide.bgColor, minHeight: 480, transition: 'background 0.6s ease' }}
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-8 left-8 w-48 h-48 rounded-full border border-white" />
        <div className="absolute top-24 left-32 w-24 h-24 rounded-full border border-white" />
        <div className="absolute bottom-8 right-1/4 w-32 h-32 rounded-full border border-white" />
      </div>

      <div className="container relative z-10">
        <div className="flex items-center min-h-[480px] gap-8">
          {/* Text */}
          <div className="flex-1 py-16 animate-fade-in" key={idx}>
            <p className={`text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-sm inline-block ${
              slide.textLight ? 'bg-white/20 text-white' : 'bg-tp-red/10 text-tp-red'
            }`}>
              {slide.badge}
            </p>
            <h1
              className={`text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-4 ${
                slide.textLight ? 'text-white' : 'text-tp-dark'
              }`}
              style={{ fontFamily: 'Hind, sans-serif', maxWidth: 480 }}
            >
              {slide.title}
            </h1>
            <p className={`text-sm mb-1 ${slide.textLight ? 'text-white/60' : 'text-tp-grey-2'}`}>
              {slide.pricePrefix}
            </p>
            <p className={`text-4xl font-bold mb-8 ${slide.textLight ? 'text-white' : 'text-tp-red'}`}>
              {slide.price}
            </p>
            <Link
              to={slide.ctaLink}
              className={`inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-sm transition-all duration-300 ${
                slide.textLight
                  ? 'bg-white text-tp-dark hover:bg-tp-red hover:text-white'
                  : 'bg-tp-red text-white hover:bg-tp-dark'
              }`}
            >
              {slide.ctaText}
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Image */}
          <div className="hidden md:flex flex-1 justify-center items-end">
            <img
              key={idx}
              src={slide.image}
              alt={slide.title}
              className="max-h-[400px] w-full max-w-[420px] object-contain animate-fade-in drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        onClick={() => setIdx((idx - 1 + SLIDERS.length) % SLIDERS.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-sm flex items-center justify-center backdrop-blur-sm transition z-20"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => setIdx((idx + 1) % SLIDERS.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-sm flex items-center justify-center backdrop-blur-sm transition z-20"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {SLIDERS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`rounded-full transition-all duration-300 ${
              i === idx ? 'w-6 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

// ── Categories ────────────────────────────────────────────────────────────
function CategorySection() {
  return (
    <section className="py-12 border-b border-tp-border">
      <div className="container">
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <Link key={cat.id} to={`/shop?category=${cat.id}`} className="group text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-tp-grey-6 border-2 border-transparent group-hover:border-tp-red overflow-hidden mb-3 transition-all duration-300 shadow-card">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-sm font-semibold text-tp-dark group-hover:text-tp-red transition-colors leading-tight">
                {cat.name}
              </h3>
              <p className="text-xs text-tp-grey-2 mt-0.5">{cat.count} Products</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Feature Badges ────────────────────────────────────────────────────────
function FeatureSection() {
  const features = [
    { icon: <Truck size={28} />, title: 'Free Delivery', sub: 'Orders from $150+' },
    { icon: <RefreshCw size={28} />, title: 'Return & Refund', sub: '30-day money back' },
    { icon: <Tag size={28} />, title: 'Member Discount', sub: 'On orders over $140' },
    { icon: <Headphones size={28} />, title: 'Support 24/7', sub: 'Contact us anytime' },
  ]
  return (
    <section className="py-10 border-b border-tp-border bg-white">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => (
            <div key={f.title} className="flex items-center gap-4 group">
              <div className="w-12 h-12 flex-shrink-0 rounded-sm bg-tp-red/10 text-tp-red flex items-center justify-center group-hover:bg-tp-red group-hover:text-white transition-all duration-300">
                {f.icon}
              </div>
              <div>
                <h3 className="font-bold text-tp-dark text-sm" style={{ fontFamily: 'Hind, sans-serif' }}>
                  {f.title}
                </h3>
                <p className="text-xs text-tp-grey-2">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Trending Products ─────────────────────────────────────────────────────
type TrendingTab = 'new' | 'featured' | 'topsellers'

function TrendingProducts({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const [tab, setTab] = useState<TrendingTab>('featured')

  const filtered = PRODUCTS.filter(p => {
    if (tab === 'new') return p.isNew
    if (tab === 'featured') return p.isFeatured
    return p.isBestSeller
  }).slice(0, 8)

  const displayed = filtered.length ? filtered : PRODUCTS.slice(0, 8)

  const tabs: { key: TrendingTab; label: string }[] = [
    { key: 'new', label: 'New' },
    { key: 'featured', label: 'Featured' },
    { key: 'topsellers', label: 'Top Sellers' },
  ]

  return (
    <section className="py-14">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionTitle title="Trending Products" subtitle="What's Hot" />
          <div className="flex gap-0 border-b border-tp-border">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`px-5 py-2.5 text-sm font-medium border-b-2 -mb-px transition-all duration-200 ${
                  tab === t.key
                    ? 'border-tp-red text-tp-red'
                    : 'border-transparent text-tp-grey-2 hover:text-tp-dark'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {displayed.map(p => (
            <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/shop" className="tp-btn-border inline-flex items-center gap-2">
            View All Products <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ── Offer Banners ─────────────────────────────────────────────────────────
function OfferBanners() {
  return (
    <section className="py-6">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-5">
          {OFFER_BANNERS.map(b => (
            <Link
              key={b.id}
              to={b.link}
              className="group flex items-center justify-between rounded-sm overflow-hidden px-8 py-6 relative hover:shadow-card-2 transition-shadow duration-300"
              style={{ background: b.bg, minHeight: 160 }}
            >
              <div className="relative z-10">
                <span className="text-xs font-semibold text-tp-red uppercase tracking-wider block mb-2">
                  {b.tag}
                </span>
                <h3 className="text-lg font-bold text-tp-dark mb-1 max-w-[180px] leading-snug" style={{ fontFamily: 'Hind, sans-serif' }}>
                  {b.title}
                </h3>
                <p className="text-xs text-tp-grey-2 mb-3">{b.subtitle}</p>
                <p className="text-xl font-bold text-tp-dark">{b.price}</p>
              </div>
              <div className="relative z-10 flex-shrink-0">
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-32 h-32 object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Flash Sale ────────────────────────────────────────────────────────────
function FlashSale({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const saleEnd = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000)
  const timeLeft = useCountdown(saleEnd)
  const saleProducts = PRODUCTS.filter(p => p.oldPrice).slice(0, 4)

  return (
    <section className="py-14 bg-tp-grey-6">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <div className="flex items-center gap-4">
            <Zap size={28} className="text-tp-red flex-shrink-0" />
            <SectionTitle title="Flash Sale" subtitle="Limited Time" />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-tp-grey-2">Ends in:</span>
            <Countdown {...timeLeft} />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {saleProducts.map(p => (
            <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Blog Section ──────────────────────────────────────────────────────────
function BlogSection() {
  return (
    <section className="py-14">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionTitle title="Latest News" subtitle="From Our Blog" />
          <Link to="/blog" className="text-sm font-medium text-tp-red hover:underline flex items-center gap-1">
            View All Posts <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="group">
              <div className="rounded-sm overflow-hidden mb-4 aspect-[16/10] bg-tp-grey-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3 text-xs text-tp-grey-2">
                  <span className="bg-tp-red/10 text-tp-red px-2 py-0.5 rounded-sm font-medium">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                  <span>{post.readTime} min read</span>
                </div>
                <Link to={`/blog`}>
                  <h3 className="font-bold text-tp-dark leading-snug mb-2 group-hover:text-tp-red transition-colors line-clamp-2" style={{ fontFamily: 'Hind, sans-serif' }}>
                    {post.title}
                  </h3>
                </Link>
                <p className="text-sm text-tp-grey-2 line-clamp-2">{post.excerpt}</p>
                <Link to="/blog" className="inline-flex items-center gap-1 text-xs font-semibold text-tp-red mt-3 hover:gap-2 transition-all">
                  Read More <ArrowRight size={12} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  return (
    <>
      <HeroSlider />
      <CategorySection />
      <FeatureSection />
      <TrendingProducts onQuickView={setQuickViewProduct} />
      <OfferBanners />
      <FlashSale onQuickView={setQuickViewProduct} />
      <BlogSection />

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </>
  )
}
