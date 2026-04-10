import { Bot, MessageCircle, Zap, ShieldAlert } from 'lucide-react'
import { StatCard } from '@/components/shared/stat-card'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { currentPlan } from '@/data/billing'
import { mockApprovals } from '@/data/approvals'
import { formatNumber } from '@/lib/utils'

export function StatCards() {
  const digitalHumans = useDigitalHumansStore((s) => s.digitalHumans)

  const runningCount = digitalHumans.filter((dh) => dh.runtimeStatus === 'running').length
  const totalCount = digitalHumans.length
  const todayConversations = digitalHumans.reduce((sum, dh) => sum + dh.todayConversations, 0)
  const pendingApprovals = mockApprovals.filter((a) => a.status === 'pending').length

  const { usage, limits } = currentPlan
  const creditsUsed = usage.monthCredits
  const creditsMax = limits.maxCreditsPerMonth
  const creditsPct = Math.round((creditsUsed / creditsMax) * 100)

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active Digital Humans"
        value={`${runningCount} / ${totalCount}`}
        subtitle="currently running"
        icon={Bot}
      />
      <StatCard
        title="Today's Conversations"
        value={formatNumber(todayConversations)}
        icon={MessageCircle}
        trend={{ value: 18, positive: true }}
        subtitle="vs yesterday"
      />
      <div className="group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10">
        <div className="flex-row items-center justify-between pb-0 px-4 flex">
          <div className="text-sm font-medium text-muted-foreground">Credits Remaining</div>
          <Zap className="size-4 text-muted-foreground" />
        </div>
        <div className="px-4">
          <div className="text-2xl font-bold">
            {formatNumber(creditsMax - creditsUsed)}
          </div>
          <p className="text-xs text-muted-foreground">
            {formatNumber(creditsUsed)} / {formatNumber(creditsMax)} used
          </p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
            <div
              className="h-1.5 rounded-full bg-[#2563eb]"
              style={{ width: `${creditsPct}%` }}
            />
          </div>
        </div>
      </div>
      <StatCard
        title="Pending Approvals"
        value={pendingApprovals}
        subtitle={pendingApprovals > 0 ? 'requires attention' : 'all clear'}
        icon={ShieldAlert}
      />
    </div>
  )
}
