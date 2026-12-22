// Events and special offers. Add one to a list and it shows on its page.
// Take it out, or let `until` pass, and it goes.
//
// { title, when: 'Thursday, March 5, 5pm to 8pm', where: 'Mercer Island', text, until: '2027-03-05' }
export const EVENTS = []

// { title, text, code: 'SPRING', until: '2027-04-30' }
export const SPECIALS = []

/** Items whose last day hasn't passed. */
export const current = (list) => list.filter((x) => !x.until || new Date(`${x.until}T23:59:59`) >= new Date())
