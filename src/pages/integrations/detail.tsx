import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Send, Hash, Gamepad2, Phone, MessageCircle, Bird,
  MessageSquare, Mail, Smartphone, Bell, Globe,
  ShoppingBag, Target, MailOpen, Headphones, Zap,
  Code, FileText, CalendarDays, ArrowLeft,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockIntegrations } from '@/data/integrations'

const iconMap: Record<string, LucideIcon> = {
  Send, Hash, Gamepad2, Phone, MessageCircle, Bird,
  MessageSquare, Mail, Smartphone, Bell, Globe,
  ShoppingBag, Target, MailOpen, Headphones, Zap,
  Github: Code, FileText, CalendarDays,
}

export default function IntegrationDetailPage() {
  const { id } = useParams()
  const integration = mockIntegrations.find((i) => i.id === id)
  const [token, setToken] = useState('')
  const [connecting, setConnecting] = useState(false)
  const [disconnected, setDisconnected] = useState(false)

  if (!integration) {
    return (
      <PageTransition>
        <PageHeader title="Integration Not Found" />
        <p className="mt-4 text-muted-foreground">
          The requested integration could not be found.
        </p>
      </PageTransition>
    )
  }

  const Icon = iconMap[integration.icon] ?? Globe
  const isConnected = integration.connected && !disconnected
  const isWeChat = integration.name === 'WeChat'
  const fieldLabel = integration.name === 'Telegram' ? 'Telegram bot token' : 'Access token'
  const helperText = integration.name === 'Telegram'
    ? 'Telegram only needs a bot token, which makes it the fastest launch channel.'
    : integration.name === 'WhatsApp'
      ? 'WhatsApp requires Meta business credentials before the digital human can be started.'
      : 'This channel is still being evaluated for the MVP.'

  return (
    <PageTransition>
      <Link
        to="/integrations"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Integrations
      </Link>

      <PageHeader title={integration.name} description={helperText} />

      <div className="mt-6 max-w-xl space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-lg bg-muted">
                <Icon className="size-6 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <CardTitle>{integration.name}</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">
                  {integration.description}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Status:</span>
              <Badge
                variant={isConnected ? 'default' : 'secondary'}
                className={
                  isConnected
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : ''
                }
              >
                {isConnected ? 'Connected' : 'Not Connected'}
              </Badge>
            </div>

            {isConnected ? (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDisconnected(true)}
              >
                Disconnect
              </Button>
            ) : isWeChat ? (
              <div className="space-y-3 rounded-lg border border-dashed p-4">
                <Badge variant="outline">Under evaluation</Badge>
                <p className="text-sm text-muted-foreground">
                  WeChat is visible for planning, but the setup complexity is still being reviewed
                  and it is not part of the committed MVP delivery scope.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium" htmlFor="api-token">
                    {fieldLabel}
                  </label>
                  <Input
                    id="api-token"
                    placeholder={`Paste your ${fieldLabel.toLowerCase()} here`}
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                  />
                </div>
                <div className="rounded-lg border bg-muted/30 p-3 text-sm text-muted-foreground">
                  The frontend owns the full bind and unbind guidance flow. The backend only needs
                  to persist the final verified configuration.
                </div>
                <Button
                  size="sm"
                  onClick={() => {
                    setConnecting(true)
                    setTimeout(() => setConnecting(false), 1000)
                  }}
                  disabled={connecting}
                >
                  {connecting ? 'Connecting...' : 'Connect'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}
