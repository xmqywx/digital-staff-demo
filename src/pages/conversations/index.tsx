import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useConversationsStore } from '@/stores/conversations'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { timeAgo } from '@/lib/utils'
import { PageHeader } from '@/components/shared/page-header'
import { PageTransition } from '@/components/shared/page-transition'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import type { ChannelType } from '@/types'

type ConvStatus = 'all' | 'active' | 'ended' | 'human_takeover'

const STATUS_OPTIONS: { value: ConvStatus; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'ended', label: 'Ended' },
  { value: 'human_takeover', label: 'Human Takeover' },
]

const statusBadge: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' }> = {
  active: { label: 'Active', variant: 'default' },
  ended: { label: 'Ended', variant: 'secondary' },
  human_takeover: { label: 'Takeover', variant: 'destructive' },
}

export default function ConversationsPage() {
  const navigate = useNavigate()
  const { conversations } = useConversationsStore()

  const [digitalHumanFilter, setDigitalHumanFilter] = useState('all')
  const [channelFilter, setChannelFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<ConvStatus>('all')
  const [search, setSearch] = useState('')

  const digitalHumanNames = useMemo(
    () => [...new Set(conversations.map((c) => c.digitalHumanName))],
    [conversations]
  )

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return conversations.filter((c) => {
      if (digitalHumanFilter !== 'all' && c.digitalHumanName !== digitalHumanFilter) return false
      if (channelFilter !== 'all' && c.channelType !== channelFilter) return false
      if (statusFilter !== 'all' && c.status !== statusFilter) return false
      if (q && !c.userName.toLowerCase().includes(q) && !c.lastMessage.toLowerCase().includes(q)) return false
      return true
    })
  }, [conversations, digitalHumanFilter, channelFilter, statusFilter, search])

  return (
    <PageTransition>
      <div className="space-y-6">
        <PageHeader title="Conversations" />

        {/* Filter bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {/* Digital Human filter */}
          <Select value={digitalHumanFilter} onValueChange={(v) => setDigitalHumanFilter(v ?? 'all')}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Digital Humans" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Digital Humans</SelectItem>
              {digitalHumanNames.map((name) => (
                <SelectItem key={name} value={name}>{name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Channel filter */}
          <Select value={channelFilter} onValueChange={(v) => setChannelFilter(v ?? 'all')}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Channels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Channels</SelectItem>
              {(Object.entries(CHANNEL_CONFIG) as [ChannelType, { label: string }][]).map(([key, cfg]) => (
                <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Status filter */}
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter((v ?? 'all') as ConvStatus)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Search */}
          <div className="relative sm:ml-auto">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
            <Input
              className="w-full sm:w-56 pl-8 text-sm"
              placeholder="Search user or message..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center text-muted-foreground">
            <p className="text-sm font-medium">No conversations found</p>
            <p className="mt-1 text-xs">Try adjusting your filters.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Digital Human</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Last Message</TableHead>
                <TableHead>Messages</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((conv) => {
                const channelCfg = CHANNEL_CONFIG[conv.channelType]
                const sBadge = statusBadge[conv.status]
                return (
                  <TableRow
                    key={conv.id}
                    className="cursor-pointer"
                    onClick={() => navigate(`/conversations/${conv.id}`)}
                  >
                    <TableCell className="font-medium">{conv.digitalHumanName}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <ChannelIcon channel={conv.channelType} size={14} />
                        <span className="text-xs">{channelCfg.label}</span>
                      </span>
                    </TableCell>
                    <TableCell>{conv.userName}</TableCell>
                    <TableCell className="max-w-[200px]">
                      <span className="truncate block text-muted-foreground text-xs">
                        {conv.lastMessage.length > 50
                          ? conv.lastMessage.slice(0, 50) + '...'
                          : conv.lastMessage}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{conv.messageCount}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={sBadge.variant}>{sBadge.label}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {timeAgo(conv.lastMessageAt)}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </PageTransition>
  )
}
