import { Link } from 'react-router-dom'
import { Accordion, Reveal, SectionHead } from '../components/ui'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Snowflake,
  Sparkles,
  Thermometer,
  Truck,
  WhatsApp,
} from '../components/Icons'
import { asset, waHref } from '../lib/format'
import { rentalMessage } from '../lib/messages'
import { useSite } from '../lib/store'

const STEP_ICONS = [Snowflake, Thermometer, Truck, Check]

export default function Home() {
  const { content, price } = useSite()
  const { stats, features, coldRoom, rentals, markets, logistics, about } = content
  const ticker = [...coldRoom.products.map((item) => `${item.name} · ${item.size}`), 'Machine rental', 'Same-day drops', '24/7 cold room']

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--ice">
              <span className="eyebrow__dot" aria-hidden="true" />
              {coldRoom.eyebrow}
            </p>
            <h1 className="hero__title">
              Clear ice, <em>delivered on schedule.</em>
            </h1>
            <p className="hero__body">{coldRoom.body}</p>
            <div className="hero__ctas">
              <Link className="btn btn--ice" to="/cold-room#ice">
                Order ice <ArrowRight size={17} />
              </Link>
              <Link className="btn btn--ice-ghost" to="/cold-room#rentals">
                <Sparkles size={17} /> Rent a machine
              </Link>
            </div>
            <ul className="hero__trust">
              <li>Filtered water, calibrated freeze</li>
              <li>Same-day across Lekki and the island</li>
              <li>Machines installed and serviced</li>
            </ul>
          </div>

          <div className="hero__media">
            <figure className="hero__figure">
              <img src={asset(coldRoom.image)} alt="Clear ice cubes fresh from the cold room" fetchPriority="high" />
              <figcaption>Clear cubes, block ice and crushed ice — bagged, weighed and sealed in Lekki.</figcaption>
            </figure>
            <div className="hero__stamp" aria-hidden="true">
              <span>Ice · Rental · Delivery</span>
              <strong>One cold room</strong>
              <span>Lekki, Lagos</span>
            </div>
            <div className="hero__chip">
              <Snowflake size={16} /> 24/7 cold room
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
          eyebrow="Two ways to stay cold"
          title="Ice by the bag."
          accent="Or a machine of your own."
          body="ICE XPRESS runs a 24-hour cold room in Lekki. Order clear, block or crushed ice by the bag and we drop it same-day — or rent a commercial ice machine, delivered, installed and serviced by the same team."
        />
        <div className="divisions">
          <Reveal className="division division--cold">
            <div className="division__media">
              <img src={asset(coldRoom.image)} alt="Clear ice cubes in the cold room" loading="lazy" />
            </div>
            <div className="division__body">
              <p className="eyebrow eyebrow--ice">
                <span className="eyebrow__dot" aria-hidden="true" />
                Division 01 · Ice
              </p>
              <h3>Ice by the bag</h3>
              <p>
                Clear cubes for bars, block ice for coolers and displays, crushed ice for seafood counters and events.
                Every bag is weighed, packed in a food-grade liner and sealed before dispatch.
              </p>
              <Link to="/cold-room#ice" className="text-link text-link--ice">
                Build an ice order <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="division division--pantry" delay={90}>
            <div className="division__media">
              <img src={asset(coldRoom.machineImage)} alt="Commercial ice machine in a chilled room" loading="lazy" />
            </div>
            <div className="division__body">
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Division 02 · Rental
              </p>
              <h3>Machine rental</h3>
              <p>
                Three commercial cube machines, delivered and installed. Rates include sanitisation and the first
                service; the deposit is refundable on return in good condition.
              </p>
              <Link to="/cold-room#rentals" className="text-link">
                See the machines <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section cold-band">
        <div className="container cold-band__grid">
          <Reveal className="cold-band__media">
            <img src={asset(coldRoom.image)} alt="Clear ice in the cold room" loading="lazy" />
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
              The ice list
            </p>
            <h2 className="cold-band__title">Priced by the bag, weighed before dispatch.</h2>
            <p className="cold-band__text">
              Pick what you need, send the list on WhatsApp and the cold room confirms stock, cut-off and delivery
              window. Nothing is charged on the site.
            </p>
            <ul className="cold-band__list">
              {coldRoom.products.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.name} <small>{item.size}</small>
                  </span>
                  <strong>{price(item.price)}</strong>
                </li>
              ))}
            </ul>
            <div className="cold-band__ctas">
              <Link to="/cold-room#ice" className="btn btn--ice">
                Build an order <ArrowRight size={16} />
              </Link>
              <Link to="/delivery" className="btn btn--ice-ghost">
                Delivery zones <ArrowUpRight size={16} />
              </Link>
            </div>
            <p className="cold-band__foot">{coldRoom.notes[0]}</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead
          eyebrow="Machine rental"
          title="Your own supply,"
          accent="without the capex."
          body="All machines are delivered by our team, installed on site and checked before handover. Minimum rental: three days."
          action={
            <Link to="/cold-room#rentals" className="btn btn--ghost">
              Full rental terms <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="rental-grid">
          {rentals.map((rental) => {
            const href = waHref(content.contact.whatsapp, rentalMessage(content, rental, { price }))
            return (
              <Reveal key={rental.id} className="rental-card">
                <div className="rental-card__top">
                  <Sparkles size={20} />
                  <span className={`pill ${rental.available ? 'pill--ok' : 'pill--out'}`}>
                    {rental.available ? 'Available' : 'On request'}
                  </span>
                </div>
                <h3>{rental.name}</h3>
                <p className="rental-card__output">{rental.output}</p>
                <dl className="rental-card__specs">
                  <div>
                    <dt>Power</dt>
                    <dd>{rental.power}</dd>
                  </div>
                  <div>
                    <dt>Storage</dt>
                    <dd>{rental.storage}</dd>
                  </div>
                </dl>
                <div className="rental-card__rates">
                  <div>
                    <span>Daily</span>
                    <strong>{price(rental.daily)}</strong>
                  </div>
                  <div>
                    <span>Weekly</span>
                    <strong>{price(rental.weekly)}</strong>
                  </div>
                  <div>
                    <span>Monthly</span>
                    <strong>{price(rental.monthly)}</strong>
                  </div>
                </div>
                <p className="rental-card__deposit">Refundable deposit {price(rental.deposit)}</p>
                <div className="rental-card__ctas">
                  <a className="btn btn--dark btn--wide" href={href} target="_blank" rel="noreferrer">
                    <WhatsApp size={16} /> Request this machine
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="section container">
        <SectionHead
          eyebrow="How it runs"
          title="From message to"
          accent="cold drop."
          body="One team runs the cold room, the delivery and the machine servicing, so nothing is lost between the order and the door."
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
            title="Where the"
            accent="ice goes."
            body="Three routes, one quote. Tell us the zone and we plan the drop or installation window together."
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

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="The difference"
            title="Cold is easy."
            accent="Cold done right is not."
            body="Melted ice and a machine that fails mid-service cost more than the order. These are the checks we do not skip."
          />
          <div className="features">
            {features.map((feature, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length]
              return (
                <Reveal key={feature.title} className="feature" delay={index * 70}>
                  <Icon size={24} />
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-split">
          <div>
            <SectionHead
              eyebrow="Questions, answered"
              title="Before you"
              accent="place the order."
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
                  href={waHref(content.contact.whatsapp, 'Hello ICE XPRESS, I have a question about ice.')}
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
