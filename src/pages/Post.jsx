import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import { postDate } from './Blog.jsx'
import { LINKS } from '../content/clinic.js'
import { POSTS } from '../content/posts.js'
import { asset } from '../lib/asset.js'
import Mark from '../components/Mark.jsx'

// Each article is fetched when it is opened.
const FILES = import.meta.glob('../content/posts/*.html', { query: '?raw', import: 'default' })

export default function Post() {
  const { slug } = useParams()
  const go = useNavigate()
  const post = POSTS.find((p) => p.slug === slug)
  const [html, setHtml] = useState('')

  useEffect(() => {
    let here = true
    setHtml('')
    FILES[`../content/posts/${slug}.html`]?.().then((t) => {
      // Links inside the site need the site's own folder in front on GitHub Pages.
      if (here) setHtml(t.replaceAll('href="/', `href="${import.meta.env.BASE_URL}`))
    })
    return () => { here = false }
  }, [slug])

  if (!post) return <NotFound />

  // Open links to our own pages without reloading the site.
  const onClick = (e) => {
    const a = e.target.closest('a')
    const base = import.meta.env.BASE_URL
    if (!a || a.origin !== window.location.origin || !a.pathname.startsWith(base) || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    go(`/${a.pathname.slice(base.length)}`)
  }

  return (
    <article className="mx-auto max-w-[44rem] px-5 pt-8 pb-20 lg:pt-14 lg:pb-28">
      <h1 className="text-[clamp(2rem,4vw,3.1rem)] leading-[1.1]">{post.title}</h1>
      <p className="mt-4 text-soft">{postDate(post.date)}</p>
      <img src={asset(`img/blog/${slug}.webp`)} alt="" className="mt-8 max-h-[26rem] w-full object-cover object-[50%_25%]" />
      <div className="article mt-9 min-h-[40svh]" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-8">
        <a href={LINKS.book} target="_blank" rel="noreferrer" className="btn"><Mark name="book" />Book an appointment</a>
        <Link to="/blog" className="link-line">All articles</Link>
      </div>
    </article>
  )
}
