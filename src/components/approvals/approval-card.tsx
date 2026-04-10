import { Clock, CheckCircle2, XCircle, Timer } from 'lucide-react'
import type { Approval } from '@/types'
import { RISK_CONFIG } from '@/lib/constants'
import { RiskBadge } from '@/components/shared/risk-badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ApprovalCardProps {
  approval: Approval
  onApprove?: () => void
  onReject?: () => void
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

function minutesRemaining(timeoutAt: string): number {
  return Math.max(0, Math.floor((new Date(timeoutAt).getTime() - Date.now()) / 60000))
}

const statusConfig: Record<string, { label: string; variant: 'secondary' | 'outline' | 'destructive' }> = {
  approved: { label: 'Approved', variant: 'secondary' },
  rejected: { label: 'Rejected', variant: 'destructive' },
  timeout:  { label: 'Timed Out', variant: 'outline' },
}

export function ApprovalCard({ approval, onApprove, onReject }: ApprovalCardProps) {
  const { borderClass } = RISK_CONFIG[approval.riskLevel]
  const isPending = approval.status === 'pending'
  const resolved = !isPending && statusConfig[approval.status]

  return (
    <Card className={cn('gap-3', borderClass)}>
      <CardContent className="space-y-3">
        {/* Top row */}
        <div className="flex items-center justify-between gap-2">
          <RiskBadge level={approval.riskLevel} />
          <span className="text-xs text-muted-foreground">{timeAgo(approval.createdAt)}</span>
        </div>

        {/* Digital human name */}
        <p className="text-sm font-medium">{approval.digitalHumanName}</p>

        {/* Code block */}
        <div className="rounded-md bg-neutral-950 p-3 font-mono text-sm text-neutral-50 space-y-1">
          <div>Tool: {approval.toolName}</div>
          <div className="text-neutral-400 break-all">{approval.toolInput}</div>
        </div>

        {/* Context summary */}
        <p className="text-sm text-muted-foreground italic">{approval.contextSummary}</p>

        {/* Actions (pending only) */}
        {isPending && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              size="sm"
              onClick={onApprove}
            >
              Approve
            </Button>
            <Button variant="destructive" size="sm" onClick={onReject}>
              Reject
            </Button>
            <Button variant="outline" size="sm">
              Modify
            </Button>
            <Button variant="ghost" size="sm">
              View Full
            </Button>
          </div>
        )}

        {/* Timer (pending only) */}
        {isPending && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3.5 shrink-0" />
            <span>Auto-reject in {minutesRemaining(approval.timeoutAt)} minutes</span>
          </div>
        )}

        {/* Resolved state */}
        {resolved && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              {approval.status === 'approved' ? (
                <CheckCircle2 className="size-4 text-green-500 shrink-0" />
              ) : (
                <XCircle className="size-4 text-destructive shrink-0" />
              )}
              <Badge variant={resolved.variant}>{resolved.label}</Badge>
              {approval.decidedBy && (
                <span className="text-xs text-muted-foreground">by {approval.decidedBy}</span>
              )}
            </div>
            {approval.decisionNote && (
              <p className="text-xs text-muted-foreground pl-6">{approval.decisionNote}</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
