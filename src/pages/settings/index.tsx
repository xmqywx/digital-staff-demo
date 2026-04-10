import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Upload } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const settingsNavItems = [
  { label: 'General', to: '/settings' },
  { label: 'Team', to: '/settings/team' },
  { label: 'Billing', to: '/settings/billing' },
  { label: 'Notifications', to: '/settings/notifications' },
  { label: 'Security', to: '/settings/security' },
  { label: 'Developer', to: '/settings/developer' },
  { label: 'Profile', to: '/settings/profile' },
]

export default function SettingsPage() {
  const location = useLocation()
  const [orgName, setOrgName] = useState('Acme Corp')
  const [customDomain, setCustomDomain] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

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
        <div className="flex-1 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Organization Name */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="org-name">
                  Organization Name
                </label>
                <Input
                  id="org-name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
              </div>

              {/* Organization Logo */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Organization Logo</label>
                <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-10 text-center cursor-pointer hover:bg-muted/40 transition-colors">
                  <Upload className="size-6 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click to upload</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG or SVG · max 2MB</p>
                </div>
              </div>

              {/* Custom Domain */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="custom-domain">
                  Custom Domain
                </label>
                <Input
                  id="custom-domain"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  placeholder="app.yourdomain.com"
                />
              </div>

              {/* Save */}
              <div className="flex items-center gap-3">
                <Button onClick={handleSave}>Save Changes</Button>
                {saved && (
                  <span className="text-sm text-green-600 font-medium">Saved!</span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
