import type { IceProduct, Rental, Service, SiteContent, Vehicle } from './types'

interface Money {
  price: (amount: number) => string
}

export function partsQuoteMessage(
  content: SiteContent,
  lines: { product: { name: string; unit: string; price: number; weightKg: number }; qty: number }[],
  money: Money,
  subtotal: number,
  weightKg: number,
): string {
  const items = lines.map((line) => `• ${line.qty} × ${line.product.name} (${line.product.unit})`).join('\n')
  return [
    `Hello ${content.brand.name}, I would like a quote on these parts:`,
    '',
    items,
    '',
    `Items subtotal: ${money.price(subtotal)}`,
    `Total weight: approx. ${weightKg.toFixed(1)} kg`,
    'Vehicle (make / model / year): ',
    'Plate or VIN: ',
    'Delivery or workshop fitting: ',
    'Name: ',
    'Notes: ',
  ].join('\n')
}

export function serviceBookingMessage(content: SiteContent, service: Service, money: Money): string {
  return [
    `Hello ${content.brand.name}, I would like to book a workshop service:`,
    '',
    `Service: ${service.name}`,
    `Guide price: from ${money.price(service.priceFrom)} · ${service.duration}`,
    'Vehicle (make / model / year): ',
    'Plate or VIN: ',
    'Preferred day: ',
    'What the car is doing: ',
    'Name: ',
  ].join('\n')
}

export function vehicleEnquiryMessage(content: SiteContent, vehicle: Vehicle, money: Money): string {
  const condition = vehicle.condition === 'accident-free' ? 'Accident-free' : 'Accidented'
  return [
    `Hello ${content.brand.name}, I am interested in this shipped vehicle:`,
    '',
    `Vehicle: ${vehicle.name} (${vehicle.year})`,
    `Condition: ${condition} · ${vehicle.mileage}`,
    `Price: ${money.price(vehicle.price)} (duty cleared)`,
    'Viewing day: ',
    'Trade-in (if any): ',
    'Name: ',
    'Questions: ',
  ].join('\n')
}

export function iceOrderMessage(
  content: SiteContent,
  lines: { item: IceProduct; qty: number }[],
  money: Money,
  subtotal: number,
): string {
  const items = lines.map((line) => `• ${line.qty} × ${line.item.name} — ${line.item.size}`).join('\n')
  return [
    `Hello ${content.brand.name}, I would like to order ice:`,
    '',
    items,
    '',
    `Order subtotal: ${money.price(subtotal)}`,
    'Delivery zone: ',
    'Address: ',
    'Preferred time: ',
    'Name: ',
  ].join('\n')
}

export function rentalMessage(content: SiteContent, rental: Rental, money: Money): string {
  return [
    `Hello ${content.brand.name}, I would like to rent the ${rental.name}.`,
    '',
    `Output: ${rental.output} · Deposit: ${money.price(rental.deposit)}`,
    'Rental period: ',
    'Site address: ',
    'Name: ',
    'Notes: ',
  ].join('\n')
}
