import sizes from './resultSizes.json'

// Real client photos from the clinic's own gallery, cropped out of the old
// slides. Nothing is retouched. To add one: put <id>-before.webp and
// <id>-after.webp in public/img/results, add its size to resultSizes.json,
// then add a line here.
const r = (id, group, treatment, caption) => ({
  id, group, treatment, caption,
  before: `img/results/${id}-before.webp`,
  after: `img/results/${id}-after.webp`,
  w: sizes[id][0],
  h: sizes[id][1],
})

export const RESULT_GROUPS = ['Lips', 'Face', 'Skin', 'Jaw and body', 'Hair', 'Hair removal']

export const RESULTS = [
  r('lips-5', 'Lips', 'lip-filler', 'Juvederm lip filler'),
  r('lips-6', 'Lips', 'lip-filler', 'Juvederm lip filler'),
  r('lips-4', 'Lips', 'lip-filler', 'Lip filler by Asma Yousafi, RN'),
  r('lips-1', 'Lips', 'lip-filler', 'Juvederm lip filler'),
  r('lips-2', 'Lips', 'lip-filler', 'Juvederm lip filler'),
  r('lips-3', 'Lips', 'lip-filler', 'Juvederm lip filler'),

  r('fullface', 'Face', 'botox-jeuveau', 'Botox and Juvederm filler, full face'),
  r('chin', 'Face', 'dermal-fillers', 'Chin and jawline filler'),
  r('brows', 'Face', 'botox-jeuveau', 'Botox for forehead, frown lines and crow’s feet'),
  r('midface', 'Face', 'dermal-fillers', 'Juvederm filler, mid and lower face'),
  r('lowerface', 'Face', 'dermal-fillers', 'Filler, lower face'),
  r('lash-1', 'Face', 'lash-lift-tint', 'Lash lift and tint'),

  r('needling-1', 'Skin', 'microneedling', 'Three microneedling treatments for acne scarring'),
  r('needling-2', 'Skin', 'microneedling', 'Three microneedling treatments for acne scarring'),
  r('needling-3', 'Skin', 'microneedling', 'Three microneedling treatments for acne scarring'),
  r('ipl-2', 'Skin', 'ipl-photofacial', 'IPL photofacial for dark spots'),
  r('ipl-1', 'Skin', 'ipl-photofacial', 'IPL photofacial for dark spots'),
  r('ipl-4', 'Skin', 'ipl-photofacial', 'IPL photofacial for freckles and sun damage'),
  r('ipl-3', 'Skin', 'ipl-photofacial', 'IPL on the hands'),
  r('peel', 'Skin', 'chemical-peels', 'One VI Peel for discoloration'),
  r('fireice', 'Skin', 'facials', 'Fire and Ice facial'),

  r('jaw-1', 'Jaw and body', 'chin-jawline', 'SculpSure under the chin, one treatment'),
  r('jaw-2', 'Jaw and body', 'chin-jawline', 'SculpSure under the chin, two treatments'),
  r('abdomen-4', 'Jaw and body', 'sculpsure', 'SculpSure, abdomen'),
  r('abdomen-2', 'Jaw and body', 'sculpsure', 'SculpSure, two treatments'),
  r('abdomen-1', 'Jaw and body', 'sculpsure', 'SculpSure, two treatments'),
  r('back', 'Jaw and body', 'sculpsure', 'SculpSure, two treatments'),
  r('tighten-1', 'Jaw and body', 'tempsure', 'TempSure skin tightening, two treatments'),

  r('hair-1', 'Hair', 'prp-hair', 'Four PRP treatments'),
  r('hair-2', 'Hair', 'prp-hair', 'Four PRP treatments'),
  r('hair-3', 'Hair', 'prp-hair', 'PRP for thinning at the part'),
  r('hair-4', 'Hair', 'prp-hair', 'PRP for thinning at the crown'),

  r('hairless-1', 'Hair removal', 'laser-hair-removal', 'Six laser treatments'),
  r('hairless-2', 'Hair removal', 'laser-hair-removal', 'Six laser treatments'),
  r('hairless-3', 'Hair removal', 'laser-hair-removal', 'Twelve laser treatments'),
]

export const resultById = (id) => RESULTS.find((x) => x.id === id)
export const resultsFor = (slug) => RESULTS.filter((x) => x.treatment === slug)
