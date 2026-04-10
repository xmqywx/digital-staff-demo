import { useNavigate } from 'react-router-dom'
import { User, Building2, Code } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const paths = [
  {
    icon: User,
    title: 'Personal',
    description: 'Build a personal AI assistant for everyday tasks.',
  },
  {
    icon: Building2,
    title: 'Business',
    description: 'Deploy digital staff to handle customer-facing workflows.',
  },
  {
    icon: Code,
    title: 'Developer',
    description: 'Integrate AI agents via APIs and custom tooling.',
  },
]

export default function OnboardingWelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome to Digital Staff
          </h1>
          <p className="text-muted-foreground">
            How do you plan to use the platform?
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {paths.map((p) => (
            <Card
              key={p.title}
              className="cursor-pointer transition-colors hover:border-primary/50 hover:bg-accent/50"
              onClick={() => navigate('/onboarding/create')}
            >
              <CardContent className="flex flex-col items-center gap-3 py-8">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <p.icon className="size-6" />
                </div>
                <h3 className="font-medium">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
