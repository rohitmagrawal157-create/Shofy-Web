# 🛒 Shofy — React 18 + TypeScript + Tailwind CSS v3

Fully rebuilt and fixed Shofy eCommerce template.

## ⚡ Quick Start (Node 18+)

```bash
npm install
npm run dev        # → http://localhost:3000
npm run build      # production build
npm run type-check # TypeScript check
```

## 📄 Routes

| Route | Page |
|---|---|
| `/` | Home — hero slider, categories, trending, flash sale, blog |
| `/shop` | Shop grid with sidebar filters, sort, view toggle |
| `/product/:slug` | Product detail — gallery, variants, tabs, related |
| `/cart` | Cart with coupon support |
| `/checkout` | 3-step checkout |
| `/order-success` | Order confirmation |
| `/wishlist` | Saved products |
| `/compare` | Side-by-side comparison (up to 4) |
| `/login` | Login form |
| `/register` | Registration form |
| `/profile` | Account (profile, orders, addresses, settings) |
| `/blog` | Blog posts grid |
| `/contact` | Contact form + info |
| `/404` | Error page |

## 🔑 Coupon Codes

Try these at checkout: `SHOFY10`, `TECH20`, `SAVE15`, `WELCOME`

## 🔧 What Was Fixed

- Removed duplicate BrowserRouter (was in both main.tsx and App.tsx)
- Removed duplicate CartItem/Order type declarations
- Deleted broken store imports (wishlistStore, uiStore — never existed)
- Fixed all product.images[0] accesses to use .url property
- Fixed product.stock → stockCount, product.reviewsCount → reviewCount
- Built missing components: Offcanvas/SearchOverlay (now inline in Header)
- Added missing UI exports: PageTitleArea, EmptyState, Countdown
- Added all 14 routes to App.tsx (only 2 existed before)
- Unified into single Zustand store (removed conflicting cartStore.ts)
- All pages fully wired to unified store
