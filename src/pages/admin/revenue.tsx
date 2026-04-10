import { useMemo } from 'react'
import {
  DollarSign,
  TrendingUp,
  UserCheck,
  CreditCard,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatNumber } from '@/lib/utils'
import { mockAdminTenants, mockMonthlyRevenue } from '@/data/admin'

const PIE_COLORS: Record<string, string> = {
  Free: '#94a3b8',
  Pro: '#2563eb',
  Enterprise: '#7c3aed',
}

const planVariant = (plan: string): 'default' | 'secondary' | 'outline' => {
  if (plan === 'enterprise') return 'default'
  if (plan === 'pro') return 'secondary'
  return 'outline'
}

export default function AdminRevenuePage() {
  const mrr = mockAdminTenants.reduce((sum, t) => sum + t.monthlyRevenue, 0)
  const arr = mrr * 12
  const activePaying = mockAdminTenants.filter((t) => t.monthlyRevenue > 0 && t.status === 'active').length
  const arpu = activePaying > 0 ? Math.round(mrr / activePaying) : 0

  const revenueByPlan = useMemo(() => {
    const map = new Map<string, number>()
    for (const t of mockAdminTenants) {
      const label = t.plan.charAt(0).toUpperCase() + t.plan.slice(1)
      map.set(label, (map.get(label) ?? 0) + t.monthlyRevenue)
    }
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }))
  }, [])

  const topTenants = useMemo(() => {
    return [...mockAdminTenants]
      .sort((a, b) => b.monthlyRevenue - a.monthlyRevenue)
      .slice(0, 5)
  }, [])

  const overdueTenants = useMemo(() => {
    return mockAdminTenants
      .filter((t) => t.status === 'overdue')
      .map((t) => ({
        ...t,
        daysOverdue: Math.floor((Date.now() - new Date(t.lastActiveAt).getTime()) / 86400000),
      }))
  }, [])

  return (
    <PageTransition>
      <PageHeader title="Revenue & Billing" description="Financial overview and subscription metrics." />

      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="MRR" value={`$${formatNumber(mrr)}`} icon={DollarSign} />
          <StatCard title="ARR" value={`$${formatNumber(arr)}`} icon={TrendingUp} />
          <StatCard title="ARPU" value={`$${formatNumber(arpu)}`} icon={UserCheck} />
          <StatCard title="Active Subscriptions" value={activePaying} icon={CreditCard} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>MRR Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockMonthlyRevenue} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                    <defs>
                      <linearGradient id="revenueMrrFill" x1="0" y1="0" x2="0" y2="1">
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
                      fill="url(#revenueMrrFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue by Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={revenueByPlan}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={90}
                    dataKey="value"
                    nameKey="name"
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {revenueByPlan.map((entry) => (
                      <Cell key={entry.name} fill={PIE_COLORS[entry.name] ?? '#94a3b8'} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => `$${formatNumber(value as number)}`}
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 8,
                      fontSize: 13,
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={8}
                    formatter={(value: string) => (
                      <span className="text-xs text-foreground">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Top Tenants by Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tenant</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead className="text-right">Monthly Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topTenants.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="font-medium">{t.name}</TableCell>
                      <TableCell>
                        <Badge variant={planVariant(t.plan)}>{t.plan}</Badge>
                      </TableCell>
                      <TableCell className="text-right">${formatNumber(t.monthlyRevenue)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Overdue Accounts</CardTitle>
            </CardHeader>
            <CardContent>
              {overdueTenants.length === 0 ? (
                <p className="py-8 text-center text-muted-foreground">No overdue accounts.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tenant</TableHead>
                      <TableHead className="text-right">Amount Owed</TableHead>
                      <TableHead className="text-right">Days Overdue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overdueTenants.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="font-medium">{t.name}</TableCell>
                        <TableCell className="text-right">${formatNumber(t.monthlyRevenue)}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant="destructive">{t.daysOverdue}d</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
