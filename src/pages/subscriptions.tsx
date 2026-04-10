import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ShoppingBag,
  ShieldCheck,
  MessageCircle,
  DollarSign,
  Headphones,
  Scale,
  Megaphone,
  TrendingUp,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/shared/stat-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { mockSubscriptions, type Subscription } from '@/data/subscriptions'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Support: Headphones,
  Legal: Scale,
  Marketing: Megaphone,
  Sales: TrendingUp,
}

function getCategoryIcon(category: string): LucideIcon {
  return CATEGORY_ICONS[category] ?? ShoppingBag
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function StatusBadge({ status }: { status: Subscription['status'] }) {
  if (status === 'active') {
    return (
      <Badge className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800">
        Active
      </Badge>
    )
  }
  if (status === 'cancelled') {
    return <Badge variant="outline">Cancelled</Badge>
  }
  return <Badge variant="secondary">Expired</Badge>
}

interface SubscriptionCardProps {
  subscription: Subscription
  onCancel: (id: string) => void
  onResubscribe: (id: string) => void
}

function SubscriptionCard({ subscription, onCancel, onResubscribe }: SubscriptionCardProps) {
  const navigate = useNavigate()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const CategoryIcon = getCategoryIcon(subscription.category)
  const isCancelled = subscription.status === 'cancelled'

  function handleManage() {
    toast.info('Subscription management coming soon.')
  }

  function handleViewDetails() {
    navigate(`/marketplace`)
  }

  function handleCancelConfirm() {
    onCancel(subscription.id)
    setConfirmOpen(false)
    toast.success(`${subscription.digitalHumanName} subscription cancelled.`)
  }

  function handleResubscribe() {
    onResubscribe(subscription.id)
    toast.success(`Resubscribed to ${subscription.digitalHumanName}.`)
  }

  return (
    <>
      <Card className={isCancelled ? 'opacity-60' : ''}>
        <CardContent className="p-5 space-y-4">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <CategoryIcon className="size-5 text-muted-foreground" />
              </div>
              <div>
                <p className={`font-semibold leading-tight ${isCancelled ? 'text-muted-foreground' : ''}`}>
                  {subscription.digitalHumanName}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  by {subscription.provider}
                </p>
              </div>
            </div>
            <StatusBadge status={subscription.status} />
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span>
              <span className="font-medium text-foreground">Plan:</span>{' '}
              {subscription.plan}
            </span>
            <span>
              <span className="font-medium text-foreground">Channels:</span>{' '}
              {subscription.channelsUsed}
            </span>
            <span>
              <span className="font-medium text-foreground">Conversations:</span>{' '}
              {subscription.totalConversations.toLocaleString()}
            </span>
          </div>

          {/* Subscribed date */}
          <p className="text-xs text-muted-foreground">
            Subscribed: {formatDate(subscription.subscribedAt)}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-1">
            {isCancelled ? (
              <Button size="sm" onClick={handleResubscribe}>
                Resubscribe
              </Button>
            ) : (
              <>
                <Button size="sm" variant="outline" onClick={handleManage}>
                  Manage
                </Button>
                <Button size="sm" variant="outline" onClick={handleViewDetails}>
                  View Details
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => setConfirmOpen(true)}
                >
                  Cancel
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Cancel confirm dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Cancel subscription?</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your subscription to{' '}
              <strong>{subscription.digitalHumanName}</strong>? You can resubscribe at any time.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Keep subscription
            </DialogClose>
            <Button variant="destructive" onClick={handleCancelConfirm}>
              Yes, cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions)

  const active = subscriptions.filter((s) => s.status === 'active')

  const monthlyCost = active.reduce((sum, s) => {
    const match = s.plan.match(/\$(\d+)/)
    return sum + (match ? parseInt(match[1], 10) : 0)
  }, 0)

  const totalConversations = subscriptions.reduce((sum, s) => sum + s.totalConversations, 0)

  function handleCancel(id: string) {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'cancelled' as const } : s))
    )
  }

  function handleResubscribe(id: string) {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'active' as const } : s))
    )
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <PageHeader
          title="My Subscriptions"
          description="Digital humans you've subscribed to from the marketplace."
        >
          <Button variant="outline" render={<Link to="/marketplace" />}>
            <ShoppingBag className="size-4" />
            Browse Marketplace
          </Button>
        </PageHeader>

        {/* Stat cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Active Subscriptions"
            value={active.length}
            icon={ShieldCheck}
          />
          <StatCard
            title="Monthly Cost"
            value={`$${monthlyCost}/mo`}
            icon={DollarSign}
          />
          <StatCard
            title="Total Conversations"
            value={totalConversations.toLocaleString()}
            icon={MessageCircle}
          />
        </div>

        {/* Subscription cards */}
        {subscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center text-muted-foreground">
            <ShoppingBag className="size-8 mb-3 opacity-40" />
            <p className="text-sm font-medium">No subscriptions yet</p>
            <p className="mt-1 text-xs">Browse the marketplace to find digital humans.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {subscriptions.map((sub) => (
              <SubscriptionCard
                key={sub.id}
                subscription={sub}
                onCancel={handleCancel}
                onResubscribe={handleResubscribe}
              />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
