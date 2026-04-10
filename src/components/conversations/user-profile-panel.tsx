import { User, CheckCircle2, XCircle, Clock, HandMetal } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { Conversation, ToolCall } from '@/types'

interface UserProfilePanelProps {
  conversation: Conversation
}

const sentimentConfig = {
  positive: { label: 'Positive', variant: 'default' as const, className: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400' },
  neutral: { label: 'Neutral', variant: 'secondary' as const, className: '' },
  negative: { label: 'Negative', variant: 'destructive' as const, className: '' },
} as const

const statusConfig = {
  active: { label: 'Active', variant: 'default' as const },
  ended: { label: 'Ended', variant: 'secondary' as const },
  human_takeover: { label: 'Human Takeover', variant: 'destructive' as const },
} as const

const toolStatusIcon = {
  success: CheckCircle2,
  error: XCircle,
  pending: Clock,
} as const

export function UserProfilePanel({ conversation }: UserProfilePanelProps) {
  const channelLabel = CHANNEL_CONFIG[conversation.channelType]?.label ?? conversation.channelType
  const statusCfg = statusConfig[conversation.status]
  const sentimentCfg = conversation.sentiment ? sentimentConfig[conversation.sentiment] : null

  // Collect all tool calls across all messages
  const allToolCalls: ToolCall[] = conversation.messages.flatMap((m) => m.toolCalls ?? [])

  return (
    <div className="w-80 shrink-0 border-l p-4 overflow-y-auto space-y-5 hidden lg:block">
      {/* User Profile */}
      <div>
        <h3 className="text-sm font-semibold mb-3">User Profile</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full bg-muted">
              <User className="size-4 text-muted-foreground" />
            </div>
            <span className="text-sm font-medium">{conversation.userName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ChannelIcon channel={conversation.channelType} size={14} />
            <span>{channelLabel}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            First seen: {formatDate(conversation.startedAt)}
          </p>
          <p className="text-xs text-muted-foreground">
            Messages: {conversation.messageCount}
          </p>
        </div>
      </div>

      <Separator />

      {/* AI Summary */}
      <div>
        <h3 className="text-sm font-semibold mb-3">AI Summary</h3>
        <div className="space-y-2">
          {conversation.topic && (
            <div>
              <p className="text-xs text-muted-foreground">Topic</p>
              <p className="text-sm">{conversation.topic}</p>
            </div>
          )}
          {sentimentCfg && (
            <div className="flex items-center gap-2">
              <p className="text-xs text-muted-foreground">Sentiment</p>
              <Badge variant={sentimentCfg.variant} className={sentimentCfg.className}>
                {sentimentCfg.label}
              </Badge>
            </div>
          )}
          <div className="flex items-center gap-2">
            <p className="text-xs text-muted-foreground">Status</p>
            <Badge variant={statusCfg.variant}>{statusCfg.label}</Badge>
          </div>
        </div>
      </div>

      <Separator />

      {/* Tool Calls */}
      {allToolCalls.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3">Tool Calls</h3>
          <div className="space-y-1.5">
            {allToolCalls.map((tc) => {
              const Icon = toolStatusIcon[tc.status]
              return (
                <div key={tc.id} className="flex items-center gap-2 text-sm">
                  <Icon className={`size-3.5 shrink-0 ${
                    tc.status === 'success' ? 'text-green-600' :
                    tc.status === 'error' ? 'text-red-600' : 'text-amber-600'
                  }`} />
                  <span className="truncate text-xs">{tc.toolName}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {allToolCalls.length > 0 && <Separator />}

      {/* Take Over */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => toast.success('You have taken over this conversation')}
      >
        <HandMetal className="size-4 mr-2" />
        Take Over
      </Button>
    </div>
  )
}
