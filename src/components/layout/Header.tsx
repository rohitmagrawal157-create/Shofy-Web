import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingCart, Menu, X, ChevronDown, GitCompare, User, Phone } from 'lucide-react'
import { useStore } from '@/store'
import { useScrollY, useClickOutside, useDebounce, useScrollLock } from '@/hooks'
import { PRODUCTS, NAV_CATEGORIES } from '@/data'
import { cn, fmt } from '@/utils'

// ── Search Overlay ────────────────────────────────────────────────────────
function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const debouncedQ = useDebounce(q, 200)
  const addRecentSearch = useStore(s => s.addRecentSearch)
  const recentSearches = useStore(s => s.recentSearches)
  const ref = useRef<HTMLDivElement>(null)
  useScrollLock(open)
  useClickOutside(ref, onClose)

  const results = debouncedQ.length > 1
    ? PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(debouncedQ.toLowerCase()) ||
        p.brand.toLowerCase().includes(debouncedQ.toLowerCase())
      ).slice(0, 5)
    : []

  const handleSearch = (term: string) => {
    if (!term.trim()) return
    addRecentSearch(term.trim())
    navigate(`/shop?q=${encodeURIComponent(term.trim())}`)
    onClose()
    setQ('')
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 flex items-start justify-center pt-20 px-4">
      <div ref={ref} className="bg-white rounded-sm shadow-card-2 w-full max-w-xl animate-slide-down">
        <div className="flex items-center border-b border-tp-border px-4">
          <Search size={18} className="text-tp-grey-2 flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch(q)}
            placeholder="Search for products, brands…"
            className="flex-1 px-3 py-4 text-sm text-tp-dark placeholder:text-tp-grey-2 focus:outline-none"
          />
          <button onClick={onClose} className="text-tp-grey-2 hover:text-tp-red transition-colors">
            <X size={18} />
          </button>
        </div>

        {results.length > 0 && (
          <ul className="py-2 max-h-80 overflow-y-auto">
            {results.map(p => (
              <li key={p.id}>
                <Link
                  to={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-tp-grey-6 transition-colors"
                >
                  <img src={p.images[0]?.url} alt={p.name} className="w-10 h-10 object-contain rounded-sm bg-tp-grey-6" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-tp-dark line-clamp-1">{p.name}</p>
                    <p className="text-xs text-tp-red font-semibold mt-0.5">{fmt(p.price)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {q.length < 2 && recentSearches.length > 0 && (
          <div className="p-4">
            <p className="text-xs text-tp-grey-2 mb-2 font-medium uppercase tracking-wider">Recent Searches</p>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map(s => (
                <button
                  key={s}
                  onClick={() => handleSearch(s)}
                  className="text-xs px-3 py-1 border border-tp-border rounded-sm text-tp-grey hover:border-tp-red hover:text-tp-red transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {q.length > 1 && results.length === 0 && (
          <div className="px-4 py-6 text-center text-sm text-tp-grey-2">
            No products found for "<span className="text-tp-dark">{q}</span>"
          </div>
        )}
      </div>
    </div>
  )
}

// ── Mobile Offcanvas ──────────────────────────────────────────────────────
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useScrollLock(open)
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-[80]" onClick={onClose} />}
      <div className={cn(
        'fixed top-0 left-0 h-full w-72 bg-white z-[85] shadow-card-2 flex flex-col',
        'transition-transform duration-300',
        open ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between p-5 border-b border-tp-border">
          <Link to="/" onClick={onClose} className="text-xl font-bold text-tp-dark" style={{ fontFamily: 'Hind, sans-serif' }}>
            Shofy
          </Link>
          <button onClick={onClose} className="text-tp-grey hover:text-tp-red transition-colors">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-5">
          <ul className="space-y-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/blog', label: 'Blog' },
              { to: '/contact', label: 'Contact' },
              { to: '/wishlist', label: 'Wishlist' },
              { to: '/cart', label: 'Cart' },
              { to: '/profile', label: 'My Account' },
            ].map(item => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="block py-2.5 px-3 text-sm font-medium text-tp-dark hover:text-tp-red hover:bg-tp-grey-6 rounded-sm transition-all"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-5 border-t border-tp-border">
          <a href="tel:+14027632824" className="flex items-center gap-2 text-sm text-tp-grey">
            <Phone size={16} className="text-tp-red" />
            +(402) 763 282 46
          </a>
        </div>
      </div>
    </>
  )
}

// ── Main Header ───────────────────────────────────────────────────────────
export default function Header() {
  const scrollY = useScrollY()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const cartCount = useStore(s => s.cartCount())
  const wishlistCount = useStore(s => s.wishlist.length)
  const compareCount = useStore(s => s.compareList.length)
  const setCartOpen = useStore(s => s.setCartOpen)

  const sticky = scrollY > 80

  return (
    <>
      {/* ── Top Bar ──────────────────────────────────────────────────────── */}
      <div className="hidden md:block bg-tp-dark text-white text-xs">
        <div className="container">
          <div className="flex items-center justify-between py-2.5">
            <p className="text-white/70">
              Free shipping on all orders over $150 🚚
            </p>
            <div className="flex items-center gap-5">
              <a href="tel:+14027632824" className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
                <Phone size={12} />
                +(402) 763 282 46
              </a>
              <Link to="/login" className="text-white/70 hover:text-white transition-colors">Sign In</Link>
              <span className="text-white/30">|</span>
              <Link to="/register" className="text-white/70 hover:text-white transition-colors">Register</Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Header ──────────────────────────────────────────────────── */}
      <header className={cn(
        'bg-white z-[70] transition-shadow duration-300',
        sticky ? 'fixed top-0 left-0 right-0 shadow-card-3' : 'relative'
      )}>
        <div className="container">
          <div className="flex items-center gap-4 lg:gap-6 py-4">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="xl:hidden text-tp-dark hover:text-tp-red transition-colors"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-tp-red" style={{ fontFamily: 'Hind, sans-serif' }}>
                Shofy
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-6 flex-1">
              {NAV_CATEGORIES.slice(0, 6).map(cat => (
                <div key={cat.id} className="relative group">
                  <Link
                    to={`/shop?category=${cat.id}`}
                    className="flex items-center gap-1 text-sm font-medium text-tp-dark hover:text-tp-red transition-colors py-1"
                  >
                    {cat.label}
                    {cat.hasChildren && <ChevronDown size={13} />}
                  </Link>
                </div>
              ))}
              <Link to="/blog" className="text-sm font-medium text-tp-dark hover:text-tp-red transition-colors py-1">
                Blog
              </Link>
              <Link to="/contact" className="text-sm font-medium text-tp-dark hover:text-tp-red transition-colors py-1">
                Contact
              </Link>
            </nav>

            {/* Search Bar (desktop) */}
            <div className="hidden lg:flex flex-1 max-w-xs">
              <button
                onClick={() => setSearchOpen(true)}
                className="w-full flex items-center gap-2 border border-tp-border rounded-sm px-4 py-2.5 text-sm text-tp-grey-2 hover:border-tp-red transition-colors"
              >
                <Search size={15} />
                <span>Search products…</span>
              </button>
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-1 ml-auto xl:ml-0">
              {/* Search (mobile) */}
              <button
                onClick={() => setSearchOpen(true)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-tp-dark hover:text-tp-red transition-colors"
              >
                <Search size={20} />
              </button>

              {/* Compare */}
              <Link
                to="/compare"
                className="hidden md:flex relative w-10 h-10 items-center justify-center text-tp-dark hover:text-tp-red transition-colors"
              >
                <GitCompare size={20} />
                {compareCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-tp-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {compareCount}
                  </span>
                )}
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="hidden sm:flex relative w-10 h-10 items-center justify-center text-tp-dark hover:text-tp-red transition-colors"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-tp-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative w-10 h-10 flex items-center justify-center text-tp-dark hover:text-tp-red transition-colors"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-tp-red text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-once">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Profile */}
              <Link
                to="/profile"
                className="hidden sm:flex w-10 h-10 items-center justify-center text-tp-dark hover:text-tp-red transition-colors"
              >
                <User size={20} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer when sticky */}
      {sticky && <div className="h-[73px] md:h-[113px]" />}

      {/* Search Overlay */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Menu */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
