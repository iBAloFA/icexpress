import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import VehicleCard from '../components/VehicleCard'
import { Accordion, Reveal, SectionHead } from '../components/ui'
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Snowflake,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Truck,
  WhatsApp,
} from '../components/Icons'
import { asset, waHref } from '../lib/format'
import { serviceBookingMessage } from '../lib/messages'
import { useSite } from '../lib/store'

const STEP_ICONS = [Box, ShieldCheck, Thermometer, Truck]
const FEATURE_ICONS = [ShieldCheck, Sparkles, Thermometer, Truck]

export default function Home() {
  const { content, price } = useSite()
  const { hero, stats, features, categories, products, services, vehicles, coldRoom, markets, logistics, about } =
    content
  const featured = products.filter((product) => product.featured && product.available).slice(0, 4)
  const fallback = products.filter((product) => product.available).slice(0, 4)
  const picks = featured.length >= 4 ? featured : [...featured, ...fallback].slice(0, 4)
  const servicePicks = services.filter((service) => service.available).slice(0, 3)
  const liveVehicles = vehicles.filter((vehicle) => vehicle.available)
  const vehiclePicks = [
    ...liveVehicles.filter((vehicle) => vehicle.condition === 'accident-free').slice(0, 2),
    ...liveVehicles.filter((vehicle) => vehicle.condition === 'accidented').slice(0, 1),
  ]
  const ticker = [
    ...categories.map((category) => category.name),
    'Genuine parts',
    'Fitment checked',
    'Shipped vehicles',
    'Workshop bays',
    'Same-day ice',
  ]

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="hero__title">
              {hero.title} <em>{hero.accent}</em>
            </h1>
            <p className="hero__body">{hero.body}</p>
            <div className="hero__ctas">
              <Link className="btn btn--primary" to="/parts">
                Shop parts <ArrowRight size={17} />
              </Link>
              <Link className="btn btn--ghost" to="/services">
                <Sparkles size={17} /> Book a service
              </Link>
            </div>
            <ul className="hero__trust">
              <li>Fitment checked by plate or VIN</li>
              <li>Lagos same-day · nationwide 2–4 days</li>
              <li>Workshop quote approved first</li>
            </ul>
          </div>

          <div className="hero__media">
            <figure className="hero__figure">
              <img
                src={asset(hero.image)}
                alt="The ICE XPRESS parts counter and workshop floor"
                fetchPriority="high"
              />
              <figcaption>{hero.imageCaption}</figcaption>
            </figure>
            <div className="hero__stamp" aria-hidden="true">
              <span>Parts · Service · Ice</span>
              <strong>One hub</strong>
              <span>Lekki, Lagos</span>
            </div>
            <div className="hero__chip">
              <Truck size={16} /> Workshop · Cold room
            </div>
          </div>
        </div>
        <div className="container">
          <dl className="stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stats__item">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>

      <section className="section container">
        <SectionHead
          eyebrow="Two divisions, one standard"
          title="A counter for the car."
          accent="A cold room for the day."
          body="ICE XPRESS runs the parts counter and workshop alongside a 24-hour cold room at one Lekki hub. Same team, same discipline: check it, log it, stand behind it."
        />
        <div className="divisions">
          <Reveal className="division division--pantry">
            <div className="division__media">
              <img src={asset('images/cat-engine.webp')} alt="Genuine auto parts on the counter" loading="lazy" />
            </div>
            <div className="division__body">
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Division 01 · Counter &amp; workshop
              </p>
              <h3>Parts &amp; Workshop</h3>
              <p>
                Genuine filters, brakes, batteries, oils and the fast movers for the cars Lagos drives — plus six
                workshop bays for servicing, diagnostics and repair, quoted before work starts.
              </p>
              <Link to="/parts" className="text-link">
                Shop the catalogue <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="division division--cold" delay={90}>
            <div className="division__media">
              <img src={asset(coldRoom.image)} alt="Clear ice cubes in a cold room" loading="lazy" />
            </div>
            <div className="division__body">
              <p className="eyebrow eyebrow--ice">
                <span className="eyebrow__dot" aria-hidden="true" />
                Division 02 · Lagos
              </p>
              <h3>The Cold Room</h3>
              <p>
                Clear ice, block ice and crushed ice by the bag, delivered same-day across Lekki and the island. Plus
                commercial ice machines for rent, installed and serviced.
              </p>
              <Link to="/cold-room" className="text-link text-link--ice">
                Visit the cold room <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="On the shelf"
            title="The parts"
            accent="that keep Lagos moving."
            body="Every line is priced per part. Build a list and we confirm fitment, stock and delivery before you pay."
            action={
              <Link to="/parts" className="btn btn--ghost">
                Shop all {products.length} lines <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="product-grid">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead
          eyebrow="Shipped stock"
          title="Foreign used,"
          accent="ready to move."
          body="Clean-title and accidented vehicles shipped from the US and Canada, duty cleared and inspected at the Lekki yard. Condition is disclosed before you pay."
          action={
            <Link to="/vehicles" className="btn btn--ghost">
              All {vehicles.length} vehicles <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="vehicle-grid">
          {vehiclePicks.map((vehicle, index) => (
            <Reveal key={vehicle.id} delay={index * 60}>
              <VehicleCard vehicle={vehicle} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Workshop menu"
            title="Fixing it properly"
            accent="is the whole point."
            body="Guide prices cover labour; parts are quoted from the counter and approved before fitting. Book on WhatsApp with your plate and what the car is doing."
            action={
              <Link to="/services" className="btn btn--ghost">
                All {services.length} services <ArrowRight size={16} />
              </Link>
            }
          />
        <div className="service-grid service-grid--home">
          {servicePicks.map((service, index) => {
            const href = waHref(content.contact.whatsapp, serviceBookingMessage(content, service, { price }))
            return (
              <Reveal key={service.id} className="service-card" delay={index * 70}>
                <div className="service-card__media">
                  <img src={asset(service.image || hero.image)} alt={service.name} loading="lazy" />
                  {service.badge && <span className="service-card__badge">{service.badge}</span>}
                </div>
                <div className="service-card__body">
                  <div className="service-card__meta">
                    <span className="service-card__price">
                      From <strong>{price(service.priceFrom)}</strong>
                    </span>
                    <span className="service-card__time">{service.duration}</span>
                  </div>
                  <h3>{service.name}</h3>
                  <p className="service-card__blurb">{service.blurb}</p>
                  <a className="text-link" href={href} target="_blank" rel="noreferrer">
                    <WhatsApp size={15} /> Book this service <ArrowUpRight size={14} />
                  </a>
                </div>
              </Reveal>
            )
          })}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead
          eyebrow="How it runs"
          title="From message to"
          accent="job card."
          body="One team handles the counter, the workshop and the delivery, so nothing is lost between the quote and the car."
        />
        <ol className="steps">
          {logistics.steps.map((step, index) => {
            const Icon = STEP_ICONS[index % STEP_ICONS.length]
            return (
              <Reveal key={step.title} delay={index * 70} className="step">
                <div className="step__top">
                  <span className="step__num">{String(index + 1).padStart(2, '0')}</span>
                  <Icon size={22} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            )
          })}
        </ol>
      </section>

      <section className="section section--ink">
        <div className="container">
          <SectionHead
            eyebrow="Delivery network"
            title="Where we"
            accent="deliver."
            body="Three routes, one quote. Tell us the zone and we plan the delivery or booking window together."
          />
          <div className="markets">
            {markets.map((market) => (
              <div key={market.code} className="market">
                <div className="market__top">
                  <span className="market__code">{market.code}</span>
                  <span className="market__eta">{market.eta}</span>
                </div>
                <h3>{market.name}</h3>
                <p className="market__hubs">{market.hubs}</p>
                <p className="market__note">{market.note}</p>
              </div>
            ))}
          </div>
          <div className="markets__foot">
            <p>Outside these routes? Ask — we quote dispatch and scheduled drops individually.</p>
            <Link to="/contact" className="btn btn--light">
              Get a delivery quote <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section cold-band">
        <div className="container cold-band__grid">
          <Reveal className="cold-band__media">
            <img src={asset(coldRoom.machineImage)} alt="Commercial ice machine in a chilled room" loading="lazy" />
            <div className="cold-band__badge">
              <Snowflake size={18} />
              <span>
                <strong>24/7</strong>
                freeze cycle
              </span>
            </div>
          </Reveal>
          <div className="cold-band__body">
            <p className="eyebrow eyebrow--ice">
              <span className="eyebrow__dot" aria-hidden="true" />
              {coldRoom.eyebrow}
            </p>
            <h2 className="cold-band__title">{coldRoom.title}</h2>
            <p className="cold-band__text">{coldRoom.body}</p>
            <ul className="cold-band__list">
              {coldRoom.products.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <span>
                    {item.name} <small>{item.size}</small>
                  </span>
                  <strong>{price(item.price)}</strong>
                </li>
              ))}
            </ul>
            <div className="cold-band__ctas">
              <Link to="/cold-room" className="btn btn--ice">
                Order ice <ArrowRight size={16} />
              </Link>
              <Link to="/cold-room#rentals" className="btn btn--ice-ghost">
                Rent a machine <ArrowUpRight size={16} />
              </Link>
            </div>
            <p className="cold-band__foot">{coldRoom.notes[0]}</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead
          eyebrow="The difference"
          title="Fussy where"
          accent="it matters."
          body="A wrong part or a rushed repair costs more than the job. These are the checks we do not skip."
        />
        <div className="features">
          {features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length]
            return (
              <Reveal key={feature.title} className="feature" delay={index * 70}>
                <Icon size={24} />
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container section-split">
          <div>
            <SectionHead
              eyebrow="Questions, answered"
              title="Before you"
              accent="send the list."
              body="The things customers ask most, answered plainly. The full set lives on the delivery page."
            />
            <Link to="/delivery#faq" className="text-link">
              All delivery answers <ArrowRight size={16} />
            </Link>
          </div>
          <Accordion items={logistics.faqs.slice(0, 4)} />
        </div>
      </section>

      <section className="section about-band">
        <div className="container about-band__inner">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Who we are
            </p>
            <h2>{about.title}</h2>
            <p className="about-band__body">{about.body}</p>
            <ul className="about-band__points">
              {about.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="about-band__ctas">
              <Link to="/contact" className="btn btn--primary">
                Talk to us <ArrowRight size={16} />
              </Link>
              {content.contact.whatsapp ? (
                <a
                  className="btn btn--ghost"
                  href={waHref(content.contact.whatsapp, 'Hello ICE XPRESS, I have a question.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsApp size={17} /> WhatsApp us
                </a>
              ) : (
                <Link to="/contact" className="btn btn--ghost">
                  <WhatsApp size={17} /> WhatsApp us
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
