// The whole menu. The old site had a page per concern and a page per
// treatment, often saying the same thing. Here each treatment has one page
// and lists the concerns it helps with.
//
// Facts (times, sessions, how long it lasts) are the clinic's own, taken from
// its current pages. Leave a fact out rather than guess.

export const GROUPS = [
  { id: 'injectables', name: 'Injectables', image: 'img/injectables.webp', alt: 'A clinician assessing a client’s cheek before treatment', line: 'Botox, Jeuveau and Juvederm, placed to keep your face looking like yours.' },
  { id: 'lasers', name: 'Lasers', image: 'img/laser.webp', alt: 'A client wearing eye shields during a laser treatment', line: 'For sun spots, redness, scars and unwanted hair.' },
  { id: 'skin', name: 'Skin', image: 'img/facial.webp', alt: 'A client having a facial', line: 'Microneedling, peels and facials for texture, tone and glow.' },
  { id: 'body', name: 'Body', image: 'img/body.webp', alt: 'A woman stretching beside a window', line: 'Fat reduction and skin tightening without surgery.' },
  { id: 'hair', name: 'Hair and lashes', image: 'img/hair.webp', alt: 'A man running a hand through his hair at a mirror', line: 'PRP for thinning hair, and lash lifts that last for weeks.' },
  { id: 'massage', name: 'Massage', image: 'img/massage.webp', alt: 'A massage therapist working on a client’s shoulder', line: 'Massage with a therapist of over 30 years.' },
]

export const CONCERNS = [
  'Fine lines', 'Volume loss', 'Dark spots', 'Redness', 'Acne and scars',
  'Dull skin', 'Jawline', 'Loose skin', 'Stubborn fat', 'Thinning hair', 'Unwanted hair', 'Sweating',
]

export const TREATMENTS = [
  {
    slug: 'botox-jeuveau', group: 'injectables', name: 'Botox and Jeuveau',
    concerns: ['Fine lines', 'Jawline'],
    intro: 'Small injections relax the muscles that crease the forehead, the brow and the corners of the eyes. Your face still moves. The lines just stop digging in.',
    more: 'We also use it for a brow lift, a lip flip, a Nefertiti neck lift, and to slim the jaw or ease teeth grinding. Dr. Bhogal reviews your health history first, and the cost depends on how much product you need.',
    facts: [['When it works', 'Starts in 2 to 7 days, full effect at 2 weeks'], ['How long it lasts', 'Usually 3 to 4 months'], ['Downtime', 'None. Skip workouts for 12 to 24 hours']],
  },
  {
    slug: 'dermal-fillers', group: 'injectables', name: 'Dermal fillers',
    concerns: ['Volume loss', 'Fine lines', 'Jawline'],
    intro: 'Juvederm is a hyaluronic acid gel that puts back volume lost with age. It can soften smile lines, lift the cheeks, fill under-eye hollows and define the chin and jaw.',
    more: 'A numbing cream goes on first. Dr. Bhogal sees you again at two weeks to check how the filler has settled. SkinVive is also available.',
    facts: [['Appointment', '30 to 45 minutes'], ['Downtime', 'Mild swelling or bruising, usually gone within a week'], ['How long it lasts', 'Varies by product and area. We’ll go over yours at your consultation']],
  },
  {
    slug: 'lip-filler', group: 'injectables', name: 'Lip filler',
    concerns: ['Volume loss', 'Fine lines'],
    intro: 'Hyaluronic acid filler adds shape and fullness to the lips and smooths the fine lines around them. We plan the amount around your own lips, not a template.',
    more: 'Not sure about filler? A Botox lip flip is a subtler option that lasts 6 to 8 weeks.',
    facts: [['Appointment', '30 to 45 minutes'], ['Downtime', 'Mild swelling or bruising, usually gone within a week'], ['Follow-up', 'At two weeks']],
  },
  {
    slug: 'sweating', group: 'injectables', name: 'Botox for sweating',
    concerns: ['Sweating'],
    intro: 'Botox blocks the nerve signals that switch on sweat glands. It is FDA approved for underarm sweating and is also used on the hands, feet, scalp and forehead.',
    more: 'If sweating affects what you wear or how you work, you may be a good candidate. We start with a consultation.',
    facts: [['Appointment', '20 to 30 minutes'], ['When it works', 'Starts in 3 to 7 days, full effect within 2 weeks'], ['How long it lasts', '4 to 9 months']],
  },
  {
    slug: 'ipl-photofacial', group: 'lasers', name: 'IPL photofacial',
    concerns: ['Dark spots', 'Redness'],
    intro: 'Pulses of light target brown spots, freckles, rosacea flushing and broken vessels on the face, neck, chest and hands.',
    more: 'It feels like a quick snap followed by cooling. Treated spots darken first, then flake away over the next week. A consultation is required.',
    facts: [['Appointment', '5 to 30 minutes'], ['Downtime', 'None'], ['Results', 'Keep improving for 6 weeks or more']],
  },
  {
    slug: 'laser-hair-removal', group: 'lasers', name: 'Laser hair removal',
    image: 'img/laser-room.webp', alt: 'The Elite iQ laser and treatment chair',
    concerns: ['Unwanted hair'],
    intro: 'The Elite iQ laser targets the follicle, so hair grows back thinner and there is less of it. It is suitable for all skin types and most hair colors.',
    more: 'Hair grows in stages, so it takes a series to catch it all. Please shave the area the night before. We treat the face, underarms, arms, legs, back, bikini, chest and more.',
    facts: [['Appointment', '5 to 60 minutes, by area'], ['Sessions', '6 to 12 or more'], ['How it feels', 'From tingling to a rubber band snap']],
  },
  {
    slug: 'laser-scars-resurfacing', group: 'lasers', name: 'Scars and resurfacing',
    concerns: ['Acne and scars', 'Fine lines'],
    intro: 'A fractional laser breaks down scar tissue and prompts new collagen. We use it on acne scars, surgical scars, stretch marks, fine lines and rough texture.',
    more: 'Scars lighten and become more even. We may suggest pairing it with microneedling.',
    facts: [['Appointment', '5 to 30 minutes'], ['Sessions', 'Usually 3 to 5 or more'], ['Downtime', 'Little or none, with mild discomfort']],
  },
  {
    slug: 'microneedling', group: 'skin', name: 'Microneedling',
    concerns: ['Acne and scars', 'Fine lines', 'Dull skin'],
    intro: 'Very fine needles make tiny channels in the skin, which prompts it to build collagen. It can help with acne scars, large pores, fine lines and uneven texture.',
    more: 'Have it with hyaluronic acid serum, or with PRP made from your own blood. Your esthetician will suggest a number of sessions once they have seen your skin.',
    facts: [['Good for', 'Acne scars, pores, fine lines, stretch marks'], ['Options', 'Hyaluronic acid serum or PRP']],
  },
  {
    slug: 'chemical-peels', group: 'skin', name: 'Chemical peels',
    concerns: ['Dark spots', 'Acne and scars', 'Fine lines', 'Dull skin'],
    intro: 'Peels lift away the dull top layer and the pigment sitting in it. We offer light Epionce peels, Jessner’s peels and the medium-depth VI Peel.',
    more: 'There are VI Peel versions for sensitive skin, stubborn pigment and melasma, active acne, and mature skin. All are safe for every skin tone.',
    facts: [['Peeling (VI Peel)', 'Starts around day 2, lasts 3 to 5 days'], ['Areas', 'Face, neck, chest and back'], ['Results (VI Peel)', 'In as little as 7 days']],
  },
  {
    slug: 'hydrafacial', group: 'skin', name: 'HydraFacial',
    concerns: ['Dull skin', 'Fine lines'],
    intro: 'A deep cleanse, gentle peel, extractions and hydrating serums in one appointment. Nothing hurts and you can wear makeup afterwards.',
    more: 'Choose Express, Deluxe with boosters and LED light, or Platinum, which adds lymphatic drainage. Before an event, book 2 to 3 days ahead.',
    facts: [['Appointment', '30, 45 or 60 minutes'], ['Downtime', 'None'], ['How long it lasts', 'The glow lasts 5 to 7 days. Monthly is ideal']],
  },
  {
    slug: 'facials', group: 'skin', name: 'Facials and dermaplaning',
    concerns: ['Dull skin'],
    intro: 'Custom facials, dermaplaning, microdermabrasion and the Fire and Ice facial, which pairs a warming resurfacing mask with a cooling one.',
    more: 'Dermaplaning removes dead skin and peach fuzz, so skincare absorbs better and makeup sits smoothly. If you can’t decide, book a custom facial and your esthetician will choose with you.',
    facts: [['Downtime', 'Little to none'], ['Good for', 'Dullness, rough patches, prep before an event']],
  },
  {
    slug: 'prp-facelift', group: 'skin', name: 'PRP facelift',
    concerns: ['Fine lines', 'Acne and scars', 'Loose skin'],
    intro: 'Platelets from your own blood are used to prompt new collagen and elastin. It is not surgery. It can help with fine lines, scars and overall texture.',
    more: 'We take a small blood sample and prepare the platelets during your visit.',
    facts: [['Good for', 'Fine lines, scars, uneven texture'], ['Made from', 'Your own blood']],
  },
  {
    slug: 'sculpsure', group: 'body', name: 'SculpSure fat reduction',
    image: 'img/sculpsure-room.webp', alt: 'The SculpSure machine beside a treatment bed',
    concerns: ['Stubborn fat'],
    intro: 'A laser warms and breaks down fat cells in places that don’t respond to exercise: belly, love handles, back and thighs. There is no surgery.',
    more: 'You’ll feel cooling, then a deep warmth that comes and goes. It is for shaping, not for weight loss.',
    facts: [['Appointment', '25 minutes'], ['Downtime', 'None']],
  },
  {
    slug: 'chin-jawline', group: 'body', name: 'Double chin and jawline',
    concerns: ['Jawline', 'Stubborn fat'],
    intro: 'SculpSure reduces fat under the chin. Filler can sharpen the jaw, and Botox can slim it. Often the right answer is one of these, sometimes a mix.',
    more: 'You may have some tenderness, swelling or firmness for a short while after SculpSure.',
    facts: [['Sessions', 'At least 2 for SculpSure under the chin'], ['Downtime', 'None']],
  },
  {
    slug: 'tempsure', group: 'body', name: 'TempSure skin tightening',
    concerns: ['Loose skin', 'Fine lines'],
    intro: 'Radiofrequency heat prompts new collagen and firms loose skin on the face and body. It feels like a hot stone massage.',
    more: 'It can also help with cellulite and stretch marks. It is safe for all skin types at any time of year.',
    facts: [['Appointment', '15 minutes to an hour'], ['Downtime', 'None'], ['Results', 'Some lift right away, full result in 3 to 6 months']],
  },
  {
    slug: 'medical-weight-loss', group: 'body', name: 'Medical weight loss',
    concerns: ['Stubborn fat'],
    intro: 'Weight loss injections with medical supervision, plus support with food, movement and habits.',
    more: 'We begin with a consultation to look at your health and your goals, then check in regularly and adjust the plan.',
    facts: [['Starts with', 'A medical consultation'], ['Includes', 'Injections, coaching and regular check-ins']],
  },
  {
    slug: 'prp-hair', group: 'hair', name: 'PRP for hair loss',
    concerns: ['Thinning hair'],
    intro: 'Platelets from your own blood are injected where hair is thinning to stimulate the follicles. It suits men in the early stages of hair loss and women with thinning linked to hormones.',
    more: 'A consultation with Dr. Bhogal is required, so she can check the cause and plan your treatment.',
    facts: [['Sessions', '3 to 4, one month apart, then every 6 months'], ['Results', 'Usually visible within 3 months'], ['Downtime', 'None']],
  },
  {
    slug: 'lash-lift-tint', group: 'hair', name: 'Lash lift and tint',
    concerns: [],
    intro: 'Your own lashes, curled from the root and tinted darker. No extensions and no mascara needed.',
    more: 'Brow tinting is available too.',
    facts: [['How long it lasts', '6 to 8 weeks']],
  },
  {
    slug: 'massage', group: 'massage', name: 'Massage therapy',
    concerns: [],
    intro: 'Judy Frounfelter has practiced for over 30 years and shapes each session around what your body needs that day.',
    more: 'Call either clinic to ask about session lengths and availability.',
    facts: [['Therapist', 'Judy Frounfelter']],
  },
]

export const treatmentBySlug = (slug) => TREATMENTS.find((t) => t.slug === slug)
export const groupById = (id) => GROUPS.find((g) => g.id === id)
