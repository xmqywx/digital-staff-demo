import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
import { mockAdminTenants } from '@/data/admin'

type SortKey = 'revenue' | 'registered'

const statusColor: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  active: 'default',
  frozen: 'destructive',
  overdue: 'outline',
}

const planVariant = (plan: string): 'default' | 'secondary' | 'outline' => {
  if (plan === 'enterprise') return 'default'
  if (plan === 'pro') return 'secondary'
  return 'outline'
}

const sourceVariant = (source: string): 'secondary' | 'outline' => {
  if (source === 'shopify') return 'secondary'
  return 'outline'
}

export default function AdminTenantsPage() {
  const [search, setSearch] = useState('')
  const [planFilter, setPlanFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState<SortKey>('registered')

  const filtered = useMemo(() => {
    let result = [...mockAdminTenants]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter((t) => t.name.toLowerCase().includes(q))
    }

    if (planFilter !== 'all') {
      result = result.filter((t) => t.plan === planFilter)
    }

    if (statusFilter !== 'all') {
      result = result.filter((t) => t.status === statusFilter)
    }

    result.sort((a, b) => {
      if (sortBy === 'revenue') return b.monthlyRevenue - a.monthlyRevenue
      return new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime()
    })

    return result
  }, [search, planFilter, statusFilter, sortBy])

  return (
    <PageTransition>
      <PageHeader title="Tenant Management" description="View and manage all tenants on the platform." />

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tenants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={planFilter} onValueChange={(v) => setPlanFilter(v ?? 'all')}>
            <SelectTrigger>
              <SelectValue placeholder="Plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plans</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="pro">Pro</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'all')}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="frozen">Frozen</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={(v) => v && setSortBy(v as SortKey)}>
            <SelectTrigger>
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="registered">Newest First</SelectItem>
              <SelectItem value="revenue">Revenue (High)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tenant</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead className="text-right">Digital Humans</TableHead>
                  <TableHead className="text-right">Monthly Revenue</TableHead>
                  <TableHead className="text-right">Conversations</TableHead>
                  <TableHead>Registered</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((tenant) => (
                  <TableRow key={tenant.id}>
                    <TableCell>
                      <div>
                        <span className="font-medium">{tenant.name}</span>
                        <span className="block text-xs text-muted-foreground">{tenant.slug}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={planVariant(tenant.plan)}>{tenant.plan}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusColor[tenant.status]}>{tenant.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className="text-sm">{tenant.ownerName}</span>
                        <span className="block text-xs text-muted-foreground">{tenant.ownerEmail}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{tenant.digitalHumanCount}</TableCell>
                    <TableCell className="text-right">
                      {tenant.monthlyRevenue > 0 ? `$${formatNumber(tenant.monthlyRevenue)}` : '$0'}
                    </TableCell>
                    <TableCell className="text-right">{formatNumber(tenant.totalConversations)}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(tenant.registeredAt)}</TableCell>
                    <TableCell>
                      <Badge variant={sourceVariant(tenant.source)}>{tenant.source}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" render={<Link to={`/admin/tenants/${tenant.id}`} />}>
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                      No tenants found.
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
