import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page flex min-h-[60svh] flex-col items-start justify-center py-16">
      <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] leading-tight">We can’t find that page</h1>
      <p className="mt-4 text-lg">It may have moved when we updated the site.</p>
      <p className="mt-8 flex gap-8">
        <Link to="/treatments" className="link-line">Treatments</Link>
        <Link to="/visit" className="link-line">Contact us</Link>
      </p>
    </div>
  )
}
