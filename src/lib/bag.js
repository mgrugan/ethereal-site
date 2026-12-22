import { useSyncExternalStore } from 'react'
import { PRODUCTS } from '../content/products.js'

// The shopping bag, kept in this browser: { slug: quantity }.
const KEY = 'erj-bag'
const known = new Set(PRODUCTS.map((p) => p.slug))
const listeners = new Set()

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return Object.fromEntries(Object.entries(saved).filter(([s, n]) => known.has(s) && Number.isInteger(n) && n > 0 && n < 100))
  } catch {
    return {}
  }
}
let bag = read()

export function setQuantity(slug, n) {
  bag = { ...bag, [slug]: Math.min(99, n) }
  if (n < 1) delete bag[slug]
  try { localStorage.setItem(KEY, JSON.stringify(bag)) } catch { /* private window: the bag lasts until the tab closes */ }
  listeners.forEach((l) => l())
}
export const addToBag = (slug) => setQuantity(slug, (bag[slug] ?? 0) + 1)

const subscribe = (l) => {
  const other = (e) => { if (e.key === KEY) { bag = read(); l() } }
  listeners.add(l)
  window.addEventListener('storage', other)
  return () => { listeners.delete(l); window.removeEventListener('storage', other) }
}

export function useBag() {
  const now = useSyncExternalStore(subscribe, () => bag)
  const lines = PRODUCTS.filter((p) => now[p.slug]).map((p) => ({ ...p, quantity: now[p.slug] }))
  return {
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    total: lines.reduce((n, l) => n + l.quantity * l.price, 0),
  }
}
