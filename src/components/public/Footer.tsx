import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** The back cover: the name, where and when, and the owner's sign-in. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  const a = 'inline-flex min-h-[44px] items-center decoration-1 underline-offset-4 hover:underline'
  return (
    <footer className="bg-sage text-ink">
      <div className="six gap-y-10 pb-6 pt-14 lg:pt-20">
        <div className="edge lg:col-span-2">
          <BrandMark className="h-14 w-14" />
          <p className="mt-5 max-w-[14ch] break-words font-display text-[32px] leading-[1.08] lg:text-[clamp(30px,2.6vw,48px)]">{name || SITE.fallbackName}</p>
        </div>
        <div className="edge-r grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-4">
          <div className="flex flex-col items-start">
            {address && (
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className={`${a} max-w-[18rem] break-words`}>
                <span className="text-balance">
                  {address}
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </span>
              </a>
            )}
            {phone && (
              <a href={telHref(phone)} className={`tnum ${a}`}>
                {phone}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={`${a} break-all`}>
                {email}
              </a>
            )}
          </div>
          {groups.length > 0 && (
            <ul className="sm:pt-2.5">
              {groups.map((g) => (
                <li key={g.label} className="flex items-baseline gap-x-2 pb-2.5 text-[14px] min-[360px]:gap-x-3 min-[360px]:text-[16px]">
                  <span className="min-w-0">{g.label}</span>
                  <span className="leader min-w-0" aria-hidden="true" />
                  <span className="tnum whitespace-nowrap">{g.hours}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="edge lg:col-span-6 lg:mt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-ink pt-4 text-[15px]">
            <p>
              © {new Date().getFullYear()} {name || SITE.fallbackName}
            </p>
            <Link to="/admin" className={a}>
              Owner sign-in
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
