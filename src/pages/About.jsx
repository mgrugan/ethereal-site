import { useState } from 'react'
import { TEAM } from '../content/team.js'
import { asset } from '../lib/asset.js'

export default function About() {
  const [id, setId] = useState(TEAM[0].id)
  const p = TEAM.find((x) => x.id === id)
  const photo = (x) => asset(`img/team/${x.id}.webp`)

  return (
    <div className="page pt-6 pb-20 lg:pt-6 lg:pb-24">
      <h1 className="sr-only">Our team</h1>
      <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-16 lg:gap-24">
        <img key={p.id} src={photo(p)} alt={p.name} width="556" height="610" className="fade-in aspect-[10/11] max-h-[58svh] w-full object-cover object-top md:max-w-[34rem]" />
        <div aria-live="polite" className="max-w-[34rem] md:min-h-[22rem] md:content-center">
          <h2 className="text-[clamp(2.1rem,3.6vw,3.4rem)] leading-[1.06]">{p.name}</h2>
          <p className="mt-2 text-umber">{p.role}</p>
          {p.bio.map((t) => <p key={t} className="mt-5 text-lg leading-relaxed">{t}</p>)}
        </div>
      </div>
      <ul className="mt-10 grid grid-cols-3 gap-x-4 gap-y-6 md:grid-cols-6 lg:mt-12 lg:gap-x-6">
        {TEAM.map((x) => (
          <li key={x.id}>
            <button type="button" aria-pressed={x.id === id} onClick={() => { setId(x.id); if (window.innerWidth < 768) window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="group w-full text-left">
              <img src={photo(x)} alt="" className={`aspect-square w-full object-cover object-top transition-opacity duration-300 md:aspect-[5/4] ${x.id === id ? '' : 'opacity-60 group-hover:opacity-100'}`} />
              <span className={`mt-2 block text-[0.95rem] leading-snug ${x.id === id ? '' : 'text-umber'}`}>{x.name.split(/[ ,]/)[0] === 'Neeta' ? 'Dr. Bhogal' : x.name.split(' ')[0]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
