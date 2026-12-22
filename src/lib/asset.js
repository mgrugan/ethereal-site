/** Path to a file in public/, correct on GitHub Pages and on the real domain. */
export const asset = (path) => import.meta.env.BASE_URL + path
