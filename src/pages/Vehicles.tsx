import { useState } from 'react'
import { Link } from 'react-router-dom'
import VehicleCard, { CONDITION_LABEL } from '../components/VehicleCard'
import { PageHero, Reveal, SectionHead } from '../components/ui'
import { ArrowRight, Car, FileText, MessageSquare, ShieldCheck } from '../components/Icons'
import { useSite } from '../lib/store'
import type { VehicleCondition } from '../lib/types'

type Filter = 'all' | VehicleCondition

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All vehicles' },
  { id: 'accident-free', label: 'Accident-free' },
  { id: 'accidented', label: 'Accidented' },
]

const BUYING_STEPS = [
  {
    icon: MessageSquare,
    title: 'Send the car you want',
    body: 'Message with the vehicle or the kind of car you need. We reply with what is in the yard, the landed price and the paperwork status.',
  },
  {
    icon: ShieldCheck,
    title: 'Inspect before you pay',
    body: 'View and test drive at the Lekki yard, or ask for a video walkaround. Damage photos, VIN report and auction sheet are shared up front.',
  },
  {
    icon: FileText,
    title: 'Pay, collect, register',
    body: 'Payment clears before handover. You leave with the customs papers and the documents your registration agent needs.',
  },
]

export default function Vehicles() {
  const { content } = useSite()
  const [filter, setFilter] = useState<Filter>('all')
  const vehicles = content.vehicles
  const visible = filter === 'all' ? vehicles : vehicles.filter((vehicle) => vehicle.condition === filter)
  const live = vehicles.filter((vehicle) => vehicle.available).length

  return (
    <>
      <PageHero
        eyebrow="Shipped vehicles · US & Canada stock"
        title="Run and drive,"
        accent="or rebuild it right."
        body="Clean-title and accidented vehicles shipped from the US and Canada, duty cleared and inspected at the Lekki yard. Condition is disclosed before you pay — photos, VIN report and the yard inspection come first."
        meta={
          <>
            <span>{live} in stock</span>
            <span>Accident-free &amp; accidented</span>
            <span>Duty cleared in Lagos</span>
            <span>Inspect at the Lekki yard</span>
          </>
        }
      />

      <section className="section container">
        <div className="vehicle-toolbar">
          <div className="chips" role="group" aria-label="Filter by condition">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip ${filter === item.id ? 'is-active' : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="pantry__count" role="status">
            {visible.length} vehicle{visible.length === 1 ? '' : 's'}
            {filter !== 'all' ? ` · ${CONDITION_LABEL[filter]}` : ''}
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="empty">
            <h3>No vehicles in this condition right now.</h3>
            <p>New stock lands every few weeks. Tell us what you are looking for and we will hold the next one.</p>
            <Link to="/contact" className="btn btn--primary">
              Ask us to source one
            </Link>
          </div>
        ) : (
          <div className="vehicle-grid">
            {visible.map((vehicle, index) => (
              <Reveal key={vehicle.id} delay={index * 50}>
                <VehicleCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
        )}

        <p className="services__note">
          Accidented cars are sold as seen with the damage photos, VIN history and auction sheet, plus a repair estimate
          from our workshop — or we can carry out the repair in-house and hand over a road-ready car. Prices shown are
          landed prices; registration and plate fees are quoted separately.
        </p>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="How buying works"
            title="Three steps,"
            accent="no blind buying."
            body="The same desk that answers parts questions handles vehicle sales. Nothing is paid before you have seen the car and its papers."
          />
          <ol className="steps">
            {BUYING_STEPS.map((step, index) => {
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
            Car not in stock?
          </p>
          <h2>Tell us the model, year and budget — we source to order.</h2>
          <p>We buy at US and Canadian auctions, ship, clear and inspect. You approve the car before it leaves the port.</p>
        </div>
        <div className="cold-cta__actions">
          <Link to="/contact" className="btn btn--primary">
            Request a vehicle <ArrowRight size={16} />
          </Link>
          <Link to="/services" className="btn btn--ghost">
            <Car size={16} /> Pre-purchase inspection
          </Link>
        </div>
      </section>
    </>
  )
}
