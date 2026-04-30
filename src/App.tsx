import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CartMini from './components/layout/CartMini'

// Lazy-loaded pages
const HomePage = lazy(() => import('./pages/HomePage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const CartPage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.CartPage })))
const CheckoutPage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.CheckoutPage })))
const OrderSuccessPage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.OrderSuccessPage })))
const WishlistPage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.WishlistPage })))
const ComparePage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.ComparePage })))
const LoginPage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('./pages/EcommercePages').then(m => ({ default: m.RegisterPage })))
const ProfilePage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.ProfilePage })))
const BlogPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.BlogPage })))
const ContactPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/OtherPages').then(m => ({ default: m.NotFoundPage })))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="w-10 h-10 border-4 border-tp-grey-3 border-t-tp-red rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="min-h-[60vh]">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success" element={<OrderSuccessPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CartMini />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: { borderRadius: '4px', fontSize: '13px' },
        }}
      />
    </BrowserRouter>
  )
}
