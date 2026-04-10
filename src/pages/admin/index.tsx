import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Building,
  Users,
  Bot,
  Activity,
  DollarSign,
  MessageCircle,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatNumber, formatDate } from '@/lib/utils'
import { mockAdminTenants, mockMonthlyRevenue } from '@/data/admin'

export default function AdminDashboardPage() {
  const totalTenants = mockAdminTenants.length
  const activeTenants = mockAdminTenants.filter((t) => t.status === 'active').length
  const totalDH = mockAdminTenants.reduce((sum, t) => sum + t.digitalHumanCount, 0)
  const mrr = mockAdminTenants.reduce((sum, t) => sum + t.monthlyRevenue, 0)

  const recentTenants = useMemo(() => {
    return [...mockAdminTenants]
      .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime())
      .slice(0, 5)
  }, [])

  const planVariant = (plan: string) => {
    if (plan === 'enterprise') return 'default' as const
    if (plan === 'pro') return 'secondary' as const
    return 'outline' as const
  }

  return (
    <PageTransition>
      <PageHeader title="Admin Dashboard" description="Platform overview and key metrics." />
      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard title="Total Tenants" value={totalTenants} icon={Building} />
          <StatCard title="Active Tenants" value={activeTenants} icon={Users} />
          <StatCard title="Total Digital Humans" value={totalDH} icon={Bot} />
          <StatCard title="Running Now" value={42} icon={Activity} />
          <StatCard title="MRR" value={`$${formatNumber(mrr)}`} icon={DollarSign} />
          <StatCard title="Today's Conversations" value={formatNumber(4830)} icon={MessageCircle} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>MRR Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockMonthlyRevenue} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="mrrFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#a1a1aa' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#a1a1aa' }}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  formatter={(value) => [`$${formatNumber(value as number)}`, 'MRR']}
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="mrr"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  fill="url(#mrrFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Tenants</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">Digital Humans</TableHead>
                  <TableHead>Registered</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTenants.map((tenant) => (
                  <TableRow key={tenant.id}>
                    <TableCell>
                      <Link to={`/admin/tenants/${tenant.id}`} className="font-medium hover:underline">
                        {tenant.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant={planVariant(tenant.plan)}>
                        {tenant.plan}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{tenant.digitalHumanCount}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(tenant.registeredAt)}</TableCell>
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
