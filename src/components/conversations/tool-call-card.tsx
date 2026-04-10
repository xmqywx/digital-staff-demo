import { useState } from 'react'
import { Wrench, ChevronDown, ChevronRight, CheckCircle2, XCircle, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { ToolCall } from '@/types'

interface ToolCallCardProps {
  toolCall: ToolCall
}

const statusConfig = {
  success: { icon: CheckCircle2, label: 'Success', className: 'text-green-600 bg-green-50 dark:bg-green-950/30' },
  error: { icon: XCircle, label: 'Error', className: 'text-red-600 bg-red-50 dark:bg-red-950/30' },
  pending: { icon: Clock, label: 'Pending', className: 'text-amber-600 bg-amber-50 dark:bg-amber-950/30' },
} as const

export function ToolCallCard({ toolCall }: ToolCallCardProps) {
  const [expanded, setExpanded] = useState(false)
  const config = statusConfig[toolCall.status]
  const StatusIcon = config.icon

  return (
    <div className="rounded-lg border bg-neutral-50 p-3 dark:bg-neutral-900/50">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-2 text-left"
      >
        <Wrench className="size-3.5 text-muted-foreground shrink-0" />
        <span className="text-xs font-medium truncate flex-1">{toolCall.toolName}</span>
        <Badge variant="outline" className={config.className}>
          <StatusIcon className="size-3" />
          {config.label}
        </Badge>
        {toolCall.duration != null && (
          <span className="text-xs text-muted-foreground">{toolCall.duration}ms</span>
        )}
        {expanded ? (
          <ChevronDown className="size-3.5 text-muted-foreground shrink-0" />
        ) : (
          <ChevronRight className="size-3.5 text-muted-foreground shrink-0" />
        )}
      </button>

      {expanded && (
        <div className="mt-2 space-y-2">
          {toolCall.input && (
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mb-1">Input</p>
              <pre className="rounded bg-neutral-100 p-2 text-xs text-foreground overflow-x-auto dark:bg-neutral-800">
                {toolCall.input}
              </pre>
            </div>
          )}
          {toolCall.output && (
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mb-1">Output</p>
              <pre className="rounded bg-neutral-100 p-2 text-xs text-foreground overflow-x-auto dark:bg-neutral-800">
                {toolCall.output}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
