import type { ModuleStatus } from '../types'

export function StatusBadge({ status }: { status: ModuleStatus }) {
  const style = status === 'foundation' ? 'bg-teal/10 text-teal' : 'bg-mist text-muted'
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-sm font-medium ${style}`}>
      {status === 'foundation' ? 'Early layout' : 'Planned'}
    </span>
  )
}
