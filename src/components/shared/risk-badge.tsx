import type { RiskLevel } from '@/types'
import { RISK_CONFIG } from '@/lib/constants'
import { Badge } from '@/components/ui/badge'

interface RiskBadgeProps {
  level: RiskLevel
}

const variantMap: Record<RiskLevel, 'destructive' | 'outline' | 'secondary'> = {
  critical: 'destructive',
  high: 'destructive',
  medium: 'outline',
  low: 'secondary',
}

export function RiskBadge({ level }: RiskBadgeProps) {
  const config = RISK_CONFIG[level]
  const variant = variantMap[level]

  return (
    <Badge
      variant={variant}
      className={level === 'medium' ? 'text-amber-600 dark:text-amber-400' : undefined}
    >
      {config.label}
    </Badge>
  )
}
