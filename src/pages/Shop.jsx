import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../content/products.js'
import { useBag } from '../lib/bag.js'

export default function Shop() {
  const { count } = useBag()
  return (
    <div className="page pt-8 pb-20 lg:pt-12 lg:pb-28">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Shop</h1>
        <p className="text-soft">
          Epionce skin care from our clinics.
          {count > 0 && <Link to="/bag" className="link-line ml-6 text-ink">Your bag ({count})</Link>}
        </p>
      </div>
      <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:mt-12 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
        {PRODUCTS.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
      </ul>
    </div>
  )
}
