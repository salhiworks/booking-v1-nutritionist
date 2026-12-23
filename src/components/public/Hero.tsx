import type { ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { todayStatus } from '@/lib/openStatus'
import { formatFee, serviceFacts } from '@/lib/serviceFacts'
import { mapsHref, telHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { images, type SiteImage } from '@/data/images'
import { ServiceName } from '@/components/ServiceName'

/**
 * The table of squares: a strict checkerboard, food seen from above on every other square and flat
 * colour between. The colour squares hold what a visitor needs first; a fact the owner has not
 * filled in leaves its square plain, so the table is always complete. Places: `.table-squares` in index.css.
 */
export function Hero() {
  const { services, hours, blocked, timeZone } = useBusiness()
  const { address, phone } = useBusinessIdentity()
  // "Open today 9:00 AM – 5:00 PM" or "Closed now · Opens Monday at 9:00 AM", as a headline and its detail.
  const today = todayStatus(hours, blocked, timeZone)
    ?.replace(/ (?=AM|PM)/g, '\u00a0')
    .match(/^(Open today|Closed now|Closed today)(?: · )?\s*(.*)$/)
  const first = services[0]
  const price = first ? formatFee(first.price) : null
  const { from, length } = serviceFacts(services)

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-20">
      <div className="table-squares">
        <div className="flex flex-col justify-between gap-6 bg-squash p-5 xl:p-8" style={{ gridArea: 'title' }}>
          <h1
            id="hero-title"
            className="text-[clamp(46px,15.2vw,92px)] leading-[1.01] tracking-[-0.01em] sm:text-[clamp(44px,7.1vw,74px)] lg:text-[clamp(46px,4.75vw,96px)]"
          >
            Eat better on an ordinary Tuesday.
          </h1>
          <p className="max-w-[26em] text-pretty text-[17px] leading-snug text-ink lg:text-[clamp(16px,1.3vw,25px)]">
            Talk with a nutritionist about your meals, your week and what you like to eat. No lectures.
          </p>
        </div>

        <a
          href="#book"
          onClick={(e) => {
            const book = document.getElementById('book')
            if (!book) return
            e.preventDefault()
            scrollThenFocus(book, document.getElementById('book-title'))
          }}
          className="square square-link group bg-primary text-on-primary hover:bg-primary-dark focus-visible:outline-on-primary"
          style={{ gridArea: 'book' }}
        >
          <span className="square-fact text-on-primary">
            <span className="square-big">Book a session</span>
            <ArrowDown strokeWidth={1.75} className="-mb-[0.5%] -ml-[4%] h-[clamp(34px,9.5vw,48px)] w-[clamp(34px,9.5vw,48px)] sm:h-11 sm:w-11 lg:h-[clamp(34px,3.1vw,60px)] lg:w-[clamp(34px,3.1vw,60px)]" aria-hidden="true" />
          </span>
        </a>

        <Fact area="hours" tone="bg-sage">
          {today && (
            <p className="square-fact">
              <span className="square-big">{today[1]}</span>
              <span className="square-small tnum">{today[2]}</span>
            </p>
          )}
        </Fact>

        <Fact area="first" tone="bg-band">
          {first && (
            <a href="#before" className="square-fact square-link hover:bg-ink/[0.06]">
              <span className={big(first.name)}>
                <ServiceName name={first.name} />
              </span>
              <span className="square-small">
                <span className="tnum block font-semibold">
                  {first.duration_minutes} min{price ? ` · ${price}` : ''}
                </span>
                <span className="underline decoration-1 underline-offset-4">What it covers</span>
              </span>
            </a>
          )}
        </Fact>

        <Fact area="map" tone="bg-sage">
          {address && (
            <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="square-fact square-link hover:bg-ink/[0.05]">
              <span className={big(address)}>{address}</span>
              <span className="square-small underline decoration-1 underline-offset-4">
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </span>
            </a>
          )}
        </Fact>

        <Fact area="call" tone="bg-squash" className="hidden lg:flex">
          {phone && (
            <a href={telHref(phone)} className="square-fact square-link hover:bg-ink/[0.05]">
              <span className="square-big">
                {phone.split(' ').map((part, i) => (
                  <span key={i} className="whitespace-nowrap">
                    {i ? ' ' : ''}
                    {part}
                  </span>
                ))}
              </span>
              <span className="square-small">Call to ask a question first</span>
            </a>
          )}
        </Fact>

        <Fact area="from" tone="bg-squash" className="hidden lg:flex">
          {from && services.length > 1 && (
            <a href="#services" className="square-fact square-link hover:bg-ink/[0.05]">
              <span className="square-big">{from.startsWith('$') ? `Sessions from ${from}` : 'Sessions and prices'}</span>
              <span className="square-small">
                {length && <span className="tnum block font-semibold">{length}</span>}
                <span className="underline decoration-1 underline-offset-4">See all {services.length} sessions</span>
              </span>
            </a>
          )}
        </Fact>

        {/* The empty plate of the brand mark: one quiet square. */}
        <Fact area="plate" tone="bg-sage" className="hidden lg:flex">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true" focusable="false">
            <circle cx="50" cy="50" r="40" className="fill-paper" />
            <circle cx="50" cy="50" r="27" fill="none" strokeWidth="0.6" className="stroke-ink/40" />
          </svg>
        </Fact>

        <Photo area="citrus" image={images.citrus} eager />
        <Photo area="egg" image={images.egg} eager />
        <Photo area="nectarines" image={images.nectarines} />
        <Photo area="loaf" image={images.loaf} />
        <Photo area="soup" image={images.soup} className="hidden lg:flex" />
        <Photo area="cabbage" image={images.cabbage} className="hidden lg:flex" />
        <Photo area="figs" image={images.figs} className="hidden lg:flex" />
      </div>
    </section>
  )
}

/** Long text steps down a size so the square stays a square. */
function big(text: string) {
  return `square-big ${text.length > 42 ? 'is-long' : ''}`
}

function Fact({ area, tone, className = '', children }: { area: string; tone: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`square ${tone} ${className}`} style={{ gridArea: area }}>
      {children}
    </div>
  )
}

function Photo({ area, image, eager = false, className = '' }: { area: string; image: SiteImage; eager?: boolean; className?: string }) {
  return (
    <div className={`square aspect-square bg-band ${className}`} style={{ gridArea: area }}>
      <img src={image.src} alt={image.alt} width={560} height={560} loading={eager ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" />
    </div>
  )
}
