import { useEffect, useRef, useState } from 'react'
import { asset } from '../lib/asset.js'
import { makeScreen } from '../lib/filmScreen.js'

/**
 * A film the visitor plays by scrolling.
 *
 * It is a set of still frames drawn on a canvas, not a <video>. Phones stall
 * when a video is asked to jump around, and iPhones won't load one until it is
 * played. Here every picture is an ordinary image, so there is nothing to
 * buffer:
 *   1. the first frame is a normal <img>, on screen right away
 *   2. a rough pass of every 8th frame loads next, so the whole walk already
 *      works, then the gaps fill in
 *   3. whatever the scroll asks for, the nearest frame that has loaded is
 *      drawn. It never waits.
 *   4. between two frames, the graphics chip slides each part of the picture
 *      along the way it is really moving (motion.webp), so the film is smooth
 *      at any scroll speed and any screen refresh rate
 * Only a few frames around the current one are kept decoded, so memory stays
 * low on phones.
 *
 * film    { dir, version, wide, tall }. Change version with the pictures, or
 *         returning visitors see the saved old ones. Each of the two has { count, pace, motion } and
 *         its pictures in public/<dir>/{wide,tall}: 000.webp and up, plus
 *         motion.webp. Tall is used when the window is taller than it is wide.
 *         pace is [scroll, film] pairs from 0 to 1; flat stretches are where
 *         text is read.
 * screens how many windows of scrolling the whole film takes.
 * beats   [{ from, to, className, content }] text, by scroll position. Leave
 *         out `to` for text that stays until the film scrolls away. `clear`
 *         skips the usual darkening, for a beat that brings its own in
 *         `shade`, a class. It covers the whole window, also the strip that
 *         appears when a phone hides its bars.
 */
const AHEAD = 8
const KEEP = AHEAD + 4

const clamp = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => t * t * (3 - 2 * t)

/** Follow the pace points with no jolt where two stretches meet. */
function makePace(points) {
  const n = points.length
  const slope = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]))
  const m = points.map((_, i) => {
    if (i === 0) return slope[0]
    if (i === n - 1) return slope[n - 2]
    const [a, b] = [slope[i - 1], slope[i]]
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  })
  return (p) => {
    let i = 0
    while (i < n - 2 && p > points[i + 1][0]) i++
    const h = points[i + 1][0] - points[i][0]
    const t = clamp((p - points[i][0]) / h)
    const t2 = t * t
    const t3 = t2 * t
    return clamp(
      (2 * t3 - 3 * t2 + 1) * points[i][1] + (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * points[i + 1][1] + (t3 - t2) * h * m[i + 1],
    )
  }
}

/** 0, then every 8th, 4th, 2nd, then the rest. */
function loadOrder(count) {
  const seen = new Set([0, count - 1])
  for (const step of [8, 4, 2, 1]) for (let i = 0; i < count; i += step) seen.add(i)
  return [...seen]
}

const isTall = () => window.innerHeight > window.innerWidth

export default function ScrollFilm({ film, screens = 5, beats, label }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const shade = useRef(null)
  const texts = useRef([])
  const [tall, setTall] = useState(isTall)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const onResize = () => setTall(isTall())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const src = (i) => asset(`${film.dir}/${tall ? 'tall' : 'wide'}/${String(i).padStart(3, '0')}.webp?v=${film.version}`)

  useEffect(() => {
    if (still) return
    const box = wrap.current
    const view = canvas.current
    const shape = tall ? 'tall' : 'wide'
    const cut = film[shape]
    const screen = makeScreen(view, cut.motion)
    const follow = makePace(cut.pace)
    const { count } = cut

    const blobs = new Array(count)
    const bitmaps = new Map()
    const decoding = new Set()
    const stop = new AbortController()
    let raf = 0
    let running = false
    let now = null
    let drawn = ''
    let filmAt = 0
    let last = 0

    // Fetch six at a time: a rough pass over the whole film, then whatever is
    // closest to where the visitor is.
    const queue = loadOrder(count)
    const rough = Math.ceil(count / 8) + 1
    let sent = 0
    const next = () => {
      if (sent++ < rough) return queue.shift()
      let best = 0
      queue.forEach((i, k) => {
        if (Math.abs(i - filmAt - 4) < Math.abs(queue[best] - filmAt - 4)) best = k
      })
      return queue.splice(best, 1)[0]
    }
    const tries = new Map()
    const worker = async () => {
      while (queue.length && !stop.signal.aborted) {
        const i = next()
        try {
          const res = await fetch(src(i), { signal: stop.signal })
          if (!res.ok) throw new Error(String(res.status))
          blobs[i] = await res.blob()
        } catch {
          if (stop.signal.aborted) return
          const n = (tries.get(i) ?? 0) + 1
          tries.set(i, n)
          if (n < 3) queue.push(i)
        }
      }
    }
    for (let k = 0; k < 6; k++) worker()

    fetch(asset(`${film.dir}/${shape}/motion.webp?v=${film.version}`), { signal: stop.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((b) => createImageBitmap(b, { colorSpaceConversion: 'none' }))
      .then((b) => { if (!stop.signal.aborted) screen.setMotion(b); b.close() })
      .catch(() => {}) // the film still plays, frame by frame

    const decode = (i) => {
      if (!blobs[i] || bitmaps.has(i) || decoding.has(i)) return
      decoding.add(i)
      createImageBitmap(blobs[i])
        .then((b) => {
          if (stop.signal.aborted || Math.abs(i - filmAt) > KEEP) b.close()
          else bitmaps.set(i, b)
        })
        .catch(() => {})
        .finally(() => decoding.delete(i))
    }

    /** Closest loaded frame to `at`, out of a lookup. */
    const nearest = (at, has) => {
      for (let d = 0; d < count; d++) {
        if (has(at - d)) return at - d
        if (has(at + d)) return at + d
      }
      return -1
    }

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.round(view.clientWidth * dpr)
      const h = Math.round(view.clientHeight * dpr)
      if (view.width !== w || view.height !== h) {
        view.width = w
        view.height = h
        drawn = ''
      }
    }

    const tick = (time) => {
      if (!running || !shade.current) return
      const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016)
      last = time
      raf = requestAnimationFrame(tick)
      const r = box.getBoundingClientRect()
      const goal = clamp(-r.top / Math.max(1, r.height - view.clientHeight))
      // A short glide takes the steps out of a mouse wheel.
      now = now === null ? goal : now + (goal - now) * (1 - Math.exp(-dt * 11))
      if (Math.abs(goal - now) < 0.00002) now = goal

      const exact = follow(now) * (count - 1)
      const at = Math.round(exact)
      filmAt = at
      decode(nearest(at, (i) => blobs[i]))
      for (let d = 1; d <= AHEAD; d++) {
        decode(at + d)
        decode(at - d)
      }
      for (const [i, b] of bitmaps) {
        if (Math.abs(i - at) > KEEP) {
          b.close()
          bitmaps.delete(i)
          screen.forget(i)
        }
      }

      size()
      const lo = Math.min(count - 2, Math.floor(exact))
      const between = exact - lo
      let done = ''
      if (screen.smooth && bitmaps.has(lo) && bitmaps.has(lo + 1)) {
        done = `${lo}+${between.toFixed(3)}`
        if (done !== drawn) screen.draw(lo, bitmaps.get(lo), bitmaps.get(lo + 1), between)
      } else {
        const i = nearest(at, (n) => bitmaps.has(n))
        done = i < 0 ? drawn : `${i}`
        if (done !== drawn) screen.draw(i, bitmaps.get(i))
      }
      if (done && drawn !== done) {
        drawn = done
        view.style.opacity = 1
      }

      let words = 0
      beats.forEach(({ from, to, clear }, i) => {
        const el = texts.current[i]
        if (!el) return
        const enter = from <= 0 ? 1 : ease(clamp((now - from) / 0.05))
        const leave = to ? ease(clamp((now - to) / 0.06)) : 0
        const shown = enter * (1 - leave)
        if (!clear) words = Math.max(words, shown)
        el.style.opacity = shown.toFixed(3)
        el.style.transform = `translate3d(0, ${((1 - enter) * 18 - leave * 14).toFixed(1)}px, 0)`
        el.style.visibility = shown < 0.02 ? 'hidden' : 'visible'
      })
      // The picture is only darkened while there are words on it.
      shade.current.style.opacity = words.toFixed(3)
    }

    // Only runs while the film is on screen.
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting
      last = 0
      cancelAnimationFrame(raf)
      if (running) raf = requestAnimationFrame(tick)
    }, { rootMargin: '20% 0px' })
    io.observe(box)

    return () => {
      stop.abort()
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      screen.close()
      bitmaps.forEach((b) => b.close())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tall, still])

  const shown = still ? beats.slice(0, 1) : beats
  return (
    <section
      ref={wrap}
      aria-label={label}
      className="relative bg-ink text-white"
      style={{ height: still ? '100svh' : `${screens * 100}svh` }}
    >
      {/* lvh, so no gap opens when a phone hides its address bar */}
      <div className={`${still ? 'h-full' : 'sticky top-0 h-lvh'} overflow-hidden`}>
        <img src={src(0)} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        {/* a fresh canvas for each shape, as one can't change graphics context */}
        <canvas key={tall ? 'tall' : 'wide'} ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />
        <div aria-hidden="true" className="film-vignette absolute inset-0" />
        <div ref={shade} aria-hidden="true" className="film-shade absolute inset-0 opacity-0" />
        <div className="absolute inset-x-0 top-0 h-svh">
          {shown.map((b, i) => (
            <div
              key={i}
              ref={(el) => { texts.current[i] = el }}
              className={`absolute inset-0 isolate ${b.className ?? ''}`}
              style={!still && b.from > 0 ? { opacity: 0, visibility: 'hidden' } : undefined}
            >
              {b.shade && <div aria-hidden="true" className={`absolute inset-x-0 top-0 -z-10 h-lvh ${b.shade}`} />}
              {b.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
