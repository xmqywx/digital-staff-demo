import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowLeft, Bot, DollarSign, MessageCircle, Zap } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { StatCard } from '@/components/shared/stat-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatNumber, formatDate } from '@/lib/utils'
import {
  mockAdminTenants,
  mockAdminDigitalHumans,
  mockTenantMembers,
  mockTenantPayments,
} from '@/data/admin'
import type { AdminTenant } from '@/data/admin'

const planVariant = (plan: string): 'default' | 'secondary' | 'outline' => {
  if (plan === 'enterprise') return 'default'
  if (plan === 'pro') return 'secondary'
  return 'outline'
}

const statusColor: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  active: 'default',
  frozen: 'destructive',
  overdue: 'outline',
}

const runtimeStatusDot: Record<string, string> = {
  running: 'bg-green-500',
  idle: 'bg-amber-500',
  starting: 'bg-blue-500 animate-pulse',
  stopped: 'bg-neutral-400',
  error: 'bg-red-500',
}

function TenantNotFound() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-xl font-semibold">Tenant not found</h2>
        <p className="mt-2 text-muted-foreground">The requested tenant does not exist.</p>
        <Button variant="outline" className="mt-4" render={<Link to="/admin/tenants" />}>
          <ArrowLeft className="size-4" />
          Back to Tenants
        </Button>
      </div>
    </PageTransition>
  )
}

function DigitalHumansTab({ tenant }: { tenant: AdminTenant }) {
  const digitalHumans = mockAdminDigitalHumans.filter((dh) => dh.tenantId === tenant.id)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Model</TableHead>
          <TableHead className="text-right">Conversations</TableHead>
          <TableHead className="text-right">Credits</TableHead>
          <TableHead>Source</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {digitalHumans.map((dh) => (
          <TableRow key={dh.id}>
            <TableCell className="font-medium">{dh.name}</TableCell>
            <TableCell>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                <span className={`inline-block size-1.5 rounded-full ${runtimeStatusDot[dh.runtimeStatus] ?? 'bg-neutral-400'}`} />
                {dh.runtimeStatus}
              </span>
            </TableCell>
            <TableCell className="text-muted-foreground">{dh.model}</TableCell>
            <TableCell className="text-right">{formatNumber(dh.todayConversations)}</TableCell>
            <TableCell className="text-right">{formatNumber(dh.todayCredits)}</TableCell>
            <TableCell>
              <Badge variant={dh.source === 'marketplace' ? 'default' : 'secondary'}>
                {dh.source === 'marketplace' ? 'Marketplace Purchase' : 'Created'}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
        {digitalHumans.length === 0 && (
          <TableRow>
            <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
              No digital humans for this tenant.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}

function BillingTab({ tenant }: { tenant: AdminTenant }) {
  const payments = mockTenantPayments[tenant.id] ?? [
    { id: 'gen-001', date: '2026-04-01T00:00:00Z', amount: tenant.monthlyRevenue, status: 'paid' as const },
    { id: 'gen-002', date: '2026-03-01T00:00:00Z', amount: tenant.monthlyRevenue, status: 'paid' as const },
    { id: 'gen-003', date: '2026-02-01T00:00:00Z', amount: tenant.monthlyRevenue, status: 'paid' as const },
    { id: 'gen-004', date: '2026-01-01T00:00:00Z', amount: tenant.monthlyRevenue, status: 'paid' as const },
    { id: 'gen-005', date: '2025-12-01T00:00:00Z', amount: tenant.monthlyRevenue, status: 'paid' as const },
  ]

  const paymentStatusVariant = (status: string): 'default' | 'destructive' | 'outline' => {
    if (status === 'paid') return 'default'
    if (status === 'failed') return 'destructive'
    return 'outline'
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Badge variant={planVariant(tenant.plan)} className="text-sm px-3 py-1">
              {tenant.plan}
            </Badge>
            <span className="text-lg font-semibold">
              ${formatNumber(tenant.monthlyRevenue)}/mo
            </span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="text-muted-foreground">{formatDate(p.date)}</TableCell>
                  <TableCell className="text-right">${formatNumber(p.amount)}</TableCell>
                  <TableCell>
                    <Badge variant={paymentStatusVariant(p.status)}>{p.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function MembersTab({ tenant }: { tenant: AdminTenant }) {
  const members = mockTenantMembers[tenant.id] ?? [
    { id: 'default-001', name: tenant.ownerName, email: tenant.ownerEmail, role: 'Owner' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="font-medium">{m.name}</TableCell>
                <TableCell className="text-muted-foreground">{m.email}</TableCell>
                <TableCell>
                  <Badge variant="outline">{m.role}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default function AdminTenantDetailPage() {
  const { id } = useParams<{ id: string }>()
  const tenant = useMemo(() => mockAdminTenants.find((t) => t.id === id), [id])

  if (!tenant) {
    return <TenantNotFound />
  }

  const isFrozen = tenant.status === 'frozen'

  const handleFreeze = () => {
    toast.success(isFrozen ? `${tenant.name} has been unfrozen.` : `${tenant.name} has been frozen.`)
  }

  const handleImpersonate = () => {
    toast.success(`Viewing as ${tenant.name}...`)
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <Button variant="ghost" size="sm" className="mb-4" render={<Link to="/admin/tenants" />}>
            <ArrowLeft className="size-4" />
            Back to Tenants
          </Button>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">{tenant.name}</h1>
              <Badge variant={planVariant(tenant.plan)}>{tenant.plan}</Badge>
              <Badge variant={statusColor[tenant.status]}>{tenant.status}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleFreeze}>
                {isFrozen ? 'Unfreeze' : 'Freeze'}
              </Button>
              <Button variant="secondary" size="sm" onClick={handleImpersonate}>
                Impersonate
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Digital Humans" value={tenant.digitalHumanCount} icon={Bot} />
          <StatCard title="Monthly Revenue" value={`$${formatNumber(tenant.monthlyRevenue)}`} icon={DollarSign} />
          <StatCard title="Total Conversations" value={formatNumber(tenant.totalConversations)} icon={MessageCircle} />
          <StatCard title="Monthly Credits Used" value={formatNumber(tenant.monthlyCredits)} icon={Zap} />
        </div>

        <Tabs defaultValue="digital-humans">
          <TabsList>
            <TabsTrigger value="digital-humans">Digital Humans</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
          </TabsList>
          <TabsContent value="digital-humans" className="mt-4">
            <DigitalHumansTab tenant={tenant} />
          </TabsContent>
          <TabsContent value="billing" className="mt-4">
            <BillingTab tenant={tenant} />
          </TabsContent>
          <TabsContent value="members" className="mt-4">
            <MembersTab tenant={tenant} />
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
