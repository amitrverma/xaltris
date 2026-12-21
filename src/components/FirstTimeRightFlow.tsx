import { ArrowRight, ArrowUp, ClipboardCheck, PencilRuler, RotateCcw, Search, TrendingUp, Wrench } from 'lucide-react'
import { home } from '../content/homepage'

const { comparison } = home.firstTimeRight
const start = 'border-[var(--surface-divider)] bg-[var(--surface-paper)] text-foreground'
const reworkNodes = [
  { Icon: PencilRuler, style: start },
  { Icon: Search, style: 'border-[var(--primary)]/40 bg-[var(--surface-paper)] text-[var(--primary)]' },
  { Icon: Wrench, style: 'border-[var(--primary)]/40 bg-[var(--surface-wash)] text-[var(--primary)]' },
]
const iterationNodes = [
  { Icon: PencilRuler, style: start },
  { Icon: ClipboardCheck, style: 'border-[var(--brand-ink)] bg-[var(--brand-ink)] text-[var(--surface-wash)]' },
  { Icon: TrendingUp, style: 'border-[var(--brand-green)]/55 bg-[var(--brand-sage)]/65 text-foreground' },
]

function IterationPath({ path, loopsBack = false }: {
  path: { title: string, steps: readonly string[], outcome: string }
  loopsBack?: boolean
}) {
  const nodes = loopsBack ? reworkNodes : iterationNodes
  const tone = loopsBack ? 'text-[var(--primary)]' : 'text-foreground'

  return (
    <div className={`border-t border-[var(--surface-divider)] pt-4 sm:pt-5 ${tone}`}>
      <h4 className="flex items-center gap-2 text-base font-bold sm:text-lg">
        {loopsBack ? <RotateCcw aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.7} /> : <TrendingUp aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.7} />}
        {path.title}
      </h4>
      <div className="relative mt-3">
        <ol role="list" className="grid gap-6 @[26rem]:grid-cols-3 @[26rem]:gap-7">
          {path.steps.map((step, index) => {
            const { Icon, style } = nodes[index]

            return (
              <li key={step} className="relative min-w-0">
                <div className={`flex h-full min-h-12 items-center gap-3 rounded-lg border px-3 py-2.5 @[26rem]:min-h-25 @[26rem]:flex-col @[26rem]:justify-center @[26rem]:gap-2 @[26rem]:px-2 @[26rem]:text-center ${style}`}>
                  <Icon aria-hidden="true" className="size-5 shrink-0 @[26rem]:size-6" strokeWidth={1.7} />
                  <span className="text-sm leading-snug font-semibold">{step}</span>
                </div>
                {index < path.steps.length - 1 && (
                  <ArrowRight aria-hidden="true" className="absolute top-full left-1/2 mt-1 size-4 -translate-x-1/2 rotate-90 @[26rem]:hidden" />
                )}
              </li>
            )
          })}
        </ol>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden items-center justify-items-center @[26rem]:grid @[26rem]:grid-cols-[minmax(0,1fr)_1.75rem_minmax(0,1fr)_1.75rem_minmax(0,1fr)]">
          <ArrowRight className="col-start-2 size-4" />
          <ArrowRight className="col-start-4 size-4" />
        </div>
      </div>
      {loopsBack ? (
        <>
          <div aria-hidden="true" className="relative hidden h-5 rounded-b-lg border-x border-b border-dashed border-current @[26rem]:mx-[calc((100%_-_3.5rem)/6)] @[26rem]:block">
            <ArrowUp className="absolute top-0 -left-2.5 size-5" />
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-center text-sm font-semibold">
            <RotateCcw aria-hidden="true" className="size-4 shrink-0 @[26rem]:hidden" />
            {path.outcome}
          </p>
        </>
      ) : (
        <>
          <div aria-hidden="true" className="relative mt-4 mr-1 border-t border-current @[26rem]:mt-5">
            <ArrowRight className="absolute top-1/2 -right-1.5 size-5 -translate-y-1/2" />
          </div>
          <p className="mt-3 text-center text-sm font-semibold">{path.outcome}</p>
        </>
      )}
    </div>
  )
}

export default function FirstTimeRightFlow() {
  return (
    <figure aria-labelledby="first-time-right-flow-title" className="@container min-w-0 rounded-xl border border-[var(--surface-divider)] p-4 sm:p-6">
      <figcaption id="first-time-right-flow-title" className="type-card-title mb-4">{comparison.title}</figcaption>
      <div className="grid gap-5 sm:gap-6">
        <IterationPath path={comparison.rework} loopsBack />
        <IterationPath path={comparison.iteration} />
      </div>
    </figure>
  )
}
