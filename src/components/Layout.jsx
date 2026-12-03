import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Clock, MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { Logo, WhatsAppIcon } from './Brand'
import CartDrawer from './CartDrawer'
import { useCart } from '../context/CartContext'
import { BUSINESS, waLink } from '../data/business'
import { CATEGORIES } from '../data/products'
import { useReveal } from '../hooks/useReveal'
import { applyMeta } from '../hooks/useSeo'
import { getMeta, LOCAL_PATH } from '../seo/meta'
import OpenStatus from './OpenStatus'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/collection', label: 'Collection' },
  { to: '/bulk-orders', label: 'Bulk & Custom' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <a href={BUSINESS.phoneHref} className="topbar__item">
          <Phone size={14} /> {BUSINESS.phoneDisplay}
        </a>
        <span className="topbar__item topbar__hide-sm">
          <Clock size={14} /> 11 AM – 10 PM · Thursday closed
        </span>
        <a href={BUSINESS.mapsLink} target="_blank" rel="noreferrer" className="topbar__item">
          <MapPin size={14} /> Chowk, Lucknow
        </a>
      </div>
    </div>
  )
}

function Header() {
  const { count, setOpen } = useCart()
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenu(false)
  }, [pathname])
  // Lock page scroll and allow Esc while the mobile menu is open
  useEffect(() => {
    if (!menu) return
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])
  // Close the menu if the screen grows to desktop width while it is open
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1121px)')
    const on = (e) => e.matches && setMenu(false)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="nav__link">
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="header__actions">
          <a className="btn btn--ghost btn--sm header__wa" href={waLink('Hello Mukesh Jewellery Box, I have an enquiry.')} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={16} /> Chat
          </a>
          <button className="icon-btn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag size={22} />
            {count > 0 && <span className="icon-btn__badge">{count}</span>}
          </button>
          <button className="icon-btn header__burger" onClick={() => setMenu(true)} aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>

      {/* Kept outside <header>: its backdrop-filter would otherwise trap this fixed panel inside the header strip */}
      <div className={`mobile-nav ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <div className="mobile-nav__backdrop" onClick={() => setMenu(false)} />
        <div className="mobile-nav__panel">
          <div className="mobile-nav__head">
            <Logo />
            <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="mobile-nav__link">
              {n.label}
            </NavLink>
          ))}
          <div className="mobile-nav__foot">
            <OpenStatus />
            <a className="btn btn--primary btn--block" href={BUSINESS.phoneHref}>
              <Phone size={18} /> Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>
            Chowk’s trusted name for jewellery boxes, organisers and packaging since {BUSINESS.since} — for families,
            jewellers and wedding gifting.
          </p>
          <OpenStatus light />
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={`/${c.slug}`}>{c.h1.split(' – ')[0]}</Link>
              </li>
            ))}
            <li><Link to="/collection">All Jewellery Boxes</Link></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Mukesh Jewellery Box</Link></li>
            <li><Link to="/bulk-orders">Bulk Jewellery Packaging</Link></li>
            <li><Link to="/bulk-orders#wholesale">Wholesale Jewellery Boxes</Link></li>
            <li><Link to="/bulk-orders#return-gifts">Wedding Return-Gift Boxes</Link></li>
            <li><Link to="/bulk-orders#display">Jewellery Display Boxes</Link></li>
            <li><Link to={LOCAL_PATH}>Jewellery Box Shop in Chowk</Link></li>
            <li><Link to="/contact">Contact & Directions</Link></li>
          </ul>
        </div>
        <div>
          <h4>Visit Us</h4>
          <address>
            <strong>{BUSINESS.name}</strong>
            {BUSINESS.addressLines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <a href={BUSINESS.phoneHref} className="footer__phone">
            <Phone size={15} /> {BUSINESS.phoneDisplay}
          </a>
          <p className="footer__hours">
            {BUSINESS.hoursText}
            <br />
            {BUSINESS.closedText}
          </p>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} {BUSINESS.name}, Chowk, Lucknow. All rights reserved.</span>
          <a href={BUSINESS.mapsLink} target="_blank" rel="noreferrer">
            Get directions →
          </a>
        </div>
      </div>
    </footer>
  )
}

function FloatingWhatsApp() {
  return (
    <a
      className="wa-fab"
      href={waLink('Hello Mukesh Jewellery Box, I have an enquiry.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // Jump to an in-page section (e.g. /bulk-orders#display), otherwise start at the top
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
    else window.scrollTo({ top: 0 })
  }, [pathname, hash])
  useEffect(() => {
    applyMeta(getMeta(pathname))
  }, [pathname])
  useReveal()
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </>
  )
}
