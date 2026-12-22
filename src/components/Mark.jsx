const SHAPES = {
  // A calendar with a tick cut out of it.
  book: 'M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm9.7 9.3a1 1 0 0 0-1.4 0L11 15.6l-2.3-2.3a1 1 0 0 0-1.4 1.4l3 3a1 1 0 0 0 1.4 0l5-5a1 1 0 0 0 0-1.4Z',
  // A shopping bag.
  bag: 'M12 1.5A4.5 4.5 0 0 0 7.5 6v1H5.6a2 2 0 0 0-2 1.8l-1.1 11A2 2 0 0 0 4.5 22h15a2 2 0 0 0 2-2.2l-1.1-11a2 2 0 0 0-2-1.8h-1.9V6A4.5 4.5 0 0 0 12 1.5ZM14.5 7h-5V6a2.5 2.5 0 0 1 5 0v1Z',
}

/** The small filled picture at the start of a main button. */
export default function Mark({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" fillRule="evenodd"><path d={SHAPES[name]} /></svg>
}
