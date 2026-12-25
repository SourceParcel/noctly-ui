import { useCallback, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'

/** Local toast state manager. Usage: const { toasts, push, dismiss } = useToasts() */
export function useToasts(ttl = 4200) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const push = useCallback((toast = {}) => {
    const id = ++idRef.current
    setToasts((t) => [...t, { id, ...toast }])
    setTimeout(() => dismiss(id), ttl)
  }, [dismiss, ttl])

  return { toasts, push, dismiss }
}

export function Toast({ title = 'Generation complete', meta = '1,842 tokens · 3.1s · smart-model', onDismiss }) {
  return (
    <div className="toast-enter w-80 overflow-hidden rounded-xl border border-edge bg-raised shadow-2xl shadow-black/50">
      <div className="flex items-start gap-3 p-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ok/15">
          <Check className="h-4 w-4 text-ok" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 font-mono text-[11px] text-dim">{meta}</p>
        </div>
        <button onClick={onDismiss} className="text-dim transition hover:text-ink" aria-label="Dismiss">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="toast-bar h-0.5 bg-gradient-to-r from-violet to-cyan" />
    </div>
  )
}

/** Fixed-position stack. Render once near the app root. */
export function ToastViewport({ toasts, onDismiss }) {
  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2"
      role="status"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((t) => (
        <Toast key={t.id} title={t.title} meta={t.meta} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  )
}
