import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Chevron from '../components/Chevron.jsx'
import WhatsApp from '../components/WhatsApp.jsx'
import NotFound from './NotFound.jsx'
import { productBySlug } from '../content/products.js'
import { asset } from '../lib/asset.js'
import { addToBag } from '../lib/bag.js'
import Mark from '../components/Mark.jsx'

function More({ name, children }) {
  return (
    <details className="group border-t border-ink/15">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-3.5 font-display text-lg [&::-webkit-details-marker]:hidden">
        {name}
        <Chevron className="mr-1 text-copper-deep transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="pb-5 leading-relaxed text-soft">{children}</div>
    </details>
  )
}

function Buy({ product: p }) {
  const [added, setAdded] = useState(false)
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
      <button type="button" className="btn" onClick={() => { addToBag(p.slug); setAdded(true) }}><Mark name="bag" />Add to bag</button>
      <span role="status" className={added ? '' : 'contents'}>
        {added && <Link to="/bag" className="link-line">Added. See your bag</Link>}
      </span>
      {!added && <WhatsApp text={`Hi, I have a question about ${p.name}.`}>Ask about this</WhatsApp>}
    </div>
  )
}

export default function Product() {
  const { slug } = useParams()
  const p = productBySlug(slug)
  if (!p) return <NotFound />

  return (
    <div className="page grid gap-8 pt-6 pb-20 md:grid-cols-2 md:gap-12 lg:gap-20 lg:pt-10 lg:pb-28">
      <img key={slug} src={asset(`img/shop/${p.slug}.webp`)} alt={`Epionce ${p.name}`} width="800" height="800" className="aspect-square w-full object-cover md:max-h-[calc(100svh-12rem)]" />
      <div className="max-w-[34rem] md:self-center">
        <h1 className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.08]">{p.name}</h1>
        <p className="mt-3 text-lg">${p.price}{p.size && <span className="ml-4 text-base text-soft">{p.size}</span>}</p>
        <ul className="mt-6 space-y-1.5 leading-relaxed">
          {p.benefits.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <Buy key={slug} product={p} />
        <div className="mt-9 border-b border-ink/15">
          <More name="About this product">{p.text.map((t) => <p key={t} className="not-first:mt-3">{t}</p>)}</More>
          <More name="How to use it"><p>{p.use}</p></More>
          {p.note && <More name="Directions and warnings"><p>{p.note}</p></More>}
        </div>
        <Link to="/shop" className="link-line mt-7 inline-block">Back to the shop</Link>
      </div>
    </div>
  )
}
