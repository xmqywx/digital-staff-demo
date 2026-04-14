import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Monitor, Smartphone } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'

const settingsNavItems = [
  { label: 'General', to: '/settings' },
  { label: 'Billing', to: '/settings/billing' },
  { label: 'Notifications', to: '/settings/notifications' },
  { label: 'Security', to: '/settings/security' },
  { label: 'Developer', to: '/settings/developer' },
  { label: 'Profile', to: '/settings/profile' },
]

const mockSessions = [
  { device: 'MacBook Pro - Chrome', ip: '192.168.1.42', time: '2 minutes ago', icon: Monitor, current: true },
  { device: 'iPhone 15 - Safari', ip: '10.0.0.18', time: '3 hours ago', icon: Smartphone, current: false },
  { device: 'Windows PC - Firefox', ip: '172.16.0.5', time: '2 days ago', icon: Monitor, current: false },
]

export default function SecuritySettingsPage() {
  const location = useLocation()
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [twoFa, setTwoFa] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleChangePassword() {
    setSaved(true)
    setCurrentPw('')
    setNewPw('')
    setConfirmPw('')
    setTimeout(() => setSaved(false), 2500)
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

        <div className="flex-1 min-w-0 space-y-6">
          {/* Password */}
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="current-pw">
                  Current Password
                </label>
                <Input
                  id="current-pw"
                  type="password"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="new-pw">
                  New Password
                </label>
                <Input
                  id="new-pw"
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="confirm-pw">
                  Confirm New Password
                </label>
                <Input
                  id="confirm-pw"
                  type="password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3">
                <Button onClick={handleChangePassword}>Update Password</Button>
                {saved && (
                  <span className="text-sm text-green-600 font-medium">
                    Password updated!
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* 2FA */}
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">Enable 2FA</p>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account using an
                    authenticator app.
                  </p>
                </div>
                <Switch
                  checked={twoFa}
                  onCheckedChange={setTwoFa}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skill Permission Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                The MVP uses a deny-by-default permission model. Skills only get the permissions
                that are explicitly approved for release.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-foreground">Network</p>
                  <p>Outbound HTTP access and third-party service calls.</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-foreground">Commands</p>
                  <p>Any runtime command execution or operational tooling.</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="font-medium text-foreground">Data</p>
                  <p>Workspace queries, records lookup, and other structured reads.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Sessions */}
          <Card>
            <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockSessions.map((s) => (
                <div
                  key={s.device}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div className="flex items-center gap-3">
                    <s.icon className="size-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        {s.device}
                        {s.current && (
                          <span className="ml-2 text-xs text-green-600">(this device)</span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {s.ip} &middot; {s.time}
                      </p>
                    </div>
                  </div>
                  {!s.current && (
                    <Button variant="ghost" size="sm">
                      Revoke
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
