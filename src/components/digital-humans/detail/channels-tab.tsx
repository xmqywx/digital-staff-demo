import type { DigitalHuman, ChannelType } from '@/types'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface ChannelsTabProps {
  digitalHuman: DigitalHuman
}

const allChannels = Object.keys(CHANNEL_CONFIG) as ChannelType[]

export function ChannelsTab({ digitalHuman }: ChannelsTabProps) {
  const connectedSet = new Set(digitalHuman.channels)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {allChannels.map((channel) => {
          const config = CHANNEL_CONFIG[channel]
          const isConnected = connectedSet.has(channel)

          return (
            <Card key={channel} className={!isConnected ? 'opacity-50' : ''}>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center justify-center size-10 rounded-lg ${isConnected ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      <ChannelIcon channel={channel} size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{config.label}</p>
                      {isConnected ? (
                        <Badge variant="secondary" className="mt-1 text-green-600">Connected</Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">Not connected</span>
                      )}
                    </div>
                  </div>
                  {!isConnected && (
                    <Button variant="outline" size="sm">
                      Connect
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
