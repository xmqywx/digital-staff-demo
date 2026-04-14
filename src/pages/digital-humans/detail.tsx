import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Play, Square, Trash2, ArrowLeft } from 'lucide-react'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { PageTransition } from '@/components/shared/page-transition'
import { StatusBadge } from '@/components/shared/status-badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { OverviewTab } from '@/components/digital-humans/detail/overview-tab'
import { PersonaTab } from '@/components/digital-humans/detail/persona-tab'
import { SkillsTab } from '@/components/digital-humans/detail/skills-tab'
import { ChannelsTab } from '@/components/digital-humans/detail/channels-tab'

export default function DigitalHumanDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const { getById, updateStatus, remove } = useDigitalHumansStore()
  const [activeTab, setActiveTab] = useState('overview')

  const digitalHuman = id ? getById(id) : undefined

  if (!digitalHuman) {
    return (
      <PageTransition>
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <h2 className="text-xl font-semibold">Digital Human Not Found</h2>
          <p className="text-muted-foreground">The digital human you are looking for does not exist.</p>
          <Button variant="outline" render={<Link to="/digital-humans" />}>
            <ArrowLeft />
            Back to Digital Humans
          </Button>
        </div>
      </PageTransition>
    )
  }

  const isRunning = digitalHuman.runtimeStatus === 'running'
  const isStopped = digitalHuman.runtimeStatus === 'stopped'

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon-sm" render={<Link to="/digital-humans" />}>
            <ArrowLeft />
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight">{digitalHuman.name}</h1>
        </div>

        <Card>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <StatusBadge status={digitalHuman.runtimeStatus} />
                {isRunning && (
                  <span className="text-sm text-muted-foreground">Running for 14h 23m</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isRunning}
                  onClick={() => updateStatus(digitalHuman.id, 'running')}
                >
                  <Play className="size-3.5" />
                  Start
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isStopped}
                  onClick={() => updateStatus(digitalHuman.id, 'stopped')}
                >
                  <Square className="size-3.5" />
                  Stop
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    remove(digitalHuman.id)
                    navigate('/digital-humans')
                  }}
                >
                  <Trash2 className="size-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as string)}>
          <div className="overflow-x-auto">
            <TabsList variant="line">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="persona">Persona</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="channels">Channels</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="pt-6">
            <OverviewTab digitalHuman={digitalHuman} />
          </TabsContent>
          <TabsContent value="persona" className="pt-6">
            <PersonaTab digitalHuman={digitalHuman} />
          </TabsContent>
          <TabsContent value="skills" className="pt-6">
            <SkillsTab digitalHuman={digitalHuman} />
          </TabsContent>
          <TabsContent value="channels" className="pt-6">
            <ChannelsTab digitalHuman={digitalHuman} />
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
