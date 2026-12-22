import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Chevron from './Chevron.jsx'
import { LINKS } from '../content/clinic.js'

/** "More" in the main header: opens a small panel with the quieter pages. */
export default function MoreMenu({ links }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const button = useRef(null)
  const { pathname } = useLocation()
  const here = links.some(([to]) => pathname.startsWith(to))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const away = (e) => !box.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const item = 'block rounded-lg px-4 py-2 hover:bg-peach/45'
  return (
    <div ref={box} className="relative">
      <button ref={button} type="button" aria-expanded={open} aria-controls="more" onClick={() => setOpen(!open)} className="flex items-center gap-2 py-2 hover:opacity-65">
        <span className={here ? 'link-line' : ''}>More</span>
        <Chevron className={`size-2.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <nav id="more" aria-label="More" className="fade-in absolute top-full right-0 mt-3 w-44 rounded-2xl bg-white p-2 text-ink shadow-[0_18px_50px_-12px_rgba(34,27,24,0.35)]">
          <a href={LINKS.rewards} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className={item}>Rewards</a>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `${item} ${isActive ? 'text-copper-deep' : ''}`}>{label}</NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
