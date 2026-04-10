import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MODEL_PROVIDERS } from '@/lib/constants'
import type { WizardData } from './wizard-shell'

interface StepModelProps {
  data: WizardData
  onChange: (patch: Partial<WizardData>) => void
}

export function StepModel({ data, onChange }: StepModelProps) {
  const selectedProvider = MODEL_PROVIDERS.find((p) => p.value === data.provider)
  const models = selectedProvider?.models ?? []

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Model Configuration</h2>
        <p className="text-sm text-muted-foreground">
          Choose the AI model and parameters.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Provider</label>
          <Select
            value={data.provider}
            onValueChange={(val) =>
              onChange({
                provider: val as string,
                model: '',
              })
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select provider" />
            </SelectTrigger>
            <SelectContent>
              {MODEL_PROVIDERS.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Model</label>
          <Select
            value={data.model}
            onValueChange={(val) => onChange({ model: val as string })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select model" />
            </SelectTrigger>
            <SelectContent>
              {models.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Temperature</label>
            <span className="text-sm text-muted-foreground">
              {data.temperature.toFixed(1)}
            </span>
          </div>
          <Slider
            min={0}
            max={1}
            step={0.1}
            value={[data.temperature]}
            onValueChange={(val) =>
              onChange({ temperature: Array.isArray(val) ? val[0] : val })
            }
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="dh-tokens">
            Max Tokens
          </label>
          <Input
            id="dh-tokens"
            type="number"
            value={data.maxTokens}
            onChange={(e) =>
              onChange({ maxTokens: parseInt(e.target.value, 10) || 0 })
            }
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Failover Provider (optional)</label>
          <Select
            value={data.failoverProvider}
            onValueChange={(val) => onChange({ failoverProvider: val as string })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="None" />
            </SelectTrigger>
            <SelectContent>
              {MODEL_PROVIDERS.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
