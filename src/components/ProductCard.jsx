import { Link } from 'react-router-dom'
import { asset } from '../lib/asset.js'

export default function ProductCard({ product: p }) {
  return (
    <Link to={`/shop/${p.slug}`} className="group block">
      <span className="block overflow-hidden">
        <img src={asset(`img/shop/${p.slug}.webp`)} alt="" width="800" height="800" loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </span>
      <span className="mt-3 block font-display text-lg leading-snug">{p.name}</span>
      <span className="mt-0.5 block text-soft">${p.price}</span>
    </Link>
  )
}
