import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Upload } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'

const settingsNavItems = [
  { label: 'General', to: '/settings' },
  { label: 'Team', to: '/settings/team' },
  { label: 'Billing', to: '/settings/billing' },
  { label: 'Notifications', to: '/settings/notifications' },
  { label: 'Security', to: '/settings/security' },
  { label: 'Developer', to: '/settings/developer' },
  { label: 'Profile', to: '/settings/profile' },
]

export default function ProfileSettingsPage() {
  const location = useLocation()
  const [name, setName] = useState('Kris Wang')
  const [email, setEmail] = useState('kris.wang@yepai.io')
  const [language, setLanguage] = useState('en')
  const [timezone, setTimezone] = useState('utc-8')
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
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

        <div className="flex-1 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 max-w-md">
              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="profile-name">
                  Name
                </label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="profile-email">
                  Email
                </label>
                <Input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Avatar</label>
                <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-8 text-center cursor-pointer hover:bg-muted/40 transition-colors">
                  <Upload className="size-6 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG or SVG
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Language</label>
                <Select value={language} onValueChange={(v) => v && setLanguage(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="zh">Chinese</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Timezone</label>
                <Select value={timezone} onValueChange={(v) => v && setTimezone(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utc-8">
                      (UTC-8) Pacific Time
                    </SelectItem>
                    <SelectItem value="utc-5">
                      (UTC-5) Eastern Time
                    </SelectItem>
                    <SelectItem value="utc+0">
                      (UTC+0) Greenwich Mean Time
                    </SelectItem>
                    <SelectItem value="utc+8">
                      (UTC+8) China Standard Time
                    </SelectItem>
                    <SelectItem value="utc+9">
                      (UTC+9) Japan Standard Time
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-3">
                <Button onClick={handleSave}>Save</Button>
                {saved && (
                  <span className="text-sm text-green-600 font-medium">
                    Saved!
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
