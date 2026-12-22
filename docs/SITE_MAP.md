# Site map: old site to new site

The old site had 81 pages: 69 pages and 12 blog posts. Many repeated each other, for example a page about double chins, one about jawlines and one about SculpSure, each with its own version of the same facts. The new site has one page per treatment, and concerns are a filter on the treatments page.

## New site

| Page | What is on it |
| --- | --- |
| `/` | Scroll walk through the Kirkland clinic, treatments, before and after, Dr. Bhogal, a review, both clinics |
| `/treatments` | The whole menu on one screen, with a "What would you like help with?" filter |
| `/treatments/...` | One page for each of 19 treatments, with its before and after photos |
| `/results` | Before and after photos by category |
| `/about` | The team |
| `/visit` | Both clinics, hours, directions, video tours |
| `/shop`, `/shop/...`, `/bag` | The 12 Epionce products. Orders go to the clinic on WhatsApp |
| `/events`, `/specials` | Current events and offers, from `src/content/news.js` |
| `/blog`, `/blog/...` | The clinic's 11 articles |
| `/faqs` | The old FAQs, shortened |

## Where each old page went

| Old page | New page |
| --- | --- |
| home | `/` |
| botox-jeuveau, neuro-toxin, fine-lines-and-wrinkles | `/treatments/botox-jeuveau` |
| dermal-fillers, face-fillers-liquid-face-lift, facial-volume-loss | `/treatments/dermal-fillers` |
| lip-filler | `/treatments/lip-filler` |
| hyperhidrosis-treatment | `/treatments/sweating` |
| intense-pulsed-light-ipl, intense-pulsed-light-photofacial, redness-rosacea, hyperpigmentation | `/treatments/ipl-photofacial` |
| laser-hair-removal, laser-hair-reduction | `/treatments/laser-hair-removal` |
| laser-scar-reduction, fractional-laser, laser-skin-renewal, scar-removal, stretch-mark-reduction | `/treatments/laser-scars-resurfacing` |
| micro-needling | `/treatments/microneedling` |
| erj-chemical-peels, vi-peel, melasma | `/treatments/chemical-peels` |
| hydrafacial | `/treatments/hydrafacial` |
| facials, fire-and-ice-facial, erj-dermaplaning, microdermabrasion | `/treatments/facials` |
| platelet-rich-plasma, prp-facelift | `/treatments/prp-facelift` |
| sculpsure-laser-fat-reduction, body-contouring-weight-loss | `/treatments/sculpsure` |
| double-chin, jaw-line-contouring, jawline-contouring, filler-chin-and-jawline | `/treatments/chin-jawline` |
| tempsure-firm, skin-tightening | `/treatments/tempsure` |
| weight-loss | `/treatments/medical-weight-loss` |
| platelet-rich-plasma-for-hair-loss, hair-loss | `/treatments/prp-hair` |
| lash-lift-and-tint, lashes | `/treatments/lash-lift-tint` |
| massage (blank on the old site) | `/treatments/massage` |
| stubborn-skin | `/treatments`, with the filter |
| gallery, body-treatments-gallery | `/results` |
| about-us, erj-team and the six team member pages | `/about` |
| contact-us | `/visit` |
| faqs | `/faqs` |
| shop, product pages, medical-grade-skincare | `/shop` |
| cart, checkout | `/bag` |
| specials | `/specials` |
| events | `/events` |
| blogs and its posts | `/blog` and `/blog/...`, same addresses at the end |

## Still on the old site

- privacy-policy: the new site links to it, so move it before the old site is switched off
- my-account

## Left out

- The offers and event that were posted: the sale poster had expired and the open house has passed
- The discount for leaving a review: Google does not allow businesses to reward reviews
- career: its form did not work
- content-coming-soon
- eliminate-pesky-body-acne: the same text as the acne article

## When the real domain moves over

Set up redirects from the old addresses using the table above, so saved links and search results keep working.
