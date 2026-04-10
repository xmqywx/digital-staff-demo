import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/status-badge'
import { useDigitalHumansStore } from '@/stores/digital-humans'

const AVATAR_COLORS = [
  'bg-blue-600',
  'bg-emerald-600',
  'bg-violet-600',
  'bg-amber-600',
  'bg-rose-600',
]

export function HumanStatusRow() {
  const digitalHumans = useDigitalHumansStore((s) => s.digitalHumans)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Digital Humans</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex gap-3 overflow-x-auto px-4 pb-4">
          {digitalHumans.map((dh, i) => (
            <div
              key={dh.id}
              className="flex min-w-[160px] shrink-0 flex-col items-center gap-2 rounded-lg border p-3"
            >
              <div
                className={`flex size-9 items-center justify-center rounded-full text-sm font-semibold text-white ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}
              >
                {dh.name.charAt(0)}
              </div>
              <span className="text-center text-sm font-medium leading-tight">{dh.name}</span>
              <StatusBadge status={dh.runtimeStatus} />
              <span className="text-xs text-muted-foreground">
                today: {dh.todayConversations} conversations
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
