import { useMemo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import {
  MessageCircle,
  MessagesSquare,
  Bot,
  Coins,
} from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockDigitalHumans } from '@/data/digital-humans'
import { hourlyConversations } from '@/data/analytics'
import { currentPlan } from '@/data/billing'

const analyticsNavItems = [
  { label: 'Overview', to: '/analytics' },
  { label: 'Performance', to: '/analytics/performance' },
  { label: 'Channels', to: '/analytics/channels' },
  { label: 'Insights', to: '/analytics/insights' },
  { label: 'Busiest Time', to: '/analytics/busiest-time' },
  { label: 'Costs', to: '/analytics/costs' },
]

export default function AnalyticsPage() {
  const location = useLocation()

  const totalConversations = mockDigitalHumans.reduce((s, dh) => s + dh.totalConversations, 0)
  const totalMessages = mockDigitalHumans.reduce((s, dh) => s + dh.totalMessages, 0)
  const activeHumans = mockDigitalHumans.filter((dh) => dh.runtimeStatus === 'running').length
  const creditsUsed = currentPlan.usage.monthCredits

  const dailyTrend = useMemo(() => {
    // Aggregate hourlyConversations into daily totals
    const grouped = new Map<string, number>()
    for (const entry of hourlyConversations) {
      grouped.set(entry.day, (grouped.get(entry.day) ?? 0) + entry.count)
    }
    return Array.from(grouped.entries()).map(([day, count]) => ({
      day: new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      conversations: count,
    }))
  }, [])

  const top5ByConversations = useMemo(() => {
    return [...mockDigitalHumans]
      .sort((a, b) => b.totalConversations - a.totalConversations)
      .slice(0, 5)
      .map((dh) => ({ name: dh.name, conversations: dh.totalConversations }))
  }, [])

  return (
    <PageTransition>
      <PageHeader
        title="Analytics"
        description="Track performance and usage across your digital humans."
      />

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Conversations"
            value={totalConversations.toLocaleString()}
            icon={MessageCircle}
            trend={{ value: 12, positive: true }}
            subtitle="all time"
          />
          <StatCard
            title="Total Messages"
            value={totalMessages.toLocaleString()}
            icon={MessagesSquare}
            trend={{ value: 8, positive: true }}
            subtitle="all time"
          />
          <StatCard
            title="Active Digital Humans"
            value={activeHumans}
            icon={Bot}
            subtitle={`of ${mockDigitalHumans.length} total`}
          />
          <StatCard
            title="Credits Used This Month"
            value={creditsUsed.toLocaleString()}
            icon={Coins}
            trend={{ value: 5, positive: false }}
            subtitle={`of ${currentPlan.limits.maxCreditsPerMonth.toLocaleString()}`}
          />
        </div>

        {/* Conversation Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Conversation Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={dailyTrend} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="convTrendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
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
                <Area
                  type="monotone"
                  dataKey="conversations"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#convTrendFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Digital Human Ranking */}
        <Card>
          <CardHeader>
            <CardTitle>Top Digital Humans by Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                layout="vertical"
                data={top5ByConversations}
                margin={{ top: 4, right: 16, bottom: 0, left: 8 }}
              >
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#a1a1aa' }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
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
                <Bar dataKey="conversations" radius={[0, 4, 4, 0]}>
                  {top5ByConversations.map((_, i) => (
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
