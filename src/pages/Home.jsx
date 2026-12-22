import { useState } from 'react'
import { Link } from 'react-router-dom'
import BeforeAfter from '../components/BeforeAfter.jsx'
import ScrollFilm from '../components/ScrollFilm.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { LINKS, LOCATIONS, REVIEWS } from '../content/clinic.js'
import { FILM } from '../content/film.js'
import { PRODUCTS } from '../content/products.js'
import { resultById } from '../content/results.js'
import { GROUPS } from '../content/treatments.js'
import { asset } from '../lib/asset.js'
import Mark from '../components/Mark.jsx'

const FEATURED = [
  ['Lip filler', 'lips-5'],
  ['Dark spots', 'ipl-2'],
  ['Acne scars', 'needling-1'],
  ['Jawline', 'jaw-1'],
  ['Hair', 'hair-1'],
]

const beatBase = 'flex items-end pb-[max(2.5rem,7svh)]'

const BEATS = [
  {
    from: 0,
    to: 0.13,
    clear: true,
    className: beatBase,
    shade: 'dusk-shade',
    content: (
      <div className="page flex flex-col items-center gap-7 text-center md:flex-row-reverse md:text-right md:items-end md:justify-between">
        <h1 className="text-[clamp(1.5rem,7.9vw,2.6rem)] whitespace-nowrap leading-[1.08] tracking-[-0.015em] md:text-[clamp(2.25rem,4.4vw,4.5rem)]">
          Skin, face and body care <br />led by a physician
        </h1>
        <a href={LINKS.book} target="_blank" rel="noreferrer" className="btn md:mb-3"><Mark name="book" />Book an appointment</a>
      </div>
    ),
  },
  {
    from: 0.28,
    to: 0.42,
    className: beatBase,
    content: (
      <div className="page text-center md:text-left">
        <p className="mx-auto max-w-[24ch] md:mx-0 font-display text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.14]">
          Come in and tell us what’s on your mind. We’ll look at your skin and talk through what could help.
        </p>
      </div>
    ),
  },
  {
    from: 0.67,
    to: 0.8,
    className: beatBase,
    content: (
      <div className="page text-center md:text-right">
        <p className="font-display text-[clamp(1.75rem,3vw,2.9rem)] leading-[1.14]">
          Laser hair removal <br />for all skin types <br />and most hair colors
        </p>
      </div>
    ),
  },
  {
    from: 0.89,
    className: beatBase,
    content: (
      <div className="page text-center md:text-left">
        <p className="mx-auto max-w-[17ch] md:mx-0 font-display text-[clamp(1.9rem,3vw,2.9rem)] leading-[1.1]">
          Lasers, injectables, facials and body treatments, all in one place
        </p>
        <Link to="/treatments" className="btn btn-clear mt-7">See treatments</Link>
      </div>
    ),
  },
]

function TreatmentList() {
  const [on, setOn] = useState(0)
  return (
    <section className="page grid items-center gap-10 py-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-10">
      <div>
        <h2 className="sr-only">Treatments</h2>
        <ul className="border-b border-ink/15">
          {GROUPS.map((g, i) => (
            <li key={g.id} className="border-t border-ink/15">
              <Link
                to={`/treatments#${g.id}`}
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                className="group flex items-center gap-4 py-3.5 lg:py-[min(1.05rem,2svh)]"
              >
                <img src={asset(g.image)} alt="" loading="lazy" className="size-16 shrink-0 object-cover lg:hidden" />
                <span>
                  <span className={`block font-display text-2xl leading-tight transition-transform duration-300 lg:text-[clamp(1.75rem,2.6vw,2.4rem)] ${on === i ? 'lg:translate-x-3' : ''}`}>
                    {g.name}
                  </span>
                  <span className={`mt-1 block text-[0.95rem] text-soft transition-transform duration-300 ${on === i ? 'lg:translate-x-3' : ''}`}>{g.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative hidden aspect-[4/5] max-h-[76svh] w-full overflow-hidden lg:block">
        {GROUPS.map((g, i) => (
          <img
            key={g.id}
            src={asset(g.image)}
            alt={on === i ? g.alt : ''}
            loading="lazy"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${on === i ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
    </section>
  )
}

function FeaturedResults() {
  const [on, setOn] = useState(0)
  const result = resultById(FEATURED[on][1])
  // Never taller than about half the window, whatever the photo's shape.
  const width = `min(100%, ${((2 * result.w) / result.h * 56).toFixed(0)}svh)`
  return (
    <section className="bg-peach/60">
      <div className="page flex flex-col justify-center py-14 lg:min-h-[calc(100svh-4.5rem)] lg:py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] leading-tight">Before and after</h2>
          <div className="-mx-5 flex gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none] lg:mx-0 lg:px-0">
            {FEATURED.map(([name], i) => (
              <button key={name} type="button" className="pick" aria-pressed={on === i} onClick={() => setOn(i)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex min-h-[15rem] items-center lg:min-h-[62svh]">
          <BeforeAfter key={result.id} result={result} width={width} />
        </div>
        <p className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-soft">
          Photos of our clients. Results vary from person to person.
          <Link to="/results" className="link-line text-ink">See all results</Link>
        </p>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <ScrollFilm film={FILM} screens={6.5} beats={BEATS} label="A walk through our Kirkland clinic" />

      <TreatmentList />
      <FeaturedResults />

      <section className="page grid items-center gap-9 pt-20 pb-14 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-20 lg:pt-32 lg:pb-24">
        <img src={asset('img/team/neeta.webp')} alt="Dr. Neeta Bhogal" loading="lazy" className="max-h-[72svh] w-full object-cover object-top md:max-w-[30rem] md:justify-self-end" />
        <div className="max-w-[34rem]">
          <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] leading-tight">Dr. Neeta Bhogal</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Dr. Bhogal founded the clinic and does the filler and Botox injections herself. She is double board certified in Family Medicine and Geriatrics, with over 15 years in medicine.
          </p>
          <p className="mt-4 text-lg leading-relaxed">She wants you to age well and still look like yourself.</p>
          <Link to="/about" className="link-line mt-8 inline-block">Meet the whole team</Link>
        </div>
      </section>

      <section className="page pt-8 pb-20 lg:pb-32">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] leading-tight">What clients say</h2>
          <a href={LINKS.reviews} target="_blank" rel="noreferrer" className="link-line">Read our Google reviews</a>
        </div>
        {/* phones swipe sideways, wider screens show them all */}
        <ul tabIndex={0} aria-label="Client reviews" className="no-bar -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-8 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-12 md:overflow-visible md:px-0 lg:mt-12 lg:grid-cols-3 lg:gap-x-16">
          {REVIEWS.map((r) => (
            <li key={r.name} className="w-[78vw] max-w-[22rem] shrink-0 snap-start md:w-auto md:max-w-none">
              <figure className="flex h-full flex-col">
                <blockquote className="text-lg leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 text-soft">
                  {r.name}
                  {r.google && <span className="text-sm"><span role="img" aria-label="Five stars" className="mr-2 tracking-[0.1em] text-copper">★★★★★</span>on Google</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="page border-t border-copper pt-9 pb-20 lg:pb-28">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] leading-tight">From the shop</h2>
          <Link to="/shop" className="link-line">See all</Link>
        </div>
        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:gap-x-7">
          {PRODUCTS.slice(0, 4).map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      </section>

      <section className="border-t border-ink/15">
        <h2 className="sr-only">Our clinics</h2>
        <div className="page grid md:grid-cols-2">
          {LOCATIONS.map((l, i) => (
            <div key={l.id} className={`py-12 lg:py-16 ${i ? 'border-t border-ink/15 md:border-t-0 md:border-l md:pl-16' : 'md:pr-16'}`}>
              <h3 className="text-3xl">{l.name}</h3>
              <p className="mt-3 leading-relaxed">{l.street}<br />{l.city}</p>
              <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                <a href={`tel:${l.tel}`} className="link-line">{l.phone}</a>
                <a href={l.map} target="_blank" rel="noreferrer" className="link-line">Directions</a>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
