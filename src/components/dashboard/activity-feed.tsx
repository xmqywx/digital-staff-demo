import { MessageCircle, ShieldCheck, Bell, CreditCard } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockActivity } from '@/data/activity'
import { timeAgo } from '@/lib/utils'
import type { ActivityItem } from '@/types'

const ICON_MAP: Record<ActivityItem['type'], typeof MessageCircle> = {
  conversation: MessageCircle,
  approval: ShieldCheck,
  system: Bell,
  billing: CreditCard,
}

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[400px] overflow-y-auto px-4 pb-4">
          <ul className="space-y-3">
            {mockActivity.map((item) => {
              const Icon = ICON_MAP[item.type]
              return (
                <li key={item.id} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                    <Icon className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug">
                      {item.digitalHumanName && (
                        <span className="font-medium">{item.digitalHumanName}: </span>
                      )}
                      {item.message}
                    </p>
                    <p className="text-xs text-muted-foreground">{timeAgo(item.timestamp)}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
