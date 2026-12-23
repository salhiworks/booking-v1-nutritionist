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
        <div className="edge flex items-start justify-between gap-6 lg:col-span-2 lg:flex-col lg:justify-start lg:gap-12">
          <div>
            <h2 id="services-title" className="title">
              Sessions and prices
            </h2>
            {(setup === 'loading' || services.length > 1) && (
              <p className="mt-5 max-w-[24rem] text-ink-muted">
                New here? Start with the first one. Come back for the others when you know what you need.
              </p>
            )}
          </div>
          <img
            src={images.hazelnuts.src}
            alt={images.hazelnuts.alt}
            width={640}
            height={640}
            loading="lazy"
            className={`cut-out hidden aspect-square w-[34%] shrink-0 object-cover sm:block lg:w-full lg:max-w-[28rem] ${
              setup !== 'loading' && services.length < 3 ? 'lg:hidden' : ''
            }`}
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
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 border-t border-line py-7 first:border-ink sm:grid-cols-[fit-content(66%)_minmax(1.5rem,1fr)_auto_minmax(3.25rem,auto)_auto] sm:items-baseline sm:gap-x-3 lg:py-8"
                >
                  <h3 className="min-w-0 break-words text-[25px] leading-[1.15] lg:text-[clamp(26px,2.1vw,38px)]">
                    <ServiceName name={s.name} />
                  </h3>
                  {/* Phones: minutes ..... price on their own line. Wider: after the name, on the same line. */}
                  <p className="tnum order-1 col-span-2 mt-3 flex items-baseline gap-3 sm:order-none sm:contents lg:text-[18px]">
                    <span className="whitespace-nowrap sm:order-1">{s.duration_minutes} min</span>
                    <span className="leader" aria-hidden="true" />
                    <span className="whitespace-nowrap font-semibold sm:order-1 sm:text-right">{formatFee(s.price) ?? 'Price on request'}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => requestBooking({ serviceId: s.id })}
                    className="btn-line sm:order-1 sm:ml-7 sm:w-[96px]"
                    aria-label={`Book ${s.name}`}
                  >
                    Book
                  </button>
                  {s.description && (
                    <p className="order-2 col-span-2 mt-2 max-w-[38rem] text-pretty text-ink-muted sm:col-span-4">{s.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
