import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Settings, ShieldCheck } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/empty-state'
import { ApprovalCard } from '@/components/approvals/approval-card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { mockApprovals } from '@/data/approvals'
import type { Approval } from '@/types'

const RISK_ORDER: Record<string, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
}

function sortByRisk(items: Approval[]): Approval[] {
  return [...items].sort((a, b) => RISK_ORDER[a.riskLevel] - RISK_ORDER[b.riskLevel])
}

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState<Approval[]>(mockApprovals)

  const pending = sortByRisk(approvals.filter((a) => a.status === 'pending'))
  const history = approvals.filter((a) => a.status !== 'pending')

  function handleApprove(id: string) {
    setApprovals((prev) => prev.filter((a) => a.id !== id))
    toast.success('Approval granted.')
  }

  function handleReject(id: string) {
    setApprovals((prev) => prev.filter((a) => a.id !== id))
    toast.error('Request rejected.')
  }

  return (
    <PageTransition>
      <PageHeader title="Approvals">
        <Button variant="outline" size="sm" render={<Link to="/approvals/settings" />}>
          <Settings />
          Settings
        </Button>
      </PageHeader>

      <div className="mt-6">
        <Tabs defaultValue="pending">
          <TabsList>
            <TabsTrigger value="pending">
              Pending ({pending.length})
            </TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-4">
            {pending.length === 0 ? (
              <EmptyState
                icon={ShieldCheck}
                title="All clear."
                description="No pending approvals."
              />
            ) : (
              <div className="space-y-4">
                {pending.map((approval) => (
                  <ApprovalCard
                    key={approval.id}
                    approval={approval}
                    onApprove={() => handleApprove(approval.id)}
                    onReject={() => handleReject(approval.id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            {history.length === 0 ? (
              <EmptyState
                icon={ShieldCheck}
                title="No history yet."
                description="Resolved approvals will appear here."
              />
            ) : (
              <div className="space-y-4">
                {history.map((approval) => (
                  <ApprovalCard key={approval.id} approval={approval} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
