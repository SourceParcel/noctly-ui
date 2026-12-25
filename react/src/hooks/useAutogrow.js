import { useCallback, useRef } from 'react'

/** Auto-growing textarea: attach `ref`, call `resize()` on change, `reset()` after send. */
export function useAutogrow(maxPx = 192) {
  const ref = useRef(null)

  const resize = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, maxPx) + 'px'
  }, [maxPx])

  const reset = useCallback(() => {
    if (ref.current) ref.current.style.height = 'auto'
  }, [])

  return { ref, resize, reset }
}
