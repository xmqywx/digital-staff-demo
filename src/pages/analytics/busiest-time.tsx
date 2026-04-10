import { useMemo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hourlyConversations } from '@/data/analytics'

const analyticsNavItems = [
  { label: 'Overview', to: '/analytics' },
  { label: 'Performance', to: '/analytics/performance' },
  { label: 'Channels', to: '/analytics/channels' },
  { label: 'Insights', to: '/analytics/insights' },
  { label: 'Busiest Time', to: '/analytics/busiest-time' },
  { label: 'Costs', to: '/analytics/costs' },
]

const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hourLabels = Array.from({ length: 24 }, (_, i) =>
  i.toString().padStart(2, '0'),
)

export default function BusiestTimePage() {
  const location = useLocation()

  const { grid, maxCount } = useMemo(() => {
    // Group by day (0..6) x hour (0..23)
    const days = [...new Set(hourlyConversations.map((e) => e.day))].sort()
    const matrix: number[][] = Array.from({ length: 7 }, () =>
      Array(24).fill(0),
    )
    let max = 1
    for (const entry of hourlyConversations) {
      const dayIdx = days.indexOf(entry.day)
      if (dayIdx >= 0 && dayIdx < 7) {
        matrix[dayIdx][entry.hour] = entry.count
        if (entry.count > max) max = entry.count
      }
    }
    return { grid: matrix, maxCount: max }
  }, [])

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

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Conversation Heatmap (7 days x 24 hours)</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="min-w-[640px]">
              {/* Hour labels */}
              <div className="flex">
                <div className="w-12 shrink-0" />
                {hourLabels.map((h) => (
                  <div
                    key={h}
                    className="flex-1 text-center text-[10px] text-muted-foreground"
                  >
                    {h}
                  </div>
                ))}
              </div>

              {/* Grid rows */}
              {grid.map((row, dayIdx) => (
                <div key={dayIdx} className="flex items-center">
                  <div className="w-12 shrink-0 text-xs font-medium text-muted-foreground">
                    {dayLabels[dayIdx]}
                  </div>
                  {row.map((count, hourIdx) => {
                    const intensity = count / maxCount
                    return (
                      <div
                        key={hourIdx}
                        className="flex-1 aspect-square m-0.5 rounded-sm bg-primary"
                        style={{ opacity: 0.08 + intensity * 0.82 }}
                        title={`${dayLabels[dayIdx]} ${hourLabels[hourIdx]}:00 — ${count} conversations`}
                      />
                    )
                  })}
                </div>
              ))}

              {/* Legend */}
              <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
                <span>Less</span>
                {[0.1, 0.3, 0.5, 0.7, 0.9].map((o) => (
                  <div
                    key={o}
                    className="size-3 rounded-sm bg-primary"
                    style={{ opacity: o }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}
