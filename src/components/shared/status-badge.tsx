import type { RuntimeStatus } from '@/types'
import { STATUS_CONFIG } from '@/lib/constants'

interface StatusBadgeProps {
  status: RuntimeStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${config.color}`}>
      <span className={`inline-block size-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  )
}
