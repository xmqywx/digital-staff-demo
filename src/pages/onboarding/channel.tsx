import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Hash, Gamepad2, Globe } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const channels = [
  { id: 'telegram', label: 'Telegram', icon: Send },
  { id: 'slack', label: 'Slack', icon: Hash },
  { id: 'discord', label: 'Discord', icon: Gamepad2 },
  { id: 'web', label: 'Web Chat', icon: Globe },
]

export default function OnboardingChannelPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Connect a Channel
          </h1>
          <p className="text-muted-foreground">
            Choose where your digital human will communicate. You can add more later.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {channels.map((ch) => (
            <Card
              key={ch.id}
              className={`cursor-pointer transition-colors hover:border-primary/50 ${
                selected === ch.id
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                  : ''
              }`}
              onClick={() => setSelected(ch.id)}
            >
              <CardContent className="flex flex-col items-center gap-3 py-8">
                <ch.icon className="size-8 text-muted-foreground" />
                <span className="text-sm font-medium">{ch.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3">
          <Button
            variant="ghost"
            onClick={() => navigate('/onboarding/plan')}
          >
            Skip for now
          </Button>
          <Button onClick={() => navigate('/onboarding/plan')}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
