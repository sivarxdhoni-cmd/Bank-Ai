import { useHealth } from '../hooks/useHealth'

export function ApiStatus() {
  const { health, retry } = useHealth()
  const dot = { checking: 'bg-amber-500', online: 'bg-emerald-600', offline: 'bg-red-600' }[health.state]
  return (
    <div className="flex items-center gap-2 text-sm text-muted" role="status">
      <span className={`size-2.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
      {health.state === 'checking' && 'Checking server…'}
      {health.state === 'online' && `Server connected (v${health.data.version})`}
      {health.state === 'offline' && (
        <>
          Server unreachable
          <button type="button" onClick={retry} className="font-semibold text-teal underline">Retry</button>
        </>
      )}
    </div>
  )
}
