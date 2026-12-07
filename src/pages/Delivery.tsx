import { Link } from 'react-router-dom'
import { Accordion, PageHero, Reveal } from '../components/ui'
import { ArrowRight, Box, Check, Globe, Snowflake, Truck } from '../components/Icons'
import { useHashScroll } from '../lib/hooks'
import { useSite } from '../lib/store'

const STEP_ICONS = [Snowflake, Globe, Truck, Check]

export default function Delivery() {
  const { content } = useSite()
  const { logistics, markets } = content
  useHashScroll()

  return (
    <>
      <PageHero
        eyebrow="Ice delivery"
        title="Same-day on the island,"
        accent="scheduled beyond."
        body="Ice is weighed, bagged and sealed in the Lekki cold room, then dropped by zone. Machines are delivered, installed and checked by the same team. Here is how an ICE XPRESS order is confirmed and handed over."
        meta={
          <>
            <span>Same-day island drops</span>
            <span>Next-day mainland</span>
            <span>Scheduled routes</span>
            <span>Machine installation</span>
          </>
        }
      />

      <section className="section container">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              The route
            </p>
            <h2 className="section-head__title">
              Four steps, <em>one cold room.</em>
            </h2>
          </div>
        </div>
        <ol className="steps steps--wide">
          {logistics.steps.map((step, index) => {
            const Icon = STEP_ICONS[index % STEP_ICONS.length]
            return (
              <Reveal key={step.title} className="step" delay={index * 70}>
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

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Delivery zones
              </p>
              <h2 className="section-head__title">
                Three routes, <em>published windows.</em>
              </h2>
            </div>
          </div>
          <div className="route-table" role="table" aria-label="Delivery zones">
            <div className="route-table__head" role="row">
              <span role="columnheader">Zone</span>
              <span role="columnheader">Window</span>
              <span role="columnheader">Areas</span>
              <span role="columnheader">Notes</span>
            </div>
            {markets.map((market) => (
              <div key={market.code} className="route-table__row" role="row">
                <span role="cell" className="route-table__market">
                  <span className="route-table__code">{market.code}</span>
                  {market.name}
                </span>
                <span role="cell" className="route-table__eta">
                  {market.eta}
                </span>
                <span role="cell">{market.hubs}</span>
                <span role="cell" className="route-table__note">
                  {market.note}
                </span>
              </div>
            ))}
          </div>
          <div className="quote-box">
            <div>
              <Globe size={22} />
              <h3>What is in a quote</h3>
              <p>
                You get one figure covering the ice, the packing and delivery to your zone. Machine rental quotes cover
                delivery, installation, sanitisation and the first service. Nothing is added after you approve.
              </p>
            </div>
            <ul>
              <li>
                <Check size={15} /> Every bag weighed and sealed before dispatch
              </li>
              <li>
                <Check size={15} /> Delivery window confirmed before the drop
              </li>
              <li>
                <Check size={15} /> Machine site checked before installation
              </li>
              <li>
                <Check size={15} /> Delivery note with every order
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="pack-split">
          <div className="pack-card">
            <div className="pack-card__head">
              <Box size={22} />
              <h2>How it is handed over</h2>
            </div>
            <ul className="check-list">
              {logistics.packaging.map((item) => (
                <li key={item}>
                  <Check size={16} /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="pack-card pack-card--warn">
            <div className="pack-card__head">
              <Snowflake size={22} />
              <h2>Rental terms &amp; returns</h2>
            </div>
            <ul className="check-list">
              {logistics.restrictions.map((item) => (
                <li key={item}>
                  <span className="check-list__dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="pack-card__foot">
              Need a standing order for a bar, kitchen or hotel? Tell us the daily volume and we will plan the drops
              around your service.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="faq">
        <div className="container section-split">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Delivery &amp; rental FAQ
            </p>
            <h2 className="section-head__title">
              The full <em>answers.</em>
            </h2>
            <p className="section-head__body">
              Still unsure about a zone, a cut-off or a machine? Message us — cold room questions are answered within
              one working day.
            </p>
            <Link to="/contact" className="btn btn--primary">
              Ask a delivery question <ArrowRight size={16} />
            </Link>
          </div>
          <Accordion items={logistics.faqs} />
        </div>
      </section>

      <section className="section cold-band">
        <div className="container cold-band__grid">
          <div className="cold-band__body">
            <p className="eyebrow eyebrow--ice">
              <span className="eyebrow__dot" aria-hidden="true" />
              Ready when you are
            </p>
            <h2 className="cold-band__title">Build the order in the cold room.</h2>
            <p className="cold-band__text">
              Pick bags or blocks, then send the list on WhatsApp. For a machine, tell us the site and the output you
              need; we confirm the install window from the same desk.
            </p>
            <div className="cold-band__ctas">
              <Link to="/cold-room#ice" className="btn btn--ice">
                <Snowflake size={16} /> Ice &amp; cold room
              </Link>
              <Link to="/cold-room#rentals" className="btn btn--ice-ghost">
                Machine rental <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
