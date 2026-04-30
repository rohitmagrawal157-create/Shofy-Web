import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, LayoutGrid, List, X, ChevronDown, ChevronUp, Star } from 'lucide-react'
import { PRODUCTS, NAV_CATEGORIES, fmt } from '@/data'
import ProductCard from '@/components/product/ProductCard'
import QuickViewModal from '@/components/product/QuickViewModal'
import { PageTitleArea, EmptyState } from '@/components/ui'
import type { Product, SortBy, ViewMode } from '@/types'
import { cn } from '@/utils'

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'default', label: 'Default Sorting' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'best-selling', label: 'Best Selling' },
]

function FilterAccordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-tp-border pb-5 mb-5 last:border-0 last:mb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-sm font-bold text-tp-dark mb-3"
        style={{ fontFamily: 'Hind, sans-serif' }}
      >
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div className="animate-fade-in">{children}</div>}
    </div>
  )
}

export default function ShopPage() {
  const [sp] = useSearchParams()
  const query = sp.get('q') ?? ''
  const catParam = sp.get('category') ?? ''
  const filterParam = sp.get('filter') ?? ''

  const [sortBy, setSortBy] = useState<SortBy>('default')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [catFilter, setCatFilter] = useState(catParam)
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(2000)
  const [minRating, setMinRating] = useState(0)
  const [brandsFilter, setBrandsFilter] = useState<string[]>([])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const allBrands = useMemo(() => [...new Set(PRODUCTS.map(p => p.brand))].sort(), [])

  const results = useMemo(() => {
    let r = [...PRODUCTS]
    if (query) {
      const q = query.toLowerCase()
      r = r.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      )
    }
    if (catFilter) r = r.filter(p => p.category === catFilter)
    if (filterParam === 'new') r = r.filter(p => p.isNew)
    if (filterParam === 'bestseller') r = r.filter(p => p.isBestSeller)
    if (filterParam === 'sale') r = r.filter(p => !!p.oldPrice)
    if (filterParam === 'featured') r = r.filter(p => p.isFeatured)
    r = r.filter(p => p.price >= minPrice && p.price <= maxPrice)
    if (minRating > 0) r = r.filter(p => p.rating >= minRating)
    if (brandsFilter.length) r = r.filter(p => brandsFilter.includes(p.brand))
    if (inStockOnly) r = r.filter(p => p.inStock)
    switch (sortBy) {
      case 'price-asc': r.sort((a, b) => a.price - b.price); break
      case 'price-desc': r.sort((a, b) => b.price - a.price); break
      case 'rating': r.sort((a, b) => b.rating - a.rating); break
      case 'newest': r.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
      case 'best-selling': r.sort((a, b) => b.reviewCount - a.reviewCount); break
    }
    return r
  }, [query, catFilter, filterParam, minPrice, maxPrice, minRating, brandsFilter, inStockOnly, sortBy])

  const clearFilters = () => {
    setCatFilter('')
    setMinPrice(0)
    setMaxPrice(2000)
    setMinRating(0)
    setBrandsFilter([])
    setInStockOnly(false)
    setSortBy('default')
  }

  const activeFilterCount = [
    catFilter,
    minPrice > 0,
    maxPrice < 2000,
    minRating > 0,
    brandsFilter.length > 0,
    inStockOnly,
  ].filter(Boolean).length

  const toggleBrand = (brand: string) =>
    setBrandsFilter(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    )

  // Sidebar content
  const SidebarContent = () => (
    <div>
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between mb-5">
          <span className="text-xs text-tp-grey-2">{activeFilterCount} filter(s) active</span>
          <button onClick={clearFilters} className="text-xs text-tp-red hover:underline flex items-center gap-1">
            <X size={12} /> Clear all
          </button>
        </div>
      )}

      {/* Category */}
      <FilterAccordion title="Category">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setCatFilter('')}
              className={cn(
                'text-sm w-full text-left transition-colors flex items-center justify-between',
                !catFilter ? 'text-tp-red font-medium' : 'text-tp-grey hover:text-tp-red'
              )}
            >
              All Categories
              <span className="text-xs text-tp-grey-2">({PRODUCTS.length})</span>
            </button>
          </li>
          {NAV_CATEGORIES.slice(0, 8).map(cat => {
            const count = PRODUCTS.filter(p => p.category === cat.id).length
            if (count === 0) return null
            return (
              <li key={cat.id}>
                <button
                  onClick={() => setCatFilter(cat.id)}
                  className={cn(
                    'text-sm w-full text-left transition-colors flex items-center justify-between',
                    catFilter === cat.id ? 'text-tp-red font-medium' : 'text-tp-grey hover:text-tp-red'
                  )}
                >
                  {cat.label}
                  <span className="text-xs text-tp-grey-2">({count})</span>
                </button>
              </li>
            )
          })}
        </ul>
      </FilterAccordion>

      {/* Price Range */}
      <FilterAccordion title="Price Range">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={minPrice}
              onChange={e => setMinPrice(+e.target.value)}
              min={0}
              max={maxPrice}
              className="tp-input py-2 text-xs"
              placeholder="Min"
            />
            <span className="text-tp-grey-2 text-sm">—</span>
            <input
              type="number"
              value={maxPrice}
              onChange={e => setMaxPrice(+e.target.value)}
              min={minPrice}
              max={5000}
              className="tp-input py-2 text-xs"
              placeholder="Max"
            />
          </div>
          <div className="text-xs text-tp-grey-2">
            Range: {fmt(minPrice)} – {fmt(maxPrice)}
          </div>
        </div>
      </FilterAccordion>

      {/* Brand */}
      <FilterAccordion title="Brand">
        <ul className="space-y-2">
          {allBrands.map(brand => {
            const count = PRODUCTS.filter(p => p.brand === brand).length
            return (
              <li key={brand}>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={brandsFilter.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="rounded accent-tp-red"
                  />
                  <span className={cn(
                    'text-sm transition-colors',
                    brandsFilter.includes(brand) ? 'text-tp-red font-medium' : 'text-tp-grey group-hover:text-tp-dark'
                  )}>
                    {brand}
                  </span>
                  <span className="text-xs text-tp-grey-2 ml-auto">({count})</span>
                </label>
              </li>
            )
          })}
        </ul>
      </FilterAccordion>

      {/* Rating */}
      <FilterAccordion title="Rating">
        <ul className="space-y-2">
          {[4, 3, 2, 1].map(r => (
            <li key={r}>
              <button
                onClick={() => setMinRating(minRating === r ? 0 : r)}
                className={cn(
                  'flex items-center gap-2 text-sm transition-colors w-full text-left',
                  minRating === r ? 'text-tp-red' : 'text-tp-grey hover:text-tp-dark'
                )}
              >
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={i < r ? 'text-amber-400' : 'text-gray-300'}
                      fill={i < r ? '#FBBF24' : 'none'}
                    />
                  ))}
                </div>
                <span>& up</span>
              </button>
            </li>
          ))}
        </ul>
      </FilterAccordion>

      {/* In Stock */}
      <FilterAccordion title="Availability">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={e => setInStockOnly(e.target.checked)}
            className="rounded accent-tp-red"
          />
          <span className="text-sm text-tp-grey">In Stock Only</span>
        </label>
      </FilterAccordion>
    </div>
  )

  return (
    <>
      <PageTitleArea
        title={query ? `Search: "${query}"` : 'Shop'}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]}
      />

      <div className="container pb-16">
        <div className="flex gap-7">

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white border border-tp-border rounded-sm p-5 sticky top-24">
              <h3 className="font-bold text-tp-dark mb-5 pb-3 border-b border-tp-border" style={{ fontFamily: 'Hind, sans-serif' }}>
                Filter Products
              </h3>
              <SidebarContent />
            </div>
          </aside>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <>
              <div className="fixed inset-0 bg-black/50 z-[80]" onClick={() => setSidebarOpen(false)} />
              <div className="fixed top-0 left-0 h-full w-72 bg-white z-[85] overflow-y-auto p-5 shadow-card-2">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-tp-dark" style={{ fontFamily: 'Hind, sans-serif' }}>Filters</h3>
                  <button onClick={() => setSidebarOpen(false)} className="text-tp-grey hover:text-tp-red">
                    <X size={20} />
                  </button>
                </div>
                <SidebarContent />
              </div>
            </>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mb-6 bg-tp-grey-6 px-4 py-3 rounded-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 text-sm text-tp-grey hover:text-tp-red transition-colors"
                >
                  <SlidersHorizontal size={16} />
                  <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
                </button>
                <p className="text-sm text-tp-grey-2 hidden sm:block">
                  Showing <span className="font-semibold text-tp-dark">{results.length}</span> results
                  {query && <> for "<span className="text-tp-dark">{query}</span>"</>}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortBy)}
                  className="text-sm border border-tp-border rounded-sm px-3 py-1.5 text-tp-grey focus:outline-none focus:border-tp-red transition-colors cursor-pointer"
                >
                  {SORT_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>

                {/* View mode */}
                <div className="flex border border-tp-border rounded-sm overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn('p-2 transition-colors', viewMode === 'grid' ? 'bg-tp-red text-white' : 'text-tp-grey hover:bg-tp-grey-6')}
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn('p-2 transition-colors', viewMode === 'list' ? 'bg-tp-red text-white' : 'text-tp-grey hover:bg-tp-grey-6')}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {results.length === 0 ? (
              <EmptyState
                title="No products found"
                desc="Try adjusting your filters or search terms."
                action={
                  <button onClick={clearFilters} className="tp-btn">
                    Clear Filters
                  </button>
                }
              />
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4">
                {results.map(p => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {results.map(p => (
                  <div key={p.id} className="flex gap-5 bg-white border border-tp-border rounded-sm p-4 hover:shadow-card transition-shadow">
                    <div className="w-36 h-36 flex-shrink-0 bg-tp-grey-6 rounded-sm overflow-hidden">
                      <img src={p.images[0]?.url} alt={p.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-tp-grey-2 mb-1">{p.brand}</p>
                      <h3 className="font-semibold text-tp-dark mb-1 line-clamp-2" style={{ fontFamily: 'Hind, sans-serif' }}>
                        {p.name}
                      </h3>
                      <p className="text-sm text-tp-grey line-clamp-2 mb-3">{p.shortDescription}</p>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-tp-dark">{fmt(p.price)}</span>
                        {p.oldPrice && <span className="text-sm text-tp-grey-2 line-through">{fmt(p.oldPrice)}</span>}
                        <button
                          onClick={() => setQuickViewProduct(p)}
                          className="tp-btn-sm ml-auto"
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  )
}
