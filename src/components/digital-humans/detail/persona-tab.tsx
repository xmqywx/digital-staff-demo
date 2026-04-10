import { useState } from 'react'
import { toast } from 'sonner'
import type { DigitalHuman } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface PersonaTabProps {
  digitalHuman: DigitalHuman
}

export function PersonaTab({ digitalHuman }: PersonaTabProps) {
  const [identity, setIdentity] = useState(digitalHuman.persona.identity)
  const [soul, setSoul] = useState(digitalHuman.persona.soul)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Identity</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={identity}
              onChange={(e) => setIdentity(e.target.value)}
              className="font-mono text-sm min-h-[200px]"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Values & Boundaries</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={soul}
              onChange={(e) => setSoul(e.target.value)}
              className="font-mono text-sm min-h-[200px]"
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personality & Style</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Personality Tags</p>
            <div className="flex flex-wrap gap-2">
              {digitalHuman.persona.personality.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </div>
          <Separator />
          <div>
            <p className="text-sm font-medium mb-2">Communication Style</p>
            <p className="text-sm text-muted-foreground">
              {digitalHuman.persona.communicationStyle}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={() => toast.success('Changes saved')}>
          Save Changes
        </Button>
      </div>
    </div>
  )
}
