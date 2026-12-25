import { Sparkles } from 'lucide-react'

export default function ThinkingSkeleton({ meta = 'model is thinking · 2.4s' }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-edge bg-panel p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan opacity-70">
          <Sparkles className="h-4 w-4 text-base" />
        </span>
        <div className="w-full max-w-md">
          <div className="mb-3 flex h-9 w-24 items-center justify-center gap-1.5 rounded-2xl rounded-tl-sm bg-raised">
            <span className="dot" /><span className="dot" /><span className="dot" />
          </div>
          <div className="space-y-2.5">
            <div className="shimmer h-3.5 w-full rounded" />
            <div className="shimmer h-3.5 w-[92%] rounded" />
            <div className="shimmer h-3.5 w-[74%] rounded" />
          </div>
          <p className="mt-3 font-mono text-[11px] text-dim">{meta}</p>
        </div>
      </div>
    </div>
  )
}
