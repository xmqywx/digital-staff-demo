import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PERSONALITY_TAGS } from '@/lib/constants'
import type { WizardData } from './wizard-shell'

interface StepPersonaProps {
  data: WizardData
  onChange: (patch: Partial<WizardData>) => void
}

const COMM_STYLES = ['Concise', 'Detailed', 'Balanced']

export function StepPersona({ data, onChange }: StepPersonaProps) {
  function toggleTag(tag: string) {
    const next = data.personality.includes(tag)
      ? data.personality.filter((t) => t !== tag)
      : [...data.personality, tag]
    onChange({ personality: next })
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Persona</h2>
        <p className="text-sm text-muted-foreground">
          Define the operating role and communication style for the business use case.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="dh-role">
            Business Role
          </label>
          <Input
            id="dh-role"
            value={data.role}
            onChange={(e) => onChange({ role: e.target.value })}
            placeholder="e.g., You support inbound customer issues for YepAI"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Personality</label>
          <div className="flex flex-wrap gap-2">
            {PERSONALITY_TAGS.map((tag) => {
              const selected = data.personality.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={
                    'inline-flex h-7 cursor-pointer items-center rounded-full border px-3 text-xs font-medium transition-colors ' +
                    (selected
                      ? 'border-transparent bg-accent text-white'
                      : 'border-border text-foreground hover:bg-muted')
                  }
                >
                  {tag}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Communication Style</label>
          <Select
            value={data.communicationStyle}
            onValueChange={(val) => onChange({ communicationStyle: val as string })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              {COMM_STYLES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="dh-identity">
            Identity Instructions
          </label>
          <Textarea
            id="dh-identity"
            rows={5}
            value={data.identity}
            onChange={(e) => onChange({ identity: e.target.value })}
            placeholder="Describe who this digital human is and what context it should operate with..."
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="dh-soul">
            Values &amp; Boundaries
          </label>
          <Textarea
            id="dh-soul"
            rows={5}
            value={data.soul}
            onChange={(e) => onChange({ soul: e.target.value })}
            placeholder="Define what it should optimize for, and what it must avoid..."
          />
        </div>
      </div>
    </div>
  )
}
