import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import VehicleCard, { CONDITION_LABEL } from '../components/VehicleCard'
import { ArrowLeft, ArrowUpRight, Car, FileText, ShieldCheck, WhatsApp } from '../components/Icons'
import { asset, waHref } from '../lib/format'
import { vehicleEnquiryMessage } from '../lib/messages'
import { useSite } from '../lib/store'

export default function VehiclePage() {
  const { id = '' } = useParams()
  return <VehicleDetail key={id} id={id} />
}

function VehicleDetail({ id }: { id: string }) {
  const { content, price } = useSite()
  const vehicle = content.vehicles.find((item) => item.id === id)

  useEffect(() => {
    if (vehicle) document.title = `${vehicle.name} — ${content.brand.name}`
    window.scrollTo({ top: 0 })
  }, [vehicle, content.brand.name])

  if (!vehicle) {
    return (
      <section className="section container empty-page">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          Not in the yard
        </p>
        <h1>That vehicle has left the yard.</h1>
        <p>It may have been sold or withdrawn. Browse the current stock, or tell us the car you want and we will source it.</p>
        <div className="empty-page__ctas">
          <Link to="/vehicles" className="btn btn--primary">
            <ArrowLeft size={16} /> Back to shipped vehicles
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            Ask us to source one
          </Link>
        </div>
      </section>
    )
  }

  const condition = CONDITION_LABEL[vehicle.condition]
  const image = vehicle.image || content.hero.image
  const related = content.vehicles
    .filter((item) => item.id !== vehicle.id && item.available)
    .sort((a, b) => Number(b.condition === vehicle.condition) - Number(a.condition === vehicle.condition))
    .slice(0, 3)
  const ask = waHref(content.contact.whatsapp, vehicleEnquiryMessage(content, vehicle, { price }))
  const salvage = vehicle.condition === 'accidented'

  return (
    <>
      <section className="section container product-detail">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/vehicles">Shipped vehicles</Link>
          <span>/</span>
          <span>{condition}</span>
          <span>/</span>
          <span aria-current="page">{vehicle.name}</span>
        </nav>

        <div className="product-detail__grid">
          <div className="product-detail__media">
            <img src={asset(image)} alt={`${vehicle.year} ${vehicle.name}`} />
            <span className={`condition condition--${vehicle.condition} product-detail__cond`}>{condition}</span>
            <div className="product-detail__media-foot">
              <ShieldCheck size={15} /> Inspected at the Lekki yard · condition disclosed before payment
            </div>
          </div>

          <div className="product-detail__info">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Shipped vehicle · {condition}
            </p>
            <h1>{vehicle.name}</h1>
            <p className="product-detail__blurb">{vehicle.blurb}</p>

            <div className="product-detail__price">
              <strong>{price(vehicle.price)}</strong>
              <span>duty cleared · registration quoted separately</span>
            </div>

            <dl className="spec-list">
              <div>
                <dt>Year</dt>
                <dd>{vehicle.year}</dd>
              </div>
              <div>
                <dt>Mileage</dt>
                <dd>{vehicle.mileage}</dd>
              </div>
              <div>
                <dt>Engine</dt>
                <dd>{vehicle.engine}</dd>
              </div>
              <div>
                <dt>Transmission</dt>
                <dd>{vehicle.transmission}</dd>
              </div>
              <div>
                <dt>Condition</dt>
                <dd className={salvage ? 'is-out' : 'is-ok'}>{condition}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd className={vehicle.available ? 'is-ok' : 'is-out'}>
                  {vehicle.available ? 'In the yard · viewing by appointment' : 'Sold'}
                </dd>
              </div>
            </dl>

            <div className="product-detail__buy">
              <a
                className="btn btn--primary btn--wide"
                href={ask}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp size={16} /> Ask about this vehicle
              </a>
            </div>

            <div className="product-detail__links">
              <Link to="/services" className="text-link">
                <Car size={16} /> Book a pre-purchase inspection <ArrowUpRight size={14} />
              </Link>
              <Link to="/contact" className="text-link">
                <FileText size={16} /> Ask about papers &amp; duty <ArrowUpRight size={14} />
              </Link>
            </div>

            <p className="product-detail__note">
              {salvage
                ? 'Sold as seen with the damage photos, VIN history and auction sheet. We can also quote and carry out the repair in-house before handover.'
                : 'Clean title with no accident history on the VIN report. The yard inspection covers engine, transmission, suspension, brakes, AC and electricals before handover.'}
            </p>

            <div className="product-detail__desc">
              <h2>About this vehicle</h2>
              <p>{vehicle.description}</p>
            </div>

            <div className="product-detail__desc">
              <h2>What is included</h2>
              <ul className="vehicle-includes">
                {vehicle.includes.map((item) => (
                  <li key={item}>
                    <ShieldCheck size={14} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="ship-strip">
            <div>
              <FileText size={22} />
              <strong>Duty cleared</strong>
              <span>Customs papers handed over with the car</span>
            </div>
            <div>
              <ShieldCheck size={22} />
              <strong>History shared first</strong>
              <span>VIN report{salvage ? ', auction sheet and damage photos' : ' and inspection notes'}</span>
            </div>
            <div>
              <Car size={22} />
              <strong>View at the yard</strong>
              <span>Lekki · test drive by appointment</span>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Still looking?
              </p>
              <h2 className="section-head__title">
                Also <em>in the yard.</em>
              </h2>
            </div>
            <Link to="/vehicles" className="btn btn--ghost">
              All vehicles
            </Link>
          </div>
          <div className="vehicle-grid">
            {related.map((item) => (
              <VehicleCard key={item.id} vehicle={item} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
