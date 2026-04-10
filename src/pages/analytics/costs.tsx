import { useLocation } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts'
import { Coins, TrendingDown, Wallet } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { modelBreakdown, dailyCredits, channelBreakdown } from '@/data/analytics'
import { currentPlan } from '@/data/billing'
import { mockDigitalHumans } from '@/data/digital-humans'

const analyticsNavItems = [
  { label: 'Overview', to: '/analytics' },
  { label: 'Performance', to: '/analytics/performance' },
  { label: 'Channels', to: '/analytics/channels' },
  { label: 'Insights', to: '/analytics/insights' },
  { label: 'Busiest Time', to: '/analytics/busiest-time' },
  { label: 'Costs', to: '/analytics/costs' },
]

const MODEL_COLORS: Record<string, string> = {
  Haiku: '#16a34a',
  Sonnet: '#2563eb',
  'GPT-4o': '#9333ea',
}

export default function CostsPage() {
  const location = useLocation()

  const totalCredits = currentPlan.usage.monthCredits
  const totalConversations = mockDigitalHumans.reduce((s, dh) => s + dh.totalConversations, 0)
  const avgCostPerConv = totalConversations > 0
    ? (totalCredits / totalConversations).toFixed(1)
    : '0'
  const budgetRemaining = Math.round(
    ((currentPlan.limits.maxCreditsPerMonth - totalCredits) /
      currentPlan.limits.maxCreditsPerMonth) *
      100
  )

  const dailyCreditData = dailyCredits.map((d) => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    credits: d.credits,
  }))

  const monthlyBudgetLine = Math.round(currentPlan.limits.maxCreditsPerMonth / 30)

  // Per-channel cost table
  const totalChannelCount = channelBreakdown.reduce((s, c) => s + c.count, 0)
  const channelTableData = channelBreakdown.map((c) => {
    const estimatedCredits = Math.round((c.count / totalChannelCount) * totalCredits)
    const avgCost = c.count > 0 ? (estimatedCredits / c.count).toFixed(2) : '0'
    return { ...c, estimatedCredits, avgCost }
  })

  return (
    <PageTransition>
      <PageHeader title="Analytics" description="Track performance and usage across your digital humans." />

      {/* Sub-navigation */}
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
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            title="Total Credits Used"
            value={totalCredits.toLocaleString()}
            icon={Coins}
            subtitle="this month"
          />
          <StatCard
            title="Avg Cost per Conversation"
            value={`${avgCostPerConv} cr`}
            icon={TrendingDown}
            subtitle="credits / conversation"
          />
          <StatCard
            title="Budget Remaining"
            value={`${budgetRemaining}%`}
            icon={Wallet}
            subtitle={`${(currentPlan.limits.maxCreditsPerMonth - totalCredits).toLocaleString()} credits left`}
          />
        </div>

        {/* Credit usage by model */}
        <Card>
          <CardHeader>
            <CardTitle>Credit Usage by Model</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={modelBreakdown} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                <XAxis
                  dataKey="model"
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
                <Bar dataKey="credits" radius={[4, 4, 0, 0]}>
                  {modelBreakdown.map((entry) => (
                    <Cell
                      key={entry.model}
                      fill={MODEL_COLORS[entry.model] ?? '#6b7280'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-3 flex gap-4 justify-center">
              {modelBreakdown.map((entry) => (
                <div key={entry.model} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className="inline-block size-2.5 rounded-sm"
                    style={{ backgroundColor: MODEL_COLORS[entry.model] ?? '#6b7280' }}
                  />
                  {entry.model}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Credit consumption trend */}
        <Card>
          <CardHeader>
            <CardTitle>Credit Consumption Trend (30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={dailyCreditData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#a1a1aa' }}
                  interval={4}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#a1a1aa' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                />
                <ReferenceLine
                  y={monthlyBudgetLine}
                  stroke="#f59e0b"
                  strokeDasharray="6 3"
                  label={{
                    value: 'Daily budget',
                    position: 'insideTopRight',
                    fontSize: 11,
                    fill: '#f59e0b',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="credits"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Per-channel cost table */}
        <Card>
          <CardHeader>
            <CardTitle>Cost by Channel</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel</TableHead>
                  <TableHead className="text-right">Conversations</TableHead>
                  <TableHead className="text-right">Est. Credits</TableHead>
                  <TableHead className="text-right">Avg Credits / Conv</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {channelTableData.map((row) => (
                  <TableRow key={row.channel}>
                    <TableCell className="font-medium">{row.channel}</TableCell>
                    <TableCell className="text-right">{row.count.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{row.estimatedCredits.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{row.avgCost}</TableCell>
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
