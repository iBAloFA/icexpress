import { Link } from 'react-router-dom'
import { PageHero, Reveal, SectionHead } from '../components/ui'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  WhatsApp,
} from '../components/Icons'
import { asset, waHref } from '../lib/format'
import { serviceBookingMessage } from '../lib/messages'
import { useSite } from '../lib/store'

const BOOKING_STEPS = [
  {
    icon: MessageSquare,
    title: 'Send the car and the symptom',
    body: 'Message us with the plate or VIN, the model year and what the car is doing. A short video of the noise helps more than a long description.',
  },
  {
    icon: Clock,
    title: 'We reply with a slot and a guide price',
    body: 'The workshop checks the likely job and books a bay. The guide price is confirmed in writing before you drop the car.',
  },
  {
    icon: ShieldCheck,
    title: 'Approve, drop off, collect',
    body: 'No extra work happens without your approval. You collect with a job card showing what was found, fitted and charged.',
  },
]

export default function Services() {
  const { content, price } = useSite()
  const { services } = content

  return (
    <>
      <PageHero
        eyebrow="Workshop · Lekki"
        title="Book the bay,"
        accent="not the guesswork."
        body="Diagnostics, servicing, brakes, AC and bodywork — quoted before work starts and logged on a job card. Send your plate and what the car is doing; we reply with a slot and a guide price."
        meta={
          <>
            <span>Guide prices in ₦</span>
            <span>Quote approved before work</span>
            <span>6 bays · Mon–Sat</span>
            <span>Parts counter on site</span>
          </>
        }
      />

      <section className="section container">
        <SectionHead
          eyebrow="Workshop menu"
          title="The jobs"
          accent="we do every week."
          body="Guide prices cover labour; parts are quoted separately from the counter and approved before fitting. Ask for a bundle if more than one job is due."
          action={
            <Link to="/parts" className="btn btn--ghost">
              Browse parts <ArrowRight size={16} />
            </Link>
          }
        />

        <div className="service-grid">
          {services.map((service, index) => {
            const href = waHref(content.contact.whatsapp, serviceBookingMessage(content, service, { price }))
            const image = service.image || content.hero.image
            return (
              <Reveal key={service.id} className="service-card" delay={index * 50}>
                <div className="service-card__media">
                  <img src={asset(image)} alt={service.name} loading="lazy" />
                  {service.badge && <span className="service-card__badge">{service.badge}</span>}
                  {!service.available && <span className="service-card__flag">On request</span>}
                </div>
                <div className="service-card__body">
                  <div className="service-card__meta">
                    <span className="service-card__price">
                      From <strong>{price(service.priceFrom)}</strong>
                    </span>
                    <span className="service-card__time">
                      <Clock size={13} /> {service.duration}
                    </span>
                  </div>
                  <h3>{service.name}</h3>
                  <p className="service-card__blurb">{service.blurb}</p>
                  <ul className="service-card__includes">
                    {service.includes.slice(0, 3).map((item) => (
                      <li key={item}>
                        <Check size={13} /> {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="btn btn--primary btn--wide service-card__cta"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsApp size={16} /> Book on WhatsApp
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="services__note">
          Guide prices are for labour on common models. Diagnostics is charged once and credited against the repair if
          you go ahead. Bodywork and paint are quoted after assessment.
        </p>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="How booking works"
            title="Three messages,"
            accent="then the bay."
            body="No call centre and no queue. The same desk that answers parts questions books the workshop."
          />
          <ol className="steps">
            {BOOKING_STEPS.map((step, index) => {
              const Icon = step.icon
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
        </div>
      </section>

      <section className="section container cold-cta">
        <div>
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Workshop desk
          </p>
          <h2>Car due a service, or something not sounding right?</h2>
          <p>{content.contact.hours}</p>
        </div>
        <div className="cold-cta__actions">
          <Link to="/contact" className="btn btn--primary">
            Talk to the workshop <ArrowRight size={16} />
          </Link>
          <Link to="/parts" className="btn btn--ghost">
            <Sparkles size={16} /> Parts catalogue <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
