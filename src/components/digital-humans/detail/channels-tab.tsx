import type { DigitalHuman, ChannelType } from '@/types'
import {
  CHANNEL_CONFIG,
  MVP_CHANNELS,
  DEFERRED_MVP_CHANNELS,
  CHANNEL_DELIVERY_STATUS,
} from '@/lib/constants'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface ChannelsTabProps {
  digitalHuman: DigitalHuman
}

const allChannels = [...MVP_CHANNELS, ...DEFERRED_MVP_CHANNELS] as ChannelType[]

export function ChannelsTab({ digitalHuman }: ChannelsTabProps) {
  const connectedSet = new Set(digitalHuman.channels)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {allChannels.map((channel) => {
          const config = CHANNEL_CONFIG[channel]
          const isConnected = connectedSet.has(channel)
          const channelStatus = CHANNEL_DELIVERY_STATUS[channel]
          const isEvaluation = channelStatus?.status === 'evaluation'

          return (
            <Card key={channel} className={!isConnected && !isEvaluation ? 'opacity-80' : ''}>
              <CardContent>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`flex items-center justify-center size-10 rounded-lg ${isConnected ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      <ChannelIcon channel={channel} size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{config.label}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{channelStatus?.setupLabel}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{channelStatus?.note}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {isConnected ? (
                      <Badge variant="secondary" className="text-green-600">Connected</Badge>
                    ) : isEvaluation ? (
                      <Badge variant="outline">Under evaluation</Badge>
                    ) : (
                      <Badge variant="secondary">Setup required</Badge>
                    )}
                    {!isConnected && !isEvaluation && (
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
