import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CURRENCY_META, mailtoHref, telHref, waHref } from '../lib/format'
import { useSite } from '../lib/store'
import type { CurrencyCode } from '../lib/types'
import {
  ArrowRight,
  Check,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Snowflake,
  WhatsApp,
  X,
} from './Icons'

const NAV = [
  { to: '/cold-room', label: 'Ice & Cold Room' },
  { to: '/cold-room#rentals', label: 'Machine rental' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/contact', label: 'Contact' },
]

const CURRENCIES: CurrencyCode[] = ['GBP', 'USD', 'CAD', 'NGN']

const CURRENT_YEAR = new Date().getFullYear()

const TITLES: Record<string, string> = {
  '/': 'ICE XPRESS — Clear ice and machine rental, delivered.',
  '/cold-room': 'Ice & Cold Room — ICE XPRESS',
  '/delivery': 'Ice delivery — ICE XPRESS',
  '/contact': 'Contact — ICE XPRESS',
}

export default function Layout() {
  const { content, currency, setCurrency, toast } = useSite()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    const pageTitle = TITLES[pathname]
    if (pageTitle) document.title = pageTitle
    else document.title = `${content.brand.name} — ${content.brand.tagline}`
  }, [pathname, content.brand.name, content.brand.tagline])

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen)
    return () => document.body.classList.remove('is-locked')
  }, [menuOpen])

  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {content.announcement && (
        <div className="announce" role="status">
          <div className="announce__track">
            <span>
              <Snowflake size={13} /> {content.announcement}
            </span>
            <span aria-hidden="true">
              <Snowflake size={13} /> {content.announcement}
            </span>
          </div>
        </div>
      )}

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header__inner container">
          <Link to="/" className="brand" aria-label={`${content.brand.name} home`}>
            <span className="brand__mark">
              X<i aria-hidden="true" />
            </span>
            <span className="brand__text">
              <strong>{content.brand.name}</strong>
              <small>{content.brand.tagline}</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-actions">
            <label className="currency">
              <span className="sr-only">Display currency</span>
              <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
                aria-label="Display currency"
              >
                {CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {CURRENCY_META[code].label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          <nav aria-label="Mobile">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
                <ArrowRight size={18} />
              </NavLink>
            ))}
            <Link to="/delivery" className="mobile-menu__note">
              Ice, machine rental and delivery windows — all in one place.
            </Link>
          </nav>
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Link to="/" className="brand brand--light">
              <span className="brand__mark">
                X<i aria-hidden="true" />
              </span>
              <span className="brand__text">
                <strong>{content.brand.name}</strong>
                <small>{content.brand.tagline}</small>
              </span>
            </Link>
            <p>{content.brand.description}</p>
            <div className="footer__markets">
              {content.markets.map((market) => (
                <span key={market.code}>{market.code}</span>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4>Cold room</h4>
            <Link to="/cold-room#ice">Ice by the bag</Link>
            <Link to="/cold-room#rentals">Machine rental</Link>
            <Link to="/delivery">Ice delivery</Link>
            <Link to="/contact">Standing orders</Link>
          </div>

          <div className="footer__col">
            <h4>Company</h4>
            <Link to="/contact">Contact</Link>
            <Link to="/contact#about">About us</Link>
            <Link to="/delivery#faq">FAQs</Link>
          </div>

          <div className="footer__col footer__contact">
            <h4>Reach us</h4>
            {content.contact.whatsapp && (
              <a href={waHref(content.contact.whatsapp, `Hello ${content.brand.name},`)} target="_blank" rel="noreferrer">
                <WhatsApp size={16} /> WhatsApp
              </a>
            )}
            {content.contact.email && (
              <a href={mailtoHref(content.contact.email, `Hello ${content.brand.name}`, '')}>
                <Mail size={16} /> {content.contact.email}
              </a>
            )}
            {content.contact.phone && (
              <a href={telHref(content.contact.phone)}>
                <Phone size={16} /> {content.contact.phone}
              </a>
            )}
            {content.contact.address && (
              <span>
                <MapPin size={16} /> {content.contact.address}
              </span>
            )}
            {content.contact.hours && (
              <span className="footer__hours">
                <Snowflake size={16} /> {content.contact.hours}
              </span>
            )}
            {content.contact.instagram && (
              <a href={content.contact.instagram} target="_blank" rel="noreferrer">
                <Instagram size={16} /> Instagram
              </a>
            )}
          </div>
        </div>
        <div className="container footer__bar">
          <span>
            © {CURRENT_YEAR} {content.brand.legalName}. All rights reserved.
          </span>
          <span>
            Prices in {currency} · Delivery quoted by zone ·{' '}
            <a href="#top">Back to top</a>
          </span>
        </div>
      </footer>

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <Check size={17} /> {toast.text}
        </div>
      )}
    </div>
  )
}
