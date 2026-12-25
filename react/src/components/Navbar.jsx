import { Sparkles } from 'lucide-react'

const DEFAULT_LINKS = [
  { label: 'Components', href: '#c-hero' },
  { label: 'Pricing', href: '#c-pricing' },
  { label: 'Docs', href: '#' },
  { label: 'Changelog', href: '#' },
]

export default function Navbar({ brand = 'Noctly UI', badge = 'BETA', badgeVariant = 'outline', links = DEFAULT_LINKS, rightSlot }) {
  return (
    <header className="sticky top-0 z-40 border-b border-edge/70 bg-base/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan">
            <Sparkles className="h-4 w-4 text-base" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">{brand}</span>
          {badge && (
            <span
              className={
                badgeVariant === 'solid'
                  ? 'rounded-full bg-gradient-to-r from-violet to-cyan px-2 py-0.5 font-mono text-[11px] font-semibold text-base shadow-glow-badge'
                  : 'rounded-full border border-violet/40 bg-violet/10 px-2 py-0.5 font-mono text-[11px] font-medium text-violet'
              }
            >
              {badge}
            </span>
          )}
        </a>
        <div className="hidden items-center gap-5 overflow-x-auto text-sm text-dim md:flex">
          {links.map((l) =>
            l.onClick ? (
              <button
                key={l.label}
                onClick={l.onClick}
                className={l.active ? 'shrink-0 text-ink' : 'shrink-0 transition hover:text-ink'}
              >
                {l.label}
              </button>
            ) : (
              <a key={l.label} href={l.href} className={l.active ? 'shrink-0 text-ink' : 'shrink-0 transition hover:text-ink'}>
                {l.label}
              </a>
            )
          )}
        </div>
        <div className="flex items-center gap-3">
          {rightSlot ?? (
            <>
              <a href="#" className="hidden text-sm text-dim transition hover:text-ink sm:block">Sign in</a>
              <a href="#" className="rounded-lg bg-gradient-to-r from-violet to-cyan px-4 py-2 text-sm font-semibold text-base transition hover:opacity-90">
                Get started
              </a>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
