import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Loader2, CheckCircle2, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { mockSkills } from '@/data/skills'
import type { DigitalHuman, ChannelType } from '@/types'

interface ProvisioningProgressProps {
  formData: {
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
}

const STEPS = [
  'Preparing workspace files...',
  'Copying approved skills...',
  'Writing channel configuration...',
  'Starting managed runtime...',
  'Ready!',
]

export function ProvisioningProgress({ formData }: ProvisioningProgressProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [done, setDone] = useState(false)
  const navigate = useNavigate()
  const addHuman = useDigitalHumansStore((s) => s.add)

  const addToStore = useCallback(() => {
    const id = `dh-${Date.now()}`
    const now = new Date().toISOString()
    const selectedSkills = mockSkills
      .filter((skill) => formData.selectedSkillIds.includes(skill.id))
      .map((skill) => ({
        skillId: skill.id,
        name: skill.name,
        version: skill.version,
        category: skill.category,
        enabled: true,
      }))

    const dh: DigitalHuman = {
      id,
      name: formData.name,
      slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
      description: formData.description,
      avatarUrl: '',
      runtimeStatus: 'running',
      model: { provider: 'managed', model: 'Shared ZeroCloud runtime' },
      channels: formData.channels as ChannelType[],
      todayConversations: 0,
      todayCredits: 0,
      totalConversations: 0,
      totalMessages: 0,
      satisfactionScore: 0,
      avgResponseTime: 0,
      createdAt: now,
      lastActiveAt: now,
      persona: {
        role: formData.role,
        personality: formData.personality,
        communicationStyle: formData.communicationStyle,
        identity: formData.identity,
        soul: formData.soul,
      },
      autonomy: {
        level: 'supervised',
        approvalRequiredTools: [],
        allowedCommands: [],
      },
      skills: selectedSkills,
      knowledgeSources: [],
      mcpEnabled: false,
      apiEnabled: false,
    }
    addHuman(dh)
  }, [formData, addHuman])

  useEffect(() => {
    if (currentStep < STEPS.length - 1) {
      const timer = setTimeout(() => setCurrentStep((s) => s + 1), 800)
      return () => clearTimeout(timer)
    } else if (!done) {
      setDone(true)
      addToStore()
    }
  }, [currentStep, done, addToStore])

  return (
    <div className="mx-auto max-w-md space-y-8 py-12">
      <div className="space-y-6">
        {STEPS.map((label, i) => {
          const isComplete = i < currentStep || done
          const isCurrent = i === currentStep && !done

          return (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.2 }}
              className="flex items-center gap-3"
            >
              {isComplete ? (
                <CheckCircle2 className="size-5 shrink-0 text-green-500" />
              ) : isCurrent ? (
                <Loader2 className="size-5 shrink-0 animate-spin text-accent" />
              ) : (
                <Circle className="size-5 shrink-0 text-muted-foreground/40" />
              )}
              <span
                className={
                  'text-sm ' +
                  (isComplete
                    ? 'text-foreground'
                    : isCurrent
                      ? 'text-foreground font-medium'
                      : 'text-muted-foreground')
                }
              >
                {label}
              </span>
            </motion.div>
          )
        })}
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Button className="w-full" onClick={() => navigate('/digital-humans')}>
            Go to Digital Humans
          </Button>
        </motion.div>
      )}
    </div>
  )
}
