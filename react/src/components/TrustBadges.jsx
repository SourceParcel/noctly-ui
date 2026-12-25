import { BrainCircuit, Sparkles, Cpu, Server } from 'lucide-react'

const DEFAULT_MODELS = [
  { label: 'Fast model', Icon: BrainCircuit, iconClass: 'text-violet' },
  { label: 'Smart model', Icon: Sparkles, iconClass: 'text-cyan' },
  { label: 'Open model', Icon: Cpu, iconClass: 'text-ok' },
]

export default function TrustBadges({ models = DEFAULT_MODELS, ownModelLabel = 'Your own model' }) {
  return (
    <section className="border-b border-edge/70 bg-panel/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-5 py-8">
        <span className="mr-2 font-mono text-xs uppercase tracking-widest text-dim">Powered by</span>
        {models.map(({ label, Icon, iconClass }) => (
          <span key={label} className="flex items-center gap-2 rounded-full border border-edge bg-panel px-4 py-2 text-sm text-ink/90 transition hover:border-violet/50">
            <Icon className={`h-4 w-4 ${iconClass}`} /> {label}
          </span>
        ))}
        {ownModelLabel && (
          <span className="flex items-center gap-2 rounded-full border border-dashed border-edge px-4 py-2 text-sm text-dim">
            <Server className="h-4 w-4" /> {ownModelLabel}
          </span>
        )}
      </div>
    </section>
  )
}
