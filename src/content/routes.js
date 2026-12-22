// Every page with its title and description. The app reads this for the tab
// title, and scripts/route-pages.js reads it to write one HTML file per page.
import { TREATMENTS } from './treatments.js'

const NAME = 'Ethereal Rejuvenation Clinic'

export const ROUTES = [
  { path: '/', title: `${NAME} | Kirkland and Mercer Island, WA`, description: 'Physician-led skin, face and body care in Kirkland and Mercer Island. Injectables, lasers, facials, body contouring and hair treatments.' },
  { path: '/treatments', title: `Treatments | ${NAME}`, description: 'Every treatment we offer, with what it helps, how long it takes and what to expect.' },
  ...TREATMENTS.map((t) => ({ path: `/treatments/${t.slug}`, title: `${t.name} | ${NAME}`, description: t.intro })),
  { path: '/results', title: `Before and after | ${NAME}`, description: 'Before and after photos from our clients, by treatment.' },
  { path: '/about', title: `Our team | ${NAME}`, description: 'Meet Dr. Neeta Bhogal and the team at our Kirkland and Mercer Island clinics.' },
  { path: '/visit', title: `Visit us | ${NAME}`, description: 'Addresses, phone numbers, hours and directions for our Kirkland and Mercer Island clinics.' },
  { path: '/policies', title: `Clinic policies | ${NAME}`, description: 'Cancellations, payment, refunds and what to know before your appointment.' },
]
