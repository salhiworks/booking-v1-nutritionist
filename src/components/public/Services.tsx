import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { images } from '@/data/images'
import { ServiceName } from '@/components/ServiceName'

/**
 * The sessions, set like the index of a cookbook: name, a dotted leader, minutes and price, one
 * sentence, "Book". Everything comes from the services table, in the owner's order.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20">
      <div className="six gap-y-10 py-16 sm:py-20 lg:py-28">
        <div className="edge flex items-start justify-between gap-6 lg:col-span-2 lg:flex-col">
          <div>
            <h2 id="services-title" className="title">
              Sessions and prices
            </h2>
            <p className="mt-5 max-w-[24rem] text-ink-muted">New here? Start with the first one. Come back for the others when you know what you need.</p>
          </div>
          <img
            src={images.chickpeas.src}
            alt={images.chickpeas.alt}
            width={640}
            height={640}
            loading="lazy"
            className="hidden aspect-square w-[34%] shrink-0 object-cover sm:block lg:w-full lg:max-w-[26rem]"
          />
        </div>

        {setup === 'loading' ? (
          <div className="edge-r space-y-3 lg:col-span-4" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the sessions…
            </span>
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="skeleton h-28" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="edge-r lg:col-span-4">
            <p className="text-[19px]">
              {setup !== 'ready' ? 'The list of sessions will appear here soon.' : 'No sessions are open for online booking right now.'}
            </p>
            {phone && (
              <a href={telHref(phone)} className="btn-line mt-5">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <div className="edge-r lg:col-span-4">
            <ul className="border-b border-ink">
              {services.map((s) => (
                <li
                  key={s.id}
                  className="grid grid-cols-1 items-end gap-x-10 gap-y-4 border-t border-line py-7 first:border-ink sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start lg:py-8"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 sm:flex-nowrap">
                      <h3 className="w-full min-w-0 break-words text-[25px] leading-[1.15] sm:w-auto sm:max-w-[72%] sm:shrink-0 lg:text-[clamp(26px,2.1vw,36px)]">
                        <ServiceName name={s.name} />
                      </h3>
                      <span className="tnum order-1 shrink-0 whitespace-nowrap sm:order-2 lg:text-[18px]">{s.duration_minutes} min</span>
                      <span className="leader order-2 sm:order-1" aria-hidden="true" />
                      <span className="tnum order-3 shrink-0 whitespace-nowrap text-right font-semibold sm:min-w-[3.25rem] lg:text-[18px]">
                        {formatFee(s.price) ?? 'Price on request'}
                      </span>
                    </div>
                    {s.description && <p className="mt-2.5 max-w-[38rem] text-ink-muted">{s.description}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => requestBooking({ serviceId: s.id })}
                    className="btn-line w-full sm:w-[96px]"
                    aria-label={`Book ${s.name}`}
                  >
                    Book
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
