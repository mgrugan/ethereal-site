import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LINKS, LOCATIONS } from '../content/clinic.js'
import { asset } from '../lib/asset.js'

const NAV = [
  ['/treatments', 'Treatments'],
  ['/results', 'Results'],
  ['/about', 'Team'],
  ['/visit', 'Visit'],
]

/** Scrolls away with the page, so it never covers anything. On the home page
    it lies over the film. */
export default function Header({ overlay }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const light = overlay && !open
  return (
    <header className={`z-30 ${overlay ? 'absolute inset-x-0 top-0' : 'relative'} ${light ? 'text-cream' : 'text-espresso'}`}>
      <div className="page relative z-10 flex h-18 items-center justify-between md:h-22">
        <Link to="/" className="flex items-center gap-3">
          <img src={asset('logo.jpg')} alt="" width="44" height="44" className="size-10 rounded-full object-cover md:size-11" />
          <span className="font-display text-[1.05rem] leading-tight">Ethereal Rejuvenation Clinic</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `py-2 ${isActive ? 'link-line' : 'hover:opacity-70'}`}>
              {label}
            </NavLink>
          ))}
          <a href={LINKS.book} target="_blank" rel="noreferrer" className="btn-3d btn-3d-light">Book</a>
        </nav>
        <button type="button" className="-mr-3 min-h-11 px-3 lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <div id="menu" className="fade-in fixed inset-0 flex flex-col justify-between overflow-y-auto bg-cream px-5 pt-26 pb-8 lg:hidden">
          <nav aria-label="Main" className="flex flex-col">
            {NAV.map(([to, label]) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className="py-2.5 font-display text-4xl">{label}</Link>
            ))}
          </nav>
          <div className="mt-10">
            <a href={LINKS.book} target="_blank" rel="noreferrer" className="btn-3d btn-3d-dark w-full">Book an appointment</a>
            <div className="mt-6 grid grid-cols-2 gap-4 text-[0.95rem]">
              {LOCATIONS.map((l) => (
                <a key={l.id} href={`tel:${l.tel}`} className="py-1">
                  {l.name}
                  <br />
                  <span className="text-umber">{l.phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
