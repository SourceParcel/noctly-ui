import { Sparkles } from 'lucide-react'

export function UserBubble({ children, initials = 'JL', meta = 'you' }) {
  return (
    <div className="flex items-start justify-end gap-3">
      <div className="max-w-[80%]">
        <div className="rounded-2xl rounded-tr-sm bg-raised px-4 py-3 text-sm leading-relaxed">{children}</div>
        <p className="mt-1.5 text-right font-mono text-[11px] text-dim">{meta}</p>
      </div>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-raised font-mono text-xs font-semibold text-cyan ring-1 ring-edge">
        {initials}
      </span>
    </div>
  )
}

export function AssistantBubble({ children, meta = 'assistant' }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan ring-1 ring-violet/30">
        <Sparkles className="h-4 w-4 text-base" />
      </span>
      <div className="max-w-[80%]">
        <div className="grad-border rounded-2xl rounded-tl-sm bg-panel px-4 py-3 text-sm leading-relaxed text-ink/90">{children}</div>
        <div className="mt-1.5 font-mono text-[11px] text-dim">{meta}</div>
      </div>
    </div>
  )
}

/** Demo pair used by the showcase */
export default function ChatBubbles() {
  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-edge bg-panel p-6">
      <UserBubble meta="you · 14:02">
        Explain what a context window is, in one paragraph.
      </UserBubble>
      <AssistantBubble meta="smart-model · 14:02 · 184 tokens">
        A context window is the amount of text a model can "see" at once — your prompt, the
        conversation so far, and any documents you attach. Everything outside it is invisible to
        the model, which is why long chats eventually forget early details.
      </AssistantBubble>
    </div>
  )
}
