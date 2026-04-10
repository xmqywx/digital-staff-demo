import { useNavigate } from 'react-router-dom'
import { MoreHorizontal } from 'lucide-react'
import type { DigitalHuman } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { StatusBadge } from '@/components/shared/status-badge'
import { ChannelIcon } from '@/components/shared/channel-icon'
import { useDigitalHumansStore } from '@/stores/digital-humans'

interface HumanCardProps {
  digitalHuman: DigitalHuman
}

export function HumanCard({ digitalHuman }: HumanCardProps) {
  const navigate = useNavigate()
  const { updateStatus, remove } = useDigitalHumansStore()

  const isRunning = digitalHuman.runtimeStatus === 'running'

  function handleToggleStatus() {
    updateStatus(digitalHuman.id, isRunning ? 'stopped' : 'running')
  }

  function handleDelete() {
    remove(digitalHuman.id)
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="space-y-3 pt-4 pb-4">
        {/* Header: avatar + name + status */}
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-white text-sm font-semibold">
            {digitalHuman.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{digitalHuman.name}</p>
            <StatusBadge status={digitalHuman.runtimeStatus} />
          </div>
        </div>

        <Separator />

        {/* Model */}
        <div className="text-sm text-muted-foreground">
          Model: {digitalHuman.model.model}
        </div>

        {/* Channels */}
        {digitalHuman.channels.length > 0 && (
          <div className="flex flex-wrap gap-1 text-muted-foreground">
            {digitalHuman.channels.map((ch) => (
              <ChannelIcon key={ch} channel={ch} size={14} />
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Today: {digitalHuman.todayConversations} chats</span>
          <span>{digitalHuman.todayCredits} credits</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate(`/digital-humans/${digitalHuman.id}/chat`)}
          >
            Chat
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate(`/digital-humans/${digitalHuman.id}`)}
          >
            Edit
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="ghost" className="px-2">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleToggleStatus}>
                {isRunning ? 'Stop' : 'Start'}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  // Duplicate: navigate to new with prefilled data (stub)
                  navigate('/digital-humans/new')
                }}
              >
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={handleDelete}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  )
}
