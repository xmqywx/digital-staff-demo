import { useState } from 'react'
import { toast } from 'sonner'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const TOOLS = [
  { name: 'shell_execute',    defaultEnabled: true  },
  { name: 'email_send',       defaultEnabled: true  },
  { name: 'http_request',     defaultEnabled: true  },
  { name: 'database_write',   defaultEnabled: false },
  { name: 'file_delete',      defaultEnabled: false },
]

const NOTIFICATION_CHANNELS = [
  { id: 'email',  label: 'Email',       defaultChecked: true  },
  { id: 'slack',  label: 'Slack',       defaultChecked: false },
  { id: 'inapp',  label: 'In-app push', defaultChecked: true  },
]

export default function ApprovalSettingsPage() {
  const [toolToggles, setToolToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(TOOLS.map((t) => [t.name, t.defaultEnabled]))
  )
  const [notifications, setNotifications] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFICATION_CHANNELS.map((c) => [c.id, c.defaultChecked]))
  )
  const [timeout, setTimeout_] = useState(30)
  const [fallback, setFallback] = useState('reject')

  function handleSave() {
    toast.success('Settings saved.')
  }

  return (
    <PageTransition>
      <PageHeader title="Approval Settings" />

      <div className="mt-6 space-y-6 max-w-2xl">
        {/* Tools Requiring Approval */}
        <Card>
          <CardHeader>
            <CardTitle>Tools Requiring Approval</CardTitle>
          </CardHeader>
          <CardContent className="space-y-0">
            {TOOLS.map((tool, i) => (
              <div key={tool.name}>
                <div className="flex items-center justify-between py-3">
                  <span className="font-mono text-sm">{tool.name}</span>
                  <Switch
                    checked={toolToggles[tool.name]}
                    onCheckedChange={(checked) =>
                      setToolToggles((prev) => ({ ...prev, [tool.name]: checked }))
                    }
                  />
                </div>
                {i < TOOLS.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Notification Channels */}
        <Card>
          <CardHeader>
            <CardTitle>Notification Channels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {NOTIFICATION_CHANNELS.map((channel) => (
              <label
                key={channel.id}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="size-4 rounded border-input accent-primary"
                  checked={notifications[channel.id]}
                  onChange={(e) =>
                    setNotifications((prev) => ({ ...prev, [channel.id]: e.target.checked }))
                  }
                />
                <span className="text-sm">{channel.label}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Timeout */}
        <Card>
          <CardHeader>
            <CardTitle>Timeout</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Input
                type="number"
                className="w-24"
                min={1}
                value={timeout}
                onChange={(e) => setTimeout_(Number(e.target.value))}
              />
              <span className="text-sm text-muted-foreground">minutes</span>
            </div>
          </CardContent>
        </Card>

        {/* Fallback on Timeout */}
        <Card>
          <CardHeader>
            <CardTitle>Fallback on Timeout</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={fallback} onValueChange={(val) => val && setFallback(val)}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="reject">Reject</SelectItem>
                <SelectItem value="approve">Approve</SelectItem>
                <SelectItem value="escalate">Escalate</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Button onClick={handleSave}>Save Settings</Button>
      </div>
    </PageTransition>
  )
}
