/** Pulsing status dot. tone: 'ok' | 'warn' | 'bad' */
export default function StatusDot({ tone = 'ok', size = 'h-2 w-2' }) {
  const bg = { ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad' }[tone]
  return (
    <span className={`relative flex ${size}`}>
      {tone === 'ok' && <span className="pulse-ring" />}
      <span className={`relative ${size} rounded-full ${bg}`} />
    </span>
  )
}
