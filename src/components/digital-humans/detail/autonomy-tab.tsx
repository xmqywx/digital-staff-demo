import { useState } from 'react'
import { Shield, Zap } from 'lucide-react'
import type { DigitalHuman } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table'

interface AutonomyTabProps {
  digitalHuman: DigitalHuman
}

const hitlTools = [
  { name: 'shell_execute', label: 'Shell Execute' },
  { name: 'email_send', label: 'Email Send' },
  { name: 'http_request', label: 'HTTP Request' },
  { name: 'database_query', label: 'Database Query' },
]

export function AutonomyTab({ digitalHuman }: AutonomyTabProps) {
  const [level, setLevel] = useState(digitalHuman.autonomy.level)
  const [commands, setCommands] = useState(digitalHuman.autonomy.allowedCommands)
  const [newCommand, setNewCommand] = useState('')
  const [approvalTools, setApprovalTools] = useState(
    new Set(digitalHuman.autonomy.approvalRequiredTools)
  )

  const addCommand = () => {
    const trimmed = newCommand.trim()
    if (trimmed && !commands.includes(trimmed)) {
      setCommands([...commands, trimmed])
      setNewCommand('')
    }
  }

  const toggleApproval = (toolName: string) => {
    setApprovalTools((prev) => {
      const next = new Set(prev)
      if (next.has(toolName)) {
        next.delete(toolName)
      } else {
        next.add(toolName)
      }
      return next
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Autonomy Level</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setLevel('supervised')}
              className={`flex items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors ${
                level === 'supervised'
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-muted-foreground/30'
              }`}
            >
              <Shield className={`size-5 mt-0.5 shrink-0 ${level === 'supervised' ? 'text-primary' : 'text-muted-foreground'}`} />
              <div>
                <p className="text-sm font-medium">Supervised</p>
                <p className="text-xs text-muted-foreground mt-1">
                  High-risk actions require human approval before execution.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setLevel('autonomous')}
              className={`flex items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors ${
                level === 'autonomous'
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-muted-foreground/30'
              }`}
            >
              <Zap className={`size-5 mt-0.5 shrink-0 ${level === 'autonomous' ? 'text-primary' : 'text-muted-foreground'}`} />
              <div>
                <p className="text-sm font-medium">Autonomous</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Digital human acts independently without requiring approval.
                </p>
              </div>
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Allowed Commands</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {commands.map((cmd) => (
              <Badge key={cmd} variant="secondary">{cmd}</Badge>
            ))}
            {commands.length === 0 && (
              <p className="text-sm text-muted-foreground">No commands configured.</p>
            )}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add command..."
              value={newCommand}
              onChange={(e) => setNewCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addCommand()
              }}
            />
            <Button variant="outline" onClick={addCommand}>Add</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Human-in-the-Loop Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tool</TableHead>
                <TableHead className="text-right">Require Approval</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hitlTools.map((tool) => (
                <TableRow key={tool.name}>
                  <TableCell className="font-medium font-mono text-sm">{tool.name}</TableCell>
                  <TableCell className="text-right">
                    <Switch
                      checked={approvalTools.has(tool.name)}
                      onCheckedChange={() => toggleApproval(tool.name)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
