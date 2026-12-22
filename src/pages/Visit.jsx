import { Link } from 'react-router-dom'
import WhatsApp from '../components/WhatsApp.jsx'
import { CLINIC, LINKS, LOCATIONS } from '../content/clinic.js'
import { asset } from '../lib/asset.js'
import Mark from '../components/Mark.jsx'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Visit() {
  return (
    <div className="page pt-8 pb-20 lg:pt-10 lg:pb-24">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Visit us</h1>
        <p className="md:text-right">{CLINIC.hours}<br /><span className="text-soft">{CLINIC.closed}</span></p>
      </div>
      <div className="mt-9 grid gap-14 md:grid-cols-2 md:gap-12 lg:gap-16">
        {LOCATIONS.map((l) => (
          <section key={l.id}>
            <img src={asset(l.photo)} alt={l.alt} className="aspect-[5/3] max-h-[38svh] w-full object-cover" />
            <h2 className="mt-5 text-3xl">{l.name}</h2>
            <p className="mt-2 leading-relaxed">{l.street}, {l.city}</p>
            <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              <a href={`tel:${l.tel}`} className="link-line">{l.phone}</a>
              <a href={l.map} {...ext} className="link-line">Directions</a>
              <a href={l.tour} {...ext} className="link-line">Video tour</a>
            </p>
          </section>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-ink/15 pt-8">
        <a href={LINKS.book} {...ext} className="btn"><Mark name="book" />Book an appointment</a>
        <a href={`mailto:${CLINIC.email}`} className="link-line break-all">{CLINIC.email}</a>
        <WhatsApp />
        <Link to="/faqs" className="link-line">FAQs</Link>
      </div>
    </div>
  )
}
