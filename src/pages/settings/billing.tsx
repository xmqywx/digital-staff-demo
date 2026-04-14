import { NavLink, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { currentPlan, mockInvoices } from '@/data/billing'

const settingsNavItems = [
  { label: 'General', to: '/settings' },
  { label: 'Billing', to: '/settings/billing' },
  { label: 'Notifications', to: '/settings/notifications' },
  { label: 'Security', to: '/settings/security' },
  { label: 'Developer', to: '/settings/developer' },
  { label: 'Profile', to: '/settings/profile' },
]

const planFeatures: {
  label: string
  free: string
  pro: string
  enterprise: string
}[] = [
  { label: 'Digital Humans', free: '2', pro: '10', enterprise: 'Unlimited' },
  { label: 'Messages / day', free: '1,000', pro: '5,000', enterprise: 'Custom' },
  { label: 'Monthly usage budget', free: 'Starter', pro: 'Included + overage', enterprise: 'Custom' },
  { label: 'Model policy', free: 'Managed runtime', pro: 'Managed runtime', enterprise: 'Managed + custom review' },
  { label: 'Channels', free: 'Telegram', pro: 'Telegram + WhatsApp', enterprise: 'Custom rollout' },
  { label: 'Conversation archive', free: '30 days', pro: 'Permanent', enterprise: 'Permanent' },
  { label: 'Approved skills', free: '5 per agent', pro: '10 per agent', enterprise: 'Custom' },
  { label: 'Knowledge upload', free: 'Later', pro: 'Later', enterprise: 'Planned with review' },
  { label: 'Support', free: 'Email', pro: 'Priority', enterprise: 'Dedicated CSM' },
  { label: 'SLA', free: '—', pro: '—', enterprise: '99.9%' },
]

function UsageMeter({
  label,
  current,
  max,
}: {
  label: string
  current: number
  max: number
}) {
  const pct = Math.min(100, Math.round((current / max) * 100))
  const color =
    pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-primary'
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">
          {current.toLocaleString()} / {max.toLocaleString()}
          <span className="ml-2 tabular-nums">{pct}%</span>
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default function BillingSettingsPage() {
  const location = useLocation()

  return (
    <PageTransition>
      <PageHeader title="Settings" />

      <div className="mt-6 flex flex-col md:flex-row gap-6">
        {/* Sidebar nav */}
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:w-44 shrink-0">
          {settingsNavItems.map((item) => {
            const isActive =
              item.to === '/settings'
                ? location.pathname === '/settings'
                : location.pathname.startsWith(item.to)
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/settings'}
                className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                }`}
              >
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Current Plan */}
          <Card className="ring-2 ring-primary/30">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Current Plan</CardTitle>
                <Badge variant="default">Growth</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-bold">
                  ${currentPlan.price}
                  <span className="text-base font-normal text-muted-foreground">/month</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Stripe-managed billing · Next charge on May 1, 2026
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Manage Plan</Button>
                <Button size="sm">Upgrade to Enterprise</Button>
              </div>
            </CardContent>
          </Card>

          {/* Usage Meters */}
          <Card>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <UsageMeter
                label="Digital Humans"
                current={currentPlan.usage.digitalHumans}
                max={currentPlan.limits.maxDigitalHumans}
              />
              <UsageMeter
                label="Messages Today"
                current={currentPlan.usage.todayMessages}
                max={currentPlan.limits.maxMessagesPerDay}
              />
              <UsageMeter
                label="Monthly Credits"
                current={currentPlan.usage.monthCredits}
                max={currentPlan.limits.maxCreditsPerMonth}
              />
            </CardContent>
          </Card>

          {/* Plan Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Plan Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead className="text-center">Free</TableHead>
                    <TableHead className="text-center bg-primary/5 font-semibold text-foreground">
                      Growth ✓
                    </TableHead>
                    <TableHead className="text-center">Enterprise</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {planFeatures.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="font-medium">{row.label}</TableCell>
                      <TableCell className="text-center text-muted-foreground">{row.free}</TableCell>
                      <TableCell className="text-center bg-primary/5 font-medium">{row.pro}</TableCell>
                      <TableCell className="text-center text-muted-foreground">{row.enterprise}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Invoice History */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Invoice History</CardTitle>
                <Button variant="outline" size="sm">Top Up Credits</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockInvoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell>
                        {new Date(inv.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </TableCell>
                      <TableCell>{inv.plan}</TableCell>
                      <TableCell className="text-right font-medium">
                        ${inv.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={inv.status === 'paid' ? 'default' : 'outline'}
                          className={
                            inv.status === 'paid'
                              ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400'
                          }
                        >
                          {inv.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="xs">Download</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
