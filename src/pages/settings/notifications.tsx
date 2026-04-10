import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'

const settingsNavItems = [
  { label: 'General', to: '/settings' },
  { label: 'Team', to: '/settings/team' },
  { label: 'Billing', to: '/settings/billing' },
  { label: 'Notifications', to: '/settings/notifications' },
  { label: 'Security', to: '/settings/security' },
  { label: 'Developer', to: '/settings/developer' },
  { label: 'Profile', to: '/settings/profile' },
]

const notificationDefaults = [
  {
    id: 'email',
    label: 'Email Notifications',
    description: 'Receive daily digests and important alerts via email.',
    default: true,
  },
  {
    id: 'slack',
    label: 'Slack Notifications',
    description: 'Get notified in your connected Slack workspace.',
    default: false,
  },
  {
    id: 'inapp',
    label: 'In-app Notifications',
    description: 'Show notification badges and toasts inside the dashboard.',
    default: true,
  },
  {
    id: 'hitl',
    label: 'HITL Alerts',
    description: 'Urgent alerts when a digital human requests human approval.',
    default: true,
  },
]

export default function NotificationSettingsPage() {
  const location = useLocation()
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(notificationDefaults.map((n) => [n.id, n.default])),
  )

  function handleToggle(id: string, checked: boolean) {
    setToggles((prev) => ({ ...prev, [id]: checked }))
  }

  return (
    <PageTransition>
      <PageHeader title="Settings" />

      <div className="mt-6 flex flex-col md:flex-row gap-6">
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

        <div className="flex-1 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {notificationDefaults.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">{n.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {n.description}
                    </p>
                  </div>
                  <Switch
                    checked={toggles[n.id]}
                    onCheckedChange={(checked) => handleToggle(n.id, checked)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
