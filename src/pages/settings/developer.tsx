import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ExternalLink, Eye, EyeOff, Copy } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@/components/ui/table'

const settingsNavItems = [
  { label: 'General', to: '/settings' },
  { label: 'Team', to: '/settings/team' },
  { label: 'Billing', to: '/settings/billing' },
  { label: 'Notifications', to: '/settings/notifications' },
  { label: 'Security', to: '/settings/security' },
  { label: 'Developer', to: '/settings/developer' },
  { label: 'Profile', to: '/settings/profile' },
]

const mockApiKeys = [
  {
    id: 'key-1',
    name: 'Production',
    key: 'ds_prod_aBcDeFgHiJkLmNoPqRsTuVwXyZ123456',
    created: '2026-03-01',
    lastUsed: '2 hours ago',
  },
  {
    id: 'key-2',
    name: 'Development',
    key: 'ds_dev_xYzAbCdEfGhIjKlMnOpQrStUvWx789012',
    created: '2026-03-15',
    lastUsed: '5 days ago',
  },
]

export default function DeveloperSettingsPage() {
  const location = useLocation()
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({})

  function toggleKeyVisibility(id: string) {
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function maskKey(key: string) {
    return key.slice(0, 8) + '...' + key.slice(-4)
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
          {/* API Docs */}
          <Card>
            <CardHeader>
              <CardTitle>API Documentation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Explore the full REST API reference to integrate Digital Staff
                into your applications.
              </p>
              <Button
                variant="outline"
                size="sm"
                render={
                  <a
                    href="https://docs.digitalstaff.ai/api"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                View API Docs
                <ExternalLink className="ml-1.5 size-3.5" />
              </Button>
            </CardContent>
          </Card>

          {/* API Keys */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>API Keys</CardTitle>
                <Button size="sm">Create Key</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Last Used</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockApiKeys.map((k) => (
                    <TableRow key={k.id}>
                      <TableCell className="font-medium">{k.name}</TableCell>
                      <TableCell>
                        <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                          {visibleKeys[k.id] ? k.key : maskKey(k.key)}
                        </code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {k.created}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {k.lastUsed}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => toggleKeyVisibility(k.id)}
                          >
                            {visibleKeys[k.id] ? (
                              <EyeOff className="size-4" />
                            ) : (
                              <Eye className="size-4" />
                            )}
                          </Button>
                          <Button variant="ghost" size="icon-sm">
                            <Copy className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Webhooks */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Webhook Endpoints</CardTitle>
                <Button size="sm" variant="outline">
                  Create Webhook
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <p className="text-sm text-muted-foreground">
                  No webhook endpoints configured yet.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Webhooks let you receive real-time events from your digital
                  humans.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
