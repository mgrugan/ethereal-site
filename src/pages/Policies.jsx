import { POLICIES } from '../content/policies.js'

export default function Policies() {
  return (
    <div className="page grid gap-8 pt-8 pb-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:pt-12 lg:pb-32">
      <div>
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Policies</h1>
        <p className="mt-5 max-w-[30ch] leading-relaxed text-umber">If something here isn’t clear, call either clinic and ask.</p>
      </div>
      <div className="border-b border-espresso/15">
        {POLICIES.map(([name, text], i) => (
          <details key={name} name="policy" open={i === 0} className="group border-t border-espresso/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4.5 font-display text-xl [&::-webkit-details-marker]:hidden">
              {name}
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-180"><path d="M2 5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
            </summary>
            <p className="max-w-[60ch] pb-6 leading-relaxed">{text}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
