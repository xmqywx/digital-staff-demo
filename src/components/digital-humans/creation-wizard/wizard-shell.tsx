import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StepMethod } from './step-method'
import { StepBasicInfo } from './step-basic-info'
import { StepPersona } from './step-persona'
import { StepModel } from './step-model'
import { StepChannels } from './step-channels'
import { StepReview } from './step-review'
import { ProvisioningProgress } from '../provisioning-progress'

export interface WizardData {
  templateId?: string
  name: string
  description: string
  role: string
  personality: string[]
  communicationStyle: string
  identity: string
  soul: string
  provider: string
  model: string
  temperature: number
  maxTokens: number
  failoverProvider: string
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
  provider: '',
  model: '',
  temperature: 0.7,
  maxTokens: 4096,
  failoverProvider: '',
  channels: [],
}

const STEP_LABELS = [
  'Method',
  'Basic Info',
  'Persona',
  'Model',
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

  function handleSelectTemplate(templateId: string, prefill: Partial<WizardData>) {
    patch({ templateId, ...prefill })
    setStep(1)
  }

  function handleStartBlank() {
    setData(INITIAL_DATA)
    setStep(1)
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
        {step === 0 && (
          <StepMethod
            onSelectTemplate={handleSelectTemplate}
            onStartBlank={handleStartBlank}
          />
        )}
        {step === 1 && <StepBasicInfo data={data} onChange={patch} />}
        {step === 2 && <StepPersona data={data} onChange={patch} />}
        {step === 3 && <StepModel data={data} onChange={patch} />}
        {step === 4 && <StepChannels data={data} onChange={patch} />}
        {step === 5 && <StepReview data={data} />}
      </div>

      {/* Navigation */}
      {step > 0 && (
        <div className="mx-auto flex max-w-2xl justify-between">
          <Button
            variant="outline"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
          >
            Back
          </Button>
          {step < 5 ? (
            <Button onClick={() => setStep((s) => s + 1)}>Next</Button>
          ) : (
            <Button onClick={() => setProvisioning(true)}>
              Create Digital Human
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
