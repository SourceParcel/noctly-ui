import { useEffect, useState } from 'react'
import { RotateCw } from 'lucide-react'

const DEFAULT_TEXT =
  'Streaming keeps users engaged during long generations. Render tokens as they arrive, keep the cursor blinking, and let people stop or regenerate at any point — perceived speed matters more than raw latency.'

/** JS word-by-word stream with blinking cursor. Restart via the Replay button or the `run` prop. */
export function StreamedParagraph({ text = DEFAULT_TEXT, run = 0 }) {
  const [output, setOutput] = useState('')

  useEffect(() => {
    setOutput('')
    const words = text.split(' ')
    let i = 0
    let timer
    const tick = () => {
      if (i >= words.length) return
      const chunk = (i ? ' ' : '') + words[i]
      i += 1
      setOutput((prev) => prev + chunk)
      timer = setTimeout(tick, 40 + Math.random() * 90)
    }
    tick()
    return () => clearTimeout(timer)
  }, [text, run])

  return (
    <p className="min-h-[96px] text-sm leading-relaxed text-ink/90">
      <span>{output}</span>
      <span className="cursor" />
    </p>
  )
}

export default function StreamingText() {
  const [run, setRun] = useState(0)
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-edge bg-panel p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-dim">JS · token-by-token</span>
          <button
            onClick={() => setRun((r) => r + 1)}
            className="flex items-center gap-1.5 rounded-lg border border-edge px-3 py-1.5 text-xs text-dim transition hover:border-violet/50 hover:text-ink"
          >
            <RotateCw className="h-3 w-3" /> Replay
          </button>
        </div>
        <StreamedParagraph run={run} />
      </div>
      <div className="rounded-2xl border border-edge bg-panel p-6">
        <div className="mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-dim">CSS-only · steps() typewriter</span>
        </div>
        <p className="min-h-[96px] font-mono text-sm text-cyan">
          <span className="css-typewriter">Generating response… analyzing 12,480 tokens</span>
        </p>
      </div>
    </div>
  )
}
