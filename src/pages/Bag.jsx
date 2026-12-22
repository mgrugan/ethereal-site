import { Link } from 'react-router-dom'
import WhatsApp from '../components/WhatsApp.jsx'
import { LOCATIONS } from '../content/clinic.js'
import { asset } from '../lib/asset.js'
import { setQuantity, useBag } from '../lib/bag.js'
import Mark from '../components/Mark.jsx'

const step = 'grid size-10 place-items-center text-lg hover:text-copper-deep'

export default function Bag() {
  const { lines, total } = useBag()

  if (!lines.length) {
    return (
      <div className="page flex min-h-[55svh] flex-col items-start justify-center py-16">
        <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] leading-tight">Your bag is empty</h1>
        <Link to="/shop" className="btn mt-7"><Mark name="bag" />Go to the shop</Link>
      </div>
    )
  }

  const order = [
    'Hi, I’d like to order:',
    '',
    ...lines.map((l) => `${l.quantity} x ${l.name}, $${l.price * l.quantity}`),
    '',
    `Total before tax: $${total}`,
  ].join('\n')

  return (
    <div className="page grid gap-10 pt-8 pb-20 lg:grid-cols-[1.7fr_1fr] lg:gap-20 lg:pt-12 lg:pb-28">
      <div>
        <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Your bag</h1>
        <ul className="mt-8 border-b border-ink/15">
          {lines.map((l) => (
            <li key={l.slug} className="flex items-center gap-4 border-t border-ink/15 py-4 md:gap-6">
              <img src={asset(`img/shop/${l.slug}.webp`)} alt="" className="size-18 shrink-0 object-cover md:size-22" />
              <div className="min-w-0 flex-1 md:flex md:items-center md:justify-between md:gap-6">
                <Link to={`/shop/${l.slug}`} className="block font-display text-lg leading-snug hover:text-copper-deep">{l.name}</Link>
                <span className="-ml-3 flex items-center md:ml-0">
                  <button type="button" className={step} aria-label={`One less ${l.name}`} onClick={() => setQuantity(l.slug, l.quantity - 1)}>−</button>
                  <span className="min-w-6 text-center" aria-live="polite">{l.quantity}</span>
                  <button type="button" className={step} aria-label={`One more ${l.name}`} onClick={() => setQuantity(l.slug, l.quantity + 1)}>+</button>
                </span>
              </div>
              <span className="w-14 text-right">${l.price * l.quantity}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="self-start bg-peach/60 p-7 lg:mt-24 lg:p-9">
        <p className="flex items-baseline justify-between text-xl"><span>Total</span><span>${total}</span></p>
        <p className="mt-1 text-soft">Before tax</p>
        <WhatsApp text={order} className="btn mt-6 w-full">Send order on WhatsApp</WhatsApp>
        <p className="mt-5 leading-relaxed">
          This opens a chat with your order typed in. We’ll confirm stock and payment with you there.
        </p>
        <p className="mt-3 leading-relaxed">Rather talk? Call <a href={`tel:${LOCATIONS[0].tel}`} className="link-line whitespace-nowrap">{LOCATIONS[0].phone}</a>.</p>
      </div>
    </div>
  )
}
