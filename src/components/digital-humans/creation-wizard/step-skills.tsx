import { Check, ShieldCheck } from 'lucide-react'
import { mockSkills } from '@/data/skills'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { WizardData } from './wizard-shell'

interface StepSkillsProps {
  data: WizardData
  onChange: (patch: Partial<WizardData>) => void
}

const MAX_SKILLS = 10

export function StepSkills({ data, onChange }: StepSkillsProps) {
  const selectedSet = new Set(data.selectedSkillIds)

  function toggleSkill(skillId: string) {
    const selected = selectedSet.has(skillId)

    if (selected) {
      onChange({
        selectedSkillIds: data.selectedSkillIds.filter((id) => id !== skillId),
      })
      return
    }

    if (data.selectedSkillIds.length >= MAX_SKILLS) return

    onChange({
      selectedSkillIds: [...data.selectedSkillIds, skillId],
    })
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Approved Skills</h2>
        <p className="text-sm text-muted-foreground">
          Choose from the admin-reviewed skill library. Each digital human can use up to
          {` ${MAX_SKILLS} `}skills in the MVP.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-lg border bg-muted/30 px-4 py-3 text-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-emerald-600" />
          <span>All selected skills run on the shared managed model for the first release.</span>
        </div>
        <Badge variant="secondary">
          {data.selectedSkillIds.length}/{MAX_SKILLS}
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {mockSkills.map((skill) => {
          const selected = selectedSet.has(skill.id)
          const disabled = !selected && data.selectedSkillIds.length >= MAX_SKILLS

          return (
            <Card
              key={skill.id}
              className={[
                'cursor-pointer transition-colors',
                selected ? 'border-accent ring-2 ring-accent/30' : 'hover:border-accent/50',
                disabled ? 'cursor-not-allowed opacity-60' : '',
              ].join(' ')}
              onClick={() => !disabled && toggleSkill(skill.id)}
            >
              <CardContent className="space-y-3 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">v{skill.version}</p>
                  </div>
                  {selected && <Check className="size-4 text-accent" />}
                </div>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{skill.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {skill.installCount.toLocaleString()} installs
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
