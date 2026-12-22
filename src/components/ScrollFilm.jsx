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
 *   3. the film glides after the scroll with some weight, no faster than its
 *      frames can be made ready, so a hard swipe doesn't skip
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
const AHEAD = 9 // pictures made ready in the direction of travel
const BEHIND = 3
const SPRING = 13 // how closely the film follows the scroll: lower coasts longer
const TOP_SPEED = 90 // pictures a second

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
    let speed = 0
    let way = 1
    let ratio = 1
    let every = 1 // far behind a hard swipe, every 2nd or 3rd picture will do
    const coarse = window.matchMedia('(pointer: coarse)').matches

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

    const near = (i) => {
      const d = (i - filmAt) * way
      return d >= -BEHIND - 2 && d <= AHEAD * every + 2
    }
    const decode = (i) => {
      if (!blobs[i] || bitmaps.has(i) || decoding.has(i) || decoding.size >= 4) return
      decoding.add(i)
      createImageBitmap(blobs[i])
        .then((b) => {
          if (stop.signal.aborted || !near(i)) b.close()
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

    // Phones change the window's height as their bars slide away. Measuring
    // again then would move the film, so only a new width counts.
    let width = 0
    let tallness = 0
    let travel = 1
    const size = () => {
      if (width === window.innerWidth) {
        const room = view.parentElement.clientHeight
        if (coarse ? room <= tallness : room === tallness) return
        if (coarse) {
          // taller than before: cover it, without moving the film
          tallness = room
          view.style.height = `${room}px`
          view.height = Math.round(room * ratio)
          drawn = ''
          return
        }
      }
      width = window.innerWidth
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      box.style.height = `${screens * 100}svh`
      view.style.height = ''
      tallness = view.clientHeight
      if (coarse) {
        box.style.height = `${box.offsetHeight}px`
        view.style.height = `${tallness}px`
      }
      travel = Math.max(1, box.offsetHeight - tallness)
      view.width = Math.round(view.clientWidth * ratio)
      view.height = Math.round(tallness * ratio)
      drawn = ''
    }

    /** Pictures in a row that are ready ahead. Ones not fetched yet don't count. */
    const ready = () => {
      let n = 0
      for (let d = 1; d <= AHEAD * every; d++) {
        const i = filmAt + d * way
        if (i < 0 || i >= count) return AHEAD
        if (i % every) continue
        if (blobs[i] && !bitmaps.has(i)) return n
        n = d
      }
      return n
    }

    /**
     * Move towards the scroll position with some weight: a swipe picks up speed
     * and coasts to a stop. The film never outruns the pictures that are ready,
     * so a hard swipe plays through instead of skipping.
     */
    const glide = (goal, dt) => {
      if (now === null) { now = goal; speed = 0; return }
      const gap = now - goal
      const push = (speed + SPRING * gap) * dt
      const fade = Math.exp(-SPRING * dt)
      let to = clamp(goal + (gap + push) * fade)
      const frames = Math.abs(follow(to) - follow(now)) * (count - 1)
      const limit = Math.min(TOP_SPEED, 8 + ready() * 11) * dt
      if (frames > limit) to = now + (to - now) * (limit / frames)
      speed = (to - now) / dt
      now = to
      if (Math.abs(goal - now) < 0.00002 && Math.abs(speed) < 0.0005) { now = goal; speed = 0 }
      if (Math.abs(speed) > 0.001) way = Math.sign(speed)
    }

    const tick = (time) => {
      if (!running || !shade.current || !view.isConnected) return
      const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016)
      last = time
      raf = requestAnimationFrame(tick)
      size()
      const goal = clamp(-box.getBoundingClientRect().top / travel)
      glide(goal, dt)

      const exact = follow(now) * (count - 1)
      const at = Math.round(exact)
      filmAt = at
      if (!bitmaps.size) decode(nearest(at, (i) => blobs[i]))
      const behind = Math.abs(follow(goal) - follow(now)) * (count - 1)
      every = behind > 45 ? 3 : behind > 20 ? 2 : 1
      if (every === 1) {
        decode(Math.floor(exact))
        decode(Math.floor(exact) + 1)
      }
      for (let d = 1; d <= AHEAD * every; d++) if ((at + d * way) % every === 0) decode(at + d * way)
      if (every === 1) for (let d = 1; d <= BEHIND; d++) decode(at - d * way)
      for (const [i, b] of bitmaps) {
        // hold on to whatever is on screen until there is something closer
        if (!near(i) && bitmaps.size > 2) {
          b.close()
          bitmaps.delete(i)
          screen.forget(i)
        }
      }

      const lo = Math.min(count - 2, Math.floor(exact))
      const between = exact - lo
      let done = ''
      if (screen.smooth && bitmaps.has(lo) && bitmaps.has(lo + 1)) {
        done = `${lo}+${between.toFixed(3)}`
        if (done !== drawn) screen.draw(lo, bitmaps.get(lo), bitmaps.get(lo + 1), between)
        // hand the next picture over early, so it costs nothing when it's due
        const then = way > 0 ? lo + 2 : lo - 1
        if (bitmaps.has(then)) screen.warm(then, bitmaps.get(then))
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
      now = null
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
