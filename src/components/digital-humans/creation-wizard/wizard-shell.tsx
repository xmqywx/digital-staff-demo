import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StepBasicInfo } from './step-basic-info'
import { StepPersona } from './step-persona'
import { StepSkills } from './step-skills'
import { StepChannels } from './step-channels'
import { StepReview } from './step-review'
import { ProvisioningProgress } from '../provisioning-progress'

export interface WizardData {
  name: string
  description: string
  role: string
  personality: string[]
  communicationStyle: string
  identity: string
  soul: string
  selectedSkillIds: string[]
  channels: string[]
}

const INITIAL_DATA: WizardData = {
  name: '',
  description: '',
  role: '',
  personality: [],
  communicationStyle: '',
  identity: '',
  soul: '',
  selectedSkillIds: [],
  channels: [],
}

const STEP_LABELS = [
  'Basic Info',
  'Persona',
  'Skills',
  'Channels',
  'Review',
]

export function WizardShell() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<WizardData>(INITIAL_DATA)
  const [provisioning, setProvisioning] = useState(false)

  function patch(updates: Partial<WizardData>) {
    setData((prev) => ({ ...prev, ...updates }))
  }

  function canContinue(currentStep: number) {
    if (currentStep === 0) return data.name.trim().length > 0
    if (currentStep === 2) return data.selectedSkillIds.length > 0
    if (currentStep === 3) return data.channels.length > 0
    return true
  }

  if (provisioning) {
    return <ProvisioningProgress formData={data} />
  }

  return (
    <div className="space-y-8">
      {/* Progress indicator */}
      <nav className="flex items-center justify-center gap-2">
        {STEP_LABELS.map((label, i) => {
          const isComplete = i < step
          const isCurrent = i === step
          return (
            <div key={label} className="flex items-center gap-2">
              {i > 0 && (
                <div
                  className={
                    'hidden h-px w-6 sm:block ' +
                    (i <= step ? 'bg-accent' : 'bg-border')
                  }
                />
              )}
              <div className="flex flex-col items-center gap-1">
                <div
                  className={
                    'flex size-8 items-center justify-center rounded-full text-sm font-medium ' +
                    (isCurrent
                      ? 'bg-accent text-white'
                      : isComplete
                        ? 'bg-accent/20 text-accent'
                        : 'bg-muted text-muted-foreground')
                  }
                >
                  {isComplete ? <Check className="size-4" /> : i + 1}
                </div>
                <span
                  className={
                    'hidden text-xs sm:block ' +
                    (isCurrent
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground')
                  }
                >
                  {label}
                </span>
              </div>
            </div>
          )
        })}
      </nav>

      {/* Step content */}
      <div className="mx-auto max-w-2xl">
        {step === 0 && <StepBasicInfo data={data} onChange={patch} />}
        {step === 1 && <StepPersona data={data} onChange={patch} />}
        {step === 2 && <StepSkills data={data} onChange={patch} />}
        {step === 3 && <StepChannels data={data} onChange={patch} />}
        {step === 4 && <StepReview data={data} />}
      </div>

      {/* Navigation */}
      <div className="mx-auto flex max-w-2xl justify-between">
        <Button
          variant="outline"
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
        >
          Back
        </Button>
        {step < STEP_LABELS.length - 1 ? (
          <Button disabled={!canContinue(step)} onClick={() => setStep((s) => s + 1)}>
            Next
          </Button>
        ) : (
          <Button disabled={!canContinue(step)} onClick={() => setProvisioning(true)}>
            Create Digital Human
          </Button>
        )}
      </div>
    </div>
  )
}
