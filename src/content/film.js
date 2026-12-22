import motion from './filmMotion.json' with { type: 'json' }

// The opening film: a walk through the Kirkland clinic at dusk, made in
// Higgsfield from the clinic's own photos. docs/FILM.md says how to replace it.
//
// count is the number of pictures. pace is [scroll, film] pairs: slow at the
// front door, in the lobby and at the end, where there is something to read.
export const FILM = {
  dir: 'film',
  wide: {
    count: 200,
    motion: motion.wide,
    pace: [[0, 0], [0.1, 0.025], [0.33, 0.27], [0.47, 0.32], [0.7, 0.65], [0.77, 0.685], [0.92, 1], [1, 1]],
  },
  tall: {
    count: 213,
    motion: motion.tall,
    pace: [[0, 0], [0.1, 0.02], [0.33, 0.31], [0.48, 0.36], [0.7, 0.72], [0.77, 0.76], [0.92, 1], [1, 1]],
  },
}
