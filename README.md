# Ethereal Rejuvenation Clinic website

A React site for the clinic's two locations, Kirkland and Mercer Island. Built with Vite, Tailwind and React Router.

Preview: https://mgrugan.github.io/ethereal-site/

## Run it

```bash
npm install
```

```bash
npm run dev
```

## Where things are

| What | Where |
| --- | --- |
| Treatments, facts and concerns | `src/content/treatments.js` |
| Before and after photos | `src/content/results.js` and `public/img/results` |
| Team | `src/content/team.js` and `public/img/team` |
| Addresses, phones, hours, links, review | `src/content/clinic.js` |
| Shop products | `src/content/products.js` and `public/img/shop` |
| Events and special offers | `src/content/news.js` |
| Blog | `src/content/posts.js` and `src/content/posts` |
| FAQs | `src/content/faqs.js` |
| WhatsApp number | `src/content/clinic.js` |
| Pages | `src/pages` |
| Reusable components | `src/components` |
| Colors and fonts | `src/index.css` |

To add your own component, put it in `src/components` and import it in a page. Use `asset('img/...')` from `src/lib/asset.js` for anything in `public`, so paths work on GitHub Pages and on the real domain.

## More

- [docs/SITE_MAP.md](docs/SITE_MAP.md): every page of the old site and where it went
- [docs/FILM.md](docs/FILM.md): how the opening walk-through works and how to change it

## Publishing

Every push builds and publishes the preview to GitHub Pages. The preview is hidden from search engines because it repeats the live site. A normal `npm run build` makes the version for the clinic's own domain, without that.
