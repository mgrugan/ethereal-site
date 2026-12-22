import { Link } from 'react-router-dom'
import { LINKS } from '../content/clinic.js'
import { SPECIALS, current } from '../content/news.js'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Specials() {
  const specials = current(SPECIALS)
  return (
    <div className="page pt-8 pb-20 lg:pt-12 lg:pb-28">
      <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Specials</h1>
      {specials.length ? (
        <ul className="mt-9 grid gap-6 md:grid-cols-2">
          {specials.map((s) => (
            <li key={s.title} className="bg-peach/60 p-8 lg:p-10">
              <h2 className="text-3xl leading-tight">{s.title}</h2>
              <p className="mt-3 leading-relaxed">{s.text}</p>
              {s.code && <p className="mt-4">Use code <strong>{s.code}</strong></p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 max-w-[36rem] text-lg leading-relaxed">There isn’t a special offer running today. These are always available.</p>
      )}
      <div className="mt-12 grid gap-x-16 md:grid-cols-3 lg:mt-16">
        <section className="border-t border-copper py-6">
          <h2 className="text-2xl">Rewards</h2>
          <p className="mt-2.5 leading-relaxed text-soft">Sign in to our rewards app to see and use what you’ve earned.</p>
          <a href={LINKS.rewards} {...ext} className="link-line mt-5 inline-block">Open rewards</a>
        </section>
        <section className="border-t border-copper py-6">
          <h2 className="text-2xl">Payment plans</h2>
          <p className="mt-2.5 leading-relaxed text-soft">Spread purchases of $500 or more over three months.</p>
          <Link to="/visit" className="link-line mt-5 inline-block">Ask us how</Link>
        </section>
        <section className="border-t border-copper py-6">
          <h2 className="text-2xl">Gift certificates</h2>
          <p className="mt-2.5 leading-relaxed text-soft">Buy one at either clinic. They’re valid for a year.</p>
          <Link to="/visit" className="link-line mt-5 inline-block">Find a clinic</Link>
        </section>
      </div>
    </div>
  )
}
