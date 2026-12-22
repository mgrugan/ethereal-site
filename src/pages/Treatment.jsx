import { Link, useParams } from 'react-router-dom'
import BeforeAfter from '../components/BeforeAfter.jsx'
import NotFound from './NotFound.jsx'
import { LINKS } from '../content/clinic.js'
import { resultsFor } from '../content/results.js'
import { TREATMENTS, groupById, treatmentBySlug } from '../content/treatments.js'
import { asset } from '../lib/asset.js'
import Mark from '../components/Mark.jsx'

export default function Treatment() {
  const { slug } = useParams()
  const t = treatmentBySlug(slug)
  if (!t) return <NotFound />

  const group = groupById(t.group)
  const results = resultsFor(slug)
  const related = TREATMENTS.filter((x) => x.group === t.group && x.slug !== slug)

  return (
    <article key={slug}>
      <div className="page grid gap-9 pt-4 pb-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-20 lg:pt-6 lg:pb-20">
        <img
          src={asset(t.image ?? group.image)}
          alt={t.alt ?? group.alt}
          className="aspect-[4/3] w-full object-cover lg:aspect-[4/5] lg:max-h-[calc(100svh-10.5rem)]"
        />
        <div className="max-w-[36rem]">
          <h1 className="text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.06]">{t.name}</h1>
          <p className="mt-5 text-lg leading-relaxed">{t.intro}</p>
          <p className="mt-3 leading-relaxed text-soft">{t.more}</p>
          <dl className="mt-7 space-y-3">
            {t.facts.map(([k, v]) => (
              <div key={k} className="grid gap-x-6 sm:grid-cols-[11rem_1fr]">
                <dt className="text-soft">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a href={LINKS.book} target="_blank" rel="noreferrer" className="btn mt-8"><Mark name="book" />Book an appointment</a>
        </div>
      </div>

      {results.length > 0 && (
        <section className="bg-peach/60 py-14 lg:py-20">
          <h2 className="sr-only">Before and after</h2>
          <div className={`page grid items-start gap-x-12 gap-y-12 ${results.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {results.map((r) => (
              <BeforeAfter key={r.id} result={r} width={`min(100%, ${((2 * r.w) / r.h * 48).toFixed(0)}svh)`} />
            ))}
          </div>
          <p className="page mt-10 text-soft">Photos of our clients. Results vary from person to person.</p>
        </section>
      )}

      {related.length > 0 && (
        <nav aria-label="Related treatments" className="page flex flex-wrap items-baseline gap-x-9 gap-y-3 py-12 lg:py-14">
          <span className="text-soft">Also in {group.name.toLowerCase()}</span>
          {related.map((x) => <Link key={x.slug} to={`/treatments/${x.slug}`} className="link-line">{x.name}</Link>)}
        </nav>
      )}
    </article>
  )
}
