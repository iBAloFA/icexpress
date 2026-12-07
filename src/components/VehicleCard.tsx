import { Link } from 'react-router-dom'
import { asset } from '../lib/format'
import { useSite } from '../lib/store'
import type { Vehicle, VehicleCondition } from '../lib/types'
import { ArrowUpRight } from './Icons'

export const CONDITION_LABEL: Record<VehicleCondition, string> = {
  'accident-free': 'Accident-free',
  accidented: 'Accidented',
}

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const { price } = useSite()
  const image = vehicle.image || 'images/hero-auto.webp'

  return (
    <article className={`vehicle-card ${vehicle.available ? '' : 'is-soldout'}`}>
      <Link to={`/vehicles/${vehicle.id}`} className="vehicle-card__media" aria-label={`View ${vehicle.name}`}>
        <img src={asset(image)} alt={`${vehicle.year} ${vehicle.name}`} loading="lazy" />
        <span className={`condition condition--${vehicle.condition}`}>{CONDITION_LABEL[vehicle.condition]}</span>
        {vehicle.available && vehicle.badge && <span className="vehicle-card__badge">{vehicle.badge}</span>}
        {!vehicle.available && <span className="vehicle-card__sold">Sold</span>}
      </Link>
      <div className="vehicle-card__body">
        <div className="vehicle-card__meta">
          <span>{vehicle.year}</span>
          <span>{vehicle.mileage}</span>
          <span>{vehicle.engine}</span>
        </div>
        <h3>
          <Link to={`/vehicles/${vehicle.id}`}>{vehicle.name}</Link>
        </h3>
        <p className="vehicle-card__blurb">{vehicle.blurb}</p>
        <div className="vehicle-card__foot">
          <span className="vehicle-card__price">
            <strong>{price(vehicle.price)}</strong>
            <small>Duty cleared</small>
          </span>
          <Link to={`/vehicles/${vehicle.id}`} className="text-link">
            View <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}
