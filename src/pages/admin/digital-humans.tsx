import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatNumber, formatDate } from '@/lib/utils'
import { mockAdminDigitalHumans } from '@/data/admin'

const runtimeStatusDot: Record<string, string> = {
  running: 'bg-green-500',
  idle: 'bg-amber-500',
  starting: 'bg-blue-500 animate-pulse',
  stopped: 'bg-neutral-400',
  error: 'bg-red-500',
}

const runtimeStatusColor: Record<string, string> = {
  running: 'text-green-600',
  idle: 'text-amber-600',
  starting: 'text-blue-600',
  stopped: 'text-neutral-500',
  error: 'text-red-600',
}

export default function AdminDigitalHumansPage() {
  const [search, setSearch] = useState('')
  const [tenantFilter, setTenantFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')

  const tenantOptions = useMemo(() => {
    const unique = new Map<string, string>()
    for (const dh of mockAdminDigitalHumans) {
      unique.set(dh.tenantId, dh.tenantName)
    }
    return Array.from(unique.entries()).map(([id, name]) => ({ id, name }))
  }, [])

  const statuses = useMemo(() => {
    const set = new Set<string>()
    for (const dh of mockAdminDigitalHumans) {
      set.add(dh.runtimeStatus)
    }
    return Array.from(set)
  }, [])

  const filtered = useMemo(() => {
    let result = [...mockAdminDigitalHumans]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter((dh) => dh.name.toLowerCase().includes(q))
    }

    if (tenantFilter !== 'all') {
      result = result.filter((dh) => dh.tenantId === tenantFilter)
    }

    if (statusFilter !== 'all') {
      result = result.filter((dh) => dh.runtimeStatus === statusFilter)
    }

    if (sourceFilter !== 'all') {
      result = result.filter((dh) => dh.source === sourceFilter)
    }

    return result
  }, [search, tenantFilter, statusFilter, sourceFilter])

  return (
    <PageTransition>
      <PageHeader title="All Digital Humans" description="Global view of digital humans across all tenants." />

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={tenantFilter} onValueChange={(v) => setTenantFilter(v ?? 'all')}>
            <SelectTrigger>
              <SelectValue placeholder="Tenant" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tenants</SelectItem>
              {tenantOptions.map((t) => (
                <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'all')}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {statuses.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sourceFilter} onValueChange={(v) => setSourceFilter(v ?? 'all')}>
            <SelectTrigger>
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="created">Created</SelectItem>
              <SelectItem value="marketplace">Marketplace</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Tenant</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead className="text-right">Channels</TableHead>
                  <TableHead className="text-right">Today's Conversations</TableHead>
                  <TableHead className="text-right">Today's Credits</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((dh) => (
                  <TableRow key={dh.id}>
                    <TableCell className="font-medium">{dh.name}</TableCell>
                    <TableCell>
                      <Link
                        to={`/admin/tenants/${dh.tenantId}`}
                        className="text-sm hover:underline text-primary"
                      >
                        {dh.tenantName}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${runtimeStatusColor[dh.runtimeStatus] ?? 'text-neutral-500'}`}>
                        <span className={`inline-block size-1.5 rounded-full ${runtimeStatusDot[dh.runtimeStatus] ?? 'bg-neutral-400'}`} />
                        {dh.runtimeStatus}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{dh.model}</TableCell>
                    <TableCell className="text-right">{dh.channelCount}</TableCell>
                    <TableCell className="text-right">{formatNumber(dh.todayConversations)}</TableCell>
                    <TableCell className="text-right">{formatNumber(dh.todayCredits)}</TableCell>
                    <TableCell>
                      <Badge variant={dh.source === 'marketplace' ? 'default' : 'secondary'}>
                        {dh.source === 'marketplace' ? 'Marketplace' : 'Created'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(dh.createdAt)}</TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                      No digital humans found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}
