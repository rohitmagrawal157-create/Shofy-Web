import { Star, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn, starArray } from '@/utils'
import type { ReactNode } from 'react'

// ── StarRating ────────────────────────────────────────────────────────────
interface StarRatingProps {
  rating: number
  count?: number
  size?: number
  showCount?: boolean
  className?: string
}
export function StarRating({ rating, count, size = 14, showCount = true, className }: StarRatingProps) {
  const stars = starArray(rating)
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center gap-0.5">
        {stars.map((s, i) => (
          <Star
            key={i}
            size={size}
            className={s === 'empty' ? 'text-gray-300' : 'text-amber-400'}
            fill={s !== 'empty' ? '#FBBF24' : 'none'}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-tp-grey-2">({count})</span>
      )}
    </div>
  )
}

// ── Skeleton ──────────────────────────────────────────────────────────────
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('tp-skeleton', className)} />
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white border border-tp-border rounded-sm overflow-hidden">
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-5 w-24 mt-3" />
      </div>
    </div>
  )
}

// ── Breadcrumb ────────────────────────────────────────────────────────────
interface BreadcrumbItem { label: string; href?: string }
interface BreadcrumbProps { items: BreadcrumbItem[] }

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="tp-breadcrumb flex items-center gap-2 text-sm">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {item.href ? (
            <Link to={item.href} className="text-tp-grey-2 hover:text-tp-red transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-tp-dark font-medium">{item.label}</span>
          )}
          {i < items.length - 1 && <span className="text-tp-grey-2">/</span>}
        </span>
      ))}
    </nav>
  )
}

// ── PageTitleArea ─────────────────────────────────────────────────────────
interface PageTitleAreaProps {
  title: string
  breadcrumbs: BreadcrumbItem[]
}
export function PageTitleArea({ title, breadcrumbs }: PageTitleAreaProps) {
  return (
    <div className="tp-page-title-area">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="tp-section-title">{title}</h1>
          <Breadcrumb items={breadcrumbs} />
        </div>
      </div>
    </div>
  )
}

// ── SectionTitle ──────────────────────────────────────────────────────────
interface SectionTitleProps {
  title: string
  subtitle?: string
  center?: boolean
  className?: string
}
export function SectionTitle({ title, subtitle, center, className }: SectionTitleProps) {
  return (
    <div className={cn(center && 'text-center', className)}>
      {subtitle && (
        <span className="text-tp-red text-sm font-medium uppercase tracking-wider block mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="tp-section-title">{title}</h2>
    </div>
  )
}

// ── Quantity ──────────────────────────────────────────────────────────────
interface QuantityProps {
  value: number
  min?: number
  max?: number
  onChange: (n: number) => void
  className?: string
}
export function Quantity({ value, min = 1, max = 999, onChange, className }: QuantityProps) {
  return (
    <div className={cn('tp-quantity', className)}>
      <button
        className="tp-quantity-btn"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        −
      </button>
      <input
        type="text"
        className="tp-quantity-input"
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value)
          if (!isNaN(n) && n >= min && n <= max) onChange(n)
        }}
        readOnly
      />
      <button
        className="tp-quantity-btn"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        +
      </button>
    </div>
  )
}

// ── ProductBadge ──────────────────────────────────────────────────────────
const BADGE_CLASSES: Record<string, string> = {
  hot:      'tp-badge-hot',
  new:      'tp-badge-new',
  sale:     'tp-badge-sale',
  trending: 'tp-badge-trend',
  offer:    'tp-badge-sale',
}
export function ProductBadge({ type, label }: { type: string; label?: string }) {
  return (
    <span className={cn(BADGE_CLASSES[type] || 'tp-badge bg-tp-red')}>
      {label ?? type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  )
}

// ── EmptyState ────────────────────────────────────────────────────────────
interface EmptyStateProps {
  icon?: ReactNode
  title: string
  desc?: string
  action?: ReactNode
}
export function EmptyState({ icon, title, desc, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 text-tp-grey-3">
        {icon ?? <ShoppingBag size={64} className="text-tp-grey-3" />}
      </div>
      <h3 className="tp-section-title mb-2">{title}</h3>
      {desc && <p className="text-tp-grey-2 text-sm mb-6">{desc}</p>}
      {action}
    </div>
  )
}

// ── Countdown ─────────────────────────────────────────────────────────────
interface CountdownProps {
  d: number; h: number; m: number; s: number
}
export function Countdown({ d, h, m, s }: CountdownProps) {
  const pad = (n: number) => String(n).padStart(2, '0')
  const items = [
    { value: pad(d), label: 'Day' },
    { value: pad(h), label: 'Hrs' },
    { value: pad(m), label: 'Min' },
    { value: pad(s), label: 'Sec' },
  ]
  return (
    <div className="flex items-center gap-2">
      {items.map((item, i) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className="tp-countdown-item">
            <span>{item.value}</span>
            <span className="tp-countdown-label">{item.label}</span>
          </div>
          {i < items.length - 1 && (
            <span className="text-tp-dark font-bold text-lg">:</span>
          )}
        </div>
      ))}
    </div>
  )
}
