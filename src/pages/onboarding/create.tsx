import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { mockTemplates } from '@/data/templates'

const popularTemplates = mockTemplates.slice(0, 4)

export default function OnboardingCreatePage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Create Your First Digital Human
          </h1>
          <p className="text-muted-foreground">
            Pick a template to get started quickly, or build from scratch.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularTemplates.map((t) => (
            <Card
              key={t.id}
              className="cursor-pointer text-left transition-colors hover:border-primary/50 hover:bg-accent/50"
              onClick={() => navigate('/onboarding/channel')}
            >
              <CardContent className="space-y-2 py-6">
                <h3 className="font-medium">{t.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {t.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{t.skillCount} skills</span>
                  <span>{t.useCount} uses</span>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card
            className="cursor-pointer text-left transition-colors hover:border-primary/50 hover:bg-accent/50"
            onClick={() => navigate('/onboarding/channel')}
          >
            <CardContent className="flex flex-col items-center justify-center gap-3 py-6 text-center">
              <div className="flex size-10 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 text-muted-foreground">
                <Plus className="size-5" />
              </div>
              <h3 className="font-medium">Start from Scratch</h3>
              <p className="text-sm text-muted-foreground">
                Build a custom digital human from the ground up.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
