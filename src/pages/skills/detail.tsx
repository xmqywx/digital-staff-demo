import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { mockSkills } from '@/data/skills'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { PageTransition } from '@/components/shared/page-transition'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function SkillDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { digitalHumans } = useDigitalHumansStore()
  const [selectedHuman, setSelectedHuman] = useState<string | null>(null)

  const skill = mockSkills.find((s) => s.id === id)

  if (!skill) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-semibold">Skill not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/skills')}>
          Back to Marketplace
        </Button>
      </div>
    )
  }

  const tomlPreview = `[skill]
name = "${skill.name}"
version = "${skill.version}"
description = "${skill.description}"
author = "${skill.author}"

[[skill.tools]]
name = "${skill.name.toLowerCase().replace(/\s+/g, '_')}_execute"
description = "Execute the ${skill.name} skill"`

  return (
    <PageTransition>
      <div className="max-w-2xl space-y-6">
        {/* Back link */}
        <button
          onClick={() => navigate('/skills')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Marketplace
        </button>

        {/* Name + version + author */}
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-semibold">{skill.name}</h1>
            <span className="text-sm text-muted-foreground bg-muted rounded px-1.5 py-0.5">
              v{skill.version}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">by {skill.author}</p>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="secondary">{skill.category}</Badge>
          <span className="text-sm text-muted-foreground">
            {skill.installCount.toLocaleString()} installs
          </span>
        </div>

        <Separator />

        {/* Full description */}
        <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>

        <Separator />

        {/* SKILL.toml preview */}
        <div className="space-y-3">
          <h2 className="font-semibold">SKILL.toml Preview</h2>
          <pre className="bg-neutral-950 text-neutral-50 p-4 rounded-lg font-mono text-sm overflow-x-auto whitespace-pre-wrap">
            {tomlPreview}
          </pre>
        </div>

        <Separator />

        {/* Install to Digital Human */}
        <div className="space-y-3">
          <h2 className="font-semibold">Install to Digital Human</h2>
          <div className="flex items-center gap-3">
            <Select value={selectedHuman} onValueChange={setSelectedHuman}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Select a digital human" />
              </SelectTrigger>
              <SelectContent>
                {digitalHumans.map((dh) => (
                  <SelectItem key={dh.id} value={dh.id}>
                    {dh.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button disabled={!selectedHuman || selectedHuman === null}>Install</Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
