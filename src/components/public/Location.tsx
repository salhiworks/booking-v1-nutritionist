import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'
import { images } from '@/data/images'

/** The week laid on the same table of squares: seven days and one squash, today in yellow. All from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-16 border-t border-line">
      <div className="six gap-y-10 pb-6 pt-16 sm:pb-8 sm:pt-20 lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-y-8 lg:pb-10 lg:pt-28">
        <h2 id="location-title" className="edge title lg:col-span-2">
          Hours and location
        </h2>

        <div className="lg:col-span-4 lg:row-span-2">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className={`aspect-[3/2] sm:aspect-square ${tone(i)}`} />
              ))}
            </div>
          ) : !known ? (
            <p className="edge text-[19px] lg:pl-0">Opening hours will be published soon.</p>
          ) : (
            <ul className="grid grid-cols-2 sm:grid-cols-4" aria-label="Opening hours, Monday to Sunday, in the business’s local time">
              {days.map((d, i) => (
                <li
                  key={d.dow}
                  className={`flex aspect-[3/2] min-w-0 flex-col justify-between px-5 py-4 sm:aspect-square sm:p-5 xl:p-6 ${
                    d.isToday ? 'bg-squash' : tone(i)
                  }`}
                >
                  <span>
                    <span className="block font-display text-[21px] leading-[1.15] lg:text-[clamp(19px,1.75vw,34px)]">{d.name}</span>
                    {d.isToday && <span className="mt-0.5 block text-[15px] font-semibold">Today</span>}
                  </span>
                  <span className="tnum text-[16px] leading-snug lg:text-[clamp(15px,1.15vw,22px)]">
                    {d.open ? (
                      <>
                        <span className="whitespace-nowrap">{d.opens} –</span> <span className="whitespace-nowrap">{d.closes}</span>
                      </>
                    ) : (
                      'Closed'
                    )}
                  </span>
                </li>
              ))}
              <li className="relative aspect-[3/2] sm:aspect-square">
                <img src={images.pumpkin.src} alt="" width={560} height={560} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </li>
            </ul>
          )}
        </div>

        {!loading && (
          <div className="edge grid grid-cols-1 items-start gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1 lg:content-start">
            {address && (
              <div className="sm:row-span-2 lg:row-span-1">
                <p className="max-w-[20rem] break-words font-display text-[25px] leading-[1.25] lg:text-[clamp(22px,1.95vw,36px)]">{address}</p>
                <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link mt-1 inline-flex min-h-[44px] items-center">
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </div>
            )}
            {(phone || email) && (
              <div className="flex flex-col items-start sm:-mt-2 lg:mt-0">
                {phone && (
                  <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-[18px] decoration-1 underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                    {phone}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center break-all text-[18px] decoration-1 underline-offset-4 hover:underline">
                    {email}
                  </a>
                )}
              </div>
            )}
            {closures.length > 0 && (
              <div className="mt-2 max-w-[24rem]">
                <h3 className="text-[20px]">Also closed</h3>
                <ul className="mt-2">
                  {closures.map((b) => (
                    <li key={b.id} className="flex items-baseline gap-x-3 py-1.5">
                      <span className="tnum shrink-0">{formatDateKey(b.blocked_date, 'short')}</span>
                      {b.reason && (
                        <>
                          <span className="leader" aria-hidden="true" />
                          <span className="max-w-[60%] text-right text-ink-muted">{b.reason}</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/** A true checkerboard in both layouts: two squares across on phones, four across on larger screens. */
function tone(i: number) {
  const phone = [0, 3, 4, 7].includes(i) ? 'bg-sage' : 'bg-band'
  const wide = [0, 2, 5, 7].includes(i) ? 'sm:bg-sage' : 'sm:bg-band'
  return `${phone} ${wide}`
}
