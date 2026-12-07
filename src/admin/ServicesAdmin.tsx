import { useAdmin } from './AdminContext'
import { ImageField, NumberField, Panel, StringList, TextAreaField, TextField, Toggle } from './fields'
import { uid } from './utils'
import { Plus, Trash } from '../components/Icons'
import type { Service } from '../lib/types'

export default function ServicesAdmin() {
  const { draft, setDraft, notify } = useAdmin()
  const services = draft.services
  const ids = services.map((service) => service.id)

  const patchService = (id: string, partial: Partial<Service>) =>
    setDraft((current) => ({
      ...current,
      services: current.services.map((service) =>
        service.id === id ? { ...service, ...partial } : service,
      ),
    }))

  function addService() {
    const service: Service = {
      id: uid('new-service', ids),
      name: 'New workshop service',
      blurb: 'One short line for the service card.',
      description: 'What the job covers, what is checked, and what is included in the price.',
      priceFrom: 0,
      duration: '1–2 hours',
      includes: ['Inspection', 'Labour', 'Road test'],
      available: true,
    }
    setDraft((current) => ({ ...current, services: [service, ...current.services] }))
    notify('Service added to the draft')
  }

  function removeService(service: Service) {
    if (!window.confirm(`Delete “${service.name}” from the workshop menu?`)) return
    setDraft((current) => ({ ...current, services: current.services.filter((item) => item.id !== service.id) }))
  }

  return (
    <div className="admin-stack">
      <Panel
        title="Workshop services"
        description="Each card appears on the Vehicle Services page and the homepage, with a WhatsApp booking button. Prices are guide prices in Naira."
        actions={
          <button type="button" className="btn btn--sm btn--primary" onClick={addService}>
            <Plus size={14} /> Add service
          </button>
        }
      >
        <div className="repeat-list">
          {services.map((service) => (
            <div key={service.id} className="repeat-block">
              <div className="repeat-block__head">
                <span className="is-mono">{service.id}</span>
                <div className="repeat-block__tools">
                  <Toggle
                    label="Available"
                    checked={service.available}
                    onChange={(available) => patchService(service.id, { available })}
                  />
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    aria-label={`Delete ${service.name}`}
                    onClick={() => removeService(service)}
                  >
                    <Trash size={16} />
                  </button>
                </div>
              </div>
              <div className="grid-2">
                <TextField
                  label="Service name"
                  value={service.name}
                  onChange={(name) => patchService(service.id, { name })}
                />
                <TextField
                  label="Duration"
                  value={service.duration}
                  onChange={(duration) => patchService(service.id, { duration })}
                  hint="e.g. 2–3 hours, 45–60 min, By assessment"
                />
              </div>
              <div className="grid-2">
                <NumberField
                  label="Guide price from (₦)"
                  value={service.priceFrom}
                  step={500}
                  onChange={(priceFrom) => patchService(service.id, { priceFrom })}
                  hint="Labour guide price. Parts are quoted separately."
                />
                <TextField
                  label="Badge"
                  value={service.badge || ''}
                  onChange={(badge) => patchService(service.id, { badge })}
                  hint="Optional, e.g. Most booked."
                />
              </div>
              <TextAreaField
                label="Card blurb"
                value={service.blurb}
                rows={2}
                onChange={(blurb) => patchService(service.id, { blurb })}
                hint="One or two lines on the service card."
              />
              <TextAreaField
                label="Full description"
                value={service.description}
                rows={4}
                onChange={(description) => patchService(service.id, { description })}
              />
              <StringList
                label="What is included"
                items={service.includes}
                onChange={(includes) => patchService(service.id, { includes })}
                hint="Shown as ticked lines on the card. Keep the first three short."
              />
              <ImageField
                label="Service image"
                value={service.image || ''}
                onChange={(image) => patchService(service.id, { image })}
                hint="Empty uses the homepage hero image."
              />
            </div>
          ))}
          {services.length === 0 && <p className="admin-note">No services yet — add one above.</p>}
        </div>
      </Panel>
    </div>
  )
}
