import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CURRENCY_META, asset, formatWeight, mailtoHref, telHref, waHref } from '../lib/format'
import { partsQuoteMessage } from '../lib/messages'
import { useSite } from '../lib/store'
import type { CurrencyCode } from '../lib/types'
import {
  ArrowRight,
  Bag,
  Check,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Snowflake,
  Trash,
  WhatsApp,
  X,
} from './Icons'
import { Stepper } from './ui'

const NAV = [
  { to: '/parts', label: 'Parts' },
  { to: '/vehicles', label: 'Vehicles' },
  { to: '/services', label: 'Services' },
  { to: '/cold-room', label: 'Ice & Cold Room' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/contact', label: 'Contact' },
]

const CURRENCIES: CurrencyCode[] = ['GBP', 'USD', 'CAD', 'NGN']

const CURRENT_YEAR = new Date().getFullYear()

const TITLES: Record<string, string> = {
  '/': 'ICE XPRESS — Parts, service and ice, delivered.',
  '/parts': 'Parts catalogue — ICE XPRESS',
  '/vehicles': 'Shipped vehicles — ICE XPRESS',
  '/services': 'Vehicle services — ICE XPRESS',
  '/cold-room': 'Ice & Cold Room — ICE XPRESS',
  '/delivery': 'Delivery & fitting — ICE XPRESS',
  '/contact': 'Contact — ICE XPRESS',
}

export default function Layout() {
  const { content, cart, cartDetailed, cartCount, cartWeight, cartSubtotal, setQty, removeFromCart, price, currency, setCurrency, cartOpen, openCart, closeCart, toast } = useSite()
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
    closeCart()
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    const pageTitle = TITLES[pathname]
    if (pageTitle) document.title = pageTitle
    else if (!pathname.startsWith('/parts/') && !pathname.startsWith('/vehicles/'))
      document.title = `${content.brand.name} — ${content.brand.tagline}`
  }, [pathname, closeCart, content.brand.name, content.brand.tagline])

  useEffect(() => {
    document.body.classList.toggle('is-locked', cartOpen || menuOpen)
    return () => document.body.classList.remove('is-locked')
  }, [cartOpen, menuOpen])

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [cartOpen, closeCart])

  const quoteText = partsQuoteMessage(content, cartDetailed, { price }, cartSubtotal, cartWeight)
  const quoteWa = waHref(content.contact.whatsapp, quoteText)
  const quoteMail = mailtoHref(content.contact.email, `Parts quote request — ${cartCount} items`, quoteText)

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
              className={`cart-btn ${cartCount > 0 ? 'has-items' : ''}`}
              onClick={openCart}
              aria-label={`Open your quote list, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <Bag size={20} />
              <span className="cart-btn__count">{cartCount}</span>
            </button>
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
              Parts, fitting and ice delivery windows — all in one place.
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
            <h4>Shop</h4>
            <Link to="/parts">Parts catalogue</Link>
            <Link to="/vehicles">Shipped vehicles</Link>
            <Link to="/services">Vehicle services</Link>
            <Link to="/cold-room">Cold room &amp; ice</Link>
            <Link to="/cold-room#rentals">Machine rental</Link>
            <Link to="/delivery">Delivery &amp; fitting</Link>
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
            Prices in {currency} · Delivery or fitting quoted by zone &amp; vehicle ·{' '}
            <a href="#top">Back to top</a>
          </span>
        </div>
      </footer>

      <div className={`drawer ${cartOpen ? 'is-open' : ''}`} aria-hidden={!cartOpen}>
        <div className="drawer__scrim" onClick={closeCart} role="presentation" />
        <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Your quote list">
          <header className="drawer__head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Quote list
              </p>
              <h3>
                {cartCount === 0 ? 'Nothing here yet' : `${cartCount} item${cartCount === 1 ? '' : 's'}`}
              </h3>
            </div>
            <button type="button" className="icon-btn" onClick={closeCart} aria-label="Close quote list">
              <X size={20} />
            </button>
          </header>

          <div className="drawer__body">
            {cart.length === 0 ? (
              <div className="drawer__empty">
                <Bag size={30} />
                <p>Your quote list is empty. Add parts, then send the list with your plate or VIN for a fitment and delivery quote.</p>
                <Link to="/parts" className="btn btn--primary" onClick={closeCart}>
                  Browse the parts catalogue <ArrowRight size={17} />
                </Link>
              </div>
            ) : (
              <ul className="cart-lines">
                {cart.map((line) => {
                  const item = cartDetailed.find((entry) => entry.product.id === line.id)
                  if (!item) return null
                  const category = content.categories.find((entry) => entry.id === item.product.category)
                  return (
                    <li key={line.id} className="cart-line">
                      <img
                        src={asset(item.product.image || category?.image || content.hero.image)}
                        alt=""
                        loading="lazy"
                      />
                      <div className="cart-line__main">
                        <div className="cart-line__top">
                          <Link to={`/parts/${item.product.id}`} onClick={closeCart}>
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            className="cart-line__remove"
                            onClick={() => removeFromCart(line.id)}
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash size={15} />
                          </button>
                        </div>
                        <span className="cart-line__unit">{item.product.unit}</span>
                        <div className="cart-line__bottom">
                          <Stepper
                            value={line.qty}
                            min={1}
                            onChange={(next) => setQty(line.id, next)}
                            label={`Quantity for ${item.product.name}`}
                          />
                          <strong>{price(item.product.price * line.qty)}</strong>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {cartDetailed.length > 0 && (
            <footer className="drawer__foot">
              <div className="drawer__totals">
                <span>Items subtotal</span>
                <strong>{price(cartSubtotal)}</strong>
              </div>
              <div className="drawer__totals drawer__totals--muted">
                <span>Total weight</span>
                <span>{formatWeight(cartWeight)}</span>
              </div>
              <p className="drawer__note">
                Delivery or workshop fitting is quoted by zone and vehicle. Send the list with your plate or VIN and we
                reply with the price and a slot — no charge is taken here.
              </p>
              <a className="btn btn--primary btn--wide" href={quoteWa} target="_blank" rel="noreferrer">
                <WhatsApp size={17} /> Send list on WhatsApp
              </a>
              {content.contact.email && (
                <a className="btn btn--ghost btn--wide" href={quoteMail}>
                  <Mail size={17} /> Email the list instead
                </a>
              )}
              <Link to="/delivery" className="drawer__link" onClick={closeCart}>
                How delivery and fitting work <ArrowRight size={14} />
              </Link>
            </footer>
          )}
        </aside>
      </div>

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <Check size={17} /> {toast.text}
        </div>
      )}
    </div>
  )
}
