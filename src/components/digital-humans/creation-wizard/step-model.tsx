import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { WizardData } from './wizard-shell'

interface StepModelProps {
  data: WizardData
  onChange: (patch: Partial<WizardData>) => void
}

export function StepModel({ data: _data, onChange: _onChange }: StepModelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Managed Runtime</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>
          Custom model selection is hidden in the MVP. All approved skills run on the shared
          managed runtime so launch behavior stays predictable.
        </p>
        <p>
          Advanced model controls can come back later once the product expands beyond the first
          B2B release.
        </p>
      </CardContent>
    </Card>
  )
}
