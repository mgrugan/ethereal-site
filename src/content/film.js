import motion from './filmMotion.json' with { type: 'json' }

// The opening film: a walk through the Kirkland clinic, made in
// Higgsfield from the clinic's own photos. docs/FILM.md says how to replace it.
export const FILM = {
  dir: 'film',
  count: 213,
  // [scroll, film]: slow at the front door, in the lobby and at the end, where
  // there is something to read. Quicker in between.
  motion,
  pace: [
    [0, 0],
    [0.1, 0.02],
    [0.33, 0.31],
    [0.48, 0.36],
    [0.7, 0.72],
    [0.77, 0.76],
    [0.92, 1],
    [1, 1],
  ],
}
