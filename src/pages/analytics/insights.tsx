import { NavLink, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const analyticsNavItems = [
  { label: 'Overview', to: '/analytics' },
  { label: 'Performance', to: '/analytics/performance' },
  { label: 'Channels', to: '/analytics/channels' },
  { label: 'Insights', to: '/analytics/insights' },
  { label: 'Busiest Time', to: '/analytics/busiest-time' },
  { label: 'Costs', to: '/analytics/costs' },
]

const topTopics = [
  { topic: 'Order Status', count: 2840, pct: 100 },
  { topic: 'Returns & Refunds', count: 2120, pct: 75 },
  { topic: 'Product Questions', count: 1680, pct: 59 },
  { topic: 'Account Issues', count: 940, pct: 33 },
  { topic: 'Billing Inquiries', count: 620, pct: 22 },
]

const sentimentCards = [
  { label: 'Positive', pct: 65, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
  { label: 'Neutral', pct: 25, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { label: 'Negative', pct: 10, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
]

const faqGaps = [
  'How do I integrate with Zapier?',
  'What are the rate limits for the API?',
  'Can I export conversation history as CSV?',
]

export default function InsightsPage() {
  const location = useLocation()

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
        {/* Top Topics */}
        <Card>
          <CardHeader>
            <CardTitle>Top Topics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topTopics.map((t) => (
              <div key={t.topic} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{t.topic}</span>
                  <span className="text-muted-foreground">
                    {t.count.toLocaleString()}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${t.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Sentiment Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Sentiment Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              {sentimentCards.map((s) => (
                <div
                  key={s.label}
                  className={`rounded-lg p-4 text-center ${s.bg}`}
                >
                  <p className={`text-3xl font-bold ${s.color}`}>{s.pct}%</p>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* FAQ Gaps */}
        <Card>
          <CardHeader>
            <CardTitle>FAQ Gaps</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3 text-sm text-muted-foreground">
              Questions that your digital humans struggle to answer well:
            </p>
            <ul className="space-y-2">
              {faqGaps.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-2 rounded-lg border border-border p-3 text-sm"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                    ?
                  </span>
                  {q}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}
