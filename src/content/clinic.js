// Clinic details. Everything here comes from the clinic's current website.
export const CLINIC = {
  name: 'Ethereal Rejuvenation Clinic',
  email: 'etherealrejuvenation@gmail.com',
  hours: 'Tuesday to Saturday, 10am to 6pm',
  closed: 'Closed Sunday and Monday',
}

export const LINKS = {
  reviews: 'https://www.google.com/maps?cid=10984592646233418454',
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
// Word for word, though some are shortened to a passage. The ones marked google
// were each left with five stars on the Kirkland clinic's Google page. The
// others come from the testimonials on the clinic's previous website.
export const REVIEWS = [
  { name: 'Robin Jones', text: 'Dr. Bhogal is warm, friendly and keeps your best interest top of mind. I’ve just completed my 6th appointment and am a client for life.' },
  { name: 'Kim R.', google: true, text: 'If you’re looking for a little self-care this is your place. I recommend Isabel...she is professional, attentive, and skilled.' },
  { name: 'Lucy W.', text: 'She understood my apprehension and put me at ease. The procedure was relatively painless and easy. All during it, Dr Bhogal and her team were warm and comforting.' },
  { name: 'Harleen K.', google: true, text: 'The clinic is beautiful and the staff is friendly & knowledgeable! I have been receiving laser hair removal treatments and Dr. Bhogal does an amazing job explaining the process and ensuring that you are comfortable!' },
  { name: 'Skye H.', text: 'She followed up both through text the following day and at the two week mark in person for a check-up. I highly recommend her for lip fillers!!' },
  { name: 'DM D.', google: true, text: 'Very kind and patient and really listens. Like other posts, the space is really welcoming.' },
]
