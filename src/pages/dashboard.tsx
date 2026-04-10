import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { StatCards } from '@/components/dashboard/stat-cards'
import { ConversationChart } from '@/components/dashboard/conversation-chart'
import { CreditDonut } from '@/components/dashboard/credit-donut'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { HumanStatusRow } from '@/components/dashboard/human-status-row'

export default function DashboardPage() {
  return (
    <PageTransition>
      <PageHeader title="Dashboard" description="Overview of your digital humans and platform activity." />
      <div className="space-y-6 mt-6">
        <StatCards />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ConversationChart />
          </div>
          <div>
            <CreditDonut />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActivityFeed />
          <HumanStatusRow />
        </div>
      </div>
    </PageTransition>
  )
}
