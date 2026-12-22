import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Select from '../components/Select.jsx'
import { CONCERNS, GROUPS, TREATMENTS } from '../content/treatments.js'

export default function Treatments() {
  const { hash } = useLocation()
  const [concern, setConcern] = useState('')

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  const fits = (t) => !concern || t.concerns.includes(concern)

  return (
    <div className="page pt-8 pb-20 lg:pt-12 lg:pb-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Treatments</h1>
        <label className="flex flex-col gap-2 text-soft sm:flex-row sm:items-center sm:gap-4">
          What would you like help with?
          <Select
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            className="w-full sm:w-auto"
          >
            <option value="">Show everything</option>
            {CONCERNS.map((c) => <option key={c}>{c}</option>)}
          </Select>
        </label>
      </div>

      <div className="mt-10 grid gap-x-14 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-14">
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} className={`scroll-mt-6 border-t border-ink/25 pt-4 transition-opacity duration-300 ${TREATMENTS.some((t) => t.group === g.id && fits(t)) ? '' : 'opacity-35'}`}>
            <h2 className="text-2xl">{g.name}</h2>
            <ul className="mt-3">
              {TREATMENTS.filter((t) => t.group === g.id).map((t) => (
                <li key={t.slug}>
                  <Link
                    to={`/treatments/${t.slug}`}
                    className={`inline-block py-1.5 text-[1.05rem] underline-offset-4 transition-opacity duration-300 hover:underline ${fits(t) ? '' : 'opacity-35'} ${concern && fits(t) ? 'underline decoration-copper decoration-2' : ''}`}
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
