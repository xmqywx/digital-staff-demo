import { useState } from 'react'
import { toast } from 'sonner'
import { Plus, Zap } from 'lucide-react'
import type { DigitalHuman } from '@/types'
import { MODEL_PROVIDERS } from '@/lib/constants'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Separator } from '@/components/ui/separator'
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/select'

interface ModelTabProps {
  digitalHuman: DigitalHuman
}

export function ModelTab({ digitalHuman }: ModelTabProps) {
  const [provider, setProvider] = useState(digitalHuman.model.provider)
  const [model, setModel] = useState(digitalHuman.model.model)
  const [temperature, setTemperature] = useState([0.7])
  const [maxTokens, setMaxTokens] = useState(4096)

  const currentProvider = MODEL_PROVIDERS.find((p) => p.value === provider)
  const providerLabel = currentProvider?.label ?? provider

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Model</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{providerLabel}</Badge>
            <span className="text-lg font-semibold">{model}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Provider</label>
              <Select value={provider} onValueChange={(val) => {
                setProvider(val as string)
                const p = MODEL_PROVIDERS.find((mp) => mp.value === val)
                if (p && p.models.length > 0) setModel(p.models[0])
              }}>
                <SelectTrigger className="w-full">
                  <SelectValue />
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
            <div className="space-y-2">
              <label className="text-sm font-medium">Model</label>
              <Select value={model} onValueChange={(val) => setModel(val as string)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(currentProvider?.models ?? []).map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Temperature</label>
              <span className="text-sm text-muted-foreground">{temperature[0]}</span>
            </div>
            <Slider
              value={temperature}
              onValueChange={(val) => setTemperature(Array.isArray(val) ? val : [val])}
              min={0}
              max={1}
              step={0.1}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Max Tokens</label>
            <Input
              type="number"
              value={maxTokens}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Failover</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Configure backup providers in case the primary model is unavailable.
          </p>
          <div className="flex items-center gap-2 rounded-lg border p-3">
            <Zap className="size-4 text-amber-500" />
            <span className="text-sm">OpenAI GPT-4o</span>
            <Badge variant="outline" className="ml-auto">Backup</Badge>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="size-3.5" />
            Add Failover
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>BYOK (Bring Your Own Key)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">API Key</label>
            <Input type="password" placeholder="Enter your API key" />
          </div>
          <Button variant="outline" size="sm">
            Test Connection
          </Button>
        </CardContent>
      </Card>

      <Separator />

      <div className="flex justify-end">
        <Button onClick={() => toast.success('Changes saved')}>
          Save Changes
        </Button>
      </div>
    </div>
  )
}
