import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import MoreMenu from './MoreMenu.jsx'
import WhatsApp from './WhatsApp.jsx'
import { LINKS, LOCATIONS } from '../content/clinic.js'
import { asset } from '../lib/asset.js'
import { useBag } from '../lib/bag.js'
import Mark from './Mark.jsx'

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

/** Stays at the top of the screen. On the home page it starts clear, over the film, and turns
    to frosted glass once the page moves. */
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
    const wide = window.matchMedia('(min-width: 80rem)')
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
    <header className={`sticky top-0 z-30 transition-colors duration-300 ${overlay ? '-mb-16 md:-mb-18' : ''} ${light ? 'text-white' : 'text-ink'}`}>
      <div className={`relative z-10 ${light || open ? '' : 'glass'}`}>
        <div className="page flex h-16 items-center justify-between gap-3 md:h-18 md:gap-6">
          <Link to="/" className="mr-auto flex shrink-0 items-center gap-3">
            {light ? (
              <>
                <img src={asset('mark.png')} alt="" width="124" height="124" className="size-10 md:size-11" />
                <span className="font-display text-[1.05rem] leading-tight whitespace-nowrap">Ethereal Rejuvenation Clinic</span>
              </>
            ) : (
              <img src={asset('logo.webp')} alt="Ethereal Rejuvenation Clinic, Kirkland and Mercer Island" width="727" height="123" className="h-8 w-auto min-[22rem]:h-9 md:h-10.5" />
            )}
          </Link>
          <p className="hidden text-[0.8rem] leading-[1.55] whitespace-nowrap md:block">
            {LOCATIONS.map((l) => <a key={l.id} href={`tel:${l.tel}`} className="flex justify-between gap-3 hover:opacity-65"><span>{l.name}</span><span>{l.phone}</span></a>)}
          </p>
          <span aria-hidden="true" className="hidden h-8 w-px bg-current opacity-25 md:block" />
          <nav aria-label="Main" className="hidden items-center gap-5 text-[0.95rem] whitespace-nowrap xl:flex">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} className={nav}>{label}</NavLink>)}
            <MoreMenu links={EXTRA} />
            {count > 0 && <NavLink to="/bag" className={nav}>Bag ({count})</NavLink>}
            <a href={LINKS.book} {...ext} className="btn btn-small">Book now</a>
          </nav>
          <button type="button" className="-mr-3 min-h-11 px-3 font-display text-[1.0625rem] xl:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu" className="fade-in fixed inset-0 flex flex-col justify-between gap-4 overflow-y-auto bg-white px-5 pt-20 pb-5 font-display text-[1.0625rem] leading-snug xl:hidden">
          <div>
            <nav aria-label="Main" className="flex flex-col">
              {NAV.map(([to, label]) => (
                <Link key={to} to={to} onClick={() => setOpen(false)} className="py-1.5 text-2xl leading-tight">{label}</Link>
              ))}
            </nav>
            <nav aria-label="More" className="mt-3 grid grid-cols-2 gap-x-4 border-t border-ink/15 pt-3 [&>*]:py-2">
              <a href={LINKS.rewards} {...ext}>Rewards</a>
              {EXTRA.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
              {count > 0 && <Link to="/bag" onClick={() => setOpen(false)}>Bag ({count})</Link>}
            </nav>
          </div>
          <div className="border-t border-ink/15 pt-5">
            <a href={LINKS.book} {...ext} className="btn w-full"><Mark name="book" />Book an appointment</a>
            <div className="mt-3 grid grid-cols-2 gap-x-4">
              {LOCATIONS.map((l) => (
                <a key={l.id} href={`tel:${l.tel}`} className="py-2">
                  {l.name}
                  <br />
                  <span className="text-soft">{l.phone}</span>
                </a>
              ))}
            </div>
            <WhatsApp className="py-2">Message us on WhatsApp</WhatsApp>
          </div>
        </div>
      )}
    </header>
  )
}
