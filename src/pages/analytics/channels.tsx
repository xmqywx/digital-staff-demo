import { NavLink, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { CHANNEL_CONFIG } from '@/lib/constants'
import type { ChannelType } from '@/types'

const analyticsNavItems = [
  { label: 'Overview', to: '/analytics' },
  { label: 'Performance', to: '/analytics/performance' },
  { label: 'Channels', to: '/analytics/channels' },
  { label: 'Insights', to: '/analytics/insights' },
  { label: 'Busiest Time', to: '/analytics/busiest-time' },
  { label: 'Costs', to: '/analytics/costs' },
]

const channelData: {
  channel: ChannelType
  messages: number
  conversations: number
  avgResponseTime: number
  growth: number
}[] = [
  { channel: 'web', messages: 12400, conversations: 4500, avgResponseTime: 1.1, growth: 15 },
  { channel: 'telegram', messages: 8900, conversations: 3200, avgResponseTime: 1.4, growth: 22 },
  { channel: 'whatsapp', messages: 5100, conversations: 1800, avgResponseTime: 1.8, growth: 8 },
  { channel: 'slack', messages: 3800, conversations: 1400, avgResponseTime: 0.9, growth: 12 },
  { channel: 'discord', messages: 1700, conversations: 620, avgResponseTime: 1.6, growth: 35 },
  { channel: 'email', messages: 980, conversations: 340, avgResponseTime: 4.2, growth: 5 },
  { channel: 'sms', messages: 520, conversations: 180, avgResponseTime: 2.0, growth: -3 },
]

export default function ChannelsPage() {
  const location = useLocation()

  return (
    <PageTransition>
      <PageHeader
        title="Analytics"
        description="Track performance and usage across your digital humans."
      />

      <div className="mt-4 flex gap-1 border-b border-border overflow-x-auto">
        {analyticsNavItems.map((item) => {
          const isActive =
            item.to === '/analytics'
              ? location.pathname === '/analytics'
              : location.pathname.startsWith(item.to)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/analytics'}
              className={`shrink-0 px-3 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                isActive
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </NavLink>
          )
        })}
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Channel Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel</TableHead>
                  <TableHead className="text-right">Messages</TableHead>
                  <TableHead className="text-right">Conversations</TableHead>
                  <TableHead className="text-right">Avg Response Time</TableHead>
                  <TableHead className="text-right">Growth</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {channelData.map((row) => (
                  <TableRow key={row.channel}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <ChannelIcon channel={row.channel} size={16} />
                        <span className="font-medium">
                          {CHANNEL_CONFIG[row.channel].label}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {row.messages.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {row.conversations.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">{row.avgResponseTime}s</TableCell>
                    <TableCell className="text-right">
                      <span
                        className={
                          row.growth >= 0
                            ? 'text-green-600'
                            : 'text-red-600'
                        }
                      >
                        {row.growth >= 0 ? '+' : ''}
                        {row.growth}%
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}
