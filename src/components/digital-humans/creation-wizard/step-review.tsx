import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { mockSkills } from '@/data/skills'
import type { ChannelType } from '@/types'
import type { WizardData } from './wizard-shell'

interface StepReviewProps {
  data: WizardData
}

export function StepReview({ data }: StepReviewProps) {
  const selectedSkills = mockSkills.filter((skill) => data.selectedSkillIds.includes(skill.id))

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Review</h2>
        <p className="text-sm text-muted-foreground">
          Confirm the MVP configuration before creating the digital human workspace.
        </p>
      </div>

      <div className="space-y-4 rounded-lg border p-4">
        {/* Basic Info */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Basic Info</h3>
          <p className="text-sm">
            <span className="text-muted-foreground">Name:</span> {data.name || '(not set)'}
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Description:</span>{' '}
            {data.description || '(not set)'}
          </p>
        </div>

        <Separator />

        {/* Persona */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Persona</h3>
          <p className="text-sm">
            <span className="text-muted-foreground">Role:</span> {data.role || '(not set)'}
          </p>
          {data.personality.length > 0 && (
            <div className="flex flex-wrap gap-1">
              <span className="text-sm text-muted-foreground">Personality:</span>
              {data.personality.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          <p className="text-sm">
            <span className="text-muted-foreground">Style:</span>{' '}
            {data.communicationStyle || '(not set)'}
          </p>
        </div>

        <Separator />

        {/* Runtime */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Runtime</h3>
          <p className="text-sm">
            <span className="text-muted-foreground">Model policy:</span>{' '}
            Shared managed model for all approved skills in the MVP
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Storage model:</span>{' '}
            Workspace-backed configuration and skill copies
          </p>
        </div>

        <Separator />

        {/* Skills */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Skills</h3>
          {selectedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {selectedSkills.map((skill) => (
                <Badge key={skill.id} variant="secondary">
                  {skill.name}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No skills selected</p>
          )}
        </div>

        <Separator />

        {/* Channels */}
        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Channels</h3>
          {data.channels.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {data.channels.map((ch) => (
                <Badge key={ch} variant="outline">
                  {CHANNEL_CONFIG[ch as ChannelType]?.label ?? ch}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No channels selected</p>
          )}
        </div>

        <Separator />

        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Deferred from MVP</h3>
          <p className="text-sm text-muted-foreground">
            Knowledge upload, team management, custom model selection, and advanced automation controls stay hidden for now.
          </p>
        </div>
      </div>
    </div>
  )
}
