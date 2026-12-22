import { Link } from 'react-router-dom'
import { POSTS } from '../content/posts.js'
import { asset } from '../lib/asset.js'

export const postDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function Blog() {
  return (
    <div className="page pt-8 pb-20 lg:pt-12 lg:pb-28">
      <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] leading-none">Blog</h1>
      <ul className="mt-9 grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-y-16">
        {POSTS.map((p) => (
          <li key={p.slug}>
            <Link to={`/blog/${p.slug}`} className="group block">
              <img src={asset(`img/blog/${p.slug}.webp`)} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover object-[50%_25%]" />
              <span className="mt-4 block font-display text-[1.35rem] leading-snug transition-colors group-hover:text-copper-deep">{p.title}</span>
              <span className="mt-1.5 block text-[0.95rem] text-soft">{postDate(p.date)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
