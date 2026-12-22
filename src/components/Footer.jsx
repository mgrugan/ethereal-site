import { Link } from 'react-router-dom'
import { EXTRA } from './Header.jsx'
import WhatsApp from './WhatsApp.jsx'
import { CLINIC, LINKS, LOCATIONS } from '../content/clinic.js'
import { asset } from '../lib/asset.js'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Footer() {
  return (
    <footer className="bg-peach">
      <div className="page grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1.1fr] md:py-14">
        <div>
          <img src={asset('logo.webp')} alt={CLINIC.name} width="727" height="123" loading="lazy" className="h-10 w-auto" />
          <p className="mt-5">{CLINIC.hours}</p>
          <a href={`mailto:${CLINIC.email}`} className="link-line mt-3 inline-block break-all">{CLINIC.email}</a>
        </div>
        <address className="space-y-3 not-italic">
          {LOCATIONS.map((l) => (
            <p key={l.id}>
              {l.name}
              <br />
              <a href={`tel:${l.tel}`} className="inline-block py-1 hover:underline">{l.phone}</a>
            </p>
          ))}
          <WhatsApp className="py-1 hover:underline" />
        </address>
        <ul className="grid grid-cols-2 content-start gap-x-6 [&_a]:inline-block [&_a]:py-1.5 [&_a:hover]:underline">
          <li><Link to="/shop">Shop</Link></li>
          <li><a href={LINKS.instagram} {...ext}>Instagram</a></li>
          <li><a href={LINKS.rewards} {...ext}>Rewards</a></li>
          <li><a href={LINKS.facebook} {...ext}>Facebook</a></li>
          {EXTRA.slice(0, 1).map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
          <li><a href={LINKS.youtube} {...ext}>YouTube</a></li>
          {EXTRA.slice(1).map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
          <li><a href={LINKS.privacy} {...ext}>Privacy</a></li>
        </ul>
      </div>
    </footer>
  )
}
