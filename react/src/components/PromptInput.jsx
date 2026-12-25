import { useState } from 'react'
import { Paperclip, Mic, ArrowUp } from 'lucide-react'
import { useAutogrow } from '../hooks/useAutogrow'

export default function PromptInput({
  maxChars = 2000,
  placeholder = 'Message the model… (Shift+Enter for a new line)',
  onSend,
}) {
  const [value, setValue] = useState('')
  const { ref, resize, reset } = useAutogrow(192)
  const empty = value.trim().length === 0
  const nearLimit = value.length > maxChars * 0.9

  const send = () => {
    if (empty) return
    onSend?.(value.trim())
    setValue('')
    reset()
  }

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-edge bg-panel p-2 transition focus-within:border-violet/50 focus-within:shadow-glow-violet">
      <textarea
        ref={ref}
        rows={1}
        value={value}
        maxLength={maxChars}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => { setValue(e.target.value); resize() }}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
        className="max-h-48 min-h-[52px] w-full resize-none bg-transparent px-4 py-3.5 text-sm text-ink placeholder-dim/70 outline-none"
      />
      <div className="flex items-center justify-between px-2 pb-1">
        <div className="flex items-center gap-1">
          <button className="grid h-8 w-8 place-items-center rounded-lg text-dim transition hover:bg-raised hover:text-ink" aria-label="Attach file">
            <Paperclip className="h-4 w-4" />
          </button>
          <button className="grid h-8 w-8 place-items-center rounded-lg text-dim transition hover:bg-raised hover:text-ink" aria-label="Voice input">
            <Mic className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-dim">
            <span className={nearLimit ? 'text-warn' : 'text-ink/80'}>{value.length}</span> / {maxChars}
          </span>
          <button
            disabled={empty}
            onClick={send}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet to-cyan px-4 py-2 text-sm font-semibold text-base transition enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Send <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
