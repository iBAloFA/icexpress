import { Link } from 'react-router-dom'
import { Accordion, PageHero, Reveal } from '../components/ui'
import { ArrowRight, Box, Check, Globe, ShieldCheck, Snowflake, Truck } from '../components/Icons'
import { useHashScroll } from '../lib/hooks'
import { useSite } from '../lib/store'

const STEP_ICONS = [Box, ShieldCheck, Truck, Check]

export default function Delivery() {
  const { content } = useSite()
  const { logistics, markets } = content
  useHashScroll()

  return (
    <>
      <PageHero
        eyebrow="Delivery & fitting"
        title="Lagos same-day,"
        accent="nationwide in days."
        body="Parts move by zone, workshop jobs run on booked bays, and ice follows its own cold-room route. Here is exactly how an ICE XPRESS order is confirmed, handed over and warranted."
        meta={
          <>
            <span>Lagos same-day</span>
            <span>Nationwide 2–4 days</span>
            <span>Workshop fitting</span>
            <span>Tracked dispatch</span>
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
              Four steps, <em>one team.</em>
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
                You get one figure covering the part at the listed price, dispatch or delivery to your zone, and
                workshop labour where a fitting job is booked. Nothing is added after you approve.
              </p>
            </div>
            <ul>
              <li>
                <Check size={15} /> Part checked against the plate or VIN
              </li>
              <li>
                <Check size={15} /> Delivery window confirmed before dispatch
              </li>
              <li>
                <Check size={15} /> Workshop quote approved before work starts
              </li>
              <li>
                <Check size={15} /> Invoice and warranty note with every sale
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
              <ShieldCheck size={22} />
              <h2>Fitment &amp; returns</h2>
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
              Not sure whether a part is right? Send the plate or VIN before you pay — we would rather check twice than
              fit once.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="faq">
        <div className="container section-split">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Delivery &amp; workshop FAQ
            </p>
            <h2 className="section-head__title">
              The full <em>answers.</em>
            </h2>
            <p className="section-head__body">
              Still unsure about a part, a zone or a slot? Message us — delivery and workshop questions are answered
              within one working day.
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
              Ice follows its own route
            </p>
            <h2 className="cold-band__title">Ordered by bag, dropped the same day.</h2>
            <p className="cold-band__text">
              Ice is scheduled separately from parts, with zone cut-offs shown on the Cold Room page. Machine rentals
              are delivered and installed by the same team.
            </p>
            <div className="cold-band__ctas">
              <Link to="/cold-room" className="btn btn--ice">
                <Snowflake size={16} /> Cold room &amp; ice
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
