import Chevron from './Chevron.jsx'

/** A menu to pick from. It is the phone's own picker underneath, with our own
    arrow set well inside the edge. */
export default function Select({ className = '', children, ...props }) {
  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <select
        {...props}
        className="h-10.5 w-full cursor-pointer appearance-none rounded-full border border-ink/25 bg-transparent pr-12 pl-5 text-base text-ink transition-colors hover:border-copper"
      >
        {children}
      </select>
      <Chevron className="pointer-events-none absolute right-5 text-copper-deep" />
    </span>
  )
}
