import { Link } from 'react-router-dom'
import { CLINIC, LINKS, LOCATIONS } from '../content/clinic.js'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <p className="font-display text-2xl">{CLINIC.name}</p>
          <p className="mt-3 text-cream/75">{CLINIC.hours}</p>
          <a href={`mailto:${CLINIC.email}`} className="link-line mt-4 inline-block break-all">{CLINIC.email}</a>
        </div>
        <address className="space-y-4 not-italic">
          {LOCATIONS.map((l) => (
            <p key={l.id}>
              {l.name}
              <br />
              <a href={`tel:${l.tel}`} className="inline-block py-1 text-cream/75 hover:text-cream">{l.phone}</a>
            </p>
          ))}
        </address>
        <ul className="grid grid-cols-2 content-start gap-x-6 text-cream/75 [&_a]:inline-block [&_a]:py-1.5 [&_a:hover]:text-cream">
          <li><Link to="/policies">Policies</Link></li>
          <li><a href={LINKS.instagram} {...ext}>Instagram</a></li>
          <li><a href={LINKS.shop} {...ext}>Shop</a></li>
          <li><a href={LINKS.facebook} {...ext}>Facebook</a></li>
          <li><a href={LINKS.rewards} {...ext}>Rewards</a></li>
          <li><a href={LINKS.youtube} {...ext}>YouTube</a></li>
          <li><a href={LINKS.privacy} {...ext}>Privacy</a></li>
        </ul>
      </div>
    </footer>
  )
}
