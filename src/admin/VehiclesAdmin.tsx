import { useAdmin } from './AdminContext'
import { ImageField, NumberField, Panel, SelectField, StringList, TextAreaField, TextField, Toggle } from './fields'
import { uid } from './utils'
import { Plus, Trash } from '../components/Icons'
import type { Vehicle, VehicleCondition } from '../lib/types'

const CONDITION_OPTIONS: { value: VehicleCondition; label: string }[] = [
  { value: 'accident-free', label: 'Accident-free (clean title)' },
  { value: 'accidented', label: 'Accidented (salvage / rebuilt)' },
]

export default function VehiclesAdmin() {
  const { draft, setDraft, notify } = useAdmin()
  const vehicles = draft.vehicles
  const ids = vehicles.map((vehicle) => vehicle.id)

  const patchVehicle = (id: string, partial: Partial<Vehicle>) =>
    setDraft((current) => ({
      ...current,
      vehicles: current.vehicles.map((vehicle) =>
        vehicle.id === id ? { ...vehicle, ...partial } : vehicle,
      ),
    }))

  function addVehicle() {
    const vehicle: Vehicle = {
      id: uid('new-vehicle', ids),
      name: 'New vehicle',
      year: new Date().getFullYear() - 8,
      condition: 'accident-free',
      mileage: '0 mi',
      engine: '',
      transmission: 'Automatic',
      price: 0,
      blurb: 'One line on the condition and what stands out.',
      description:
        'History, condition, what was inspected and what the buyer should know. Disclose accident damage plainly.',
      includes: ['Customs duty cleared with papers', 'VIN history report', 'Yard inspection and test drive'],
      available: true,
    }
    setDraft((current) => ({ ...current, vehicles: [vehicle, ...current.vehicles] }))
    notify('Vehicle added to the draft')
  }

  function removeVehicle(vehicle: Vehicle) {
    if (!window.confirm(`Delete “${vehicle.name}” from shipped vehicles?`)) return
    setDraft((current) => ({ ...current, vehicles: current.vehicles.filter((item) => item.id !== vehicle.id) }))
  }

  return (
    <div className="admin-stack">
      <Panel
        title="Shipped vehicles"
        description="Each car appears on the Shipped vehicles page and the homepage, with a WhatsApp enquiry button. Prices are landed prices in Naira — registration is quoted separately."
        actions={
          <button type="button" className="btn btn--sm btn--primary" onClick={addVehicle}>
            <Plus size={14} /> Add vehicle
          </button>
        }
      >
        <div className="repeat-list">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="repeat-block">
              <div className="repeat-block__head">
                <span className="is-mono">{vehicle.id}</span>
                <div className="repeat-block__tools">
                  <Toggle
                    label="Available"
                    checked={vehicle.available}
                    onChange={(available) => patchVehicle(vehicle.id, { available })}
                  />
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    aria-label={`Delete ${vehicle.name}`}
                    onClick={() => removeVehicle(vehicle)}
                  >
                    <Trash size={16} />
                  </button>
                </div>
              </div>
              <div className="grid-2">
                <TextField
                  label="Vehicle name"
                  value={vehicle.name}
                  onChange={(name) => patchVehicle(vehicle.id, { name })}
                  hint="e.g. 2018 Toyota Camry SE"
                />
                <NumberField
                  label="Year"
                  value={vehicle.year}
                  step={1}
                  min={1980}
                  onChange={(year) => patchVehicle(vehicle.id, { year })}
                />
              </div>
              <div className="grid-2">
                <SelectField
                  label="Condition"
                  value={vehicle.condition}
                  options={CONDITION_OPTIONS}
                  onChange={(condition) =>
                    patchVehicle(vehicle.id, { condition: condition as VehicleCondition })
                  }
                />
                <TextField
                  label="Mileage"
                  value={vehicle.mileage}
                  onChange={(mileage) => patchVehicle(vehicle.id, { mileage })}
                  hint="e.g. 62,400 mi"
                />
              </div>
              <div className="grid-2">
                <TextField
                  label="Engine"
                  value={vehicle.engine}
                  onChange={(engine) => patchVehicle(vehicle.id, { engine })}
                  hint="e.g. 2.5L I4"
                />
                <TextField
                  label="Transmission"
                  value={vehicle.transmission}
                  onChange={(transmission) => patchVehicle(vehicle.id, { transmission })}
                  hint="e.g. Automatic (FWD)"
                />
              </div>
              <div className="grid-2">
                <NumberField
                  label="Landed price (₦)"
                  value={vehicle.price}
                  step={100000}
                  onChange={(price) => patchVehicle(vehicle.id, { price })}
                  hint="Duty cleared. Registration quoted separately."
                />
                <TextField
                  label="Badge"
                  value={vehicle.badge || ''}
                  onChange={(badge) => patchVehicle(vehicle.id, { badge })}
                  hint="Optional, e.g. Just arrived, Repair project."
                />
              </div>
              <TextAreaField
                label="Card blurb"
                value={vehicle.blurb}
                rows={2}
                onChange={(blurb) => patchVehicle(vehicle.id, { blurb })}
                hint="One or two lines on the vehicle card."
              />
              <TextAreaField
                label="Full description"
                value={vehicle.description}
                rows={4}
                onChange={(description) => patchVehicle(vehicle.id, { description })}
              />
              <StringList
                label="What is included"
                items={vehicle.includes}
                onChange={(includes) => patchVehicle(vehicle.id, { includes })}
                hint="Shown as a checklist on the vehicle page — papers, history, inspection."
              />
              <ImageField
                label="Vehicle image"
                value={vehicle.image || ''}
                onChange={(image) => patchVehicle(vehicle.id, { image })}
                hint="Empty uses the homepage hero image."
              />
            </div>
          ))}
          {vehicles.length === 0 && <p className="admin-note">No vehicles yet — add one above.</p>}
        </div>
      </Panel>
    </div>
  )
}
