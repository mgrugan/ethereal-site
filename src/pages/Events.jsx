import { LINKS, LOCATIONS } from '../content/clinic.js'
import { EVENTS, current } from '../content/news.js'
import { asset } from '../lib/asset.js'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Events() {
  const events = current(EVENTS)
  const mercer = LOCATIONS[1]
  return (
    <div className="page grid items-center gap-9 pt-6 pb-20 md:grid-cols-2 md:gap-16 lg:gap-24 lg:pt-10 lg:pb-28">
      <div className="max-w-[34rem]">
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Events</h1>
        {events.length ? (
          <ul className="mt-8 border-b border-ink/15">
            {events.map((e) => (
              <li key={e.title} className="border-t border-ink/15 py-6">
                <h2 className="text-2xl">{e.title}</h2>
                <p className="mt-1.5">{e.when}{e.where && `, ${e.where}`}</p>
                {e.text && <p className="mt-3 leading-relaxed text-soft">{e.text}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-lg leading-relaxed">
            Nothing is planned right now. Our last event was an open house at the Mercer Island clinic. We post new dates on Instagram and Facebook first.
          </p>
        )}
        <p className="mt-7 flex gap-8">
          <a href={LINKS.instagram} {...ext} className="link-line">Instagram</a>
          <a href={LINKS.facebook} {...ext} className="link-line">Facebook</a>
        </p>
      </div>
      <img src={asset(mercer.photo)} alt={mercer.alt} className="aspect-[4/3] max-h-[68svh] w-full object-cover" />
    </div>
  )
}
