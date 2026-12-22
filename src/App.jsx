import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Treatments from './pages/Treatments.jsx'
import Treatment from './pages/Treatment.jsx'
import Results from './pages/Results.jsx'
import About from './pages/About.jsx'
import Visit from './pages/Visit.jsx'
import Shop from './pages/Shop.jsx'
import Product from './pages/Product.jsx'
import Bag from './pages/Bag.jsx'
import Events from './pages/Events.jsx'
import Specials from './pages/Specials.jsx'
import Blog from './pages/Blog.jsx'
import Post from './pages/Post.jsx'
import Faqs from './pages/Faqs.jsx'
import NotFound from './pages/NotFound.jsx'
import { ROUTES } from './content/routes.js'

export default function App() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const first = useRef(true)

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    document.title = ROUTES.find((r) => r.path === path)?.title ?? 'Page not found | Ethereal Rejuvenation Clinic'
    // On the first load the browser restores its own place.
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <Header overlay={pathname === '/'} />
      <main ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/treatments/:slug" element={<Treatment />} />
          <Route path="/results" element={<Results />} />
          <Route path="/about" element={<About />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:slug" element={<Product />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/events" element={<Events />} />
          <Route path="/specials" element={<Specials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
