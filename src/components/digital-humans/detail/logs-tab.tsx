import { useState } from 'react'
import type { DigitalHuman } from '@/types'
import { mockConversations } from '@/data/conversations'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table'

interface LogsTabProps {
  digitalHuman: DigitalHuman
}

const mockToolExecutions = [
  { id: 'te-1', timestamp: '2026-04-10T08:42:00Z', tool: 'web_search', status: 'success' as const, duration: '230ms' },
  { id: 'te-2', timestamp: '2026-04-10T08:30:00Z', tool: 'email_compose', status: 'success' as const, duration: '450ms' },
  { id: 'te-3', timestamp: '2026-04-10T07:45:00Z', tool: 'social_publish', status: 'success' as const, duration: '1200ms' },
  { id: 'te-4', timestamp: '2026-04-10T07:15:00Z', tool: 'web_search', status: 'success' as const, duration: '180ms' },
  { id: 'te-5', timestamp: '2026-04-10T06:50:00Z', tool: 'email_send', status: 'error' as const, duration: '3400ms' },
  { id: 'te-6', timestamp: '2026-04-09T16:30:00Z', tool: 'http_request', status: 'success' as const, duration: '320ms' },
  { id: 'te-7', timestamp: '2026-04-09T15:00:00Z', tool: 'knowledge_search', status: 'success' as const, duration: '90ms' },
  { id: 'te-8', timestamp: '2026-04-09T14:20:00Z', tool: 'web_search', status: 'pending' as const, duration: '--' },
  { id: 'te-9', timestamp: '2026-04-09T12:00:00Z', tool: 'calendar_manage', status: 'success' as const, duration: '150ms' },
  { id: 'te-10', timestamp: '2026-04-09T10:30:00Z', tool: 'translate', status: 'success' as const, duration: '280ms' },
]

function statusBadgeVariant(status: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case 'active': return 'default'
    case 'ended': return 'secondary'
    case 'human_takeover': return 'outline'
    case 'success': return 'secondary'
    case 'error': return 'destructive'
    case 'pending': return 'outline'
    default: return 'secondary'
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function LogsTab({ digitalHuman }: LogsTabProps) {
  const [subTab, setSubTab] = useState('conversations')
  const conversations = mockConversations.filter(
    (c) => c.digitalHumanId === digitalHuman.id
  )

  return (
    <div className="space-y-6">
      <Tabs value={subTab} onValueChange={(val) => setSubTab(val as string)}>
        <TabsList>
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="tools">Tool Executions</TabsTrigger>
        </TabsList>

        <TabsContent value="conversations" className="pt-4">
          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Messages</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {conversations.map((conv) => (
                    <TableRow key={conv.id}>
                      <TableCell className="font-medium">{conv.userName}</TableCell>
                      <TableCell>{CHANNEL_CONFIG[conv.channelType].label}</TableCell>
                      <TableCell>{conv.messageCount}</TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant(conv.status)}>
                          {conv.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(conv.lastMessageAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                  {conversations.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                        No conversations found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tools" className="pt-4">
          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Tool</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockToolExecutions.map((exec) => (
                    <TableRow key={exec.id}>
                      <TableCell className="text-muted-foreground">
                        {formatDate(exec.timestamp)}
                      </TableCell>
                      <TableCell className="font-mono text-sm">{exec.tool}</TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant(exec.status)}>
                          {exec.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{exec.duration}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
