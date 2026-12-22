import motion from './filmMotion.json' with { type: 'json' }

// The opening film: a walk through the Kirkland clinic at dusk, made in
// Higgsfield from the clinic's own photos. docs/FILM.md says how to replace it.
//
// version: raise it whenever the pictures change.
// count is the number of pictures. pace is [scroll, film] pairs: slow at the
// front door, in the lobby, in the laser room and at the end, where there is something to read.
export const FILM = {
  dir: 'film',
  version: 3,
  wide: {
    count: 262,
    motion: motion.wide,
    pace: [[0, 0], [0.1, 0.02], [0.28, 0.255], [0.41, 0.285], [0.69, 0.76], [0.79, 0.785], [0.93, 1], [1, 1]],
  },
  tall: {
    count: 259,
    motion: motion.tall,
    pace: [[0, 0], [0.1, 0.02], [0.28, 0.325], [0.41, 0.355], [0.69, 0.77], [0.79, 0.8], [0.93, 1], [1, 1]],
  },
}
