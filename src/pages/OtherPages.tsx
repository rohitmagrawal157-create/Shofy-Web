import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Package, MapPin, Settings, LogOut, Mail, Phone, Clock, Send, ArrowRight } from 'lucide-react'
import { useStore } from '@/store'
import { fmt } from '@/utils'
import { PageTitleArea, EmptyState } from '@/components/ui'
import { BLOG_POSTS } from '@/data'

// ── Profile / Account ─────────────────────────────────────────────────────
type ProfileTab = 'profile' | 'orders' | 'addresses' | 'settings'

export function ProfilePage() {
  const [tab, setTab] = useState<ProfileTab>('profile')
  const orders = useStore(s => s.orders)

  const tabs: { id: ProfileTab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profile', icon: <User size={16} /> },
    { id: 'orders', label: 'My Orders', icon: <Package size={16} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ]

  return (
    <>
      <PageTitleArea title="My Account" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Profile' }]} />
      <div className="container pb-16">
        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <div className="bg-white border border-tp-border rounded-sm overflow-hidden">
              <div className="bg-tp-dark p-5 text-center">
                <div className="w-16 h-16 rounded-full bg-tp-red flex items-center justify-center mx-auto mb-2">
                  <User size={28} className="text-white" />
                </div>
                <p className="text-white font-semibold text-sm">John Doe</p>
                <p className="text-white/60 text-xs">john@example.com</p>
              </div>
              <nav className="p-2">
                {tabs.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-sm transition-colors ${
                      tab === t.id ? 'bg-tp-red/10 text-tp-red font-medium' : 'text-tp-grey hover:bg-tp-grey-6'
                    }`}
                  >
                    {t.icon}
                    {t.label}
                  </button>
                ))}
                <Link
                  to="/login"
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-sm text-tp-grey hover:bg-tp-grey-6 mt-2 border-t border-tp-border pt-3"
                >
                  <LogOut size={16} />
                  Sign Out
                </Link>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 bg-white border border-tp-border rounded-sm p-6">
            {tab === 'profile' && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base pb-3 border-b border-tp-border" style={{ fontFamily: 'Hind' }}>
                  Personal Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 max-w-lg">
                  {[
                    { label: 'First Name', value: 'John' },
                    { label: 'Last Name', value: 'Doe' },
                    { label: 'Email', value: 'john@example.com' },
                    { label: 'Phone', value: '+1 234 567 8900' },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="tp-label">{f.label}</label>
                      <input type="text" defaultValue={f.value} className="tp-input" />
                    </div>
                  ))}
                </div>
                <button className="tp-btn mt-5">Save Changes</button>
              </div>
            )}

            {tab === 'orders' && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base pb-3 border-b border-tp-border" style={{ fontFamily: 'Hind' }}>
                  Order History
                </h3>
                {orders.length === 0 ? (
                  <EmptyState
                    icon={<Package size={48} className="text-tp-grey-3" />}
                    title="No orders yet"
                    desc="Your completed orders will appear here."
                    action={<Link to="/shop" className="tp-btn">Start Shopping</Link>}
                  />
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order.id} className="border border-tp-border rounded-sm p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <div>
                            <p className="font-semibold text-tp-dark text-sm">{order.id}</p>
                            <p className="text-xs text-tp-grey-2">{order.date}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-xs px-2 py-0.5 rounded-sm font-semibold ${
                              order.status === 'delivered' ? 'bg-tp-green/10 text-tp-green' :
                              order.status === 'shipped' ? 'bg-tp-blue/10 text-tp-blue' :
                              order.status === 'cancelled' ? 'bg-tp-red/10 text-tp-red' :
                              'bg-tp-orange/10 text-tp-orange'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                            <span className="font-bold text-tp-dark">{fmt(order.total)}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 overflow-x-auto">
                          {order.items.slice(0, 4).map(item => (
                            <img
                              key={item.product.id}
                              src={item.product.images[0]?.url}
                              alt={item.product.name}
                              className="w-12 h-12 rounded-sm bg-tp-grey-6 object-contain p-1 flex-shrink-0"
                            />
                          ))}
                          {order.items.length > 4 && (
                            <div className="w-12 h-12 rounded-sm bg-tp-grey-4 flex items-center justify-center text-xs text-tp-grey-2 flex-shrink-0">
                              +{order.items.length - 4}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'addresses' && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base pb-3 border-b border-tp-border" style={{ fontFamily: 'Hind' }}>
                  Saved Addresses
                </h3>
                <div className="border-2 border-dashed border-tp-border rounded-sm p-6 text-center">
                  <MapPin size={32} className="text-tp-grey-3 mx-auto mb-2" />
                  <p className="text-sm text-tp-grey-2 mb-3">No addresses saved yet</p>
                  <button className="tp-btn-sm">Add New Address</button>
                </div>
              </div>
            )}

            {tab === 'settings' && (
              <div>
                <h3 className="font-bold text-tp-dark mb-5 text-base pb-3 border-b border-tp-border" style={{ fontFamily: 'Hind' }}>
                  Account Settings
                </h3>
                <div className="space-y-5 max-w-md">
                  <div>
                    <label className="tp-label">Current Password</label>
                    <input type="password" className="tp-input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="tp-label">New Password</label>
                    <input type="password" className="tp-input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="tp-label">Confirm New Password</label>
                    <input type="password" className="tp-input" placeholder="••••••••" />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="newsletter" className="accent-tp-red" />
                    <label htmlFor="newsletter" className="text-sm text-tp-grey cursor-pointer">
                      Subscribe to newsletter
                    </label>
                  </div>
                  <button className="tp-btn">Update Settings</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// ── Blog Page ─────────────────────────────────────────────────────────────
export function BlogPage() {
  return (
    <>
      <PageTitleArea title="Our Blog" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
      <div className="container pb-16">
        <div className="grid md:grid-cols-3 gap-7">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="group bg-white border border-tp-border rounded-sm overflow-hidden hover:shadow-card-2 transition-shadow">
              <div className="aspect-[16/10] overflow-hidden bg-tp-grey-6">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-tp-red text-white px-2 py-0.5 rounded-sm font-medium">{post.category}</span>
                  <span className="text-xs text-tp-grey-2">{post.date}</span>
                  <span className="text-xs text-tp-grey-2">· {post.readTime} min</span>
                </div>
                <h2 className="font-bold text-tp-dark leading-snug mb-2 group-hover:text-tp-red transition-colors" style={{ fontFamily: 'Hind' }}>
                  {post.title}
                </h2>
                <p className="text-sm text-tp-grey leading-relaxed line-clamp-3 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-tp-grey-2">By {post.author}</span>
                  <button className="text-xs font-semibold text-tp-red hover:underline flex items-center gap-1">
                    Read More <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}

// ── Contact Page ──────────────────────────────────────────────────────────
export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 5000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <PageTitleArea title="Contact Us" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <div className="container pb-16">
        <div className="grid lg:grid-cols-[380px_1fr] gap-10">
          {/* Info */}
          <div>
            <h2 className="text-xl font-bold text-tp-dark mb-6" style={{ fontFamily: 'Hind' }}>Get In Touch</h2>
            <p className="text-sm text-tp-grey leading-relaxed mb-7">
              Have a question or need help? Our support team is available 24/7. Fill out the form and we'll get back to you within 1 business day.
            </p>
            <div className="space-y-5">
              {[
                { icon: <Phone size={20} />, title: 'Phone', lines: ['+670 413 90 762', '+(402) 763 282 46'] },
                { icon: <Mail size={20} />, title: 'Email', lines: ['shofy@support.com', 'info@shofy.com'] },
                { icon: <MapPin size={20} />, title: 'Address', lines: ['79 Sleepy Hollow St.', 'Jamaica, New York 1432'] },
                { icon: <Clock size={20} />, title: 'Hours', lines: ['Mon–Fri: 9am–6pm EST', 'Sat: 10am–4pm EST'] },
              ].map(item => (
                <div key={item.title} className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-sm bg-tp-red/10 flex items-center justify-center text-tp-red flex-shrink-0 group-hover:bg-tp-red group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-tp-dark text-sm">{item.title}</p>
                    {item.lines.map(l => <p key={l} className="text-tp-grey text-sm">{l}</p>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-tp-border rounded-sm p-8">
            <h2 className="text-xl font-bold text-tp-dark mb-6" style={{ fontFamily: 'Hind' }}>Send Us a Message</h2>
            {sent && (
              <div className="bg-tp-green/10 border border-tp-green/30 text-tp-green text-sm px-4 py-3 rounded-sm mb-5 flex items-center gap-2">
                ✓ Your message has been sent! We'll respond within 24 hours.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="tp-label">Full Name *</label>
                  <input type="text" required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="tp-input" placeholder="John Doe" />
                </div>
                <div>
                  <label className="tp-label">Email Address *</label>
                  <input type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="tp-input" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="tp-label">Subject *</label>
                <input type="text" required value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className="tp-input" placeholder="How can we help?" />
              </div>
              <div>
                <label className="tp-label">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  className="tp-input resize-none"
                  placeholder="Write your message here…"
                />
              </div>
              <button type="submit" className="tp-btn flex items-center gap-2">
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

// ── 404 Page ──────────────────────────────────────────────────────────────
export function NotFoundPage() {
  return (
    <div className="container py-24 text-center">
      <p className="text-8xl font-black text-tp-grey-3 mb-4" style={{ fontFamily: 'Hind' }}>404</p>
      <h1 className="text-3xl font-bold text-tp-dark mb-3" style={{ fontFamily: 'Hind' }}>Page Not Found</h1>
      <p className="text-tp-grey mb-8 max-w-md mx-auto">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/" className="tp-btn">Go Home</Link>
        <Link to="/shop" className="tp-btn-border flex items-center gap-2">
          Browse Shop <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
