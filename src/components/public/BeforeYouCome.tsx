import { useBusiness } from '@/hooks/useBusiness'
import { formatFee } from '@/lib/serviceFacts'
import { images } from '@/data/images'

/** What happens in a first session, set like the method of a recipe. Plain, honest, easy for the owner to edit here. */
const STEPS = [
  { title: 'Your normal week', body: 'What you eat, when and with whom. Rushed lunches and takeout nights count too.' },
  { title: 'What you enjoy, and what gets in the way', body: 'Favorite meals, foods you avoid, your budget, and how much time you really have to cook.' },
  { title: 'One or two changes to try first', body: 'Small enough to fit the week you already have.' },
  { title: 'What we look at next time', body: 'You leave knowing what to try, what to notice and what we’ll talk about when you come back.' },
]

/** The first session's length shared over the four steps, in fives, so the minutes always add up. Null when it is too short. */
function stepMinutes(total: number | undefined): number[] | null {
  if (!total) return null
  const first = [0.25, 0.25, 0.35].map((share) => Math.max(5, Math.round((total * share) / 5) * 5))
  const last = total - first.reduce((a, b) => a + b, 0)
  return last >= 5 ? [...first, last] : null
}

export function BeforeYouCome() {
  const { services } = useBusiness()
  const first = services[0]
  const price = first ? formatFee(first.price) : null
  const minutes = stepMinutes(first?.duration_minutes)

  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-16 bg-band">
      <div className="six">
        <div className="relative aspect-[5/4] lg:col-span-3 lg:aspect-auto lg:min-h-[50vw] min-[2000px]:lg:min-h-[1000px]">
          <img
            src={images.tomatoes.src}
            srcSet={images.tomatoes.srcSet}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={images.tomatoes.alt}
            width={1120}
            height={1344}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="px-5 py-16 sm:px-6 sm:py-20 lg:col-span-3 lg:py-24 lg:pl-12 xl:pl-16 xl:pr-8">
          <div className="lg:max-w-[42rem]">
            <h2 id="before-title" className="title">
              What a first session covers
            </h2>
            {first && (
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-2 border-y border-ink py-3.5">
                <Meta label="Takes" value={`${first.duration_minutes} min`} />
                {price && <Meta label="Costs" value={price} />}
                <Meta label="Bring" value="a rough idea of what you ate this week" />
              </dl>
            )}
            <ol className="mt-2">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-2 border-b border-ink/15 py-6 last:border-0 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-x-4">
                  <span className="font-display text-[40px] leading-[0.85] text-link sm:text-[52px]" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-balance text-[21px] leading-[1.2] sm:text-[23px]">{s.title}</h3>
                    <p className="mt-1.5 text-pretty text-ink-muted">{s.body}</p>
                    {minutes && <p className="tnum mt-1.5 sm:hidden">{minutes[i]} min</p>}
                  </div>
                  {minutes && <p className="tnum hidden pl-4 pt-0.5 sm:block">{minutes[i]} min</p>}
                </li>
              ))}
            </ol>
            <p className="text-pretty border-t border-ink pt-5 text-ink">
              This is food coaching, not medical treatment. If you have a medical condition, talk to your doctor first.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="tnum font-semibold">{value}</dd>
    </div>
  )
}
