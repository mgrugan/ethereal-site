import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import WhatsApp from './WhatsApp.jsx'
import { LINKS, LOCATIONS } from '../content/clinic.js'
import { asset } from '../lib/asset.js'
import { useBag } from '../lib/bag.js'

const NAV = [
  ['/treatments', 'Treatments'],
  ['/results', 'Results'],
  ['/about', 'Team'],
  ['/shop', 'Shop'],
  ['/visit', 'Visit'],
]
export const EXTRA = [
  ['/events', 'Events'],
  ['/specials', 'Specials'],
  ['/blog', 'Blog'],
  ['/faqs', 'FAQs'],
]
const ext = { target: '_blank', rel: 'noreferrer' }

/** The main bar stays at the top of the screen; the small row of links above it
    scrolls away. On the home page it starts clear, over the film, and turns
    peach once the page moves. */
export default function Header({ overlay }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { count } = useBag()
  const [moved, setMoved] = useState(false)

  useEffect(() => {
    const onScroll = () => setMoved(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    // Turning a tablet sideways shows the full menu, so let go of the page.
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      document.body.style.overflow = ''
    }
  }, [open])

  const light = overlay && !open && !moved
  const nav = ({ isActive }) => `py-2 ${isActive ? 'link-line' : 'hover:opacity-65'}`
  return (
    <header className={`sticky top-0 z-30 transition-colors duration-300 lg:-top-10 ${overlay ? '-mb-16 md:-mb-18 lg:-mb-28' : ''} ${light ? 'text-white' : 'text-ink'}`}>
      <div className="page hidden h-10 items-center justify-between text-[0.85rem] lg:flex">
        <p className="flex gap-7">
          {LOCATIONS.map((l) => <a key={l.id} href={`tel:${l.tel}`} className="hover:opacity-65">{l.name} {l.phone}</a>)}
        </p>
        <nav aria-label="More" className="flex gap-7">
          <a href={LINKS.rewards} {...ext} className="hover:opacity-65">Rewards</a>
          {EXTRA.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'link-line' : 'hover:opacity-65')}>{label}</NavLink>)}
        </nav>
      </div>
      <div className={`relative z-10 transition-colors duration-300 ${light || (overlay && open) ? '' : 'bg-peach'}`}>
        <div className="page flex h-16 items-center justify-between md:h-18">
          <Link to="/" className="flex items-center gap-3">
            {light ? (
              <>
                <img src={asset('mark.png')} alt="" width="124" height="124" className="size-10 md:size-11" />
                <span className="font-display text-[1.05rem] leading-tight">Ethereal Rejuvenation Clinic</span>
              </>
            ) : (
              <img src={asset('logo.webp')} alt="Ethereal Rejuvenation Clinic, Kirkland and Mercer Island" width="727" height="123" className="h-9 w-auto md:h-10.5" />
            )}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} className={nav}>{label}</NavLink>)}
            {count > 0 && <NavLink to="/bag" className={nav}>Bag ({count})</NavLink>}
            <a href={LINKS.book} {...ext} className="btn">Book now</a>
          </nav>
          <button type="button" className="-mr-3 min-h-11 px-3 lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu" className="fade-in fixed inset-0 flex flex-col justify-between overflow-y-auto bg-white px-5 pt-22 pb-7 lg:hidden">
          <div>
            <nav aria-label="Main" className="flex flex-col">
              {NAV.map(([to, label]) => (
                <Link key={to} to={to} onClick={() => setOpen(false)} className="py-1.5 font-display text-[2rem] leading-tight">{label}</Link>
              ))}
            </nav>
            <nav aria-label="More" className="mt-5 grid grid-cols-2 gap-x-4 border-t border-copper pt-4 text-lg [&>*]:py-1.5">
              <a href={LINKS.rewards} {...ext}>Rewards</a>
              {EXTRA.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
              {count > 0 && <Link to="/bag" onClick={() => setOpen(false)}>Bag ({count})</Link>}
            </nav>
          </div>
          <div className="mt-8">
            <a href={LINKS.book} {...ext} className="btn w-full">Book an appointment</a>
            <div className="mt-5 grid grid-cols-2 gap-x-4 text-[0.95rem]">
              {LOCATIONS.map((l) => (
                <a key={l.id} href={`tel:${l.tel}`} className="py-1">
                  {l.name}
                  <br />
                  <span className="text-soft">{l.phone}</span>
                </a>
              ))}
            </div>
            <WhatsApp className="mt-3 py-1">Message us on WhatsApp</WhatsApp>
          </div>
        </div>
      )}
    </header>
  )
}
