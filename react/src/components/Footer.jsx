import { Sparkles, ArrowUpRight } from 'lucide-react'
import StatusDot from './StatusDot'

export function ApiStatusCard({
  label = 'All systems operational',
  latency = '142 ms',
  uptime = '99.98%',
  statusUrl = 'status.example.com',
}) {
  return (
    <div className="h-fit rounded-xl border border-edge bg-panel p-4">
      <div className="flex items-center gap-2.5">
        <StatusDot size="h-2.5 w-2.5" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="mt-3 space-y-1.5 font-mono text-[11px] text-dim">
        <div className="flex justify-between"><span>API latency</span><span className="text-ok">{latency}</span></div>
        <div className="flex justify-between"><span>Uptime, 90 days</span><span className="text-ok">{uptime}</span></div>
      </div>
      <a href="#" className="mt-3 inline-flex items-center gap-1 text-xs text-cyan transition hover:opacity-80">
        {statusUrl} <ArrowUpRight className="h-3 w-3" />
      </a>
    </div>
  )
}

export default function Footer({ brand = 'Noctly UI' }) {
  return (
    <footer className="border-t border-edge/70 bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan">
                <Sparkles className="h-3.5 w-3.5 text-base" />
              </span>
              <span className="font-display font-semibold">{brand}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-dim">
              AI-native components for products that stream, count tokens and hit rate limits.
            </p>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-dim">Product</p>
            <ul className="space-y-2 text-sm text-ink/80">
              <li><a href="#" className="transition hover:text-ink">Components</a></li>
              <li><a href="#" className="transition hover:text-ink">Pro kit</a></li>
              <li><a href="#" className="transition hover:text-ink">Changelog</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-dim">Resources</p>
            <ul className="space-y-2 text-sm text-ink/80">
              <li><a href="#" className="transition hover:text-ink">Docs</a></li>
              <li><a href="#" className="transition hover:text-ink">License</a></li>
            </ul>
          </div>
          <ApiStatusCard />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-edge/70 pt-6 font-mono text-xs text-dim sm:flex-row">
          <span>© 2026 {brand}</span>
          <span>Built with the kit itself</span>
        </div>
      </div>
    </footer>
  )
}
