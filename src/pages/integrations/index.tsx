import { useNavigate } from 'react-router-dom'
import {
  Send, Hash, Gamepad2, Phone, MessageCircle, Bird,
  MessageSquare, Mail, Smartphone, Bell, Globe,
  ShoppingBag, Target, MailOpen, Headphones, Zap,
  Code, FileText, CalendarDays,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageTransition } from '@/components/shared/page-transition'
import { PageHeader } from '@/components/shared/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockIntegrations } from '@/data/integrations'

const iconMap: Record<string, LucideIcon> = {
  Send, Hash, Gamepad2, Phone, MessageCircle, Bird,
  MessageSquare, Mail, Smartphone, Bell, Globe,
  ShoppingBag, Target, MailOpen, Headphones, Zap,
  Github: Code, FileText, CalendarDays,
}

const supportedNames = new Set(['Telegram', 'WhatsApp'])
const evaluationNames = new Set(['WeChat'])

const supportedIntegrations = mockIntegrations.filter((i) => supportedNames.has(i.name))
const evaluationIntegrations = mockIntegrations.filter((i) => evaluationNames.has(i.name))

function IntegrationGrid({
  title,
  integrations,
}: {
  title: string
  integrations: typeof mockIntegrations
}) {
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => {
          const Icon = iconMap[integration.icon] ?? Globe
          const isEvaluation = evaluationNames.has(integration.name)
          return (
            <Card key={integration.id}>
              <CardContent className="flex flex-col gap-3 py-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium">{integration.name}</h3>
                    </div>
                  </div>
                  <Badge
                    variant={integration.connected ? 'default' : isEvaluation ? 'outline' : 'secondary'}
                    className={
                      integration.connected
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : ''
                    }
                  >
                    {integration.connected ? 'Connected' : isEvaluation ? 'Under evaluation' : 'Not Connected'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {integration.description}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  onClick={() => navigate(`/integrations/${integration.id}`)}
                >
                  Open Setup
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default function IntegrationsPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Channel Setup"
        description="Guide workspace owners through the Telegram and WhatsApp setup flows used in the MVP."
      />

      <div className="mt-6 space-y-10">
        <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
          Third-party service integrations and broader channel coverage stay hidden in the MVP.
          This page focuses on the bind and unbind flows for launch-ready messaging channels.
        </div>
        <IntegrationGrid title="Ready for MVP" integrations={supportedIntegrations} />
        <IntegrationGrid title="Still Under Evaluation" integrations={evaluationIntegrations} />
      </div>
    </PageTransition>
  )
}
