import {
  Send,
  Hash,
  Gamepad2,
  Phone,
  MessageCircle,
  Bird,
  MessageSquare,
  Mail,
  Smartphone,
  Bell,
  Globe,
  Check,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { CHANNEL_CONFIG } from '@/lib/constants'
import type { ChannelType } from '@/types'
import type { WizardData } from './wizard-shell'

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Send,
  Hash,
  Gamepad2,
  Phone,
  MessageCircle,
  Bird,
  MessageSquare,
  Mail,
  Smartphone,
  Bell,
  Globe,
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

  const entries = Object.entries(CHANNEL_CONFIG) as [
    ChannelType,
    { label: string; icon: string },
  ][]

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Channels</h2>
        <p className="text-sm text-muted-foreground">
          Select the channels this digital human will be available on.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {entries.map(([key, cfg]) => {
          const Icon = ICON_MAP[cfg.icon] ?? Globe
          const selected = data.channels.includes(key)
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
              <CardContent className="flex flex-col items-center gap-2 py-4">
                <Icon className="size-6 text-muted-foreground" />
                <span className="text-sm font-medium">{cfg.label}</span>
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
    </div>
  )
}
