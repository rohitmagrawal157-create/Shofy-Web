import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Youtube, Send } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    alert(`Subscribed with ${email}`)
    setEmail('')
  }

  return (
    <footer>
      {/* Newsletter */}
      <div className="bg-tp-dark py-10">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-xl font-bold mb-1" style={{ fontFamily: 'Hind, sans-serif' }}>
                Subscribe to Our Newsletter
              </h3>
              <p className="text-white/60 text-sm">Get the latest deals and updates delivered to your inbox.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto md:min-w-[380px]">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address…"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm px-4 py-3 rounded-l-sm focus:outline-none focus:border-tp-red transition-colors"
              />
              <button
                type="submit"
                className="bg-tp-red hover:bg-tp-red-2 text-white px-5 py-3 rounded-r-sm transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <Send size={14} />
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-tp-footer-bg py-14">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand */}
            <div>
              <Link to="/" className="inline-block mb-4">
                <span className="text-2xl font-bold text-tp-red" style={{ fontFamily: 'Hind, sans-serif' }}>Shofy</span>
              </Link>
              <p className="text-tp-grey text-sm leading-relaxed mb-5">
                We are a team of passionate designers and developers creating high quality electronics products for everyone.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: <Facebook size={15} />, href: '#' },
                  { icon: <Twitter size={15} />, href: '#' },
                  { icon: <Linkedin size={15} />, href: '#' },
                  { icon: <Youtube size={15} />, href: '#' },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="w-8 h-8 flex items-center justify-center rounded-sm border border-tp-border text-tp-grey hover:bg-tp-red hover:border-tp-red hover:text-white transition-all duration-200"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* My Account */}
            <div>
              <h4 className="text-tp-dark font-bold mb-5 text-base" style={{ fontFamily: 'Hind, sans-serif' }}>
                My Account
              </h4>
              <ul className="space-y-3">
                {[
                  { to: '/profile', label: 'Track Orders' },
                  { to: '/shop', label: 'Shop Now' },
                  { to: '/wishlist', label: 'Wishlist' },
                  { to: '/profile', label: 'My Account' },
                  { to: '/cart', label: 'Shopping Cart' },
                  { to: '/compare', label: 'Compare' },
                ].map(item => (
                  <li key={item.label}>
                    <Link to={item.to} className="text-sm text-tp-grey hover:text-tp-red transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Information */}
            <div>
              <h4 className="text-tp-dark font-bold mb-5 text-base" style={{ fontFamily: 'Hind, sans-serif' }}>
                Information
              </h4>
              <ul className="space-y-3">
                {[
                  { to: '/contact', label: 'Our Story' },
                  { to: '/contact', label: 'Careers' },
                  { to: '/contact', label: 'Privacy Policy' },
                  { to: '/contact', label: 'Terms & Conditions' },
                  { to: '/blog', label: 'Latest News' },
                  { to: '/contact', label: 'Contact Us' },
                ].map(item => (
                  <li key={item.label}>
                    <Link to={item.to} className="text-sm text-tp-grey hover:text-tp-red transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-tp-dark font-bold mb-5 text-base" style={{ fontFamily: 'Hind, sans-serif' }}>
                Talk To Us
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="text-tp-grey-2 text-xs mb-1">Got Questions? Call us</p>
                  <a href="tel:+16704139076" className="text-tp-dark font-bold text-base hover:text-tp-red transition-colors">
                    +670 413 90 762
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail size={15} className="text-tp-red flex-shrink-0 mt-0.5" />
                  <a href="mailto:shofy@support.com" className="text-sm text-tp-grey hover:text-tp-red transition-colors">
                    shofy@support.com
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone size={15} className="text-tp-red flex-shrink-0 mt-0.5" />
                  <a href="tel:+14027632824" className="text-sm text-tp-grey hover:text-tp-red transition-colors">
                    +(402) 763 282 46
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-tp-red flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-tp-grey">
                    79 Sleepy Hollow St.<br />Jamaica, New York 1432
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-tp-footer-bg border-t border-tp-border py-5">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-tp-grey-2">
            <p>© {new Date().getFullYear()} Shofy. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/contact" className="hover:text-tp-red transition-colors">Privacy Policy</Link>
              <span>·</span>
              <Link to="/contact" className="hover:text-tp-red transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
