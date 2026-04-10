import { useMemo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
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
import { mockDigitalHumans } from '@/data/digital-humans'

const analyticsNavItems = [
  { label: 'Overview', to: '/analytics' },
  { label: 'Performance', to: '/analytics/performance' },
  { label: 'Channels', to: '/analytics/channels' },
  { label: 'Insights', to: '/analytics/insights' },
  { label: 'Busiest Time', to: '/analytics/busiest-time' },
  { label: 'Costs', to: '/analytics/costs' },
]

const performanceData = mockDigitalHumans.map((dh) => ({
  name: dh.name,
  conversations: dh.totalConversations,
  avgResponseTime: dh.avgResponseTime,
  satisfactionScore: dh.satisfactionScore,
  resolutionRate: Math.round(70 + Math.random() * 25),
}))

export default function PerformancePage() {
  const location = useLocation()

  const chartData = useMemo(
    () =>
      [...performanceData]
        .sort((a, b) => b.conversations - a.conversations)
        .slice(0, 5)
        .map((d) => ({ name: d.name, conversations: d.conversations })),
    [],
  )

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

      <div className="mt-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Digital Human Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-right">Conversations</TableHead>
                  <TableHead className="text-right">Avg Response Time</TableHead>
                  <TableHead className="text-right">Satisfaction</TableHead>
                  <TableHead className="text-right">Resolution Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {performanceData.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell className="text-right">
                      {row.conversations.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">{row.avgResponseTime}s</TableCell>
                    <TableCell className="text-right">{row.satisfactionScore}/5</TableCell>
                    <TableCell className="text-right">{row.resolutionRate}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Digital Humans by Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={chartData}
                margin={{ top: 4, right: 16, bottom: 0, left: 8 }}
              >
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#a1a1aa' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#a1a1aa' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                />
                <Bar dataKey="conversations" radius={[4, 4, 0, 0]}>
                  {chartData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={
                        ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'][i % 5]
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}
