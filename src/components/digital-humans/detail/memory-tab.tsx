import { useState } from 'react'
import { Search, Plus, Trash2, Database, HardDrive } from 'lucide-react'
import type { DigitalHuman } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/shared/stat-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface MemoryTabProps {
  digitalHuman: DigitalHuman
}

const mockMemoryEntries = [
  { id: 'm1', content: 'User Sarah prefers concise email summaries with bullet points rather than long paragraphs.', timestamp: '2026-04-10T08:30:00Z', relevance: 0.95 },
  { id: 'm2', content: 'The Q3 marketing budget was approved at $45,000, up 12% from Q2.', timestamp: '2026-04-10T07:15:00Z', relevance: 0.88 },
  { id: 'm3', content: 'Acme Corp uses Slack for internal communication and Telegram for customer-facing channels.', timestamp: '2026-04-09T16:00:00Z', relevance: 0.92 },
  { id: 'm4', content: 'The product launch for AcmeX is scheduled for April 18th. Early access program starts April 15th.', timestamp: '2026-04-09T14:20:00Z', relevance: 0.85 },
  { id: 'm5', content: 'Company brand guidelines require using the hex color #4F46E5 for primary CTA buttons.', timestamp: '2026-04-09T11:00:00Z', relevance: 0.72 },
  { id: 'm6', content: 'Neo prefers technical explanations with code examples whenever possible.', timestamp: '2026-04-08T17:30:00Z', relevance: 0.91 },
  { id: 'm7', content: 'The customer support SLA requires first response within 2 minutes during business hours.', timestamp: '2026-04-08T10:00:00Z', relevance: 0.78 },
  { id: 'm8', content: 'Previous A/B test showed that subject lines with numbers get 23% higher open rates.', timestamp: '2026-04-07T15:45:00Z', relevance: 0.69 },
  { id: 'm9', content: 'The legal team requires all external communications to include a confidentiality disclaimer.', timestamp: '2026-04-07T09:00:00Z', relevance: 0.82 },
  { id: 'm10', content: 'Mike Johnson is the head of content marketing and reports to the CMO.', timestamp: '2026-04-06T14:00:00Z', relevance: 0.75 },
]

function formatTimestamp(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

export function MemoryTab({ digitalHuman: _digitalHuman }: MemoryTabProps) {
  const [search, setSearch] = useState('')

  const filtered = search
    ? mockMemoryEntries.filter((e) => e.content.toLowerCase().includes(search.toLowerCase()))
    : mockMemoryEntries

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard title="Total Entries" value="142" icon={Database} />
        <StatCard title="Storage" value="2.3 MB" icon={HardDrive} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Memory Entries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search memories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>

          <div className="space-y-2">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-3 rounded-lg border p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{entry.content}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTimestamp(entry.timestamp)}
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0">
                  {entry.relevance.toFixed(2)}
                </Badge>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">
                No memory entries found.
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button>
          <Plus className="size-4" />
          Add Memory
        </Button>
        <Button variant="destructive">
          <Trash2 className="size-4" />
          Clear All
        </Button>
      </div>
    </div>
  )
}
