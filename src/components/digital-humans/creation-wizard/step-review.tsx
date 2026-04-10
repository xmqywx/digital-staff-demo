import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { MODEL_PROVIDERS, CHANNEL_CONFIG } from '@/lib/constants'
import type { ChannelType } from '@/types'
import type { WizardData } from './wizard-shell'

interface StepReviewProps {
  data: WizardData
}

export function StepReview({ data }: StepReviewProps) {
  const providerLabel =
    MODEL_PROVIDERS.find((p) => p.value === data.provider)?.label ?? data.provider

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Review</h2>
        <p className="text-sm text-muted-foreground">
          Confirm the details before creating your digital human.
        </p>
      </div>

      <div className="space-y-4 rounded-lg border p-4">
        {/* Basic Info */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Basic Info</h3>
          <p className="text-sm">
            <span className="text-muted-foreground">Name:</span> {data.name || '(not set)'}
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Description:</span>{' '}
            {data.description || '(not set)'}
          </p>
        </div>

        <Separator />

        {/* Persona */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Persona</h3>
          <p className="text-sm">
            <span className="text-muted-foreground">Role:</span> {data.role || '(not set)'}
          </p>
          {data.personality.length > 0 && (
            <div className="flex flex-wrap gap-1">
              <span className="text-sm text-muted-foreground">Personality:</span>
              {data.personality.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          <p className="text-sm">
            <span className="text-muted-foreground">Style:</span>{' '}
            {data.communicationStyle || '(not set)'}
          </p>
        </div>

        <Separator />

        {/* Model */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Model</h3>
          <p className="text-sm">
            <span className="text-muted-foreground">Provider / Model:</span>{' '}
            {providerLabel} / {data.model || '(not set)'}
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Temperature:</span>{' '}
            {data.temperature.toFixed(1)}
          </p>
        </div>

        <Separator />

        {/* Channels */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Channels</h3>
          {data.channels.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {data.channels.map((ch) => (
                <Badge key={ch} variant="outline">
                  {CHANNEL_CONFIG[ch as ChannelType]?.label ?? ch}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No channels selected</p>
          )}
        </div>
      </div>
    </div>
  )
}
