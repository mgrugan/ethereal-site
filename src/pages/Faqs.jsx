import Chevron from '../components/Chevron.jsx'
import WhatsApp from '../components/WhatsApp.jsx'
import { LOCATIONS } from '../content/clinic.js'
import { FAQS } from '../content/faqs.js'

export default function Faqs() {
  return (
    <div className="page grid gap-8 pt-8 pb-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:pt-12 lg:pb-32">
      <div>
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">FAQs</h1>
        <p className="mt-5 max-w-[30ch] leading-relaxed text-soft">Can’t find your answer? Call or message us.</p>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-7 gap-y-3">
          <a href={`tel:${LOCATIONS[0].tel}`} className="link-line">{LOCATIONS[0].phone}</a>
          <WhatsApp />
        </p>
      </div>
      <div className="border-b border-ink/15">
        {FAQS.map(([q, a], i) => (
          <details key={q} name="faq" open={i === 0} className="group border-t border-ink/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
              {q}
              <Chevron className="mr-1 text-copper-deep transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <p className="max-w-[60ch] pb-6 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
