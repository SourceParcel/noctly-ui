import { useState } from 'react'
import { ArrowUp, Zap } from 'lucide-react'
import { useAutogrow } from '../hooks/useAutogrow'
import StatusDot from './StatusDot'

export default function Hero({ maxChars = 500, onSubmit }) {
  const [value, setValue] = useState('')
  const [echo, setEcho] = useState('')
  const { ref, resize, reset } = useAutogrow(160)

  const send = () => {
    const text = value.trim()
    if (!text) return
    setEcho(`→ queued: "${text.slice(0, 80)}" · this is where your onboarding starts`)
    onSubmit?.(text)
    setValue('')
    reset()
  }

  return (
    <section id="c-hero" className="noise relative overflow-hidden border-b border-edge/70">
      <div className="blob-a" />
      <div className="blob-b" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 text-center md:py-32">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-edge bg-panel/70 px-3.5 py-1.5 font-mono text-xs text-dim">
          <StatusDot />
          10 free components · dark-first · free for any project
        </p>
        <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
          Ship your AI product<br />with <span className="grad-text">AI-native UI</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-dim md:text-lg">
          Streaming text, token counters, model pickers, rate-limit states.
          Components built for how AI products actually work — not a generic SaaS kit with a sparkle icon glued on.
        </p>

        {/* prompt input as CTA */}
        <div className="grad-border mx-auto mt-10 max-w-xl rounded-2xl bg-panel/90 p-2 text-left shadow-2xl shadow-violet/10">
          <div className="flex items-end gap-2">
            <textarea
              ref={ref}
              rows={1}
              value={value}
              maxLength={maxChars}
              placeholder="Try it: describe the AI app you're building…"
              aria-label="Describe the AI app you're building"
              onChange={(e) => { setValue(e.target.value); resize() }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
              className="max-h-40 min-h-[48px] w-full resize-none bg-transparent px-3 py-3 text-sm text-ink placeholder-dim/70 outline-none"
            />
            <button
              onClick={send}
              aria-label="Send"
              className="mb-1 mr-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-base transition hover:opacity-90"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center justify-between border-t border-edge/70 px-3 py-2">
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-dim">
              <Zap className="h-3 w-3 text-cyan" /> fast · smart · your model
            </span>
            <span className="font-mono text-[11px] text-dim">
              <span className={value.length > maxChars * 0.9 ? 'text-warn' : ''}>{value.length}</span>/{maxChars}
            </span>
          </div>
        </div>
        {echo && <p className="mx-auto mt-4 max-w-xl font-mono text-xs text-cyan">{echo}</p>}
      </div>
    </section>
  )
}
