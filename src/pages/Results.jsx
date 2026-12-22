import { useState } from 'react'
import { Link } from 'react-router-dom'
import BeforeAfter from '../components/BeforeAfter.jsx'
import { RESULTS, RESULT_GROUPS } from '../content/results.js'
import { treatmentBySlug } from '../content/treatments.js'

export default function Results() {
  const [group, setGroup] = useState(RESULT_GROUPS[0])
  const shown = RESULTS.filter((r) => r.group === group)
  const treatments = [...new Set(shown.map((r) => r.treatment))].map(treatmentBySlug)

  return (
    <div className="page pt-8 pb-20 lg:pt-12 lg:pb-28">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Before and after</h1>
        <div className="-mx-5 flex gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none] lg:mx-0 lg:px-0">
          {RESULT_GROUPS.map((g) => (
            <button key={g} type="button" className="pick" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
      </div>
      <div key={group} className="mt-9 grid items-start gap-x-14 gap-y-12 md:grid-cols-2 lg:mt-12">
        {shown.map((r) => <BeforeAfter key={r.id} result={r} width={`min(100%, ${((2 * r.w) / r.h * 52).toFixed(0)}svh)`} />)}
      </div>
      <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 border-t border-espresso/15 pt-6">
        <p className="text-umber">Photos of our clients. Results vary from person to person.</p>
        <p className="flex flex-wrap gap-x-7 gap-y-2">
          {treatments.map((t) => <Link key={t.slug} to={`/treatments/${t.slug}`} className="link-line">{t.name}</Link>)}
        </p>
      </div>
    </div>
  )
}
