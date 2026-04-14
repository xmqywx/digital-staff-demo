import { User } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import type { WizardData } from './wizard-shell'

interface StepBasicInfoProps {
  data: WizardData
  onChange: (patch: Partial<WizardData>) => void
}

export function StepBasicInfo({ data, onChange }: StepBasicInfoProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Basic Information</h2>
        <p className="text-sm text-muted-foreground">
          Name the digital human and describe the business workflow it should cover.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="dh-name">
            Name *
          </label>
          <Input
            id="dh-name"
            value={data.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="e.g., WhatsApp Support Agent"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="dh-desc">
            Description
          </label>
          <Textarea
            id="dh-desc"
            rows={3}
            value={data.description}
            onChange={(e) => onChange({ description: e.target.value })}
            placeholder="Explain what the digital human should handle for the workspace team"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Avatar</label>
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-2 py-8">
              <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                <User className="size-8 text-muted-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">Avatar upload can be refined after creation</span>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
