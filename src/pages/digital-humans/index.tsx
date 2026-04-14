import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import type { RuntimeStatus } from '@/types'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import { PageHeader } from '@/components/shared/page-header'
import { PageTransition } from '@/components/shared/page-transition'
import { HumanCard } from '@/components/digital-humans/human-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type StatusFilter = 'all' | RuntimeStatus

const STATUS_FILTERS: { label: string; value: StatusFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Running', value: 'running' },
  { label: 'Idle', value: 'idle' },
  { label: 'Stopped', value: 'stopped' },
  { label: 'Error', value: 'error' },
]

export default function DigitalHumansPage() {
  const navigate = useNavigate()
  const { digitalHumans } = useDigitalHumansStore()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = digitalHumans.filter((dh) => {
    const matchesStatus = statusFilter === 'all' || dh.runtimeStatus === statusFilter
    const matchesSearch = dh.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <PageHeader
          title="Digital Humans"
          description="Create, configure, and operate B2B digital humans for the MVP release."
        >
          <Button onClick={() => navigate('/digital-humans/new')}>
            <Plus className="size-4 mr-2" />
            Create Digital Human
          </Button>
        </PageHeader>

        {/* Filter bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Status filters */}
          <div className="flex flex-wrap gap-1">
            {STATUS_FILTERS.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setStatusFilter(value)}
                className={[
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  statusFilter === value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80',
                ].join(' ')}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <Input
            className="w-full sm:w-56 text-sm"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Grid or empty state */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center text-muted-foreground">
            <p className="text-sm font-medium">No digital humans found</p>
            <p className="mt-1 text-xs">
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your filters.'
                : 'Create your first digital human to get started.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dh) => (
              <HumanCard key={dh.id} digitalHuman={dh} />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
