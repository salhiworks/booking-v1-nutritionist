/** The mark: a plate on a table. Decorative: the business name beside it is the real label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" className="fill-primary" />
      <circle cx="20" cy="20" r="14.5" className="fill-on-primary" />
      <circle cx="20" cy="20" r="9.5" fill="none" strokeWidth="1.25" className="stroke-primary" />
    </svg>
  )
}
