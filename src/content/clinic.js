// Clinic details. Everything here comes from the clinic's current website.
export const CLINIC = {
  name: 'Ethereal Rejuvenation Clinic',
  email: 'etherealrejuvenation@gmail.com',
  hours: 'Tuesday to Saturday, 10am to 6pm',
  closed: 'Closed Sunday and Monday',
}

export const LINKS = {
  book: 'https://dashboard.boulevard.io/booking/businesses/8d5ff4f2-ba61-4f83-9477-7ae69c944cda/widget#/visit-type',
  rewards: 'https://etherealrejuvenation.repeatmd.app/signin',
  privacy: 'https://etherealrejuvenation.com/privacy-policy/',
  instagram: 'https://www.instagram.com/Etherealrejuvenationclinic/',
  facebook: 'https://www.facebook.com/etherealrejuvenationclinicusa',
  youtube: 'https://www.youtube.com/@EtherealRejuvenationClinic',
}

// The clinic takes shop orders on WhatsApp at its Kirkland number.
export const WHATSAPP = '14252239641'
export const whatsapp = (text = '') => `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}`

const map = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const LOCATIONS = [
  {
    id: 'kirkland',
    name: 'Kirkland',
    phone: '(425) 223-9641',
    tel: '+14252239641',
    street: '6501a 132nd Ave NE',
    city: 'Kirkland, WA 98033',
    photo: 'img/clinic/kirkland.webp',
    alt: 'The reception area at the Kirkland clinic',
    tour: 'https://www.youtube.com/watch?v=oFUZpWUBDu4',
    map: map('Ethereal Rejuvenation Clinic, 6501a 132nd Ave NE, Kirkland, WA 98033'),
  },
  {
    id: 'mercer-island',
    name: 'Mercer Island',
    phone: '(206) 375-9553',
    tel: '+12063759553',
    street: '2558 76th Ave SE #140',
    city: 'Mercer Island, WA 98040',
    photo: 'img/clinic/mercer.webp',
    alt: 'The front entrance of the Mercer Island clinic',
    tour: 'https://www.youtube.com/watch?v=wfCfLwewWfc',
    map: map('Ethereal Rejuvenation Clinic, 2558 76th Ave SE #140, Mercer Island, WA 98040'),
  },
]

// Shortened from a review on the current site.
export const REVIEW = {
  text: 'Dr. Bhogal is warm, friendly and keeps your best interest top of mind. I’ve just completed my 6th appointment and am a client for life.',
  name: 'Robin Jones',
}
