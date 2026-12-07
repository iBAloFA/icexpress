import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { Stepper } from '../components/ui'
import { ArrowLeft, ArrowUpRight, ShieldCheck, Truck, WhatsApp, Sparkles } from '../components/Icons'
import { asset, formatWeight, waHref } from '../lib/format'
import { useSite } from '../lib/store'

export default function ProductPage() {
  const { id = '' } = useParams()
  return <ProductDetail key={id} id={id} />
}

function ProductDetail({ id }: { id: string }) {
  const { content, price, addToCart } = useSite()
  const [qty, setQty] = useState(1)
  const product = content.products.find((item) => item.id === id)

  useEffect(() => {
    if (product) document.title = `${product.name} — ${content.brand.name}`
    window.scrollTo({ top: 0 })
  }, [product, content.brand.name])

  if (!product) {
    return (
      <section className="section container empty-page">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          Not on the shelf
        </p>
        <h1>We could not find that part.</h1>
        <p>It may have been renamed or retired. Browse the catalogue, or ask the counter to source it for you.</p>
        <div className="empty-page__ctas">
          <Link to="/parts" className="btn btn--primary">
            <ArrowLeft size={16} /> Back to the parts catalogue
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            Ask us to source it
          </Link>
        </div>
      </section>
    )
  }

  const category = content.categories.find((item) => item.id === product.category)
  const image = product.image || category?.image || content.hero.image
  const related = content.products
    .filter((item) => item.id !== product.id && item.available)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3)
  const ask = waHref(
    content.contact.whatsapp,
    `Hello ${content.brand.name}, I have a question about ${product.name} (${product.unit}).\n\nVehicle (make/model/year): \nPlate or VIN: `,
  )

  return (
    <>
      <section className="section container product-detail">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/parts">Parts catalogue</Link>
          <span>/</span>
          <span>{category?.name || 'Part'}</span>
          <span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail__grid">
          <div className="product-detail__media">
            <img src={asset(image)} alt={product.name} />
            <div className="product-detail__media-foot">
              <ShieldCheck size={15} /> Genuine or verified · fitment checked before dispatch
            </div>
          </div>

          <div className="product-detail__info">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {category?.name || 'Parts counter'}
            </p>
            <h1>{product.name}</h1>
            <p className="product-detail__blurb">{product.blurb}</p>

            <div className="product-detail__price">
              <strong>{price(product.price)}</strong>
              <span>per {product.unit}</span>
            </div>

            <dl className="spec-list">
              <div>
                <dt>Unit</dt>
                <dd>{product.unit}</dd>
              </div>
              <div>
                <dt>Shipping weight</dt>
                <dd>{formatWeight(product.weightKg)}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd className={product.available ? 'is-ok' : 'is-out'}>
                  {product.available ? 'In stock at the Lekki counter' : 'Sold out'}
                </dd>
              </div>
            </dl>

            <div className="product-detail__buy">
              <Stepper value={qty} onChange={setQty} min={1} label={`Quantity of ${product.name}`} />
              <button
                type="button"
                className="btn btn--primary"
                disabled={!product.available}
                onClick={() => addToCart(product.id, qty)}
              >
                Add {qty} to quote list<span className="btn__price">{price(product.price * qty)}</span>
              </button>
            </div>

            <div className="product-detail__links">
              <a className="text-link" href={ask} target="_blank" rel="noreferrer">
                <WhatsApp size={16} /> Ask about fitment <ArrowUpRight size={14} />
              </a>
              <Link to="/services" className="text-link">
                <Sparkles size={16} /> Book workshop fitting <ArrowUpRight size={14} />
              </Link>
            </div>

            <p className="product-detail__note">
              Delivery or workshop fitting is quoted by zone and vehicle. Send the list with your plate or VIN — no
              charge is taken when you add to the list.
            </p>

            <div className="product-detail__desc">
              <h2>About this part</h2>
              <p>{product.description}</p>
            </div>

            <ul className="tag-list">
              {product.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="ship-strip">
            <div>
              <Truck size={22} />
              <strong>Lagos same-day</strong>
              <span>Nationwide courier in 2–4 days</span>
            </div>
            <div>
              <ShieldCheck size={22} />
              <strong>Fitment checked</strong>
              <span>Matched to your plate or VIN before dispatch</span>
            </div>
            <div>
              <Sparkles size={22} />
              <strong>Workshop fitting</strong>
              <span>Book a bay at the same Lekki yard</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Keep the list going
            </p>
            <h2 className="section-head__title">
              Goes well <em>with these.</em>
            </h2>
          </div>
          <Link to="/parts" className="btn btn--ghost">
            All parts
          </Link>
        </div>
        <div className="product-grid">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  )
}
