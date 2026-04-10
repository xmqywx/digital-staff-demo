import { Plus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockTemplates } from '@/data/templates'
import type { WizardData } from './wizard-shell'

interface StepMethodProps {
  onSelectTemplate: (templateId: string, prefill: Partial<WizardData>) => void
  onStartBlank: () => void
}

export function StepMethod({ onSelectTemplate, onStartBlank }: StepMethodProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Choose a starting point</h2>
        <p className="text-sm text-muted-foreground">
          Pick a template or start from scratch.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockTemplates.map((t) => (
          <Card
            key={t.id}
            className="cursor-pointer transition-colors hover:ring-2 hover:ring-accent"
            onClick={() =>
              onSelectTemplate(t.id, {
                name: t.name,
                description: t.description,
                role: `You are a ${t.name.toLowerCase()} assistant.`,
              })
            }
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{t.name}</span>
                <Badge variant="secondary">{t.category}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {t.description}
              </p>
              <p className="text-xs text-muted-foreground">
                {t.skillCount} skills included
              </p>
            </CardContent>
          </Card>
        ))}

        <Card
          className="cursor-pointer border-dashed transition-colors hover:ring-2 hover:ring-accent"
          onClick={onStartBlank}
        >
          <CardContent className="flex h-full min-h-[140px] flex-col items-center justify-center gap-2">
            <Plus className="size-8 text-muted-foreground" />
            <span className="text-sm font-medium">Create Custom</span>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
