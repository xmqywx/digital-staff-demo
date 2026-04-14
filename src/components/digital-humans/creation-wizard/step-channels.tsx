import {
  Send,
  Phone,
  MessageCircle,
  Check,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CHANNEL_CONFIG, MVP_CHANNELS, DEFERRED_MVP_CHANNELS, CHANNEL_DELIVERY_STATUS } from '@/lib/constants'
import type { ChannelType } from '@/types'
import type { WizardData } from './wizard-shell'

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Send,
  Phone,
  MessageCircle,
}

interface StepChannelsProps {
  data: WizardData
  onChange: (patch: Partial<WizardData>) => void
}

export function StepChannels({ data, onChange }: StepChannelsProps) {
  function toggle(ch: string) {
    const next = data.channels.includes(ch)
      ? data.channels.filter((c) => c !== ch)
      : [...data.channels, ch]
    onChange({ channels: next })
  }

  const supportedEntries = MVP_CHANNELS.map((channel) => [
    channel,
    CHANNEL_CONFIG[channel],
  ]) as [ChannelType, { label: string; icon: string }][]

  const deferredEntries = DEFERRED_MVP_CHANNELS.map((channel) => [
    channel,
    CHANNEL_CONFIG[channel],
  ]) as [ChannelType, { label: string; icon: string }][]

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Channels</h2>
        <p className="text-sm text-muted-foreground">
          Choose the channels supported in the MVP rollout. At least one channel is required before launch.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {supportedEntries.map(([key, cfg]) => {
          const Icon = ICON_MAP[cfg.icon] ?? MessageCircle
          const selected = data.channels.includes(key)
          const channelStatus = CHANNEL_DELIVERY_STATUS[key]
          return (
            <Card
              key={key}
              className={
                'relative cursor-pointer transition-colors ' +
                (selected
                  ? 'ring-2 ring-accent'
                  : 'hover:ring-1 hover:ring-accent/50')
              }
              onClick={() => toggle(key)}
            >
              <CardContent className="space-y-3 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Icon className="size-6 text-muted-foreground" />
                    <div>
                      <span className="text-sm font-medium">{cfg.label}</span>
                      <p className="text-xs text-muted-foreground">
                        {channelStatus?.setupLabel}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary">MVP</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{channelStatus?.note}</p>
                {selected && (
                  <div className="absolute right-2 top-2">
                    <Check className="size-4 text-accent" />
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="space-y-3 rounded-lg border border-dashed p-4">
        <div>
          <h3 className="text-sm font-medium">Under evaluation</h3>
          <p className="text-sm text-muted-foreground">
            These channels are visible for roadmap clarity, but are not part of the committed MVP.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {deferredEntries.map(([key, cfg]) => {
            const Icon = ICON_MAP[cfg.icon] ?? MessageCircle
            const channelStatus = CHANNEL_DELIVERY_STATUS[key]

            return (
              <Card key={key} className="opacity-75">
                <CardContent className="space-y-3 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className="size-6 text-muted-foreground" />
                      <div>
                        <span className="text-sm font-medium">{cfg.label}</span>
                        <p className="text-xs text-muted-foreground">
                          {channelStatus?.setupLabel}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline">Later</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{channelStatus?.note}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
