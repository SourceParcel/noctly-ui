import { Check } from 'lucide-react'

const DEFAULT_PLAN = {
  name: 'Builder',
  tag: 'POPULAR',
  tagline: 'For shipping your first AI product',
  price: '$29',
  period: '/month',
  credits: { label: 'Monthly credits', amount: '2,000,000 tokens', usedPct: 62, note: '1.24M used · resets in 11 days' },
  features: [
    'All models, fast and smart',
    'Overage at $0.90 / 100K tokens',
    '3 API keys · 2 seats',
    'Email support',
  ],
  cta: 'Start 7-day trial',
  footnote: 'No card required',
}

export default function PricingCard({ plan = DEFAULT_PLAN }) {
  return (
    <div className="grad-border mx-auto max-w-sm rounded-2xl bg-panel p-7">
      <div className="mb-1 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
        {plan.tag && (
          <span className="rounded-full bg-violet/15 px-2.5 py-1 font-mono text-[11px] font-medium text-violet">{plan.tag}</span>
        )}
      </div>
      <p className="text-sm text-dim">{plan.tagline}</p>
      <p className="mt-5 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold tracking-tight">{plan.price}</span>
        <span className="text-sm text-dim">{plan.period}</span>
      </p>
      {plan.credits && (
        <div className="mt-5 rounded-xl bg-raised p-4">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-dim">{plan.credits.label}</span>
            <span className="text-cyan">{plan.credits.amount}</span>
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-edge">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
              style={{ width: `${plan.credits.usedPct}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-[11px] text-dim">{plan.credits.note}</p>
        </div>
      )}
      <ul className="mt-5 space-y-2.5 text-sm text-ink/90">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5">
            <Check className="h-4 w-4 shrink-0 text-ok" /> {f}
          </li>
        ))}
      </ul>
      <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet to-cyan py-3 text-sm font-semibold text-base transition hover:opacity-90 hover:shadow-glow-violet">
        {plan.cta}
      </button>
      {plan.footnote && <p className="mt-3 text-center font-mono text-[11px] text-dim">{plan.footnote}</p>}
    </div>
  )
}
