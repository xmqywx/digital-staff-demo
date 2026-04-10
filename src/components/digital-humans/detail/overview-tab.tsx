import { Link } from 'react-router-dom'
import { MessageSquare, MessagesSquare, Clock, Star, Copy, ScrollText, MessageCircle } from 'lucide-react'
import type { DigitalHuman } from '@/types'
import { mockConversations } from '@/data/conversations'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { StatCard } from '@/components/shared/stat-card'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface OverviewTabProps {
  digitalHuman: DigitalHuman
  onSwitchToLogs: () => void
}

function timeAgo(dateStr: string): string {
  const now = new Date('2026-04-10T10:00:00Z')
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffH = Math.floor(diffMin / 60)
  if (diffH < 24) return `${diffH}h ago`
  const diffD = Math.floor(diffH / 24)
  return `${diffD}d ago`
}

export function OverviewTab({ digitalHuman, onSwitchToLogs }: OverviewTabProps) {
  const conversations = mockConversations
    .filter((c) => c.digitalHumanId === digitalHuman.id)
    .slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Conversations"
          value={digitalHuman.totalConversations.toLocaleString()}
          icon={MessageSquare}
        />
        <StatCard
          title="Today's Messages"
          value={digitalHuman.todayConversations}
          icon={MessagesSquare}
        />
        <StatCard
          title="Avg Response Time"
          value={`${(digitalHuman.avgResponseTime * 1000).toFixed(0)}ms`}
          icon={Clock}
        />
        <StatCard
          title="Satisfaction Score"
          value={`${digitalHuman.satisfactionScore}/5`}
          icon={Star}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          {conversations.length === 0 ? (
            <p className="text-sm text-muted-foreground">No conversations yet.</p>
          ) : (
            <div className="space-y-3">
              {conversations.map((conv) => (
                <Link
                  key={conv.id}
                  to={`/conversations/${conv.id}`}
                  className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-muted-foreground">
                      <ChannelIcon channel={conv.channelType} size={14} />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{conv.userName}</span>
                      <span className="text-xs text-muted-foreground">
                        {CHANNEL_CONFIG[conv.channelType].label}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {conv.lastMessage}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {timeAgo(conv.lastMessageAt)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button render={<Link to={`/digital-humans/${digitalHuman.id}/chat`} />}>
          <MessageCircle className="size-4" />
          Chat
        </Button>
        <Button variant="outline">
          <Copy className="size-4" />
          Duplicate
        </Button>
        <Button variant="outline" onClick={onSwitchToLogs}>
          <ScrollText className="size-4" />
          View Logs
        </Button>
      </div>
    </div>
  )
}
