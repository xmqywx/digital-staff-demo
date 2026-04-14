import { useState } from 'react'
import type { DigitalHuman } from '@/types'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table'
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog'
import { Plus } from 'lucide-react'

interface SkillsTabProps {
  digitalHuman: DigitalHuman
}

export function SkillsTab({ digitalHuman }: SkillsTabProps) {
  const [skills, setSkills] = useState(digitalHuman.skills)

  const toggleSkill = (skillId: string) => {
    setSkills((prev) =>
      prev.map((s) => (s.skillId === skillId ? { ...s, enabled: !s.enabled } : s))
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Installed Skills</CardTitle>
          <CardAction>
            <Dialog>
              <DialogTrigger render={<Button size="sm" />}>
                <Plus className="size-3.5" />
                Add Skill
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Skill</DialogTitle>
                  <DialogDescription>
                    The first release uses an admin-reviewed skill library. Each digital human can carry up to 10 approved skills.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter showCloseButton />
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center justify-between rounded-lg border bg-muted/30 px-4 py-3 text-sm">
            <span className="text-muted-foreground">
              Skills are copied into the digital human workspace during provisioning.
            </span>
            <Badge variant="secondary">{skills.length}/10 selected</Badge>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Enabled</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {skills.map((skill) => (
                <TableRow key={skill.skillId}>
                  <TableCell className="font-medium">{skill.name}</TableCell>
                  <TableCell className="text-muted-foreground">{skill.version}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{skill.category}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Switch
                      checked={skill.enabled}
                      onCheckedChange={() => toggleSkill(skill.skillId)}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {skills.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No skills installed yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
